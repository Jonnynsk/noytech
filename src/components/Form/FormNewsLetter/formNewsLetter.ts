import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_REQUEST,
} from "../../../constants/translatedText";
import { initForm } from "../form";

const ERROR_NEWSLETTERS_ELEMENTS_ID = {
  email: "#js-formNewsLetter__inputEmailError",
  consent: "#js-formNewsLetter__checkboxError",
};

interface IParamsInitFormNewsLetter {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TClearForm = () => void;

export function initFormNewsLetter({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormNewsLetter): TClearForm {
  const validateRules = {
    email: { required: true, email: true },
    consent: { consent: true },
  };
  const clearForm = initForm({
    formId,
    captchaId,
    popupSuccess,
    popupError,
    errorElementsSelectors: ERROR_NEWSLETTERS_ELEMENTS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_REQUEST,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formNewsLetter__loader",
    selectorSubmitButton: ".js-formNewsLetter__button",
  });

  return clearForm;
}
