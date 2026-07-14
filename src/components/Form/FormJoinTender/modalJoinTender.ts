import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";
import { initFormJoinTender } from "./formJoinTender";
import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

const modalJoinTender: NullableHtmlElement = document.querySelector(
  ".js-modalJoinTender",
);

const closeButtonJoinTender: NullableHtmlButton = document.querySelector(
  ".js-modalJoinTender__closeButton",
);

export function initTriggersModalJoinTender({ selectorTriggerElement = "" }) {
  if (selectorTriggerElement) {
    const _trigger: NullableHtmlElement = document.querySelector(
      selectorTriggerElement,
    );

    _trigger?.addEventListener(EDomEvent.CLICK, () => {
      showElement(modalJoinTender, EStyleDisplay.FLEX);
    });

    closeButtonJoinTender?.addEventListener(EDomEvent.CLICK, () => {
      hideElement(modalJoinTender);
    });
  }
}

interface IParamsInitModalJoinTender {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TCloseModalJoinTender = () => void;

export function initModalJoinTender({
  formId = "",
  captchaId = "",
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalJoinTender): TCloseModalJoinTender {
  const clearForm = initFormJoinTender({
    formId,
    captchaId,
    popupSuccess,
    popupError,
  });

  closeButtonJoinTender?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalJoinTender);
  };

  initCloseModalByBackgroundEsc(modalJoinTender, closeModal);

  return closeModal;
}
