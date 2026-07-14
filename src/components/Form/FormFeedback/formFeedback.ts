import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_REQUEST,
} from "../../../constants/translatedText";
import { initForm } from "../form";

const ERROR_ELEMENTS_ID = {
  name: "#js-formFeedback__inputNameError",
  companyName: "#js-formFeedback__inputCompanyError",
  phone: "#js-formFeedback__inputPhoneError",
  email: "#js-formFeedback__inputEmailError",
  comment: "#js-formFeedback__inputCommentError",
  files: "#js-formFeedback__inputFileError",
  consent: "#js-formFeedback__checkboxError",
};

interface IParamsInitFormFeedback {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

export function initFormFeedback({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormFeedback) {
  const validateRules = {
    name: { required: true },
    companyName: { required: true },
    phone: { required: true, phone: true },
    email: { required: true, email: true },
    consent: { consent: true },
  };

  const clearForm = initForm({
    formId,
    captchaId,
    popupSuccess,
    popupError,
    errorElementsSelectors: ERROR_ELEMENTS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_REQUEST,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formFeedback__loader",
    selectorSubmitButton: ".js-formFeedback__button",
    selectorsForFiles: {
      selectorWrapper: ".js-formFeedback__fileWrapper",
      selectorInput: "#js-formFeedback__inputFile",
    },
  });

  return clearForm;
}
