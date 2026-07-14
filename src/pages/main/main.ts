import { initPageScale } from "../../helpers/initPageScale";
import { initButtonList } from "../../components/ButtonList/buttonList";
import { initLayout } from "../../components/Layout/layout";
import { initNewsCards } from "../../components/NewsCard/newsCard";
import { initMainSlider } from "./templates/mainSlider/mainSlider";
import {
  initModalCooperation,
  initTriggersModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { makeBackgroundToText } from "./templates/mainStart";

import { initFormFeedback } from "../../components/Form/FormFeedback/formFeedback";
import { NullableHtmlElement, NullableString } from "../../types";
import { initResultPopups } from "../../components/Popup/popup";
import { initPointsTooltipPosition } from "./templates/mainMap/mainMap";

import { initTabs } from "../../helpers/tabs";
import { ITag, initTags } from "../../helpers/tagsCheckboxes";
import {
  DATA_ATTR_ID,
  DEFAULT_LIMIT_NEWS_CARDS_MAIN,
  DEFAULT_LIMIT_NEWS_CARDS_LAPTOP,
  DEFAULT_LIMIT_NEWS_CARDS_MOBILE,
  DEFAULT_PAGE_NEWS_CARDS,
} from "../../constants";
import {
  appendChildNewsList,
  hideContainers,
  renderContainerForList,
} from "../../helpers/renderNewsList";
import { IParamsGetNewsList, getNewsList } from "../../helpers/api/getNewsList";
import { hideElement, showElement } from "../../helpers/toggleShow";
import { EStyleDisplay } from "../../enums";
import { removeAllChild } from "../../helpers/removeAllChild";
import { onloadFunctionCaptcha } from "../../components/Form/form";
import { initMainClients } from "./templates/mainClients";

import "./main.scss";

function initWithPopups() {
  const popupSuccess: NullableHtmlElement = document.querySelector(
    ".js-resultPopupConfirm",
  );
  const popupError: NullableHtmlElement = document.querySelector(
    ".js-resultPopupError",
  );

  const header = document.querySelector(".js-header") as HTMLElement;
  if (header) {
    header.dataset.scrollThreshold = "650";
  }

  initLayout({
    popupSuccess,
    popupError,
  });

  initFormFeedback({
    formId: "#mainFeedback__formFeedback",
    captchaId: "formFeedbackCaptcha",
    popupSuccess: popupSuccess,
    popupError: popupError,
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
}

function initNews() {
  interface IGlobalMainNewsState {
    currentTabId: NullableString;
    currentCardContainerElem: NullableHtmlElement;
    dataTags: Map<string, ITag>;
    currentLimitCards: number;
  }

  const globalMainNewsState: IGlobalMainNewsState = {
    currentTabId: null,
    currentCardContainerElem: null,
    dataTags: new Map(),
    currentLimitCards: DEFAULT_LIMIT_NEWS_CARDS_MAIN,
  };

  const wrapperListNews: NullableHtmlElement = document.querySelector(
    ".js-mainNews__listWrapper ",
  );

  const newsEmptyState: NullableHtmlElement = document.querySelector(
    ".js-mainNews__newsEmpty",
  );

  function setCurrentLimitCards(value: number) {
    globalMainNewsState.currentLimitCards = value;
  }

  function setCurrentTabId(value: string | null) {
    globalMainNewsState.currentTabId = value;
  }

  function setCurrentCardContainerElem(value: NullableHtmlElement) {
    globalMainNewsState.currentCardContainerElem = value;
  }

  function setNewsTagData(value: ITag) {
    globalMainNewsState.dataTags.set(value.code, {
      title: value.title,
      code: value.code,
      checked: value.checked,
    });
  }

  function getTagsSelectedCodes() {
    const selectedCodes: string[] = [];
    globalMainNewsState.dataTags.forEach((item) => {
      if (item.checked) {
        selectedCodes.push(item.code);
      }
    });
    return selectedCodes;
  }

  function getLimitNewsCards() {
    const isLaptop = window.innerWidth <= 768;
    const isMobile = window.innerWidth <= 375;

    if (isLaptop && !isMobile) {
      return DEFAULT_LIMIT_NEWS_CARDS_LAPTOP;
    }

    if (isMobile) {
      return DEFAULT_LIMIT_NEWS_CARDS_MOBILE;
    }

    return DEFAULT_LIMIT_NEWS_CARDS_MAIN;
  }

  interface IParamsOnClickCheckboxTag {
    tagData: ITag;
    getCardList(): Promise<void>;
  }

  function getCheckedNewsTags() {
    let result: ITag[] = [];
    globalMainNewsState.dataTags.forEach((item) => {
      if (item.checked) {
        result.push(item);
      }
    });

    return result;
  }

  function resetTagState(tagCode: string, tagTitle: string) {
    globalMainNewsState.dataTags.set(tagCode, {
      title: tagTitle,
      code: tagCode ?? "",
      checked: false,
    });
  }

  async function onClickNewsTag({
    tagData,
    getCardList,
  }: IParamsOnClickCheckboxTag) {
    if (tagData.code) {
      setNewsTagData(tagData);
    }

    await getCardList();
  }

  async function getNewsCardList() {
    if (globalMainNewsState.currentTabId) {
      let container = null;

      toogleShowLoader(true);
      container = await getListWithRefreshContainer({
        categoryCode: globalMainNewsState.currentTabId,
        tagCodes: getTagsSelectedCodes(),
        page: DEFAULT_PAGE_NEWS_CARDS,
        limit: globalMainNewsState.currentLimitCards,
      });
      toogleShowLoader(false);

      toggleEmptyState(!Boolean(container?.childNodes?.length));
    }
  }

  function toggleEmptyState(showEmpty: boolean) {
    showEmpty ? showElement(newsEmptyState) : hideElement(newsEmptyState);
  }

  function getCardContainerById(dataId: string) {
    const containers: NodeListOf<HTMLElement> =
      document.querySelectorAll(".js-mainNews__list");

    return (
      Array.from(containers).find(
        (item) => item.getAttribute(DATA_ATTR_ID) === dataId,
      ) ?? null
    );
  }

  async function getListWithRefreshContainer(params: IParamsGetNewsList) {
    let result = await getNewsList(params);
    let container = null;

    if (result) {
      container = getCardContainerById(params.categoryCode);

      if (!container) {
        container = renderContainerForList(
          wrapperListNews,
          params.categoryCode,
          ["mainNews__list", "js-mainNews__list"],
        );
      }

      removeAllChild(container);
      appendChildNewsList(container, result.list);
      setCurrentTabId(params.categoryCode);
      showElement(container, EStyleDisplay.GRID);
    }
    return container;
  }

  function toogleShowLoader(isVisible: boolean) {
    const loaderElem: NullableHtmlElement = document.querySelector(
      ".js-mainNews__loader",
    );

    if (loaderElem) {
      loaderElem.style.display = isVisible
        ? EStyleDisplay.BLOCK
        : EStyleDisplay.NONE;
    }
  }

  // ------ tabs -------------

  async function getCardListByTab(tabId: string) {
    toogleShowLoader(true);
    const currentListContainer = await getListWithRefreshContainer({
      categoryCode: tabId,
      tagCodes: getTagsSelectedCodes(),
      page: DEFAULT_PAGE_NEWS_CARDS,
      limit: globalMainNewsState.currentLimitCards,
    });
    toogleShowLoader(false);
    setCurrentCardContainerElem(currentListContainer);

    toggleEmptyState(!Boolean(currentListContainer?.childNodes?.length));
  }

  async function onClickTab(activeTab: HTMLElement) {
    const tabId = activeTab.getAttribute(DATA_ATTR_ID) ?? "";

    setCurrentTabId(tabId);
    hideContainers({
      containersWrapper: wrapperListNews,
      excludeContainerId: tabId,
      containersClass: ".js-mainNews__list",
    });

    await getCardListByTab(tabId);
  }

  // ---------- card list

  function initNewsCardList() {
    const initContainer: NullableHtmlElement =
      document.querySelector(".js-mainNews__list");

    if (initContainer) {
      let dataId = initContainer.getAttribute(DATA_ATTR_ID);
      setCurrentTabId(dataId);
      setCurrentCardContainerElem(initContainer);
    }
  }

  function cutOutSomeCards(numberOfCardsDrown: number) {
    const firstVisibleCardsList: NullableHtmlElement =
      document.querySelector(".js-mainNews__list");

    if (firstVisibleCardsList) {
      while (firstVisibleCardsList?.childNodes.length > numberOfCardsDrown) {
        firstVisibleCardsList.lastChild &&
          firstVisibleCardsList.removeChild(firstVisibleCardsList.lastChild);
      }
    }
  }

  // --------------------------

  function initMainNews() {
    initNewsCardList();
    initTabs({
      firstTabIsActive: true,
      onClickTabCallback: onClickTab,
    });

    const buttonListWrappers: NodeListOf<HTMLElement> =
      document.querySelectorAll(".js-mainNews__buttonList");

    buttonListWrappers?.forEach((buttonListWrapper) => {
      initTags({
        buttonListWrapper: buttonListWrapper,
        onClickTag: (_, tag) =>
          onClickNewsTag({ tagData: tag, getCardList: getNewsCardList }),
        getCheckedTags: getCheckedNewsTags,
        setTagData: setNewsTagData,
        callbackClearForEachCheckbox: resetTagState,
        callbackClearGeneral: async () => await getNewsCardList(),
      });
    });

    setCurrentLimitCards(getLimitNewsCards());

    if (
      globalMainNewsState.currentLimitCards === DEFAULT_LIMIT_NEWS_CARDS_LAPTOP
    ) {
      cutOutSomeCards(DEFAULT_LIMIT_NEWS_CARDS_LAPTOP);
    }

    if (
      globalMainNewsState.currentLimitCards === DEFAULT_LIMIT_NEWS_CARDS_MOBILE
    ) {
      cutOutSomeCards(DEFAULT_LIMIT_NEWS_CARDS_MOBILE);
    }
  }

  initMainNews();
}

// Вынесено за пределы проверки для работы глобальной функции яндекс-капчи windows.onloadFunction
initWithPopups();

if (window) {
  window.addEventListener("load", async () => {
    initMainSlider();
    initNewsCards();
    initButtonList();

    initPageScale();

    initTriggersModalCooperation({
      selectorsTriggers: [
        ".js-header__requestButton",
        ".js-mainPath__button",
        ".js-mainManagement__button",
      ],
    });

    initPointsTooltipPosition();
    initNews();
    initMainClients();
    makeBackgroundToText();
  });
}

onloadFunctionCaptcha();
