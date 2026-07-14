import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";
import {
  initTriggersModalCooperation,
  initModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initLayout } from "../../components/Layout/layout";
import { initCasesCards } from "../../components/CasesCard/casesCard";
import { initResultPopups } from "../../components/Popup/popup";
import {
  DATA_ATTR_COUNT_CASES,
  DATA_ATTR_ID,
  DEFAULT_LIMIT_CASES_CARDS_CASES,
  DEFAULT_PAGE_CASES_CARDS,
} from "../../constants";
import { EDomEvent, EStyleDisplay } from "../../enums";
import {
  IResponseCasesList,
  getCasesList,
} from "../../helpers/api/getCasesList";
import { changeCasesLastUrlPath } from "../../helpers/changeLastUrlPath";

import { initPageScale } from "../../helpers/initPageScale";
import { removeAllChild } from "../../helpers/removeAllChild";
import {
  appendChildCasesList,
  hideContainers,
  renderContainerForList,
} from "../../helpers/renderCasesList";
import { hideElement, showElement } from "../../helpers/toggleShow";

import {
  NullableHtmlButton,
  NullableHtmlElement,
  NullableNumber,
  NullableString,
} from "../../types";

import "./cases.scss";
import { changeLastBreadcrumb } from "./script/breadcrumbs";
import { EModeLoaderPosition, toogleShowLoader } from "./script/loader";
import { onloadFunctionCaptcha } from "../../components/Form/form";
import { initButtonList } from "../../components/ButtonList/buttonList";
import { initCasesListBlock } from "./script/tabsAndHiddenList";
import { getCurrentSearchParam } from "../../helpers/searchParams";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

const wrapperContainersCasesList: NullableHtmlElement = document.querySelector(
  ".js-cases__listWrapper",
);

const buttonShowMore: NullableHtmlButton = document.querySelector(
  ".js-cases__buttonShow",
);

const canonicalLink: NullableHtmlElement = document.querySelector(
  'link[rel="canonical"]',
);

const pageTitle: NullableHtmlElement =
  document.querySelector(".js-cases__title");

