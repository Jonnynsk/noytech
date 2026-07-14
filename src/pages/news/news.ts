import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";
import { initButtonList } from "../../components/ButtonList/buttonList";
import {
  initTriggersModalCooperation,
  initModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initLayout } from "../../components/Layout/layout";
import { initNewsCards } from "../../components/NewsCard/newsCard";
import { initResultPopups } from "../../components/Popup/popup";
import {
  DATA_ATTR_COUNT_NEWS,
  DATA_ATTR_ID,
  DEFAULT_LIMIT_NEWS_CARDS_NEWS,
  DEFAULT_PAGE_NEWS_CARDS,
} from "../../constants";
import { EDomEvent, EStyleDisplay } from "../../enums";
import { IResponseNewsList, getNewsList } from "../../helpers/api/getNewsList";
import { changeNewsLastUrlPath } from "../../helpers/changeLastUrlPath";

import { getLastUrlPath } from "../../helpers/getLastUrlPath";
import { initPageScale } from "../../helpers/initPageScale";
import { removeAllChild } from "../../helpers/removeAllChild";
import {
  appendChildNewsList,
  hideContainers,
  renderContainerForList,
} from "../../helpers/renderNewsList";
import { initTabs } from "../../helpers/tabs";
import { hideElement, showElement } from "../../helpers/toggleShow";

import {
  NullableHtmlButton,
  NullableHtmlElement,
  NullableNumber,
  NullableString,
} from "../../types";

import "./news.scss";
import { changeLastBreadcrumb } from "./script/breadcrumbs";
import { EModeLoaderPosition, toogleShowLoader } from "./script/loader";
import { getTagsSelectedCodes, initTagsNews } from "./script/tags";
import { onloadFunctionCaptcha } from "../../components/Form/form";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

const wrapperContainersNewsList: NullableHtmlElement = document.querySelector(
  ".js-news__listWrapper",
);

const buttonShowMore: NullableHtmlButton = document.querySelector(
  ".js-news__buttonShow",
);

const canonicalLink: NullableHtmlElement = document.querySelector(
  'link[rel="canonical"]',
);

const pageTitle: NullableHtmlElement =
  document.querySelector(".js-news__title");

initPageScale();
initNewsCards();
initLayout({ popupError, popupSuccess });
initButtonList();
initBreadcrumbs();

initTriggersModalCooperation({
  selectorsTriggers: [".js-header__requestButton"],
});

const closeModalCooperation = initModalCooperation({
  formId: "#applicationForCooperationForm",
  captchaId: "modalCooperationApplicationCaptcha",
  popupSuccess: popupSuccess,
  popupError: popupError,
});

if (popupSuccess && popupError) {
  initResultPopups({
    popups: [
      {
        element: popupSuccess,
        buttonCallback: closeModalCooperation,
        buttonWithHide: true,
      },
      {
        element: popupError,
        buttonCallback: () => {},
        buttonWithHide: true,
      },
    ],
  });
}

// -------------global state --------------------
interface IGlobalNewsState {
  currentTabId: NullableString;
  currentCardContainerElem: NullableHtmlElement;
  paginationState: TPaginationState | null;
  isLoading: boolean;
}

type TPaginationState = Record<string, IPaginationStateItem>;

interface IPaginationStateItem {
  total: NullableNumber;
  page: NullableNumber;
  lastPage: NullableNumber;
}

const globalNewsState: IGlobalNewsState = {
  currentTabId: null,
  currentCardContainerElem: null,
  paginationState: null,
  isLoading: false,
};

function setCurrentTabId(value: string | null) {
  globalNewsState.currentTabId = value;
}

function setCurrentCardContainerElem(value: NullableHtmlElement) {
  globalNewsState.currentCardContainerElem = value;
}

function setPaginationStateItem(dataId: string, value: IPaginationStateItem) {
  if (!globalNewsState.paginationState) {
    globalNewsState.paginationState = { [dataId]: value };
  }

  if (globalNewsState.paginationState) {
    globalNewsState.paginationState[dataId] = value;
  }
}

export function setIsLoading(value: boolean) {
  globalNewsState.isLoading = value;
}

const newsEmptyState: NullableHtmlElement = document.querySelector(
  ".js-news__newsEmpty",
);

// ------------- tabs ---------------------------------------------------------

async function onClickTab(activeTab: HTMLElement) {
  const labelTab: NullableHtmlElement =
    activeTab.querySelector(".js-tabs__tabLabel");
  const tabId = activeTab.getAttribute(DATA_ATTR_ID) ?? "";

  setCurrentTabId(tabId);

  changeLastBreadcrumb(labelTab?.innerText ?? "");
  changePageTitle(labelTab?.innerText ?? "");

  hideContainers({
    containersWrapper: wrapperContainersNewsList,
    excludeContainerId: tabId,
    containersClass: ".js-news__list",
  });

  changeNewsLastUrlPath(tabId);
  changeCanonicalByUrl();

  await getCardListByTab(tabId);
}

function changePageTitle(value: string) {
  if (pageTitle) {
    pageTitle.innerText = value;
  }
}

function changeCanonicalByUrl() {
  if (canonicalLink && "href" in canonicalLink) {
    canonicalLink.href = window.location.href;
  }
}

