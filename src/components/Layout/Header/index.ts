import {
  hideElement,
  showElement,
  toggleShow,
} from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";

import { NullableHtmlButton, NullableHtmlElement } from "../../../types";
import {
  getScreenWidth,
  mediaOrientationPortrait,
  setChangeOrientationCallback,
} from "../../../helpers/initPageScale";
import { disableScroll, enableScroll } from "../../../helpers/disableScroll";

const menu: NullableHtmlElement = document.querySelector(".js-header__menu");
const header: NullableHtmlElement = document.querySelector(".js-header");
const menuNavigation: NullableHtmlElement = document.querySelector(
  ".js-header__navigation",
);
const menuButton: NullableHtmlElement = document.querySelector(
  ".js-header__burgerButton",
);
const menuSearchButton: NullableHtmlElement = document.querySelector(
  ".js-header__searchButton",
);
const menuCloseButton: NullableHtmlElement = document.querySelector(
  ".js-header__closeMenuButton",
);
const menuSearchInput: NullableHtmlElement = document.querySelector(
  ".js-header__searchInputMenuWrapper",
);
const menuControls: NullableHtmlElement = document.querySelector(
  ".js-header__controls",
);
const menuLogo: NullableHtmlElement =
  document.querySelector(".js-header__logo");
const menuSelect: NullableHtmlElement = document.querySelector(
  ".js-header__selectLang",
);
const overlay = document.querySelector(".js-header__overlay");

interface IMenuButton {
  haveListener: boolean;
}

interface IGlobalStateHeader {
  menuButtonDesktop: IMenuButton;
  menuButtonAdaptive: IMenuButton;
  menuIsOpen: boolean;
}

interface IRelatedElement {
  id: string;
  menuItem: NullableHtmlElement;
  submenuWrapper: NullableHtmlElement;
}

interface IParamsToggleSubmenu {
  id: string;
  relatedElements: IRelatedElement[];
  isShow: boolean;
  mainMenu: NullableHtmlElement;
}

interface IParamsToggleMenu {
  menuButtonBurgerIcon: NullableHtmlElement;
  menuButtonCloseIcon: NullableHtmlElement;
  callbackHide?: Function;
}

let globalStateHeader: IGlobalStateHeader = {
  menuButtonDesktop: {
    haveListener: false,
  },
  menuButtonAdaptive: {
    haveListener: false,
  },
  menuIsOpen: false,
};

function setGlobalStateHeader(value: Partial<IGlobalStateHeader>) {
  globalStateHeader = { ...globalStateHeader, ...value };
}

const toggleMenu = ({
  menuButtonBurgerIcon,
  menuButtonCloseIcon,
  callbackHide,
}: IParamsToggleMenu) => {
  const header = document.querySelector(".js-header") as NullableHtmlElement;

  if (
    menu?.style.display !== EStyleDisplay.FLEX &&
    menuButtonBurgerIcon &&
    menuButtonCloseIcon
  ) {
    menuButtonBurgerIcon.style.display = EStyleDisplay.NONE;
    menuButtonCloseIcon.style.display = EStyleDisplay.BLOCK;
    if (callbackHide) {
      callbackHide();
    }
    setGlobalStateHeader({ menuIsOpen: true });
    header?.classList.add("header_search");
    header?.classList.add("header_active");
    menuNavigation?.classList.add("header__navigation_active");
    menuButton?.classList.add("header__burgerButton_active");
    menuSearchButton?.classList.add("header__searchButton_active");
    menuCloseButton?.classList.add("header__closeMenuButton_active");
    menuSearchInput?.classList.add("header__searchInputMenuWrapper_active");
    menuControls?.classList.add("header__controls_active");
    menuLogo?.classList.add("header__logo_active");
    menuSelect?.classList.add("header__select_active");
    overlay?.classList.add("is-active");

    disableScroll();
    document.addEventListener("mousedown", handleClickOutsideMenu);
  } else {
    menuButtonBurgerIcon &&
      (menuButtonBurgerIcon.style.display = EStyleDisplay.BLOCK);
    menuButtonCloseIcon &&
      (menuButtonCloseIcon.style.display = EStyleDisplay.NONE);
    setGlobalStateHeader({ menuIsOpen: false });
    header?.classList.remove("header_search");
    menuNavigation?.classList.remove("header__navigation_active");
    menuButton?.classList.remove("header__burgerButton_active");
    menuSearchButton?.classList.remove("header__searchButton_active");
    menuCloseButton?.classList.remove("header__closeMenuButton_active");
    menuSearchInput?.classList.remove("header__searchInputMenuWrapper_active");
    header?.classList.remove("header_active");
    menuControls?.classList.remove("header__controls_active");
    menuLogo?.classList.remove("header__logo_active");
    menuSelect?.classList.remove("header__select_active");
    overlay?.classList.remove("is-active");

    enableScroll();
    document.removeEventListener("mousedown", handleClickOutsideMenu);
  }

  toggleShow(menu, EStyleDisplay.FLEX);
};

