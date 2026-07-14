import { toggleActiveTabClass } from "../../../../components/Tabs/tabs";
import { DATA_ATTR_ID } from "../../../../constants";
import { EDomEvent } from "../../../../enums";
import { hideElement, showElement } from "../../../../helpers/toggleShow";
import { paintOptions, setDefaultValue } from "../../../../helpers/select";
import {
  normalizeDecimalInput,
  normalizeWeightInput,
  validateVolumeValue,
  validateWeightValue,
  validatePlacesValue,
  normalizeIntegerInput,
  validateLengthValue,
  validateWidthHeightValue,
} from "../../../../helpers/validation/validateCalculator";

const selectFrom = document.querySelector(".js-calculatorOptions__selectFrom");
const selectTo = document.querySelector(".js-calculatorOptions__selectTo");

const radioFrom = document.querySelector(".js-calculatorOptions__radioFrom");
const radioTo = document.querySelector(".js-calculatorOptions__radioTo");

const getSelectedValue = (selectRoot: Element | null) =>
  selectRoot?.querySelector<HTMLInputElement>(".js-custom-select__input")
    ?.dataset.value ?? "";

const setDoorAndDisableTerminal = (root: Element | null) => {
  const door = root?.querySelector<HTMLInputElement>(
    'input[type="radio"][value$="door"]',
  );
  const terminal = root?.querySelector<HTMLInputElement>(
    'input[type="radio"][value$="terminal"]',
  );

  if (terminal) terminal.disabled = true;
  if (door) {
    door.disabled = false;
    if (!door.checked) {
      door.checked = true;
      door.dispatchEvent(new Event(EDomEvent.CHANGE, { bubbles: true }));
    }
  }
};

const resetTerminalDisabled = (root: Element | null) => {
  const terminals = root?.querySelectorAll<HTMLInputElement>(
    'input[type="radio"][value$="terminal"]',
  );
  terminals?.forEach((el) => (el.disabled = false));
};

// Helpers для ошибок инпутов (volume/weight)
const setInputError = (container: Element | null, message: string) => {
  const root = container as HTMLElement | null;
  root?.classList.add("input_error");
  const err = root?.querySelector<HTMLElement>(".input__errorText");
  if (err) err.textContent = message;
};

const clearInputError = (container: Element | null) => {
  const root = container as HTMLElement | null;
  root?.classList.remove("input_error");
  const err = root?.querySelector<HTMLElement>(".input__errorText");
  if (err) err.textContent = "";
};

// Текстовые лейблы для полей габаритов
const getDimensionLabel = (name: string): string => {
  switch (name) {
    case "length":
      return "Длина";
    case "width":
      return "Ширина";
    case "height":
      return "Высота";
    default:
      return "Размер";
  }
};

const buildDimensionErrorText = (label: string, msg?: string): string => {
  const m = msg || "Некорректное значение";
  if (/^(Максимум|Минимум)/i.test(m)) {
    return `${label} должна быть ${m.toLowerCase()}`;
  }
  return `${label}: ${m}`;
};

// Форматирование объёма: до 3 знаков после точки, без лишних нулей/точки
const formatVolumeValue = (num: number): string => {
  const fixed = num.toFixed(3);
  return fixed.replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1");
};

// Активен ли таб "Общие параметры"
export const isGeneralTabActive = (): boolean => {
  const generalTab = document.querySelector<HTMLElement>(
    `.js-calculatorOptions__tab[${DATA_ATTR_ID}="tabFormGeneral"]`,
  );
  return Boolean(generalTab?.classList.contains("tabs__tab_active"));
};

// Активен ли таб "Точные габариты"
export const isAccurateTabActive = (): boolean => {
  const accurateTab = document.querySelector<HTMLElement>(
    `.js-calculatorOptions__tab[${DATA_ATTR_ID}="tabFormAccurate"]`,
  );
  return Boolean(accurateTab?.classList.contains("tabs__tab_active"));
};
interface IBindingElementsData {
  tab: HTMLElement;
  form: HTMLElement;
}

const DATA_ATTR_CODE = "data-code";

interface IToggleForm {
  activeFormCode: string;
  formsByTabs: Record<string, IBindingElementsData>;
  callback?(): void;
}

