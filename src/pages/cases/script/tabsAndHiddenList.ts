import {
  NullableHtmlElement,
  NullableHtmlInput,
  NullableString,
} from "../../../types";
import { EDomEvent } from "../../../enums";
import { changeButtonListTitle } from "../../../components/ButtonList/buttonList";
import { BUTTON_MORE_TITLE } from "../../../constants/translatedText";

interface IParamOnToggleCard {
  activeTab: NullableHtmlElement | HTMLInputElement;
  tabs: HTMLElement[];
  initTab: NullableHtmlElement;
  callbackOnToggle?: (activeTab: HTMLElement) => void;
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
const TAB_ACTIVE_CLASS = "tabs__tab_active";

// Переменные списка табов всей страницы
const tabsWrapper: NullableHtmlElement =
  document.querySelector(".js-cases__tabs");
const tabs: NodeListOf<HTMLElement> | undefined =
  tabsWrapper?.querySelectorAll(".js-tabs__tab");
const _tabsArray = tabs ? Array.from(tabs) : [];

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

function resetAllCheckboxes(
  checkboxesArr: HTMLElement[],
  expectInput?: HTMLInputElement,
) {
  checkboxesArr?.forEach((item) => {
    const nativeInput: NullableHtmlInput = item.querySelector(
      ".js-cases__nativeCheckbox",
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

// on click tab or checkbox

function onToggleElement({
  activeTab = null, //Таб, на который щёлкнули
  tabs = [],
  initTab = null, //Таб в самом начале. В Кейсах это таб с data-id="cases"
  callbackOnToggle = () => {},
}: IParamOnToggleCard) {
  const toggleCheckboxesMenuWrapper: NullableHtmlElement =
    document.querySelector(".js-cases__checkboxesMenu");

  const toggleWrapperCheckboxList: NullableHtmlElement | undefined =
    toggleCheckboxesMenuWrapper?.querySelector(".js-cases__checkboxesList");

  const toggleCheckboxes: NodeListOf<HTMLElement> | undefined =
    toggleWrapperCheckboxList?.querySelectorAll(".js-cases__checkbox");

  const toggleCheckboxesArr: HTMLElement[] = toggleCheckboxes
    ? Array.from(toggleCheckboxes)
    : [];

  // Является ли активированный элемент чекбоксом
  const isActiveTabCheckbox = activeTab?.classList.contains(
    "js-cases__nativeCheckbox",
  );
  // Является ли активированный элемент табом
  const isActiveTabATab = activeTab?.classList.contains("js-tabs__tab");
  // Является ли активированный элемент первым табом
  const isActiveTabInit =
    activeTab?.getAttribute(ATTRIBUTE_DATA_ID) === "cases";

  // Если активный таб - первый таб
  if (isActiveTabInit) {
    highlightTab(initTab, tabs);
    resetAllCheckboxes(toggleCheckboxesArr);
    if (initTab) {
      callbackOnToggle(initTab);
    }
  }

  // Если активный таб - это не первый таб
  if (isActiveTabATab && !isActiveTabInit) {
    highlightTab(activeTab, tabs);
    resetAllCheckboxes(toggleCheckboxesArr);
    if (activeTab) {
      callbackOnToggle(activeTab);
    }
  }

  // Если активный таб - чекбокс
  if (
    isActiveTabCheckbox &&
    !isActiveTabInit &&
    !isActiveTabATab &&
    activeTab instanceof HTMLInputElement
  ) {
    if (!activeTab?.checked && initTab) {
      highlightTab(initTab, tabs);
      callbackOnToggle(initTab);
    } else {
      let activeCheckboxAsTab = tabs.find(
        (tab) =>
          tab.getAttribute(ATTRIBUTE_DATA_ID) ===
          activeTab?.getAttribute(ATTRIBUTE_DATA_ID),
      );

      if (activeCheckboxAsTab) {
        callbackOnToggle(activeCheckboxAsTab);
      }
    }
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
    checkboxesMenuWrapper?.querySelector(".js-cases__checkboxesList");

  if (checkboxesMenuWrapper) {
    const checkboxes: NodeListOf<HTMLElement> =
      checkboxesMenuWrapper.querySelectorAll(".js-cases__checkbox");
    const checkboxesArr: HTMLElement[] = checkboxes
      ? Array.from(checkboxes)
      : [];
    const dataIdsHiddingTabs: string[] = hiddingTabs.map((item) => {
      return item.getAttribute(ATTRIBUTE_DATA_ID) ?? "";
    });

    checkboxesArr.forEach((item) => {
      const nativeInput: NullableHtmlInput = item.querySelector(
        ".js-cases__nativeCheckbox",
      );

      if (nativeInput) {
        let dataId = nativeInput.getAttribute(ATTRIBUTE_DATA_ID);

        if (dataId && !dataIdsHiddingTabs.includes(dataId)) {
          wrapperCheckboxList?.removeChild(item);
        } else {
          nativeInput.addEventListener(EDomEvent.INPUT, (e: Event) => {
            nativeInput.checked = (<HTMLInputElement>e.target).checked;
            onToggleElement({
              ...paramsOnToggleCards,
              activeTab: nativeInput,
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

interface IParamsInitTabs {
  tabsArray: HTMLElement[];
  currentDataId: NullableString;

  onClickTabCallback(tab: HTMLElement): void;
}

function initTabs({
  tabsArray,
  onClickTabCallback,
  currentDataId = "cases",
}: IParamsInitTabs) {
  const firstTab = tabsArray.find(
    (tab) => tab.getAttribute(ATTRIBUTE_DATA_ID) === "cases",
  );

  const chosenTab = tabsArray.find(
    (tab) => tab.getAttribute(ATTRIBUTE_DATA_ID) === currentDataId,
  );

  if (currentDataId && chosenTab) {
    highlightTab(chosenTab, tabsArray);
  }

  tabsArray.forEach((tab) => {
    tab.addEventListener(EDomEvent.CLICK, () => {
      onToggleElement({
        activeTab: tab,
        tabs: tabsArray,
        initTab: firstTab ?? null,
        callbackOnToggle: onClickTabCallback,
      });
    });
  });
}

interface IParamsInitCasesListBlock {
  onClickTabCallback(tab: HTMLElement): void;

  currentDataId: NullableString;
}

export function initCasesListBlock({
  onClickTabCallback,
  currentDataId,
}: IParamsInitCasesListBlock) {
  const tabletMobileBetweenBreakpoint = 565;
  let isMobile = window.innerWidth <= tabletMobileBetweenBreakpoint;

  const isFirstTab = _tabsArray.find(
    (tab) => tab.getAttribute(ATTRIBUTE_DATA_ID) === "cases",
  );

  const checkboxesMenuWrapper: NullableHtmlElement = document.querySelector(
    ".js-cases__checkboxesMenu",
  );

  const buttonListMore: NullableHtmlElement = document.querySelector(
    ".js-cases__checkboxesMenu",
  );

  if (buttonListMore) {
    changeButtonListTitle(buttonListMore, BUTTON_MORE_TITLE);
  }

  initTabs({
    tabsArray: _tabsArray,
    onClickTabCallback: onClickTabCallback,
    currentDataId: currentDataId,
  });
  if (isMobile) {
    const _splitTabs = splitTabsMobile({
      tabsWrapper,
      tabsArray: _tabsArray,
      countVisibleTabs: 2,
    });
    if (isFirstTab) {
      const _paramsForToggleCards = {
        activeTab: null,
        tabs: _tabsArray,
        initTab: isFirstTab,
        callbackOnToggle: onClickTabCallback,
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
