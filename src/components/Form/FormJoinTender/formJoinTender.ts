import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_INVITE,
} from "../../../constants/translatedText";
import { initForm } from "../form";

const ERROR_TENDER_ELEMENTS_ID = {
  name: "#js-formJoinTender__inputNameError",
  companyName: "#js-formJoinTender__inputCompanyError",
  phone: "#js-formJoinTender__inputPhoneError",
  email: "#js-formJoinTender__inputEmailError",
  comment: "#js-formJoinTender__inputCommentError",
  files: "#js-formJoinTender__inputFileError",
  consent: "#js-formJoinTender__checkboxError",
};

interface IParamsInitFormJoinTender {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TClearForm = () => void;

export function initFormJoinTender({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormJoinTender): TClearForm {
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
    errorElementsSelectors: ERROR_TENDER_ELEMENTS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_INVITE,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formJoinTender__loader",
    selectorSubmitButton: ".js-formJoinTender__button",
    selectorsForFiles: {
      selectorWrapper: ".js-formJoinTender__fileWrapper",
      selectorInput: "#js-formJoinTender__inputFile",
    },
  });

  return clearForm;
}
