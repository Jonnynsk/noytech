import { initPageScale } from "../../helpers/initPageScale";

import { initServicesListBlock } from "./templates/ServicesListBlock/servicesListBlock";
import { initLayout } from "../../components/Layout/layout";
import {
  initModalJoinTender,
  initTriggersModalJoinTender,
} from "../../components/Form/FormJoinTender/modalJoinTender";
import { initButtonList } from "../../components/ButtonList/buttonList";
import { initResultPopups } from "../../components/Popup/popup";
import { initFormFeedback } from "../../components/Form/FormFeedback/formFeedback";
import {
  initTriggersModalCooperation,
  initModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";

import { NullableHtmlElement } from "../../types";

import "./services.scss";
import { onloadFunctionCaptcha } from "../../components/Form/form";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

const header = document.querySelector(".js-header") as HTMLElement;
if (header) {
  header.dataset.scrollThreshold = "650";
}

initPageScale();
initServicesListBlock();
initButtonList();
initLayout({ popupError, popupSuccess });

// добавление слушателей для открытия модалок
initTriggersModalJoinTender({
  selectorTriggerElement: ".js-servicesTender__button",
});

initTriggersModalCooperation({
  selectorsTriggers: [".js-header__requestButton"],
  selectorsTriggersByAll: [".js-buttonForModalCooperation"],
});

// инициализация форм на странице и в модалках

initFormFeedback({
  formId: "#servicesFeedback__form",
  captchaId: "formFeedbackCaptcha",
  popupSuccess: popupSuccess,
  popupError: popupError,
});

const closeModalJoinTender = initModalJoinTender({
  formId: "#services__joinTenderModal",
  captchaId: "modalJoinTenderCaptcha",
  popupSuccess: popupSuccess,
  popupError: popupError,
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
        // @TODO: зарефакторить
        // ! т к попапы результата используются в нескольких местах, эта функция будет вызываться при любом закрытии попапа
        buttonCallback: () => {
          closeModalCooperation();
          closeModalJoinTender();
        },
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

onloadFunctionCaptcha();
