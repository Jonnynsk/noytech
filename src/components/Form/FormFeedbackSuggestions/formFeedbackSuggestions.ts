import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_REQUEST,
} from "../../../constants/translatedText";
import { TClearForm, initForm } from "../form";

const ERROR_ELEMENTS_FEEDBACK_SUGGESTIONS_ID = {
  name: "#js-formFeedbackSuggestions__inputNameError",
  companyName: "#js-formFeedbackSuggestions__inputCompanyError",
  phone: "#js-formFeedbackSuggestions__inputPhoneError",
  email: "#js-formFeedbackSuggestions__inputEmailError",
  comment: "#js-formFeedbackSuggestions__inputCommentError",
  files: "#js-formFeedbackSuggestions__inputFileError",
  consent: "#js-formFeedbackSuggestions__checkboxError",
};

export interface IParamsInitFormFeedbackSuggestions {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

export function initFormFeedbackSuggestions({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormFeedbackSuggestions): TClearForm {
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
    errorElementsSelectors: ERROR_ELEMENTS_FEEDBACK_SUGGESTIONS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_REQUEST,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formFeedbackSuggestions__loader",
    selectorSubmitButton: ".js-formFeedbackSuggestions__button",
    selectorsForFiles: {
      selectorWrapper: ".js-formFeedbackSuggestions__fileWrapper",
      selectorInput: "#js-formFeedbackSuggestions__inputFile",
    },
  });

  return clearForm;
}
