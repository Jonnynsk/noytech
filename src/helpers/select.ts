import { NullableHtmlInput, NullableHtmlButton } from "./../types/index";
import { checkIsHtmlElement } from "./checkTypes";
import { rotate } from "./rotate";
import { setListener } from "./setListeners";
import { toggleShow, hideElement } from "./toggleShow";

import { ARROW_DOWN_DEG, ARROW_UP_DEG } from "../constants";

import { EStyleDisplay } from "../enums";

import { TCallback } from "../types";

export function onClickSelect(
  optionsWrapper: HTMLElement | null,
  arrowbutton: NullableHtmlButton,
  callbackToggleMenu?: (isShowMenu: boolean) => void,
) {
  // если открыли через focus, пропускаем первый click, чтобы не случился двойной toggle
  if (optionsWrapper?.dataset.openedByFocus) {
    delete optionsWrapper.dataset.openedByFocus;
    return;
  }
  // Если инпут disabled, блокируем открытие
  const inputEl =
    optionsWrapper?.parentElement?.querySelector<HTMLInputElement>(
      ".js-custom-select__input",
    );

  if (inputEl?.disabled) {
    return;
  }

  if (optionsWrapper) {
    toggleShow(optionsWrapper);
  }

  let isOpenMenu = optionsWrapper?.style.display === EStyleDisplay.BLOCK;

  if (arrowbutton) {
    rotate(arrowbutton, isOpenMenu ? ARROW_UP_DEG : ARROW_DOWN_DEG);
  }

  if (callbackToggleMenu) {
    callbackToggleMenu(isOpenMenu);
  }
}

export function onClickOption(
  e: MouseEvent | Event,
  selectInput: NullableHtmlInput,
  options: HTMLElement[],
) {
  if (selectInput && checkIsHtmlElement(e.target)) {
    selectInput.value = e.target.innerText;
    selectInput.dataset.value = e.target.dataset.value;
    paintOptions(options, selectInput);
  }
}

export function setDefaultValue(
  option: HTMLElement,
  innerText: string,
  input: NullableHtmlInput,
) {
  if (option && input && option.dataset.value) {
    input.value = innerText;
    input.dataset.value = option.dataset.value;
  }
}

export function _initSelect(select: HTMLElement, onClick: TCallback) {
  setListener({
    elem: select,
    userEvent: "click",
    callback: onClick,
  });
}

export function _initOptions(
  options: HTMLElement[],
  inputElement: NullableHtmlInput,
) {
  if (options.length && inputElement) {
    options.forEach((option) => {
      setListener({
        elem: option,
        userEvent: "click",
        callback: (e) => onClickOption(e, inputElement, options),
      });
    });
  }
}

export function paintOptions(
  options: HTMLElement[],
  inputElement: NullableHtmlInput,
) {
  options.forEach((option) => {
    if (option.dataset.value === inputElement?.dataset.value) {
      option.classList.add("select__option_active");
    } else {
      option.classList.remove("select__option_active");
    }
  });
}

export function togglePaintOption(option: HTMLElement, isPaint: boolean) {
  if (isPaint) {
    option.classList.add("select__option_active");
  } else {
    option.classList.remove("select__option_active");
  }
}

export function filterOptionsInWrapper(
  optionsWrapper: HTMLElement | null,
  searchValue: string,
) {
  if (!optionsWrapper) return;

  const normalized = searchValue.trim().toLowerCase();
  const options: HTMLElement[] = Array.from(
    optionsWrapper.querySelectorAll<HTMLElement>(".js-custom-select__option"),
  );

  options.forEach((opt) => {
    const label = opt.innerText.toLowerCase();
    const isMatch = normalized === "" || label.includes(normalized);
    opt.style.display = isMatch ? "" : EStyleDisplay.NONE;
  });
}

export function openOptionsWrapper(
  optionsWrapper: HTMLElement | null,
  arrowbutton: NullableHtmlButton,
) {
  if (!optionsWrapper) return;
  // показать меню, если оно скрыто
  if (optionsWrapper.style.display !== EStyleDisplay.BLOCK) {
    toggleShow(optionsWrapper);
  }
  if (arrowbutton) {
    rotate(arrowbutton, ARROW_UP_DEG);
  }
}

export function closeOptionsWrapper(
  optionsWrapper: HTMLElement | null,
  arrowbutton: NullableHtmlButton,
) {
  if (!optionsWrapper) return;
  hideElement(optionsWrapper);
  if (arrowbutton) {
    rotate(arrowbutton, ARROW_DOWN_DEG);
  }
}
