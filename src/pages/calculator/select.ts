import {
  _initOptions,
  _initSelect,
  onClickSelect,
  paintOptions,
  filterOptionsInWrapper,
  openOptionsWrapper,
  closeOptionsWrapper,
} from "../../helpers/select";

import { NullableHtmlElement } from "../../types";

export function addListenerSelect(select: HTMLElement) {
  const _optionsWrapper: HTMLElement | null = select.querySelector(
    ".js-custom-select__optionsWrapper",
  );

  const buttonWithIcon: HTMLButtonElement | null = select.querySelector(
    ".js-custom-select__iconButton",
  );

  _initSelect(select, () => onClickSelect(_optionsWrapper, buttonWithIcon));

  // закрытие по клику вне селекта
  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    if (!select.contains(target)) {
      closeOptionsWrapper(
        _optionsWrapper,
        select.querySelector<HTMLButtonElement>(
          ".js-custom-select__iconButton",
        ),
      );
    }
  });
}

export function addListenersSelectOptions(select: HTMLElement) {
  const _optionsWrapper: HTMLElement | null = select.querySelector(
    ".js-custom-select__optionsWrapper",
  );

  const _options: HTMLElement[] = Array.from(
    _optionsWrapper?.querySelectorAll(".js-custom-select__option") ?? [],
  );

  const inputElement: HTMLInputElement | null = select.querySelector(
    ".js-custom-select__input",
  );

  _initOptions(_options, inputElement);
  paintOptions(_options, inputElement);

  // Фильтрация по вводу
  if (inputElement) {
    inputElement.addEventListener("input", () => {
      filterOptionsInWrapper(_optionsWrapper, inputElement.value);
      openOptionsWrapper(
        _optionsWrapper,
        select.querySelector<HTMLButtonElement>(
          ".js-custom-select__iconButton",
        ),
      );
    });

    // Открывать список при фокусе
    inputElement.addEventListener("focus", () => {
      if (_optionsWrapper) {
        _optionsWrapper.dataset.openedByFocus = "1";
      }
      openOptionsWrapper(
        _optionsWrapper,
        select.querySelector<HTMLButtonElement>(
          ".js-custom-select__iconButton",
        ),
      );
    });
  }
}

export function initSelects(
  select: NullableHtmlElement | HTMLElement[] | null = null,
) {
  if (select) {
    if (Array.isArray(select)) {
      select.forEach((itemSelect) => {
        addListenerSelect(itemSelect);
        addListenersSelectOptions(itemSelect);
      });
    } else {
      addListenerSelect(select);
      addListenersSelectOptions(select);
    }
  }
}
