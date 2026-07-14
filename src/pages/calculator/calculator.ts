import "./calculator.scss";

import { initCalculatorOptions } from "./templates/calculatorOptions";
import { initPageScale } from "../../helpers/initPageScale";
import { initSelects } from "./select";
import { initLayout } from "../../components/Layout/layout";

import { NullableHtmlElement } from "../../types";
import {
  initModalCooperation,
  initTriggersModalCooperation,
} from "../../components/Form/FormCooperationApplication/modalCooperationApplication";
import { initResultPopups } from "../../components/Popup/popup";
import { initModalCalculator } from "../../components/Form/FormCalculator/modaCalculator";
import { initExtraServices } from "./templates/calculatorOptions/components/extraServices";
import { initModalCalculatorOversized } from "../../components/Form/FormCalculatorOversized/modaCalculatorOversized";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

const popupSuccessCalculator: NullableHtmlElement = document.querySelector(
  ".js-resultCalculatorConfirm",
);

initCalculatorOptions();
initPageScale();
initSelects(
  Array.from(document.querySelectorAll<HTMLElement>(".js-custom-select")),
);
initLayout({ popupError, popupSuccess });

initTriggersModalCooperation({
  selectorsTriggers: [".js-header__requestButton"],
});
initExtraServices();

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

const closeModalCalculator = initModalCalculator({
  formId: "#calculatorForm",
  captchaId: "modalCalculatorCaptcha",
  popupSuccess: popupSuccessCalculator,
  popupError: popupError,
});

if (popupSuccessCalculator && popupError) {
  initResultPopups({
    popups: [
      {
        element: popupSuccessCalculator,
        buttonCallback: closeModalCalculator,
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

// Аналогично для негабаритной модалки

const closeModalCalculatorOversized = initModalCalculatorOversized({
  formId: "#calculatorOversizedForm",
  captchaId: "modalCalculatorOversizedCaptcha",
  popupSuccess: popupSuccessCalculator,
  popupError: popupError,
});

if (popupSuccessCalculator && popupError) {
  initResultPopups({
    popups: [
      {
        element: popupSuccessCalculator,
        buttonCallback: closeModalCalculatorOversized,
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
