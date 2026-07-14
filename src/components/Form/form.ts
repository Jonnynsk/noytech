import {
  DATA_ATTR_TYPE_FORM,
  DATA_ATTR_URL_DESCR,
  DATA_ATTR_URL_DESCR_CAMEL_CASE,
  DATA_ATTR_URL_FROM,
  DATA_ATTR_URL_FROM_CAMEL_CASE,
} from "../../constants";
import { ERROR_FILES_COUNT } from "../../constants/translatedText";
import { EDomEvent } from "../../enums";
import { clearForm } from "../../helpers/clearForm";
import { getFormData } from "../../helpers/getFormData";
import { getNamedDomElements } from "../../helpers/getNamedDomElements";
import { initFiles } from "../../helpers/initFiles";
import { removeAllChild } from "../../helpers/removeAllChild";
import { submitWithLoading } from "../../helpers/submitWithLoading";
import {
  validateFormWithCustom,
  validateLength,
} from "../../helpers/validation/validateForm";
import { IApp } from "../../mock";
import {
  NullableHtmlButton,
  NullableHtmlElement,
  NullableHtmlInput,
} from "../../types";
import { setTitlePopup } from "../Popup/popup";
import { submitForm } from "../../helpers/api/api";

declare const APP: IApp;

declare global {
  interface Window {
    smartCaptcha: any;
    onloadFunction: any;
  }
}

// Список id контейнеров для капчи у всех существующих форм, включая формы в модальных окнах
// Для модалок нужны отдельные id
// При добавлении новой формы и капчи в ней необходимо внести новый id в список
const formCaptchaIdList = [
  { widgetId: null, containerId: "formCooperationApplicationCaptcha" },
  { widgetId: null, containerId: "modalCooperationApplicationCaptcha" },

  { widgetId: null, containerId: "formFeedbackCaptcha" },
  { widgetId: null, containerId: "modalFeedbackCaptcha" },

  { widgetId: null, containerId: "formFeedbackSuggestionsCaptcha" },
  { widgetId: null, containerId: "modalFeedbackSuggestionsCaptcha" },

  { widgetId: null, containerId: "formInternshipCaptcha" },
  { widgetId: null, containerId: "modalInternshipCaptcha" },

  { widgetId: null, containerId: "formJoinTenderCaptcha" },
  { widgetId: null, containerId: "modalJoinTenderCaptcha" },

  { widgetId: null, containerId: "formNewsLetterCaptcha" },

  { widgetId: null, containerId: "formSubscribeMiniCaptcha" },

  { widgetId: null, containerId: "formVacancyFeedbackCaptcha" },
  { widgetId: null, containerId: "modalVacancyFeedbackCaptcha" },

  { widgetId: null, containerId: "formVacancyNotFoundCaptcha" },
  { widgetId: null, containerId: "modalVacancyNotFoundCaptcha" },
];

interface ISelectorsForFiles {
  selectorWrapper: string;
  selectorInput: string;
}

export interface IParamsInitFormVacancyNotFound {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
  selectorLoader: string;
  selectorSubmitButton: string;
  errorElementsSelectors: Record<string, string>;
  popupResultText: {
    success: string;
    error: string;
  };
  validateRules: {
    [x: string]: {};
  };
  selectorsForFiles?: ISelectorsForFiles;
  selectNames?: string[];
  // если false — не переопределяем заголовки попапов результатa
  overridePopupTitles?: boolean;

  formPreSubmitCallback?(nativeData: FormData): void;

  formAfterSubmitCallback?(nativeData: FormData): void;
}

export type TClearForm = () => void;

interface IStateForm {
  files: File[];

  addFile(value: File): void;

  deleteFile(value: File): void;

  clearFiles(): void;
}

class StateForm implements IStateForm {
  formId: number | string = "";
  files: File[] = [];

  constructor() {}

  addFile = (value: File) => {
    this.files.push(value);
  };

  deleteFile = (value: File) => {
    this.files = this.files.filter((item) => item.name !== value.name);
  };

