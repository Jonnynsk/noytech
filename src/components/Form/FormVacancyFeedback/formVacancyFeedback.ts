import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_INVITE,
} from "../../../constants/translatedText";
import { initForm } from "../form";

const ERROR_VACANCY_RESPOSNE_ELEMENTS_ID = {
  name: "#js-formVacancyFeedback__inputNameError",
  surname: "#js-formVacancyFeedback__inputSurnameError",
  phone: "#js-formVacancyFeedback__inputPhoneError",
  email: "#js-formVacancyFeedback__inputEmailError",
  files: "#js-formVacancyFeedback__inputFileError",
  consent: "#js-formVacancyFeedback__checkboxError",
};

interface IParamsInitformVacancyFeedback {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TClearForm = () => void;

export function initFormVacancyFeedback({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitformVacancyFeedback): TClearForm {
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
    errorElementsSelectors: ERROR_VACANCY_RESPOSNE_ELEMENTS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_INVITE,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formVacancyFeedback__loader",
    selectorSubmitButton: ".js-formVacancyFeedback__button",
    selectorsForFiles: {
      selectorWrapper: ".js-formVacancyFeedback__fileWrapper",
      selectorInput: "#js-formVacancyFeedback__inputFile",
    },
  });

  return clearForm;
}
