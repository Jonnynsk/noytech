import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";
import {
  IParamsInitFormCalculatorOversized,
  initFormCalculatorOversized,
} from "./formCalculatorOversized";

import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

interface IInitCalculator {
  selectorsTriggers: string[];
  selectorsTriggersByAll?: string[];
  callbackOpenModal?(): void;
}

const modalCalculatorOversized: NullableHtmlElement = document.querySelector(
  ".js-modalCalculatorOversized",
);

const closeButtonModalCalculatorOversized: NullableHtmlButton =
  document.querySelector(".js-modalCalculatorOversized__closeButton");

export function initTriggersModalCalculatorOversized({
  selectorsTriggers,
  selectorsTriggersByAll,
  callbackOpenModal,
}: IInitCalculator) {
  closeButtonModalCalculatorOversized?.addEventListener(EDomEvent.CLICK, () => {
    hideElement(modalCalculatorOversized);
  });

  if (selectorsTriggers?.length) {
    selectorsTriggers.forEach((selector) => {
      const _trigger: NullableHtmlElement = document.querySelector(selector);

      _trigger?.addEventListener(EDomEvent.CLICK, () => {
        showElement(modalCalculatorOversized, EStyleDisplay.FLEX);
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
          showElement(modalCalculatorOversized, EStyleDisplay.FLEX);
          if (callbackOpenModal) {
            callbackOpenModal();
          }
        });
      });
    });
  }
}

interface IParamsInitModalCalculatorOversized
  extends IParamsInitFormCalculatorOversized {}

type TCloseModalCalculatorOversized = () => void;

export function initModalCalculatorOversized({
  formId = "",
  captchaId = "",
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalCalculatorOversized): TCloseModalCalculatorOversized {
  const clearForm = initFormCalculatorOversized({
    formId,
    captchaId,
    popupSuccess,
    popupError,
  });

  closeButtonModalCalculatorOversized?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
    hideElement(modalCalculatorOversized);
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalCalculatorOversized);
  };

  initCloseModalByBackgroundEsc(modalCalculatorOversized, closeModal);

  return closeModal;
}
