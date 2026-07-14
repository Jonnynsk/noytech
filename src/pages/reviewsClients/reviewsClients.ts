import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";
import {
  initTriggersModalCooperation,
  initModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initFormFeedback } from "../../components/Form/FormFeedback/formFeedback";
import { initLayout } from "../../components/Layout/layout";
import { initResultPopups } from "../../components/Popup/popup";
import { initReviewBigCards } from "../../components/ReviewBigCard/reviewBigCard";
import { initPageScale } from "../../helpers/initPageScale";
import { NullableHtmlElement } from "../../types";

import "./reviewsClient.scss";
import { onloadFunctionCaptcha } from "../../components/Form/form";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

initPageScale();
initReviewBigCards();
initLayout({ popupError, popupSuccess });
initBreadcrumbs();

initFormFeedback({
  formId: "#js-reviewsClientFeedback__form",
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

onloadFunctionCaptcha();
