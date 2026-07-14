import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";
import {
  IParamsInitFormCalculator,
  initFormCalculator,
} from "./formCalculator";

import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

interface IInitCalculator {
  selectorsTriggers: string[];
  selectorsTriggersByAll?: string[];
  callbackOpenModal?(): void;
}

const modalCalculator: NullableHtmlElement = document.querySelector(
  ".js-modalCalculator",
);

const closeButtonModalCalculator: NullableHtmlButton = document.querySelector(
  ".js-modalCalculator__closeButton",
);

export function initTriggersModalCalculator({
  selectorsTriggers,
  selectorsTriggersByAll,
  callbackOpenModal,
}: IInitCalculator) {
  closeButtonModalCalculator?.addEventListener(EDomEvent.CLICK, () => {
    hideElement(modalCalculator);
  });

  if (selectorsTriggers?.length) {
    selectorsTriggers.forEach((selector) => {
      const _trigger: NullableHtmlElement = document.querySelector(selector);

      _trigger?.addEventListener(EDomEvent.CLICK, () => {
        showElement(modalCalculator, EStyleDisplay.FLEX);
        if (callbackOpenModal) {
          callbackOpenModal();
        }
      });
    });
  }

  if (selectorsTriggersByAll?.length) {
    selectorsTriggersByAll.forEach((selector) => {
      const _triggers: NodeListOf<HTMLElement> =
        document.querySelectorAll(selector);

      _triggers.forEach((trigger) => {
        trigger?.addEventListener(EDomEvent.CLICK, () => {
          showElement(modalCalculator, EStyleDisplay.FLEX);
          if (callbackOpenModal) {
            callbackOpenModal();
          }
        });
      });
    });
  }
}

interface IParamsInitModalCalculator extends IParamsInitFormCalculator {}

type TCloseModalCalculator = () => void;

export function initModalCalculator({
  formId = "",
  captchaId = "",
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalCalculator): TCloseModalCalculator {
  const clearForm = initFormCalculator({
    formId,
    captchaId,
    popupSuccess,
    popupError,
  });

  closeButtonModalCalculator?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
    hideElement(modalCalculator);
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalCalculator);
  };

  initCloseModalByBackgroundEsc(modalCalculator, closeModal);

  return closeModal;
}
