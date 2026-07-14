import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";

import { initFormInternship } from "./formInternship";
import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

interface IInitInternship {
  selectorsTriggers: string[];
}

const modalInternship: NullableHtmlElement = document.querySelector(
  ".js-modalInternship",
);

const closeButtonModalInternship: NullableHtmlButton = document.querySelector(
  ".js-modalInternship__closeButton",
);

// прокидывать селекторы вместе с символом (например . или #)
// можно использовать initTriggersModalInternship в разных компонентах, если за раз прокинуть селекторы не удается
export function initTriggersModalInternship({
  selectorsTriggers,
}: IInitInternship) {
  closeButtonModalInternship?.addEventListener(EDomEvent.CLICK, () => {
    hideElement(modalInternship);
  });

  if (selectorsTriggers?.length) {
    selectorsTriggers.forEach((selector) => {
      const _trigger: NullableHtmlElement = document.querySelector(selector);

      _trigger?.addEventListener(EDomEvent.CLICK, () => {
        showElement(modalInternship, EStyleDisplay.FLEX);
      });
    });
  }
}

interface IParamsInitModalInternship {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TCloseModalInternship = () => void;

export function initModalInternship({
  formId = "",
  captchaId = "",
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalInternship): TCloseModalInternship {
  const clearForm = initFormInternship({
    formId,
    captchaId,
    popupSuccess,
    popupError,
  });

  closeButtonModalInternship?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalInternship);
  };

  initCloseModalByBackgroundEsc(modalInternship, closeModal);
  return closeModal;
}
