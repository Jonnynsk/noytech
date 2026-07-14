import { initFormCooperation } from "../../components/Form/FormCooperationApplication/formCooperationApplication";
import {
  initModalCooperation,
  initTriggersModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initFormFeedback } from "../../components/Form/FormFeedback/formFeedback";
import { initFormInternship } from "../../components/Form/FormInternship/formInternship";
import { initFormVacancyNotFound } from "../../components/Form/FormVacancyNotFound/formVacancyNotFound";
import { initLayout } from "../../components/Layout/layout";
import { initResultPopups } from "../../components/Popup/popup";

import { initPageScale } from "../../helpers/initPageScale";
import { MOCK_APP } from "../../mock";
import { NullableHtmlElement } from "../../types";

import "./contacts.scss";
import { initContactsFeedback } from "./templates/contactsFeedback/contactsFeedback";
import { initContacts } from "./templates/contactsInfo";
import { initFormFeedbackSuggestions } from "../../components/Form/FormFeedbackSuggestions/formFeedbackSuggestions";
import { onloadFunctionCaptcha } from "../../components/Form/form";

declare const APP: {
  sessid: string;
  contactsData: Record<string, ICategory[]> | null;
};

export interface ICategory {
  coordinates: [number, number];
  subtitle: string;
  address: string;
  schedule: string;
  phone: string;
  phone2?: string;
  email: string | null;
  countryCode: string;
  countryLabel: string;
  cityCode: string;
  cityLabel: string;
  iconCard: string;
  iconMap: string;
  isMainOffice?: boolean;
  sort?: number;
}

let _contactsData = MOCK_APP.contactsData;

if (typeof APP !== "undefined" && APP.contactsData) {
  _contactsData = APP.contactsData;
} else {
  console.log(
    "Error: глобальная переменная APP не обнаружена. Используются mock данные",
  );
}

if (window) {
  window.addEventListener("load", () => {
    initContacts(_contactsData);
  });
}

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

initPageScale();
initLayout({ popupError, popupSuccess });

initContactsFeedback();

initFormFeedback({
  formId: "#contactsFormFeedback",
  captchaId: "formFeedbackCaptcha",
  popupSuccess: popupSuccess,
  popupError: popupError,
});

initTriggersModalCooperation({
  selectorsTriggers: [".js-header__requestButton"],
});

const closeModalCooperation = initModalCooperation({
  formId: "#applicationForCooperationForm",
  captchaId: "modalCooperationApplicationCaptcha",
  popupSuccess: popupSuccess,
  popupError: popupError,
});

if (popupSuccess && popupError) {
  initResultPopups({
    popups: [
      {
        element: popupSuccess,
        buttonCallback: closeModalCooperation,
        buttonWithHide: true,
      },
      {
        element: popupError,
        buttonCallback: () => {},
        buttonWithHide: true,
      },
    ],
  });
}

initFormVacancyNotFound({
  formId: "#contactsFormVacany",
  captchaId: "formVacancyNotFoundCaptcha",
  popupError,
  popupSuccess,
});

initFormInternship({
  formId: "#contactsFormInternship",
  captchaId: "formInternshipCaptcha",
  popupError,
  popupSuccess,
});

initFormCooperation({
  formId: "#contactsFormCooperation",
  captchaId: "formCooperationApplicationCaptcha",
  popupError,
  popupSuccess,
});

initFormFeedbackSuggestions({
  formId: "#contactsFormFeedbackSuggestions",
  captchaId: "formFeedbackSuggestionsCaptcha",
  popupError,
  popupSuccess,
});

onloadFunctionCaptcha();
