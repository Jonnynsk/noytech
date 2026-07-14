import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";
import { initButtonShare } from "../../components/ButtonShare/buttonShare";
import {
  initTriggersModalCooperation,
  initModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initFormNewsLetter } from "../../components/Form/FormNewsLetter/formNewsLetter";
import { initLayout } from "../../components/Layout/layout";
import { initNewsCards } from "../../components/NewsCard/newsCard";
import { initResultPopups } from "../../components/Popup/popup";
import { initPageScale } from "../../helpers/initPageScale";
import { NullableHtmlElement } from "../../types";

import "./newsDetail.scss";
import { onloadFunctionCaptcha } from "../../components/Form/form";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

const header = document.querySelector(".js-header") as HTMLElement;
if (header) {
  header.dataset.scrollThreshold = "180";
}

initNewsCards();
initPageScale();
initLayout({ popupError, popupSuccess });
initBreadcrumbs();

initTriggersModalCooperation({
  selectorsTriggers: [
    ".js-header__requestButton",
    ".js-newsDetailMain__orderButton",
  ],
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

initFormNewsLetter({
  formId: "#newsDetail__formNewsLetter",
  captchaId: "formNewsLetterCaptcha",
  popupError,
  popupSuccess,
});

initButtonShare(".js-newsDetailMain__shareButton");

function changeFontSize() {
  const container: NullableHtmlElement =
    document.querySelector(".js-newsDetailMain");
  const textElement: NullableHtmlElement = document.querySelector(
    ".js-newsDetailMain__title",
  );

  let fontSize = 32;

  if (textElement && container) {
    const padding = 24;
    const minFontSize = 12;
    textElement.style.fontSize = fontSize + "px";

    // Уменьшаем размер шрифта, пока текст не поместится в контейнер

    const resizeFont = () => {
      if (
        textElement.scrollWidth > container.clientWidth - padding &&
        fontSize > minFontSize
      ) {
        fontSize -= 0.2;
        textElement.style.fontSize = fontSize + "px";
        textElement.style.lineHeight = `${fontSize * 1.12}px`;
        requestAnimationFrame(resizeFont);
      }
    };

    resizeFont();
  }
}

let isMobile = window.innerWidth <= 475;

if (isMobile) {
  document.addEventListener("DOMContentLoaded", changeFontSize);
}

onloadFunctionCaptcha();
