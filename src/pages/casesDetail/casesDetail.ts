import "./casesDetail.scss";
import { onloadFunctionCaptcha } from "../../components/Form/form";
import { NullableHtmlElement } from "../../types";
import { initPageScale } from "../../helpers/initPageScale";
import { initLayout } from "../../components/Layout/layout";
import { initBreadcrumbs } from "../../components/Breadcrumbs/breadcrumbs";
import {
  initModalCooperation,
  initTriggersModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initResultPopups } from "../../components/Popup/popup";
import { initButtonShare } from "../../components/ButtonShare/buttonShare";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

initPageScale();
initLayout({ popupError, popupSuccess });
initBreadcrumbs();

initTriggersModalCooperation({
  selectorsTriggers: [
    ".js-header__requestButton",
    ".js-casesDetailMainBlock__orderButton",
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

initButtonShare(".js-casesDetailMainBlock__shareButton");

function changeFontSize() {
  const container: NullableHtmlElement = document.querySelector(
    ".js-casesDetailMainBlock",
  );
  const textElement: NullableHtmlElement = document.querySelector(
    ".js-casesDetailMainBlock__title",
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