async function getCardListByTab(tabId: string) {
  let currentListContainer = null;

  hideElement(newsEmptyState);
  hideButtonShowMore();

  toogleShowLoader(true);
  let result = await getNewsList({
    categoryCode: tabId,
    tagCodes: getTagsSelectedCodes(),
    page: DEFAULT_PAGE_NEWS_CARDS,
    limit: DEFAULT_LIMIT_NEWS_CARDS_NEWS,
  });

  if (result) {
    currentListContainer = rerenderCardList(result, tabId);
    setCurrentCardContainerElem(currentListContainer);
    showElement(currentListContainer, EStyleDisplay.GRID);

    if (
      result.pagination.page !== result.pagination.lastPage &&
      Boolean(currentListContainer?.childNodes?.length)
    ) {
      showButtonShowMore();
    }
  }
  toogleShowLoader(false);

  toggleEmptyState(!Boolean(currentListContainer?.childNodes?.length));
}

function toggleEmptyState(showEmpty: boolean) {
  showEmpty ? showElement(newsEmptyState) : hideElement(newsEmptyState);
}

// -------------list

function renderCountNews(count: string) {
  const counter: NullableHtmlElement =
    document.querySelector(".js-news__counter");

  if (counter) {
    counter.innerText = count;
  }
}

function getCardContainerById(dataId: string) {
  const containers: NodeListOf<HTMLElement> =
    document.querySelectorAll(".js-news__list");

  return (
    Array.from(containers).find(
      (item) => item.getAttribute(DATA_ATTR_ID) === dataId,
    ) ?? null
  );
}

function rerenderCardList(
  result: IResponseNewsList,
  categoryCode: string,
): HTMLElement | null {
  let container = getCardContainerById(categoryCode);

  if (!container) {
    container = renderContainerForList(
      wrapperContainersNewsList,
      categoryCode,
      ["news__list", "js-news__list"],
    );
  }

  if (container && result) {
    removeAllChild(container);

    if (result.list?.length) {
      appendChildNewsList(container, result.list);
      hideElement(newsEmptyState);
    }
    setCurrentTabId(categoryCode);

    container.setAttribute(
      DATA_ATTR_COUNT_NEWS,
      String(result.pagination.total),
    );
    renderCountNews(String(result.pagination.total));
    setPaginationStateItem(categoryCode, result.pagination);
  }
  return container;
}

function initNewsCardList() {
  const initContainer: NullableHtmlElement =
    document.querySelector(".js-news__list");
  const initCountNews: NullableHtmlElement =
    document.querySelector(".js-news__counter");

  if (initContainer) {
    let dataId = initContainer.getAttribute(DATA_ATTR_ID);
    setCurrentTabId(dataId);
    setCurrentCardContainerElem(initContainer);

    // добавить стейт пагинации
    dataId &&
      setPaginationStateItem(dataId, {
        total: null,
        page: 1,
        lastPage: null,
      });
  }

  if (initContainer && initCountNews) {
    // связать кол-во новостей для счетчика с контейнером
    initContainer.setAttribute(DATA_ATTR_COUNT_NEWS, initCountNews.innerText);
  }
}

// ------ show more -------------------

function initButtonShowMore() {
  if (buttonShowMore) {
    buttonShowMore.addEventListener(EDomEvent.CLICK, showMore);
  }
}

function hideButtonShowMore() {
  hideElement(buttonShowMore);
}

function showButtonShowMore() {
  showElement(buttonShowMore, EStyleDisplay.FLEX);
}

function getCurrentPagination(tabId: string): IPaginationStateItem {
  if (globalNewsState.paginationState) {
    return globalNewsState.paginationState[tabId];
  }

  return {
    total: null,
    page: null,
    lastPage: null,
  };
}

function updatePaginationStateByTab(tabId: string, value: IResponseNewsList) {
  if (globalNewsState.paginationState) {
    globalNewsState.paginationState[tabId].lastPage = value.pagination.lastPage;
    globalNewsState.paginationState[tabId].page = value.pagination.page;
    globalNewsState.paginationState[tabId].total = value.pagination.total;
  }
}

async function getCardListByMore(tabId: string) {
  const pagination = getCurrentPagination(tabId);
  const nextPage = pagination?.page
    ? pagination.page + 1
    : DEFAULT_PAGE_NEWS_CARDS;

  let result = await getNewsList({
    categoryCode: tabId,
    tagCodes: getTagsSelectedCodes(),
    page: nextPage,
    limit: DEFAULT_LIMIT_NEWS_CARDS_NEWS,
  });

  if (result && globalNewsState.currentCardContainerElem) {
    updatePaginationStateByTab(tabId, result);

    if (result.list.length) {
      appendChildNewsList(
        globalNewsState.currentCardContainerElem,
        result.list,
      );
      hideElement(newsEmptyState);
    }

    if (result.pagination.page === result.pagination.lastPage) {
      hideButtonShowMore();
    }
  }
}

async function showMore() {
  toogleShowLoader(true, EModeLoaderPosition.Bottom);
  if (globalNewsState.currentTabId) {
    await getCardListByMore(globalNewsState.currentTabId);
  }
  toogleShowLoader(false, EModeLoaderPosition.Bottom);
}

async function getCardListByTag() {
  let container = null;

  if (globalNewsState.currentTabId) {
    toogleShowLoader(true);

    let result = await getNewsList({
      categoryCode: globalNewsState.currentTabId,
      tagCodes: getTagsSelectedCodes(),
      page: DEFAULT_PAGE_NEWS_CARDS,
      limit: DEFAULT_LIMIT_NEWS_CARDS_NEWS,
    });

    if (result) {
      container = rerenderCardList(result, globalNewsState.currentTabId);
    }
    toogleShowLoader(false);

    toggleEmptyState(!Boolean(container?.childNodes?.length));
  }
}

function initPage() {
  initTabs({ activeTabCode: getLastUrlPath(), onClickTabCallback: onClickTab });
  initTagsNews(getCardListByTag);
  initNewsCardList();

  initButtonShowMore();
}

initPage();

onloadFunctionCaptcha();