  clearFiles = () => {
    this.files = [];
  };
}

interface IParamsWithFiles {
  state: IStateForm;
  form: HTMLFormElement;
  selectorsForFiles: ISelectorsForFiles;
}

function withFiles({ state, form, selectorsForFiles }: IParamsWithFiles) {
  const wrapperFiles: NullableHtmlElement = form.querySelector(
    selectorsForFiles.selectorWrapper,
  );
  const inputFile: NullableHtmlInput = form.querySelector(
    selectorsForFiles.selectorInput,
  );

  if (inputFile && wrapperFiles) {
    initFiles({
      wrapperFiles,
      inputFile,
      addStateFile: state.addFile,
      deleteStateFile: state.deleteFile,
    });
  }
}

function clearAllSelects(selectNames: string[], form: HTMLFormElement) {
  selectNames?.forEach((name) => {
    const selectInput = form.elements.namedItem(name);
    if (selectInput instanceof HTMLInputElement) {
      selectInput.setAttribute("data-value", "");
    }
  });
}

function addAllSelectData(
  selectNames: string[],
  form: HTMLFormElement,
  nativeData: FormData,
) {
  selectNames?.forEach((name) => {
    const selectInput = form.elements.namedItem(name);

    nativeData.delete(name);
    if (
      selectInput instanceof HTMLInputElement &&
      selectInput?.dataset?.value
    ) {
      nativeData.append(name, selectInput?.dataset?.value);
    }
  });
}

export function onloadFunctionCaptcha() {
  if (!window.smartCaptcha) {
    return;
  }

  formCaptchaIdList.forEach((item) => {
    if (document.getElementById(item.containerId)) {
      item.widgetId = window.smartCaptcha.render(item.containerId, {
        sitekey: APP.recaptchaKey,
        invisible: true,
        hideShield: true,
      });
    }
  });
}

