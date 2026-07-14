import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_FORM,
} from "../../../constants/translatedText";
import { IParamsInitFormVacancyNotFound, initForm } from "../form";

const ERROR_VACANCY_NOT_FOUND_ELEMENTS_ID = {
  name: "#js-formVacancyNotFound__inputNameError",
  surname: "#js-formVacancyNotFound__inputSurnameError",
  phone: "#js-formVacancyNotFound__inputPhoneError",
  email: "#js-formVacancyNotFound__inputEmailError",
  files: "#js-formVacancyNotFound__inputFileError",
  consent: "#js-formVacancyNotFound__checkboxError",
  focus: "#js-formVacancyNotFound__inputFocusError",
};

interface IParamsInitformVacancyNotFound {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
  formPreSubmitCallback?(formData: FormData): void;
  formAfterSubmitCallback?(formData: FormData): void;
}

type TClearForm = () => void;

export function initFormVacancyNotFound({
  formId,
  captchaId,
  popupSuccess,
  popupError,
  formPreSubmitCallback,
  formAfterSubmitCallback,
}: IParamsInitformVacancyNotFound): TClearForm {
  const validateRules = {
    name: { required: true },
    surname: { required: true },
    phone: { required: true, phone: true },
    email: { required: true, email: true },
    consent: { consent: true },
    //- @TODO: селект с направленностью временно скрыт
    // focus: { required: true },
  };

  let params: IParamsInitFormVacancyNotFound = {
    formId,
    captchaId,
    popupSuccess,
    popupError,
    errorElementsSelectors: ERROR_VACANCY_NOT_FOUND_ELEMENTS_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_FORM,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formVacancyNotFound__loader",
    selectorSubmitButton: ".js-formVacancyNotFound__button",
    selectorsForFiles: {
      selectorWrapper: ".js-formVacancyNotFound__fileWrapper",
      selectorInput: "#js-formVacancyNotFound__inputFile",
    },
    //- @TODO: селект с направленностью временно скрыт
    // selectNames: ["focus"],
  };

  if (formPreSubmitCallback) {
    params.formPreSubmitCallback = formPreSubmitCallback;
  }

  if (formAfterSubmitCallback) {
    params.formAfterSubmitCallback = formAfterSubmitCallback;
  }

  const clearForm = initForm(params);

  return clearForm;
}
