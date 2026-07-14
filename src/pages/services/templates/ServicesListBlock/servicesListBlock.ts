import { hideElement, showElement } from "../../../../helpers/toggleShow";

import {
  NullableHtmlElement,
  NullableHtmlInput,
} from "./../../../../types/index";
import { EDomEvent, EStyleDisplay } from "../../../../enums";
import { changeButtonListTitle } from "../../../../components/ButtonList/buttonList";
import { BUTTON_MORE_TITLE } from "../../../../constants/translatedText";

type TCardsMap = Array<{
  value: string;
  prev: string | null;
  next: string | null;
}>;

interface IParamOnToggleCard {
  dataId: string | null;
  cardsList: HTMLElement[];
  cardsMap: TCardsMap;
  cardsContainer: NullableHtmlElement;
  activeTab: NullableHtmlElement;
  tabs: HTMLElement[];
  initTab: NullableHtmlElement;
  callbackWhenMove?: (movedCardDataId: string) => void;
}

interface IParamsSplitTabsMobile {
  tabsWrapper: NullableHtmlElement;
  tabsArray: HTMLElement[];
  countVisibleTabs: number;
}

interface ISplitTabsMobile {
  hiddingTabs: HTMLElement[];
  visibleTabs: HTMLElement[];
}

const ATTRIBUTE_DATA_ID = "data-id";
const VISIBLE_COUNT_CARD_ADAPTIVE = 6;
const TAB_ACTIVE_CLASS = "tabs__tab_active";

// helpers
function highlightTab(tab: NullableHtmlElement, tabs: HTMLElement[]) {
  if (tabs) {
    tabs.forEach((tab) => tab.classList.remove(TAB_ACTIVE_CLASS));
  }
  tab?.classList.add(TAB_ACTIVE_CLASS);
}

function unhighlightTab(tab: NullableHtmlElement) {
  tab?.classList.remove(TAB_ACTIVE_CLASS);
}

function hideCards(cards: HTMLElement[], countVisible: number) {
  if (cards.length > countVisible) {
    cards.forEach((item, index) => {
      if (index >= countVisible) {
        hideElement(item);
      }
    });
  }
}

function resetAllCheckboxes(
  checkboxesArr: HTMLElement[],
  expectInput?: HTMLInputElement,
) {
  checkboxesArr?.forEach((item) => {
    const nativeInput: NullableHtmlInput = item.querySelector(
      ".js-servicesListBlock__nativeCheckbox",
    );
    if (expectInput) {
      if (
        nativeInput &&
        nativeInput.getAttribute(ATTRIBUTE_DATA_ID) !==
          expectInput.getAttribute(ATTRIBUTE_DATA_ID)
      ) {
        nativeInput.checked = false;
      }
    } else {
      if (nativeInput) nativeInput.checked = false;
    }
  });
}

function getCardsMap(cards: HTMLElement[]): TCardsMap {
  let result: TCardsMap = [];
  cards.forEach((item, index, array) => {
    let _prevElement = array[index - 1];
    let _nextElement = array[index + 1];

    result.push({
      value: item.getAttribute(ATTRIBUTE_DATA_ID) ?? "",
      prev: _prevElement ? _prevElement.getAttribute(ATTRIBUTE_DATA_ID) : null,
      next: _nextElement ? _nextElement.getAttribute(ATTRIBUTE_DATA_ID) : null,
    });
  });
  return result;
}

// on click tab or checkbox