function toggleForm({
  activeFormCode = "",
  formsByTabs,
  callback,
}: IToggleForm) {
  if (activeFormCode in formsByTabs) {
    for (let key in formsByTabs) {
      if (key === activeFormCode) {
        showElement(formsByTabs[key].form);
        toggleActiveTabClass(formsByTabs[key].tab, true);
      } else {
        hideElement(formsByTabs[key].form);
        toggleActiveTabClass(formsByTabs[key].tab, false);
      }
    }
  }

  if (callback) {
    callback();
  }
}

selectTo
  ?.querySelector(".js-custom-select__optionsWrapper")
  ?.addEventListener("click", () => {
    const val = getSelectedValue(selectTo);

    if (val === "moscow") {
      setDoorAndDisableTerminal(radioFrom);
      setDoorAndDisableTerminal(radioTo);
    } else {
      resetTerminalDisabled(radioFrom);
      resetTerminalDisabled(radioTo);
    }

    // Если что-то выбрали, снимаем ошибку у селекта "Куда доставить"
    if (val) {
      const selectRoot = selectTo as HTMLElement | null;
      selectRoot?.classList.remove("select_error");
      const errorEl =
        selectRoot?.querySelector<HTMLElement>(".select__errorText");
      if (errorEl) errorEl.textContent = "";
    }
  });

// Разблокировать радио, если поле "Куда доставить" вручную очищено
const inputToEl = selectTo?.querySelector<HTMLInputElement>(
  ".js-custom-select__input",
);

inputToEl?.addEventListener(EDomEvent.INPUT, () => {
  const value = inputToEl.value.trim();
  if (value === "") {
    inputToEl.dataset.value = "";
    const options = Array.from(
      selectTo?.querySelectorAll<HTMLElement>(".js-custom-select__option") ??
        [],
    );
    paintOptions(options, inputToEl);

    resetTerminalDisabled(radioFrom);
    resetTerminalDisabled(radioTo);
  } else {
    // Любой ввод снимает ошибку селекта
    const selectRoot = selectTo as HTMLElement | null;
    selectRoot?.classList.remove("select_error");
    const errorEl =
      selectRoot?.querySelector<HTMLElement>(".select__errorText");
    if (errorEl) errorEl.textContent = "";
  }
});