function getRelatedElements(
  menuListItems: HTMLElement[],
  submenuWrappers: HTMLElement[],
): IRelatedElement[] {
  const result: IRelatedElement[] = [];
  menuListItems.forEach((item) => {
    const submenuForMenuItem = submenuWrappers.find(
      (section) => section.id === item.id,
    );

    result.push({
      id: item.id,
      menuItem: item,
      submenuWrapper: submenuForMenuItem ?? null,
    });
  });

  return result;
}

function toggleSubmenu({
  id,
  relatedElements,
  isShow,
  mainMenu,
}: IParamsToggleSubmenu) {
  const submenu = relatedElements.find((item) => item.id === id);

  if (submenu) {
    if (isShow) {
      showElement(submenu.submenuWrapper);
      hideElement(mainMenu);
      return;
    }

    showElement(mainMenu, EStyleDisplay.FLEX);
    hideElement(submenu.submenuWrapper);
  }
}

function initIconMenuButton(
  menuButtonBurgerIcon: NullableHtmlElement,
  menuButtonCloseIcon: NullableHtmlElement,
) {
  if (menuButtonBurgerIcon && menuButtonCloseIcon) {
    menuButtonBurgerIcon.style.display = globalStateHeader.menuIsOpen
      ? EStyleDisplay.NONE
      : EStyleDisplay.BLOCK;
    menuButtonCloseIcon.style.display = globalStateHeader.menuIsOpen
      ? EStyleDisplay.BLOCK
      : EStyleDisplay.NONE;
  }
}

// ----- INITS -----------------------

function _initMenuDesktop() {
  const menuButton: NullableHtmlButton = document.querySelector(
    ".js-header__burgerButton",
  );

  const menuButtonBurgerIcon: NullableHtmlElement =
    document.querySelector<HTMLElement>(
      ".js-header__burgerButton span span svg:first-of-type",
    );
  const menuButtonCloseIcon: NullableHtmlElement =
    document.querySelector<HTMLElement>(
      ".js-header__burgerButton span span svg:last-of-type",
    );

  initIconMenuButton(menuButtonBurgerIcon, menuButtonCloseIcon);

  if (!globalStateHeader.menuButtonDesktop.haveListener) {
    menuButton?.addEventListener(EDomEvent.CLICK, () =>
      toggleMenu({ menuButtonBurgerIcon, menuButtonCloseIcon }),
    );
    menuCloseButton?.addEventListener(EDomEvent.CLICK, () =>
      toggleMenu({ menuButtonBurgerIcon, menuButtonCloseIcon }),
    );
    setGlobalStateHeader({ menuButtonDesktop: { haveListener: true } });
  }
}

