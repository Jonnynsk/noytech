import { initPageScale } from "../../helpers/initPageScale";

import { initReviewCards } from "../../components/ReviewCard/reviewCard";
import { initLayout } from "../../components/Layout/layout";
import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";

import { initAboutSlider } from "./templates/aboutReviews/components/aboutReviewsSlider/aboutReviewsSlider";
import { initManagerCards } from "./templates/aboutManagement/aboutMangement";
import { initAboutManagement } from "./templates/aboutManagement/aboutManagement";
import { initAboutDirectionActivity } from "./templates/aboutDirectionActivity/avoutDirectionActivity";

import "./about.scss";
import { NullableHtmlElement } from "../../types";
import {
  initModalCooperation,
  initTriggersModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initResultPopups } from "../../components/Popup/popup";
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

initManagerCards();
initAboutSlider();
initPageScale();
initReviewCards();
initAboutManagement();
initLayout({ popupError, popupSuccess });
initBreadcrumbs();
initAboutDirectionActivity();

initTriggersModalCooperation({
  selectorsTriggers: [".js-header__requestButton"],
  selectorsTriggersByAll: [".js-buttonForModalCooperation"],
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
