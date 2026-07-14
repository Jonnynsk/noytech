import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";
import { initFormVacancyFeedback } from "./formVacancyFeedback";
import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

const modalVacancyFeedback: NullableHtmlElement = document.querySelector(
  ".js-modalVacancyFeedback",
);

const closeButtonVacancyFeedback: NullableHtmlButton = document.querySelector(
  ".js-modalVacancyFeedback__closeButton",
);

export function initTriggersModalVacancyFeedback({
  selectorsTriggers = [],
}: {
  selectorsTriggers: string[];
}) {
  closeButtonVacancyFeedback?.addEventListener(EDomEvent.CLICK, () => {
    hideElement(modalVacancyFeedback);
  });

  if (selectorsTriggers?.length) {
    selectorsTriggers.forEach((selector) => {
      const _trigger: NullableHtmlElement = document.querySelector(selector);

      _trigger?.addEventListener(EDomEvent.CLICK, () => {
        showElement(modalVacancyFeedback, EStyleDisplay.FLEX);
      });
    });
  }
}

interface IParamsInitModalVacancyFeedback {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TCloseModalVacancyFeedback = () => void;

export function initModalVacancyFeedback({
  formId = "",
  captchaId = "",
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalVacancyFeedback): TCloseModalVacancyFeedback {
  const clearForm = initFormVacancyFeedback({
    formId,
    captchaId,
    popupSuccess,
    popupError,
  });

  closeButtonVacancyFeedback?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalVacancyFeedback);
  };

  initCloseModalByBackgroundEsc(modalVacancyFeedback, closeModal);

  return closeModal;
}
