import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";
import {
  initTriggersModalCooperation,
  initModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initLayout } from "../../components/Layout/layout";
import { initResultPopups } from "../../components/Popup/popup";
import { initPageScale } from "../../helpers/initPageScale";
import { NullableHtmlElement } from "../../types";

import "./ourTeam.scss";
import { onloadFunctionCaptcha } from "../../components/Form/form";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

const header = document.querySelector(".js-header") as HTMLElement;
if (header) {
  header.dataset.scrollThreshold = "450";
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

onloadFunctionCaptcha();
