import { setTextElement } from "../setTextElement";
import { showElement } from "../toggleShow";

import { EStyleDisplay } from "../../enums";
import { NullableHtmlElement } from "../../types";

import { NO_ERROR_TEXT } from "../../constants";
import { MOCK_APP } from "../../mock";
import { ICategory } from "../../pages/contacts/contacts";

declare const APP: {
  sessid: string;
  contactsData: Record<string, ICategory[]> | null;
};

declare function ym(counterId: number, method: string, target: string): void;

let _sessionId = MOCK_APP.sessid;

if (typeof APP !== "undefined" && APP.sessid) {
  _sessionId = APP.sessid;
} else {
  console.log(
    "Error: переменная APP не найдена. Используется моковое значение sessid",
  );
}

const HEADERS_FOR_FORM = {
  "X-Bitrix-Csrf-Token": _sessionId,
};

interface IResultPost {
  status: boolean;
  errors: string[];
  data: Object;
}

interface IFormResponse<TErrors> {
  error: TErrors | null;
  result: boolean;
}

interface IParamsSendForm<TData> {
  data: TData;
  actionUrl: string;
  formErrorElements: Record<any, NullableHtmlElement>;
  clearForm(): void;
  popupSuccess?: NullableHtmlElement;
  popupError?: NullableHtmlElement;
  formId?: string;
}

export async function submitForm<TData extends FormData>({
  data,
  actionUrl = "",
  popupSuccess,
  popupError,
  formErrorElements,
  clearForm = () => {},
  formId = "",
}: IParamsSendForm<TData>) {
  let result: IResultPost = {
    status: true,
    errors: [],
    data: {},
  };

  try {
    const params: RequestInit = {
      method: "POST",
      body: data,
      headers: HEADERS_FOR_FORM,
    };

    let response = await fetch(actionUrl, params);

    let responseData: IFormResponse<Record<keyof TData, string>> =
      await response.json();
    result.data = responseData;
    result.status = response.ok;

    const isSuccess = responseData.result;
    const haveErrorObj = Boolean(responseData.error);
    const haveValuesErrorObj =
      responseData.error && Object.keys(responseData.error).length > 0;

    if (isSuccess && (!haveErrorObj || !haveValuesErrorObj)) {
      // Проверяем, была ли модалка вызвана специфичным триггером
      const modalCooperationApplication = document.querySelector(
        ".js-modalCooperationApplication",
      );
      const triggeredBy =
        modalCooperationApplication?.getAttribute("data-triggered-by");

      if (triggeredBy === ".js-header__requestButton") {
        ym(93860345, "reachGoal", "success-request-from-menu");
      }

      if (triggeredBy === ".js-menu__adaptiveMenubButtonCooperation") {
        ym(93860345, "reachGoal", "success-request-from-menu");
      }

      // Очищаем атрибут после успешной отправки
      modalCooperationApplication?.removeAttribute("data-triggered-by");

      // Проверяем успешную отправку формы feedback
      const feedbackForms = [
        "#mainFeedback__formFeedback",
        "#contactsFormFeedback",
        "#servicesFeedback__form",
        "#serviceDetail__formFeedback",
        "#serviceCategoryForm__form",
        "#js-reviewsClientFeedback__form",
        "#applicationForCooperationForm",
      ];

      if (feedbackForms.includes(formId)) {
        ym(93860345, "reachGoal", "success-request-from-body");
      }

      // Отдельная проверка для таба "Заказать перевозку" на странице контактов
      if (formId === "#contactsFormCooperation") {
        ym(93860345, "reachGoal", "success-request-from-body");
      }

      if (popupSuccess) {
        showElement(popupSuccess, EStyleDisplay.FLEX);
      }
      clearForm();
    }

    if (!isSuccess) {
      if (popupError) {
        showElement(popupError, EStyleDisplay.FLEX);
      }
    }

    if (haveErrorObj && haveValuesErrorObj) {
      for (let key in responseData.error) {
        setTextElement(
          formErrorElements[key],
          responseData.error[key] ?? NO_ERROR_TEXT,
        );
      }
    }
  } catch (error) {
    result.status = false;
    result.errors.push(String(error));
    console.log("Error POST method: ", actionUrl, " ", error);
    if (popupError) {
      showElement(popupError, EStyleDisplay.FLEX);
    }
  }
}