export function initForm({
  formId,
  captchaId,
  popupSuccess,
  popupError,
  selectorLoader = "",
  selectorSubmitButton = "",
  errorElementsSelectors,
  validateRules,
  popupResultText = {
    success: "",
    error: "",
  },
  selectorsForFiles = {
    selectorWrapper: "",
    selectorInput: "",
  },
  selectNames = [],
  formPreSubmitCallback = () => {},
  formAfterSubmitCallback = () => {},
  overridePopupTitles = true,
}: IParamsInitFormVacancyNotFound): TClearForm {
  const withFilesForm =
    Boolean(selectorsForFiles.selectorInput) &&
    Boolean(selectorsForFiles.selectorWrapper);
  const form = document.getElementById(formId) as HTMLFormElement | null;
  const state: IStateForm = new StateForm();

  // Функция для отладки яндекс-капчи локально.
  // Раскомментить глобальную функцию, а вызов onloadFunctionCaptcha() в файлах страниц <страница>.ts - закомментировать
  // window.onloadFunction = function () {
  //   onloadFunctionCaptcha();
  // };

  if (form) {
    const loader: NullableHtmlElement = form.querySelector(selectorLoader);
    const submitButton: NullableHtmlButton =
      form.querySelector(selectorSubmitButton);
    const formErrorElements: Record<
      keyof typeof errorElementsSelectors,
      NullableHtmlElement
    > = getNamedDomElements({
      parent: form,
      namedElements: errorElementsSelectors,
    });

    // если форма с файлами
    if (withFilesForm) {
      withFiles({
        state,
        form,
        selectorsForFiles,
      });
    }

    const _clearForm = () => {
      clearForm(form, formErrorElements);

      if (withFilesForm) {
        const filesWrapper: NullableHtmlElement = form.querySelector(
          selectorsForFiles.selectorWrapper,
        );
        filesWrapper && removeAllChild(filesWrapper);
        state.clearFiles();
      }

      if (selectNames) {
        clearAllSelects(selectNames, form);
      }
    };

    form.addEventListener(EDomEvent.SUBMIT, async (e) => {
      e.preventDefault();
      const { nativeData, dataForValidation } = getFormData(form);
      // главный флаг валидации
      let isValidMain = false;
      // опциональные флаги валидации, эти поля могут быть не переданы (отдельно валидируются пока только файлы)
      let isValidFiles = true;

      // если есть файлы, валидировать их и добавлять в формдату
      if (withFilesForm) {
        isValidFiles = validateLength({
          value: state.files,
          errorElement: formErrorElements.files,
          maxLength: 3,
          errorText: ERROR_FILES_COUNT,
        });

        nativeData.delete("files");
        state.files.forEach((item) => {
          nativeData.append("files[]", item);
        });
      }

      // валидация прочих инпутов
      let isValidInputs = validateFormWithCustom({
        rules: validateRules,
        formErrorElements,
        formData: dataForValidation,
      });

      // итоговая валидация
      isValidMain = isValidInputs && isValidFiles;

      if (selectNames?.length) {
        addAllSelectData(selectNames, form, nativeData);
      }

      // брать тип (код) формы - data-type, значащий, с какой страницы она была отправлена
      if (form.dataset[DATA_ATTR_TYPE_FORM]) {
        nativeData.append(
          DATA_ATTR_TYPE_FORM,
          form.dataset[DATA_ATTR_TYPE_FORM],
        );
      }
      // брать атрибут data-url-from формы
      // Значения преобразуются в camelCase, поэтому нужно две переменные
      if (form.dataset[DATA_ATTR_URL_FROM_CAMEL_CASE]) {
        nativeData.append(
          DATA_ATTR_URL_FROM,
          form.dataset[DATA_ATTR_URL_FROM_CAMEL_CASE],
        );
      }
      // брать атрибут data-url-descr формы,
      // Значения преобразуются в camelCase, поэтому нужно две переменные
      if (form.dataset[DATA_ATTR_URL_DESCR_CAMEL_CASE]) {
        nativeData.append(
          DATA_ATTR_URL_DESCR,
          form.dataset[DATA_ATTR_URL_DESCR_CAMEL_CASE],
        );
      }

      if (formPreSubmitCallback) {
        formPreSubmitCallback(nativeData);
      }

      // валидация и  отправка формы
      if (isValidMain) {
        // установить тексты для попапов результата запроса (опционально)
        if (overridePopupTitles) {
          setTitlePopup(popupSuccess, popupResultText.success);
          setTitlePopup(popupError, popupResultText.error);
        }

        async function _submit(currentToken: string) {
          nativeData.append("recaptchaKey", currentToken);
          nativeData.append("lang", APP.lang);

          await submitForm({
            data: nativeData,
            actionUrl: form?.action || "",
            popupSuccess,
            popupError,
            formErrorElements,
            clearForm: _clearForm,
            formId: formId,
          });
        }

        const currentWidget = formCaptchaIdList.find(
          (item) => item.containerId === captchaId,
        );

        const _submitExecuteCaptcha = async () => {
          if (
            currentWidget &&
            currentWidget.widgetId !== null &&
            currentWidget.widgetId >= 0
          ) {
            window.smartCaptcha.execute(currentWidget.widgetId);

            let interval = setInterval(() => {
              if (window.smartCaptcha.getResponse(currentWidget?.widgetId)) {
                _submit(
                  window.smartCaptcha.getResponse(currentWidget?.widgetId),
                );

                setTimeout(() =>
                  window.smartCaptcha.reset(currentWidget?.widgetId),
                );

                clearInterval(interval);
              }
            }, 2000);
          } else {
            await submitForm({
              data: nativeData,
              actionUrl: form?.action || "",
              popupSuccess,
              popupError,
              formErrorElements,
              clearForm: _clearForm,
              formId: formId,
            });
          }
        };

        // отправка формы с лоадером и дизейблом кнопки
        submitWithLoading(submitButton, loader, _submitExecuteCaptcha);
      }

      if (formAfterSubmitCallback) {
        formAfterSubmitCallback(nativeData);
      }
    });
    return _clearForm;
  }
  return () => {};
}
