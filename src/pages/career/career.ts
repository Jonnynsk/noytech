import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";
import {
  initModalCooperation,
  initTriggersModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import {
  initModalInternship,
  initTriggersModalInternship,
} from "../../components/Form/FormInternship/modalInternship";
import { initFormVacancyNotFound } from "../../components/Form/FormVacancyNotFound/formVacancyNotFound";
import {
  initModalVacancyNotFound,
  initTriggersModalVacancyNotFound,
  setTypeVacancyWithView,
} from "../../components/Form/FormVacancyNotFound/modalVacancyNotFound";
import { initLayout } from "../../components/Layout/layout";
import { initResultPopups } from "../../components/Popup/popup";
import { initPageScale } from "../../helpers/initPageScale";
import { NullableHtmlElement } from "../../types";

import "./career.scss";
import { onloadFunctionCaptcha } from "../../components/Form/form";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

const header = document.querySelector(".js-header") as HTMLElement;
if (header) {
  header.dataset.scrollThreshold = "550";
}

initLayout({ popupError, popupSuccess });
initPageScale();
initBreadcrumbs();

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

initModalVacancyNotFound({
  formId: "#vacancyNotFoundForm",
  captchaId: "modalVacancyNotFoundCaptcha",
  popupError: popupError,
  popupSuccess: popupSuccess,
});

initTriggersModalVacancyNotFound({
  selectorsTriggers: [".js-careerVacancyList__vacancyCardButton"],
  isManyElementsBySelector: true,
  callbackOpenModal: (trigger) => {
    const dataType: string = trigger.getAttribute("data-type") ?? "";
    setTypeVacancyWithView(dataType);
  },
});

initModalInternship({
  formId: "#formInternship",
  captchaId: "modalInternshipCaptcha",
  popupError,
  popupSuccess,
});

initTriggersModalInternship({
  selectorsTriggers: [".js-careerInternship__button"],
});

initFormVacancyNotFound({
  formId: "#careerVacancyPageForm",
  captchaId: "formVacancyNotFoundCaptcha",
  popupError,
  popupSuccess,
});

onloadFunctionCaptcha();