function onToggleCard({
  dataId = null,
  cardsList = [],
  cardsMap,
  cardsContainer = null,
  activeTab = null,
  tabs = [],
  initTab = null,
  callbackWhenMove = () => {},
}: IParamOnToggleCard) {
  const firstCard = cardsContainer?.firstElementChild;
  const firstCardId = firstCard?.getAttribute(ATTRIBUTE_DATA_ID);
  const activeCard = cardsList.find(
    (item) => item.getAttribute(ATTRIBUTE_DATA_ID) === dataId,
  );
  const activeCardId = activeCard?.getAttribute(ATTRIBUTE_DATA_ID);
  const cardsMapByFirstCard = cardsMap.find(
    (item) => item.value === firstCardId,
  );
  const isFirstCardDefault = cardsMapByFirstCard?.prev === null;
  const isClickCardAgain = firstCardId === activeCardId;

  // сброс состояния до дефолтного
  if (firstCard && !isFirstCardDefault) {
    // если элемент не первый по дефолту, то перемещаем его туда, где был при ините
    const _nextElem = cardsList.find(
      (elem) =>
        elem.getAttribute(ATTRIBUTE_DATA_ID) === cardsMapByFirstCard?.next,
    );
    // помещаем элемент до следующего, если следующего нет - в конец родителя
    if (_nextElem) {
      cardsContainer?.insertBefore(firstCard, _nextElem);
    } else {
      cardsContainer?.appendChild(firstCard);
    }
    highlightTab(initTab, tabs);
  }

  // если это не повторный клик по табу, то перемещаем карточку в начало
  if (activeCard && activeCardId && !isClickCardAgain) {
    cardsContainer?.insertBefore(activeCard, cardsContainer.firstElementChild);
    highlightTab(activeTab, tabs);
    callbackWhenMove(activeCardId);
  }
}

// inits
function splitTabsMobile({
  tabsWrapper = null,
  tabsArray = [],
  countVisibleTabs = 2,
}: IParamsSplitTabsMobile): ISplitTabsMobile {
  const hiddingTabs: HTMLElement[] = [];
  const visibleTabs: HTMLElement[] = [];

  tabsArray.forEach((item, index) => {
    if (index > countVisibleTabs - 1) {
      let deletedChild = tabsWrapper?.removeChild(item);
      if (deletedChild) {
        hiddingTabs.push(deletedChild);
      }
    } else {
      visibleTabs.push(item);
    }
  });

  return { hiddingTabs, visibleTabs };
}

interface IParamsInitMenuCheckboxesMobile {
  hiddingTabs: HTMLElement[];
  visibleTabs: HTMLElement[];
  paramsOnToggleCards: IParamOnToggleCard;
  checkboxesMenuWrapper: NullableHtmlElement;
}

function initMenuCheckboxesMobile({
  hiddingTabs = [],
  visibleTabs = [],
  paramsOnToggleCards,
  checkboxesMenuWrapper = null,
}: IParamsInitMenuCheckboxesMobile) {
  const wrapperCheckboxList: NullableHtmlElement | undefined =
    checkboxesMenuWrapper?.querySelector(
      ".js-servicesListBlock__checkboxesList",
    );

  if (checkboxesMenuWrapper) {
    const checkboxes: NodeListOf<HTMLElement> =
      checkboxesMenuWrapper.querySelectorAll(".js-servicesListBlock__checkbox");
    const checkboxesArr: HTMLElement[] = checkboxes
      ? Array.from(checkboxes)
      : [];
    const dataIdsHiddingTabs: string[] = hiddingTabs.map((item) => {
      return item.getAttribute(ATTRIBUTE_DATA_ID) ?? "";
    });

    checkboxesArr.forEach((item) => {
      const nativeInput: NullableHtmlInput = item.querySelector(
        ".js-servicesListBlock__nativeCheckbox",
      );

      if (nativeInput) {
        let dataId = nativeInput.getAttribute(ATTRIBUTE_DATA_ID);

        if (dataId && !dataIdsHiddingTabs.includes(dataId)) {
          wrapperCheckboxList?.removeChild(item);
        } else {
          nativeInput.addEventListener(EDomEvent.INPUT, (e: Event) => {
            nativeInput.checked = (<HTMLInputElement>e.target).checked;
            onToggleCard({
              ...paramsOnToggleCards,
              dataId,
            });

            if (nativeInput.checked) {
              visibleTabs.forEach((tab) => {
                unhighlightTab(tab);
              });
            }
            resetAllCheckboxes(checkboxesArr, nativeInput);
          });
        }
      }
    });
  }
}