initPageScale();
initButtonList();
initCasesCards();
initLayout({ popupError, popupSuccess });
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
interface IGlobalCasesState {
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

const globalCasesState: IGlobalCasesState = {
  currentTabId: null,
  currentCardContainerElem: null,
  paginationState: null,
  isLoading: false,
};

function setCurrentTabId(value: string | null) {
  globalCasesState.currentTabId = value;
}

function setCurrentCardContainerElem(value: NullableHtmlElement) {
  globalCasesState.currentCardContainerElem = value;
}

function setPaginationStateItem(dataId: string, value: IPaginationStateItem) {
  if (!globalCasesState.paginationState) {
    globalCasesState.paginationState = { [dataId]: value };
  }

  if (globalCasesState.paginationState) {
    globalCasesState.paginationState[dataId] = value;
  }
}

export function setIsLoading(value: boolean) {
  globalCasesState.isLoading = value;
}

const casesEmptyState: NullableHtmlElement = document.querySelector(
  ".js-cases__casesEmpty",
);

// ------------- tabs ---------------------------------------------------------

async function onClickTab(activeTab: HTMLElement) {
  const labelTab: NullableHtmlElement =
    activeTab.querySelector(".js-tabs__tabLabel");
  const tabId = activeTab.getAttribute(DATA_ATTR_ID) ?? "";

  setCurrentTabId(tabId);

  changeLastBreadcrumb(labelTab?.innerText ?? "");
  changePageTitle(labelTab?.innerText ?? "", tabId);

  hideContainers({
    containersWrapper: wrapperContainersCasesList,
    excludeContainerId: tabId,
    containersClass: ".js-cases__list",
  });

  changeCasesLastUrlPath(tabId);
  changeCanonicalByUrl();

  await getCardListByTab(tabId);
}

function changePageTitle(value: string, tabId: string) {
  if (pageTitle) {
    pageTitle.innerText = tabId === "cases" ? "Наши кейсы" : value;
  }
}

function changeCanonicalByUrl() {
  if (canonicalLink && "href" in canonicalLink) {
    canonicalLink.href = window.location.href;
  }
}

async function getCardListByTab(tabId: string) {
  let currentListContainer = null;

  hideElement(casesEmptyState);
  hideButtonShowMore();

  toogleShowLoader(true);
  let result = await getCasesList({
    service: tabId,
    page: DEFAULT_PAGE_CASES_CARDS,
    limit: DEFAULT_LIMIT_CASES_CARDS_CASES,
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
  showEmpty ? showElement(casesEmptyState) : hideElement(casesEmptyState);
}

// -------------list

function renderCountCases(count: string) {
  const counter: NullableHtmlElement =
    document.querySelector(".js-cases__counter");

  if (counter) {
    counter.innerText = count;
  }
}

function getCardContainerById(dataId: string) {
  const containers: NodeListOf<HTMLElement> =
    document.querySelectorAll(".js-cases__list");

  return (
    Array.from(containers).find(
      (item) => item.getAttribute(DATA_ATTR_ID) === dataId,
    ) ?? null
  );
}

function rerenderCardList(
  result: IResponseCasesList,
  service: string,
): HTMLElement | null {
  let container = getCardContainerById(service);

  if (!container) {
    container = renderContainerForList(wrapperContainersCasesList, service, [
      "cases__list",
      "js-cases__list",
    ]);
  }

  if (container && result) {
    removeAllChild(container);

    if (result.list?.length) {
      appendChildCasesList(container, result.list);
      hideElement(casesEmptyState);
    }
    setCurrentTabId(service);

    container.setAttribute(
      DATA_ATTR_COUNT_CASES,
      String(result.pagination.total),
    );
    renderCountCases(String(result.pagination.total));
    setPaginationStateItem(service, result.pagination);
  }
  return container;
}

function initCasesCardList() {
  const initContainer: NullableHtmlElement =
    document.querySelector(".js-cases__list");
  const initCountCases: NullableHtmlElement =
    document.querySelector(".js-cases__counter");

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

  if (initContainer && initCountCases) {
    // связать кол-во новостей для счетчика с контейнером
    initContainer.setAttribute(DATA_ATTR_COUNT_CASES, initCountCases.innerText);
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
  if (globalCasesState.paginationState) {
    return globalCasesState.paginationState[tabId];
  }

  return {
    total: null,
    page: null,
    lastPage: null,
  };
}

function updatePaginationStateByTab(tabId: string, value: IResponseCasesList) {
  if (globalCasesState.paginationState) {
    globalCasesState.paginationState[tabId].lastPage =
      value.pagination.lastPage;
    globalCasesState.paginationState[tabId].page = value.pagination.page;
    globalCasesState.paginationState[tabId].total = value.pagination.total;
  }
}

async function getCardListByMore(tabId: string) {
  const pagination = getCurrentPagination(tabId);
  const nextPage = pagination?.page
    ? pagination.page + 1
    : DEFAULT_PAGE_CASES_CARDS;

  let result = await getCasesList({
    service: tabId,
    page: nextPage,
    limit: DEFAULT_LIMIT_CASES_CARDS_CASES,
  });

  if (result && globalCasesState.currentCardContainerElem) {
    updatePaginationStateByTab(tabId, result);

    if (result.list.length) {
      appendChildCasesList(
        globalCasesState.currentCardContainerElem,
        result.list,
      );
      hideElement(casesEmptyState);
    }

    if (result.pagination.page === result.pagination.lastPage) {
      hideButtonShowMore();
    }
  }
}

async function showMore() {
  toogleShowLoader(true, EModeLoaderPosition.Bottom);
  if (globalCasesState.currentTabId) {
    await getCardListByMore(globalCasesState.currentTabId);
  }
  toogleShowLoader(false, EModeLoaderPosition.Bottom);
}

async function initPage() {
  initCasesListBlock({
    onClickTabCallback: onClickTab,
    currentDataId: getCurrentSearchParam("service"),
  });
  initCasesCardList();
  initButtonShowMore();
  if (globalCasesState.currentTabId) {
    await getCardListByTab(globalCasesState.currentTabId);
  }
}

initPage();

onloadFunctionCaptcha();