function _initMenuLaptopOrMobile() {
  // функционал для адаптива
  const menuButton: NullableHtmlButton = document.querySelector(
    ".js-header__headerAdaptiveButton",
  );

  const menuButtonBurgerIcon = document.querySelector<HTMLElement>(
    ".js-header__headerAdaptiveButton span span svg:first-of-type",
  );
  const menuButtonCloseIcon = document.querySelector<HTMLElement>(
    ".js-header__headerAdaptiveButton span span svg:last-of-type",
  );

  initIconMenuButton(menuButtonBurgerIcon, menuButtonCloseIcon);

  if (!globalStateHeader.menuButtonAdaptive.haveListener) {
    menuButton?.addEventListener(EDomEvent.CLICK, () =>
      toggleMenu({
        menuButtonBurgerIcon,
        menuButtonCloseIcon,
        callbackHide: resetMenu,
      }),
    );
    menuCloseButton?.addEventListener(EDomEvent.CLICK, () =>
      toggleMenu({
        menuButtonBurgerIcon,
        menuButtonCloseIcon,
        callbackHide: resetMenu,
      }),
    );
    setGlobalStateHeader({ menuButtonAdaptive: { haveListener: true } });
  }

  const menuMain: NullableHtmlElement = document.querySelector(
    ".js-menu__menuAdaptiveMain",
  );

  const mainMenuItems: NodeListOf<HTMLButtonElement> =
    document.querySelectorAll(".js-menu__menuAdaptiveButtonArrow");

  const submenuWrappers: NodeListOf<HTMLButtonElement> =
    document.querySelectorAll(".js-menu__menuAdaptiveSubmenu");

  const breadcrumbsMenuMainItems = document.querySelectorAll(
    ".js-menu__breadcrumbMenu",
  );

  const relatedElements: IRelatedElement[] = getRelatedElements(
    Array.from(mainMenuItems),
    Array.from(submenuWrappers),
  );

  const resetMenu = () => {
    showElement(menuMain, EStyleDisplay.FLEX);
    relatedElements.forEach((item) => hideElement(item.submenuWrapper));
  };

  Array.from(mainMenuItems)?.forEach((item) => {
    item.addEventListener(EDomEvent.CLICK, () =>
      toggleSubmenu({
        id: item.id,
        relatedElements: relatedElements,
        mainMenu: menuMain,
        isShow: true,
      }),
    );
  });

  Array.from(breadcrumbsMenuMainItems)?.forEach((item) => {
    item.addEventListener(EDomEvent.CLICK, () =>
      toggleSubmenu({
        id: item.id,
        relatedElements: relatedElements,
        mainMenu: menuMain,
        isShow: false,
      }),
    );
  });
}

type TMoveDownMenu = (headerHeight: number, offsetTopPx: number) => void;
interface IResultInitMenu {
  moveDownMenu: TMoveDownMenu;
}

function getMenuIcons() {
  const isLaptopOrMobile =
    getScreenWidth(mediaOrientationPortrait.matches) <= 768;

  let menuButtonBurgerIcon: NullableHtmlElement;
  let menuButtonCloseIcon: NullableHtmlElement;

  if (isLaptopOrMobile) {
    menuButtonBurgerIcon = document.querySelector<HTMLElement>(
      ".js-header__headerAdaptiveButton span span svg:first-of-type",
    );
    menuButtonCloseIcon = document.querySelector<HTMLElement>(
      ".js-header__headerAdaptiveButton span span svg:last-of-type",
    );
  } else {
    menuButtonBurgerIcon = document.querySelector<HTMLElement>(
      ".js-header__burgerButton span span svg:first-of-type",
    );
    menuButtonCloseIcon = document.querySelector<HTMLElement>(
      ".js-header__burgerButton span span svg:last-of-type",
    );
  }

  return { menuButtonBurgerIcon, menuButtonCloseIcon };
}

export function initMenu(): IResultInitMenu {
  const isPortrait = mediaOrientationPortrait.matches;
  const isLaptopOrMobile = getScreenWidth(isPortrait) <= 768;

  if (isLaptopOrMobile) {
    _initMenuLaptopOrMobile();
  } else {
    _initMenuDesktop();
  }

  const moveDownMenu = (headerHeight: number, offsetTopPx: number) => {
    if (menu) {
      menu.style.top = `${headerHeight + offsetTopPx}px`;
    }
  };

  return { moveDownMenu };
}

setChangeOrientationCallback(initMenu);

function handleClickOutsideMenu(event: MouseEvent) {
  if (!globalStateHeader.menuIsOpen) return;

  const target = event.target as Node;
  const safeElements = [
    menu,
    menuButton,
    menuSearchInput,
    menuControls,
    menuLogo,
    header,
  ];

  for (const el of safeElements) {
    if (el && el.contains(target)) {
      return;
    }
  }

  const { menuButtonBurgerIcon, menuButtonCloseIcon } = getMenuIcons();

  toggleMenu({ menuButtonBurgerIcon, menuButtonCloseIcon });
}

overlay?.addEventListener("click", () => {
  const { menuButtonBurgerIcon, menuButtonCloseIcon } = getMenuIcons();
  if (globalStateHeader.menuIsOpen) {
    toggleMenu({ menuButtonBurgerIcon, menuButtonCloseIcon });
  }
});