function initTabs(
  tabsArray: HTMLElement[],
  cardsContainer: NullableHtmlElement,
  cards: HTMLElement[],
  callbackWhenMove: (movedCardDataId: string) => void,
) {
  const firstCard = cardsContainer?.firstElementChild;
  const firstCardId = firstCard?.getAttribute(ATTRIBUTE_DATA_ID);
  const tabByFirstCard = tabsArray.find(
    (tab) => tab.getAttribute(ATTRIBUTE_DATA_ID) === firstCardId,
  );

  if (tabByFirstCard) {
    highlightTab(tabByFirstCard, tabsArray);
  }

  let _cardsMap: TCardsMap = getCardsMap(cards);

  tabsArray.forEach((tab) => {
    tab.addEventListener(EDomEvent.CLICK, () => {
      onToggleCard({
        dataId: tab.getAttribute(ATTRIBUTE_DATA_ID),
        cardsList: cards,
        cardsMap: _cardsMap,
        cardsContainer: cardsContainer,
        activeTab: tab,
        tabs: tabsArray,
        initTab: tabByFirstCard ?? null,
        callbackWhenMove: callbackWhenMove,
      });
    });
  });
}

export function initServicesListBlock() {
  const tabletMobileBetweenBreakpoint = 565;
  let isLaptop =
    window.innerWidth <= 768 &&
    window.innerWidth > tabletMobileBetweenBreakpoint;
  let isMobile = window.innerWidth <= tabletMobileBetweenBreakpoint;

  const cardsContainer: NullableHtmlElement = document.querySelector(
    ".js-servicesListBlock__list",
  );

  const cards: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-servicesListBlock__serviceCard",
  );

  const _cardsArray: HTMLElement[] = Array.from(cards);

  const toggleButton: NullableHtmlElement = document.getElementById(
    "js-servicesListBlock__buttonShow",
  );

  const tabsWrapper: NullableHtmlElement = document.querySelector(
    ".js-servicesListBlock__tabs",
  );
  const tabs: NodeListOf<HTMLElement> | undefined =
    tabsWrapper?.querySelectorAll(".js-tabs__tab");
  const _tabsArray = tabs ? Array.from(tabs) : [];
  const firstCard = cardsContainer?.firstElementChild;
  const firstCardId = firstCard?.getAttribute(ATTRIBUTE_DATA_ID);
  const tabByFirstCard = _tabsArray.find(
    (tab) => tab.getAttribute(ATTRIBUTE_DATA_ID) === firstCardId,
  );

  const checkboxesMenuWrapper: NullableHtmlElement = document.querySelector(
    ".js-servicesListBlock__checkboxesMenu",
  );
  const checkboxes: NodeListOf<HTMLElement> | undefined =
    checkboxesMenuWrapper?.querySelectorAll(".js-servicesListBlock__checkbox");
  const checkboxesArr: HTMLElement[] = checkboxes ? Array.from(checkboxes) : [];

  const buttonListMore: NullableHtmlElement = document.querySelector(
    ".js-servicesListBlock__checkboxesMenu",
  );

  if (buttonListMore) {
    changeButtonListTitle(buttonListMore, BUTTON_MORE_TITLE);
  }

  const showAllCards = () => {
    if (toggleButton?.style.display !== EStyleDisplay.NONE) {
      _cardsArray.forEach((item) => {
        showElement(item, EStyleDisplay.FLEX);
      });
      hideElement(toggleButton);
    }
  };

  const _cardsMap: TCardsMap = getCardsMap(Array.from(cards));

  const callbackMoveCard = () => {
    resetAllCheckboxes(checkboxesArr);
    showAllCards();
  };
  initTabs(_tabsArray, cardsContainer, _cardsArray, callbackMoveCard);

  if (isLaptop || isMobile) {
    hideCards(_cardsArray, VISIBLE_COUNT_CARD_ADAPTIVE);
    toggleButton?.addEventListener(EDomEvent.CLICK, showAllCards);
  }

  if (isMobile) {
    const _splitTabs = splitTabsMobile({
      tabsWrapper,
      tabsArray: _tabsArray,
      countVisibleTabs: 2,
    });
    if (cardsContainer && tabByFirstCard) {
      const _paramsForToggleCards = {
        dataId: null,
        cardsList: _cardsArray,
        cardsMap: _cardsMap,
        cardsContainer: cardsContainer,
        activeTab: null,
        tabs: _tabsArray,
        initTab: tabByFirstCard,
        callbackWhenMove: showAllCards,
      };

      initMenuCheckboxesMobile({
        hiddingTabs: _splitTabs.hiddingTabs,
        visibleTabs: _splitTabs.visibleTabs,
        paramsOnToggleCards: _paramsForToggleCards,
        checkboxesMenuWrapper: checkboxesMenuWrapper,
      });
    }
  }
}
