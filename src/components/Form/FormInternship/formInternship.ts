import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_INVITE,
} from "../../../constants/translatedText";
import { initForm } from "../form";

const ERROR_INTERNSHIP_ELEMENTS_ID = {
  name: "#js-formInternship__inputNameError",
  surname: "#js-formInternship__inputSurnameError",
  phone: "#js-formInternship__inputPhoneError",
  email: "#js-formInternship__inputEmailError",
  comment: "#js-formInternship__inputCommentError",
  files: "#js-formInternship__inputFileError",
  consent: "#js-formInternship__checkboxError",
};

interface IParamsInitFormInternship {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TClearForm = () => void;

export function initFormInternship({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormInternship): TClearForm {
  const validateRules = {
    name: { required: true },
    surname: { required: true },
    phone: { required: true, phone: true },
    email: { required: true, email: true },
    consent: { consent: true },
  };

  const clearForm = initForm({
    formId,
    captchaId,
    popupSuccess,
    popupError,
    errorElementsSelectors: ERROR_INTERNSHIP_ELEMENTS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_INVITE,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formInternship__loader",
    selectorSubmitButton: ".js-formInternship__button",
    selectorsForFiles: {
      selectorWrapper: ".js-formInternship__fileWrapper",
      selectorInput: "#js-formInternship__inputFile",
    },
  });

  return clearForm;
}
