import {
  _initOptions,
  _initSelect,
  onClickSelect,
  setDefaultValue,
  togglePaintOption,
} from "../../helpers/select";

import { EDomEvent } from "../../enums";

import { NullableHtmlElement } from "../../types";

export function initMenuSelectLang() {
  const menuSelectLang: NullableHtmlElement = document.querySelector(
    ".js-header__selectLang",
  );

  if (menuSelectLang) {
    const _optionsWrapper: HTMLElement | null = menuSelectLang.querySelector(
      ".js-menuSelect__optionsWrapper",
    );

    const _options: HTMLElement[] = Array.from(
      _optionsWrapper?.querySelectorAll(".js-menuSelect__option") ?? [],
    );

    const _optionsLinks: HTMLElement[] = Array.from(
      _optionsWrapper?.querySelectorAll(".js-menuSelect__link") ?? [],
    );

    const inputElement: HTMLInputElement | null = menuSelectLang.querySelector(
      ".js-menuSelect__input",
    );

    const buttonWithIcon: HTMLButtonElement | null =
      menuSelectLang.querySelector(".js-menuSelect__iconButton");

    const callbackToggleMenu = (isShowMenu: boolean) => {
      if (isShowMenu) {
        menuSelectLang.classList.add("menuSelect_showMenu");
      } else {
        menuSelectLang.classList.remove("menuSelect_showMenu");
      }
    };

    menuSelectLang.addEventListener(EDomEvent.CLICK, () => {
      onClickSelect(_optionsWrapper, buttonWithIcon, callbackToggleMenu);
    });

    const _innerInputText =
      _optionsLinks[0]?.innerText || _options[0].innerText || "";
    setDefaultValue(_options[0], _innerInputText, inputElement);
    togglePaintOption(_options[0], true);
  }
}
