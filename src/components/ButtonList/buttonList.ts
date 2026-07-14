import { initClickOutside } from "../../helpers/clickOutSide";
import { hideElement, showElement, toggleShow } from "../../helpers/toggleShow";

import { EDomEvent } from "../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../types";

export function changeButtonListTitle(instance: HTMLElement, title: string) {
  const titleElem: NullableHtmlElement = instance.querySelector(
    ".js-buttonList__title",
  );
  if (titleElem) {
    titleElem.innerText = title;
  }
}

interface IParamsToggleShowCross {
  buttonWithMenu: HTMLElement;
  isVisible: boolean;
}

export function toggleShowCrossForButtonList({
  buttonWithMenu,
  isVisible,
}: IParamsToggleShowCross) {
  const buttonCross: NullableHtmlButton =
    buttonWithMenu.querySelector(".buttonList__cross");

  if (buttonCross) {
    isVisible ? showElement(buttonCross) : hideElement(buttonCross);
    isVisible
      ? buttonCross.classList.add("buttonList__cross_visible")
      : buttonCross.classList.remove("buttonList__cross_visible");
  }
}

export function initOnClickCrossForButtonList(
  buttonWithMenu: HTMLElement,
  callback: () => void,
) {
  const buttonCross: NullableHtmlButton =
    buttonWithMenu.querySelector(".buttonList__cross");

  if (buttonCross) {
    buttonCross.addEventListener(EDomEvent.CLICK, callback);
  }
}

export function initButtonList() {
  const buttonWithMenu: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-buttonListWrapper",
  );

  buttonWithMenu.forEach((item) => {
    const menu: NullableHtmlElement = item?.querySelector(
      ".js-buttonList__list",
    );
    const button: NullableHtmlElement = item.querySelector(".js-buttonList");

    menu?.addEventListener(EDomEvent.CLICK, (e) => e.stopPropagation());

    button?.addEventListener(EDomEvent.CLICK, (e) => {
      e.stopPropagation();
      e.preventDefault();
      toggleShow(menu);
    });

    initClickOutside({
      element: menu,
      callbackOutside: () => {
        hideElement(menu);
      },
    });
  });
}