export function initCalculatorOptions() {
  const tabsElements: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-calculatorOptions__tab",
  );

  const formsElements: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-calculatorOptions__form",
  );

  const arrayTabsElements = Array.from(tabsElements);
  const arrayFormsElements = Array.from(formsElements);

  const formsByTabs: Record<string, IBindingElementsData> = {};

  arrayTabsElements.forEach((tabElem) => {
    const dataCodeTab = tabElem.getAttribute(DATA_ATTR_ID);

    if (dataCodeTab) {
      const formElemByDataCode = arrayFormsElements.find(
        (formElem) => formElem.getAttribute(DATA_ATTR_CODE) === dataCodeTab,
      );

      if (formElemByDataCode) {
        formsByTabs[dataCodeTab] = {
          tab: tabElem,
          form: formElemByDataCode,
        };
      }
    }

    tabElem.addEventListener(EDomEvent.CLICK, () => {
      if (dataCodeTab) {
        toggleForm({
          activeFormCode: dataCodeTab,
          formsByTabs: formsByTabs,
        });
      }
    });
  });

  const defaultActiveCode = arrayTabsElements[0]?.getAttribute(DATA_ATTR_ID);
  if (defaultActiveCode) {
    toggleForm({
      activeFormCode: defaultActiveCode,
      formsByTabs,
    });
  }

  // Дефолтное значение для selectFrom
  if (selectFrom instanceof HTMLElement) {
    const inputEl = selectFrom.querySelector<HTMLInputElement>(
      ".js-custom-select__input",
    );
    const firstOption = selectFrom.querySelector<HTMLElement>(
      ".js-custom-select__option",
    );
    const allOptions = Array.from(
      selectFrom.querySelectorAll<HTMLElement>(".js-custom-select__option"),
    );

    if (firstOption && inputEl) {
      setDefaultValue(firstOption, firstOption.innerText, inputEl);
      paintOptions(allOptions, inputEl);
    }
  }

  if (radioFrom instanceof HTMLElement) {
    const firstFrom = radioFrom.querySelector<HTMLInputElement>(
      'input[type="radio"]',
    );
    if (firstFrom && !radioFrom.querySelector('input[type="radio"]:checked')) {
      firstFrom.checked = true;
    }
  }

  if (radioTo instanceof HTMLElement) {
    const firstTo = radioTo.querySelector<HTMLInputElement>(
      'input[type="radio"]',
    );
    if (firstTo && !radioTo.querySelector('input[type="radio"]:checked')) {
      firstTo.checked = true;
    }
  }

  // AccurateDimensions: добавление/удаление блоков (макс. 999)
  const MAX_ACCURATE_DIMENSIONS = 999;
  const MIN_ACCURATE_DIMENSIONS = 1;

  const accurateForm = document.querySelector(
    ".calculatorOptions__formAccurate",
  );
  const dimensionsContainer = accurateForm?.querySelector(
    ".calculatorOptions__dimensionsInputs",
  );
  const buttonMorePlace = accurateForm?.querySelector<HTMLButtonElement>(
    ".js-calculatorOptions__morePlaceButton",
  );

  const getAccurateItems = () =>
    Array.from(
      (dimensionsContainer?.querySelectorAll(".accurateDimensions") ||
        []) as NodeListOf<HTMLElement>,
    );

  const updateCounts = () => {
    getAccurateItems().forEach((item, idx) => {
      const countEl = item.querySelector<HTMLElement>(
        ".accurateDimensions__count",
      );
      if (countEl) countEl.textContent = String(idx + 1);
    });
  };

  const updateMoreButtonState = () => {
    if (!buttonMorePlace) return;
    const total = getAccurateItems().length;
    const shouldDisable = total >= MAX_ACCURATE_DIMENSIONS;
    buttonMorePlace.disabled = shouldDisable;
  };

  const updateDeleteButtonsVisibility = () => {
    const total = getAccurateItems().length;
    getAccurateItems().forEach((item) => {
      const btn = item.querySelector<HTMLElement>(
        ".js-accurateDimensions__deleteButton",
      );
      const btnText = item.querySelector<HTMLElement>(
        ".js-accurateDimensions__deleteButtonText",
      );
      if (!btn || !btnText) return;
      if (total <= MIN_ACCURATE_DIMENSIONS) {
        btn.style.display = "none";
        btnText.style.display = "none";
      } else {
        btn.style.removeProperty("display");
        btnText.style.removeProperty("display");
      }
    });
  };

  const clearValuesAndErrors = (root: HTMLElement) => {
    // Очистка значений инпутов
    root
      .querySelectorAll<HTMLInputElement>(
        ".dimensionsInput__nativeInput, .input__nativeInput",
      )
      .forEach((input) => {
        input.value = "";
      });

    // Очистка текста ошибок
    root
      .querySelectorAll<HTMLElement>(
        ".dimensionsInput__errorText, .input__errorText",
      )
      .forEach((el) => {
        el.textContent = "";
        // Убираем id, чтобы не плодить дубли
        if (el.hasAttribute("id")) el.removeAttribute("id");
      });
  };

  const addAccurateItem = () => {
    if (!dimensionsContainer) return;
    const items = getAccurateItems();
    if (items.length >= MAX_ACCURATE_DIMENSIONS) return;

    const template = items[0];
    if (!template) return;

    const clone = template.cloneNode(true) as HTMLElement;
    clearValuesAndErrors(clone);
    dimensionsContainer.appendChild(clone);
    updateCounts();
    updateMoreButtonState();
    updateDeleteButtonsVisibility();
  };

  const removeAccurateItem = (target: HTMLElement) => {
    const item = target.closest(".accurateDimensions") as HTMLElement | null;
    if (!item || !dimensionsContainer) return;
    const total = getAccurateItems().length;
    if (total <= MIN_ACCURATE_DIMENSIONS) return;
    item.remove();
    updateCounts();
    updateMoreButtonState();
    updateDeleteButtonsVisibility();
  };

  // Навешиваем обработчики, если контейнер существует
  if (dimensionsContainer) {
    updateCounts();
    updateMoreButtonState();
    updateDeleteButtonsVisibility();

    // Делегирование для кнопок удаления
    dimensionsContainer.addEventListener(EDomEvent.CLICK, (e) => {
      const target = e.target as HTMLElement;
      const deleteBtn = target.closest(
        ".js-accurateDimensions__deleteButton, .js-accurateDimensions__deleteButtonText",
      ) as HTMLElement | null;
      if (!deleteBtn) return;
      e.preventDefault();
      e.stopPropagation();
      removeAccurateItem(deleteBtn);
    });

    // Делегирование realtime-валидации для веса/кол-ва мест/размеров в табе "Точные габариты"
    dimensionsContainer.addEventListener(EDomEvent.INPUT, (e) => {
      if (!isAccurateTabActive()) return;
      const target = e.target as HTMLInputElement | null;
      const isNativeInput =
        target?.classList.contains("input__nativeInput") ||
        target?.classList.contains("dimensionsInput__nativeInput");
      if (!target || !isNativeInput) return;

      const weightWrap = target.closest(".js-accurateDimensions__inputWeight");
      const placesWrap = target.closest(".js-accurateDimensions__inputPlaces");
      const dimensionWrap = target.closest(
        ".accurateDimensions__inputDimensions",
      );

      if (weightWrap) {
        const caret = target.selectionStart ?? target.value.length;
        const before = target.value;
        target.value = normalizeWeightInput(before);
        const delta = before.length - target.value.length;
        const nextPos = Math.max(0, caret - Math.max(0, delta));
        try {
          target.setSelectionRange(nextPos, nextPos);
        } catch {}
        if (target.value.trim() !== "") clearInputError(weightWrap);
      } else if (placesWrap) {
        const before = target.value;
        target.value = normalizeIntegerInput(before);
        if (target.value.trim() !== "") clearInputError(placesWrap);
      } else if (dimensionWrap) {
        // нормализуем текущее поле
        const caret = target.selectionStart ?? target.value.length;
        const before = target.value;
        target.value = normalizeDecimalInput(before, 2);
        const delta = before.length - target.value.length;
        const nextPos = Math.max(0, caret - Math.max(0, delta));
        try {
          target.setSelectionRange(nextPos, nextPos);
        } catch {}

        // валидируем все 3 поля группы и показываем ошибку первой некорректной
        const dInputs = Array.from(
          dimensionWrap.querySelectorAll<HTMLInputElement>(
            ".dimensionsInput__nativeInput",
          ),
        );
        const errorEl = dimensionWrap.querySelector<HTMLElement>(
          ".dimensionsInput__errorText",
        );
        const firstInvalid = dInputs.find((inp) => {
          const name = (inp.getAttribute("name") || "").toLowerCase();
          const validator =
            name === "length" ? validateLengthValue : validateWidthHeightValue;
          return !validator(inp.value).ok;
        });
        if (firstInvalid) {
          const name = (firstInvalid.getAttribute("name") || "").toLowerCase();
          const validator =
            name === "length" ? validateLengthValue : validateWidthHeightValue;
          const res = validator(firstInvalid.value);
          dimensionWrap.classList.add("input_error");
          if (errorEl)
            errorEl.textContent = buildDimensionErrorText(
              getDimensionLabel(name),
              res.msg,
            );
        } else {
          dimensionWrap.classList.remove("input_error");
          if (errorEl) errorEl.textContent = "";
        }

        // если все 3 размера валидны — пересчитываем объём (L*W*H) и подставляем
        const accurateItem = (dimensionWrap as HTMLElement).closest(
          ".accurateDimensions",
        ) as HTMLElement | null;
        const volumeInputEl = accurateItem?.querySelector<HTMLInputElement>(
          ".js-accurateDimensions__inputVolume .input__nativeInput",
        );
        if (volumeInputEl) {
          if (firstInvalid) {
            volumeInputEl.value = "";
          } else {
            const numBy = (n: string) =>
              Number(
                (
                  dInputs.find(
                    (inp) =>
                      (inp.getAttribute("name") || "").toLowerCase() === n,
                  )?.value || ""
                ).replace(/,/g, "."),
              );
            const L = numBy("length");
            const W = numBy("width");
            const H = numBy("height");
            const vol = L * W * H;
            if (!Number.isFinite(vol) || vol <= 0) {
              volumeInputEl.value = "";
            } else {
              volumeInputEl.value = formatVolumeValue(vol);
            }
          }
        }
      }
    });

    // Делегирование blur-валидации (используем focusout, т.к. blur не всплывает)
    dimensionsContainer.addEventListener("focusout", (e) => {
      if (!isAccurateTabActive()) return;
      const target = e.target as HTMLInputElement | null;
      const isNativeInput =
        target?.classList.contains("input__nativeInput") ||
        target?.classList.contains("dimensionsInput__nativeInput");
      if (!target || !isNativeInput) return;

      const weightWrap = target.closest(".js-accurateDimensions__inputWeight");
      const placesWrap = target.closest(".js-accurateDimensions__inputPlaces");
      const dimensionWrap = target.closest(
        ".accurateDimensions__inputDimensions",
      );

      if (weightWrap) {
        const resW = validateWeightValue(target.value);
        if (!resW.ok) {
          setInputError(weightWrap, resW.msg || "Некорректное значение");
        } else {
          clearInputError(weightWrap);
          target.value = normalizeWeightInput(target.value);
        }
      } else if (placesWrap) {
        const resP = validatePlacesValue(target.value);
        if (!resP.ok) {
          setInputError(placesWrap, resP.msg || "Некорректное значение");
        } else {
          clearInputError(placesWrap);
          target.value = normalizeIntegerInput(target.value);
        }
      } else if (dimensionWrap) {
        // Проверяем всю группу размеров при уходе фокуса с любого поля
        const dInputs = Array.from(
          dimensionWrap.querySelectorAll<HTMLInputElement>(
            ".dimensionsInput__nativeInput",
          ),
        );
        const errorEl = dimensionWrap.querySelector<HTMLElement>(
          ".dimensionsInput__errorText",
        );
        let firstInvalid: { inp: HTMLInputElement; msg?: string } | null =
          null as any;
        dInputs.forEach((inp) => {
          const name = (inp.getAttribute("name") || "").toLowerCase();
          const validator =
            name === "length" ? validateLengthValue : validateWidthHeightValue;
          const res = validator(inp.value);
          if (!res.ok && !firstInvalid) firstInvalid = { inp, msg: res.msg };
          else inp.value = normalizeDecimalInput(inp.value, 2);
        });
        if (firstInvalid !== null) {
          dimensionWrap.classList.add("input_error");
          const name = (
            firstInvalid.inp.getAttribute("name") || ""
          ).toLowerCase();
          if (errorEl)
            errorEl.textContent = buildDimensionErrorText(
              getDimensionLabel(name),
              firstInvalid.msg,
            );
        } else {
          dimensionWrap.classList.remove("input_error");
          if (errorEl) errorEl.textContent = "";
        }

        // При blur тоже синхронизируем объём
        const accurateItem = (dimensionWrap as HTMLElement).closest(
          ".accurateDimensions",
        ) as HTMLElement | null;
        const volumeInputEl = accurateItem?.querySelector<HTMLInputElement>(
          ".js-accurateDimensions__inputVolume .input__nativeInput",
        );
        if (volumeInputEl) {
          if (firstInvalid !== null) {
            volumeInputEl.value = "";
          } else {
            const numBy = (n: string) =>
              Number(
                (
                  dInputs.find(
                    (inp) =>
                      (inp.getAttribute("name") || "").toLowerCase() === n,
                  )?.value || ""
                ).replace(/,/g, "."),
              );
            const L = numBy("length");
            const W = numBy("width");
            const H = numBy("height");
            const vol = L * W * H;
            if (!Number.isFinite(vol) || vol <= 0) {
              volumeInputEl.value = "";
            } else {
              volumeInputEl.value = formatVolumeValue(vol);
            }
          }
        }
      }
    });
  }

  if (buttonMorePlace) {
    buttonMorePlace.addEventListener(EDomEvent.CLICK, addAccurateItem);
  }

  // Валидация: перед открытием модалки проверяем, выбран ли город "Куда доставить"
  const requestButton = document.querySelector<HTMLButtonElement>(
    ".js-calculatorOptions__requestButton",
  );
  const requestErrorEl = document.querySelector<HTMLElement>(
    ".calculatorOptions__requestError",
  );

  // Realtime снятие ошибок для объёма/веса
  const volumeWrap = document.querySelector(
    ".js-calculatorOptions__inputVolume",
  );
  const weightWrap = document.querySelector(
    ".js-calculatorOptions__inputWeight",
  );
  const volumeInput = volumeWrap?.querySelector<HTMLInputElement>(
    ".input__nativeInput",
  );
  const weightInput = weightWrap?.querySelector<HTMLInputElement>(
    ".input__nativeInput",
  );

  const onRealtimeValidate = (
    container: Element | null,
    input: HTMLInputElement | undefined | null,
  ) => {
    if (!input) return;
    input.addEventListener(EDomEvent.INPUT, () => {
      if (!isGeneralTabActive()) return;
      // Реалтайм: нормализуем только для объёма
      if (input === volumeInput || input === weightInput) {
        const caret = input.selectionStart ?? input.value.length;
        const before = input.value;
        input.value =
          input === volumeInput
            ? normalizeDecimalInput(before, 2)
            : normalizeWeightInput(before);
        // простая попытка сохранить каретку
        const delta = before.length - input.value.length;
        const nextPos = Math.max(0, caret - Math.max(0, delta));
        try {
          input.setSelectionRange(nextPos, nextPos);
        } catch {}
      }

      const raw = input.value.trim();
      if (raw !== "") {
        clearInputError(container);
      }
    });

    // На blur валидируем границы (объём/вес)
    input.addEventListener("blur", () => {
      if (!isGeneralTabActive()) return;
      if (input === volumeInput) {
        const res = validateVolumeValue(input.value);
        if (!res.ok) {
          setInputError(container, res.msg || "Некорректное значение");
        } else {
          clearInputError(container);
          // нормализованная финальная форма (до 2 знаков)
          input.value = normalizeDecimalInput(input.value, 2);
        }
      } else if (input === weightInput) {
        const res = validateWeightValue(input.value);
        if (!res.ok) {
          setInputError(container, res.msg || "Некорректное значение");
        } else {
          clearInputError(container);
          input.value = normalizeWeightInput(input.value);
        }
      }
    });
  };

  onRealtimeValidate(volumeWrap, volumeInput);
  onRealtimeValidate(weightWrap, weightInput);

  requestButton?.addEventListener(EDomEvent.CLICK, (e) => {
    // прячем общий баннер ошибки перед новой проверкой
    if (requestErrorEl) {
      requestErrorEl.classList.remove(
        "calculatorOptions__requestError_visible",
      );
    }
    // селект "Куда доставить"
    const inputTo = selectTo?.querySelector<HTMLInputElement>(
      ".js-custom-select__input",
    );

    const hasValue = Boolean(inputTo?.dataset.value);

    let hasErrors = false;

    if (!hasValue) {
      hasErrors = true;
      const selectRoot = selectTo as HTMLElement | null;
      selectRoot?.classList.add("select_error");
      const errorEl =
        selectRoot?.querySelector<HTMLElement>(".select__errorText");
      if (errorEl) errorEl.textContent = "Выберите город";
    }

    // Валидация объёма/веса только если активен таб "Общие параметры"
    if (isGeneralTabActive()) {
      if (!volumeInput) {
        hasErrors = true;
        setInputError(volumeWrap, "Заполните обязательное поле");
      } else {
        const res = validateVolumeValue(volumeInput.value);
        if (!res.ok) {
          hasErrors = true;
          setInputError(volumeWrap, res.msg || "Некорректное значение");
        } else {
          clearInputError(volumeWrap);
          volumeInput.value = normalizeDecimalInput(volumeInput.value);
        }
      }

      if (!weightInput) {
        hasErrors = true;
        setInputError(weightWrap, "Заполните обязательное поле");
      } else {
        const resW = validateWeightValue(weightInput.value);
        if (!resW.ok) {
          hasErrors = true;
          setInputError(weightWrap, resW.msg || "Некорректное значение");
        } else {
          clearInputError(weightWrap);
          weightInput.value = normalizeWeightInput(weightInput.value);
        }
      }
    }

    // Валидация точных габаритов (для каждого блока) если активен таб "Точные габариты"
    if (isAccurateTabActive()) {
      const items = getAccurateItems();
      items.forEach((item) => {
        const wWrap = item.querySelector(".js-accurateDimensions__inputWeight");
        const pWrap = item.querySelector(".js-accurateDimensions__inputPlaces");
        const dWrap = item.querySelector(
          ".accurateDimensions__inputDimensions",
        );
        const wInput = wWrap?.querySelector<HTMLInputElement>(
          ".input__nativeInput",
        );
        const pInput = pWrap?.querySelector<HTMLInputElement>(
          ".input__nativeInput",
        );
        const dInputs = Array.from(
          dWrap?.querySelectorAll<HTMLInputElement>(
            ".dimensionsInput__nativeInput",
          ) ?? [],
        );

        if (!wInput) {
          hasErrors = true;
          setInputError(wWrap, "Заполните обязательное поле");
        } else {
          const resW = validateWeightValue(wInput.value);
          if (!resW.ok) {
            hasErrors = true;
            setInputError(wWrap, resW.msg || "Некорректное значение");
          } else {
            clearInputError(wWrap);
            wInput.value = normalizeWeightInput(wInput.value);
          }
        }

        if (!pInput) {
          hasErrors = true;
          setInputError(pWrap, "Заполните обязательное поле");
        } else {
          const resP = validatePlacesValue(pInput.value);
          if (!resP.ok) {
            hasErrors = true;
            setInputError(pWrap, resP.msg || "Некорректное значение");
          } else {
            clearInputError(pWrap);
            pInput.value = normalizeIntegerInput(pInput.value);
          }
        }

        // Проверяем каждое поле длины/ширины/высоты по отдельности
        if (dWrap) {
          const errorEl = dWrap.querySelector<HTMLElement>(
            ".dimensionsInput__errorText",
          );
          let firstInvalid: { name: string; msg?: string } | null = null as any;
          dInputs.forEach((inp) => {
            const name = (inp.getAttribute("name") || "").toLowerCase();
            const validator =
              name === "length"
                ? validateLengthValue
                : validateWidthHeightValue;
            const resD = validator(inp.value);
            if (!resD.ok && !firstInvalid)
              firstInvalid = { name, msg: resD.msg };
          });
          if (firstInvalid !== null) {
            hasErrors = true;
            dWrap.classList.add("input_error");
            if (errorEl)
              errorEl.textContent = buildDimensionErrorText(
                getDimensionLabel(firstInvalid.name),
                firstInvalid.msg,
              );
          } else {
            dWrap.classList.remove("input_error");
            if (errorEl) errorEl.textContent = "";
            dInputs.forEach((inp) => {
              inp.value = normalizeDecimalInput(inp.value, 2);
            });
          }
        }
      });
    }

    if (hasErrors) {
      // Ошибки: ничего не открываем
      e.preventDefault();
      e.stopImmediatePropagation();
      if (requestErrorEl)
        requestErrorEl.classList.add("calculatorOptions__requestError_visible");
      return;
    }

    // Все проверки прошли — выбираем модалку и открываем её
    // Условия негабарита:
    // - вкладка "Точные габариты": сумма сторон > 4.2 м
    // - вкладка "Общие параметры": общий объём > 25 м³ или общий вес > 5000 кг

    let shouldOpenOversizedAccurate = false;
    if (isAccurateTabActive()) {
      const items = getAccurateItems();
      const SIDE_LIMIT = 2.4;
      const SUM_LIMIT = 4.2;
      const WEIGHT_LIMIT = 900; // кг на одно место

      // Порог всей партии
      const TOTAL_VOLUME_LIMIT = 25; // м³
      const TOTAL_WEIGHT_LIMIT = 5000; // кг

      // Проверка на уровне каждого места (сумма сторон, любая сторона, вес места)
      const itemLevelOversized = items.some((item) => {
        const dimWrap = item.querySelector(
          ".accurateDimensions__inputDimensions",
        );
        const getNum = (name: string): number => {
          const el = dimWrap?.querySelector<HTMLInputElement>(
            `input[name="${name}"]`,
          );
          return Number((el?.value || "").replace(/,/g, "."));
        };
        const L = getNum("length");
        const W = getNum("width");
        const H = getNum("height");
        const sum = L + W + H;
        const weightEl = item.querySelector<HTMLInputElement>(
          ".js-accurateDimensions__inputWeight .input__nativeInput",
        );
        const weight = Number((weightEl?.value || "").replace(/,/g, "."));

        const anySideExceeded =
          (Number.isFinite(L) && L > SIDE_LIMIT) ||
          (Number.isFinite(W) && W > SIDE_LIMIT) ||
          (Number.isFinite(H) && H > SIDE_LIMIT);
        const sumExceeded = Number.isFinite(sum) && sum > SUM_LIMIT;
        const weightExceeded = Number.isFinite(weight) && weight > WEIGHT_LIMIT;
        return anySideExceeded || sumExceeded || weightExceeded;
      });

      // Суммарные показатели по партии: объём и вес (учитываем множитель "Одинаковых мест")
      const asNumber = (s?: string | null) =>
        Number((s || "").replace(/,/g, "."));
      const totals = items.reduce(
        (acc, item) => {
          const dimWrap = item.querySelector(
            ".accurateDimensions__inputDimensions",
          );
          const L = asNumber(
            dimWrap?.querySelector<HTMLInputElement>('input[name="length"]')
              ?.value,
          );
          const W = asNumber(
            dimWrap?.querySelector<HTMLInputElement>('input[name="width"]')
              ?.value,
          );
          const H = asNumber(
            dimWrap?.querySelector<HTMLInputElement>('input[name="height"]')
              ?.value,
          );
          const weight = asNumber(
            item.querySelector<HTMLInputElement>(
              ".js-accurateDimensions__inputWeight .input__nativeInput",
            )?.value,
          );
          const count = Math.max(
            1,
            Number(
              (
                item.querySelector<HTMLInputElement>(
                  ".js-accurateDimensions__inputPlaces .input__nativeInput",
                )?.value || ""
              ).replace(/\D/g, ""),
            ) || 1,
          );

          const volume =
            Number.isFinite(L) && Number.isFinite(W) && Number.isFinite(H)
              ? L * W * H
              : 0;
          acc.totalVolume += (Number.isFinite(volume) ? volume : 0) * count;
          acc.totalWeight += (Number.isFinite(weight) ? weight : 0) * count;
          return acc;
        },
        { totalVolume: 0, totalWeight: 0 },
      );

      const partyLevelOversized =
        totals.totalVolume > TOTAL_VOLUME_LIMIT ||
        totals.totalWeight > TOTAL_WEIGHT_LIMIT;

      shouldOpenOversizedAccurate = itemLevelOversized || partyLevelOversized;
    }

    let shouldOpenOversizedGeneral = false;
    if (isGeneralTabActive()) {
      const vol = Number((volumeInput?.value || "").replace(/,/g, "."));
      const w = Number((weightInput?.value || "").replace(/,/g, "."));
      shouldOpenOversizedGeneral =
        (Number.isFinite(vol) && vol > 25) || (Number.isFinite(w) && w > 5000);
    }

    const shouldOpenOversized =
      shouldOpenOversizedAccurate || shouldOpenOversizedGeneral;

    e.preventDefault();
    e.stopImmediatePropagation();

    const modalCommon = document.querySelector<HTMLElement>(
      ".js-modalCalculator",
    );
    const modalOversized = document.querySelector<HTMLElement>(
      ".js-modalCalculatorOversized",
    );
    const displayFlex = "flex";
    const show = (el?: HTMLElement | null) => {
      if (!el) return;
      el.style.display = displayFlex;
      el.removeAttribute("aria-hidden");
    };
    if (requestErrorEl)
      requestErrorEl.classList.remove(
        "calculatorOptions__requestError_visible",
      );

    if (shouldOpenOversized) {
      show(modalOversized);
    } else {
      show(modalCommon);
    }
  });
}
