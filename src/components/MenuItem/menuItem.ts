import { NullableString } from "./../../types/index";

import { rotate } from "../../helpers/rotate";
import { hideElement, showElement } from "../../helpers/toggleShow";
import { addClassName, removeClassName } from "../../helpers/setClassName";

import { EDomEvent, EStyleDisplay } from "../../enums";

import { ARROW_DOWN_DEG, ARROW_UP_DEG } from "../../constants";

import { NullableHtmlElement } from "../../types";

interface IClickButtonProps {
  menuItem: NullableHtmlElement;
  menuList: NullableHtmlElement;
  icon: NullableHtmlElement;
  id: string;
  show: boolean;
}

interface IStateMenuItem {
  visibleSubmenuId: NullableString;
}

let stateMenuItem: IStateMenuItem = {
  visibleSubmenuId: null,
};

function setStateMenuItem(value: Partial<IStateMenuItem>) {
  stateMenuItem = { ...stateMenuItem, ...value };
}

const menuItems: NodeListOf<HTMLElement> =
  document.querySelectorAll(".js-menuItem");

function showMenu(
  menuList: NullableHtmlElement,
  menuItem: NullableHtmlElement,
  icon: NullableHtmlElement,
) {
  showElement(menuList, EStyleDisplay.FLEX);
  addClassName(menuItem, "menuItem_showMenu");
  rotate(icon, ARROW_UP_DEG);
}

function hideMenu(
  menuList: NullableHtmlElement,
  menuItem: NullableHtmlElement,
  icon: NullableHtmlElement,
) {
  hideElement(menuList);
  removeClassName(menuItem, "menuItem_showMenu");
  rotate(icon, ARROW_DOWN_DEG);
}

function hideAllMenu(exceptElemId: string) {
  const _items = Array.from(menuItems);

  if (_items.length) {
    _items.forEach((item) => {
      if (item.id !== exceptElemId) {
        const menu: NullableHtmlElement = item.querySelector(
          ".js-menuItem__menuWrapper",
        );
        const icon: NullableHtmlElement =
          item.querySelector(".js-menuItem__icon");

        hideMenu(menu, item, icon);
      }
    });
  }
}

function toggleShowMenu({
  menuItem = null,
  menuList = null,
  icon = null,
  id = "",
  show = false,
}: IClickButtonProps) {
  if (menuItem && menuList && icon) {
    if (show) {
      showMenu(menuList, menuItem, icon);
      hideAllMenu(id);
    } else {
      hideMenu(menuList, menuItem, icon);
    }
  }
}

interface IRelatedElement {
  id: string;
  leftItem: NullableHtmlElement;
  rightContent: NullableHtmlElement;
}

function getRelatedElements(
  leftItems: HTMLElement[],
  rightSectionDynamicContent: HTMLElement[],
): IRelatedElement[] {
  const result: IRelatedElement[] = [];
  leftItems.forEach((leftItem) => {
    const rightSectionForLeftElem = rightSectionDynamicContent.find(
      (section) => section.id === leftItem.id,
    );

    result.push({
      id: leftItem.id,
      leftItem: leftItem,
      rightContent: rightSectionForLeftElem ?? null,
    });
  });

  return result;
}

function toggleRightContent(id: string, elems: IRelatedElement[]) {
  elems.forEach((elem) => {
    if (elem.id === id) {
      showElement(elem?.rightContent);
    } else {
      hideElement(elem?.rightContent);
    }
  });
}

export function initMenuItems() {
  const _items = Array.from(menuItems);

  if (_items.length) {
    _items.forEach((item) => {
      const menu: NullableHtmlElement = item.querySelector(
        ".js-menuItem__menuWrapper",
      );
      const icon: NullableHtmlElement =
        item.querySelector(".js-menuItem__icon");

      const leftItems: NodeListOf<HTMLElement> = item.querySelectorAll(
        ".js-menuItem__menuLeftListItem",
      );
      const rightSection: NullableHtmlElement = item.querySelector(
        ".js-menuItem__menuRight",
      );
      const rightSectionDynamicContent: NodeListOf<HTMLElement> | undefined =
        rightSection?.querySelectorAll(".js-menuItem__wrapperDynamicContent");

      let relatedElements: IRelatedElement[] = [];

      if (rightSectionDynamicContent) {
        relatedElements = getRelatedElements(
          Array.from(leftItems),
          Array.from(rightSectionDynamicContent),
        );
      }

      Array.from(leftItems).forEach((item) => {
        item.addEventListener(EDomEvent.MOUSE_MOVE, () => {
          if (stateMenuItem.visibleSubmenuId !== item.id) {
            if (rightSection) {
              showElement(rightSection);
            }
            toggleRightContent(item.id, relatedElements);
            setStateMenuItem({ visibleSubmenuId: item.id });
          }
        });
      });

      item?.addEventListener(EDomEvent.MOUSE_MOVE, () => {
        toggleShowMenu({
          menuItem: item,
          menuList: menu,
          icon: icon,
          id: item.id ?? "",
          show: true,
        });
      });

      item?.addEventListener(EDomEvent.MOUSE_LEAVE, () =>
        toggleShowMenu({
          menuItem: item,
          menuList: menu,
          icon: icon,
          id: item.id ?? "",
          show: false,
        }),
      );
    });
  }
}

export function setActiveMenuItem() {
  const _items = Array.from(menuItems);
  const fullPathName = window.location.pathname.split("/");
  let actualIndex: number;

  if (fullPathName.includes("en")) {
    actualIndex = 1;
  } else {
    actualIndex = 0;
  }

  let currentPath = fullPathName[1 + actualIndex];

  _items.forEach((item) => {
    const linkElem = item.querySelector("a[href]");

    if (linkElem) {
      const link = linkElem.getAttribute("href");
      const isActive = link?.split("/")[1 + actualIndex] === currentPath;

      if (isActive) {
        addClassName(item, "menuItem_active");
      } else {
        removeClassName(item, "menuItem_active");
      }
    }
  });
}

initMenuItems();
setActiveMenuItem();
