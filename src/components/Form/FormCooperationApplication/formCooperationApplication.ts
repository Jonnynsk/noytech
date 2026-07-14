import { NullableHtmlElement } from "./../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_REQUEST,
} from "../../../constants/translatedText";
import { TClearForm, initForm } from "../form";

const ERROR_ELEMENTS_COOPERATION_ID = {
  name: "#js-formCooperationApplication__inputNameError",
  companyName: "#js-formCooperationApplication__inputCompanyError",
  phone: "#js-formCooperationApplication__inputPhoneError",
  email: "#js-formCooperationApplication__inputEmailError",
  comment: "#js-formCooperationApplication__inputCommentError",
  files: "#js-formCooperationApplication__inputFileError",
  consent: "#js-formCooperationApplication__checkboxError",
  // @TODO: селект сервиса временно скрыт, удалить, если не понадобится
  // service: "#js-formCooperationApplication__inputServiceError",
};

export interface IParamsInitFormCooperation {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

export function initFormCooperation({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormCooperation): TClearForm {
  const validateRules = {
    name: { required: true },
    companyName: { required: true },
    phone: { required: true, phone: true },
    email: { required: true, email: true },
    consent: { consent: true },
    // @TODO: селект сервиса временно скрыт, удалить если не понадобится
    // service: { required: true },
  };

  const clearForm = initForm({
    formId,
    captchaId,
    popupSuccess,
    popupError,
    errorElementsSelectors: ERROR_ELEMENTS_COOPERATION_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_REQUEST,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formCooperationApplication__loader",
    selectorSubmitButton: ".js-formCooperationApplication__button",
    selectorsForFiles: {
      selectorWrapper: ".js-formCooperationApplication__fileWrapper",
      selectorInput: "#js-formCooperationApplication__inputFile",
    },
    // @TODO: селект сервиса временно скрыт, удалить если не понадобится
    // selectNames: ["service"],
  });

  return clearForm;
}
