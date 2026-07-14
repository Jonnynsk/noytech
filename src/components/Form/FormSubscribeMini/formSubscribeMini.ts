import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_INVITE,
} from "../../../constants/translatedText";
import { initForm } from "../form";

const ERROR_VACANCY_RESPOSNE_ELEMENTS_ID = {
  email: "#js-formSubscribeMini__inputEmailError",
};

interface IParamsInitFormSubscribeMini {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TClearForm = () => void;

export function initFormSubscribeMini({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormSubscribeMini): TClearForm {
  const validateRules = {
    email: { required: true, email: true },
  };

  const clearForm = initForm({
    formId,
    captchaId,
    popupSuccess,
    popupError,
    errorElementsSelectors: ERROR_VACANCY_RESPOSNE_ELEMENTS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_INVITE,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formSubscribeMini__loader",
    selectorSubmitButton: ".js-formSubscribeMini__button",
  });

  return clearForm;
}
