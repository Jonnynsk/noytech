import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";
import {
  IParamsInitFormFeedbackSuggestions,
  initFormFeedbackSuggestions,
} from "./formFeedbackSuggestions";

import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

interface IInitFeedbackSuggestions {
  selectorsTriggers: string[];
  selectorsTriggersByAll?: string[]; // если нужно повешать листенер на все элементы по этому селектору
  callbackOpenModal?(): void;
}

const modalFeedbackSuggestions: NullableHtmlElement = document.querySelector(
  ".js-modalFeedbackSuggestions",
);

const closeButtonModalFeedbackSuggestions: NullableHtmlButton =
  document.querySelector(".js-modalFeedbackSuggestions__closeButton");

// прокидывать селекторы вместе с символом (например . или #)
// можно использовать initTriggersModalFeedbackSuggestions в разных компонентах, если за раз прокинуть селекторы не удается
export function initTriggersModalFeedbackSuggestions({
  selectorsTriggers,
  selectorsTriggersByAll,
  callbackOpenModal,
}: IInitFeedbackSuggestions) {
  closeButtonModalFeedbackSuggestions?.addEventListener(EDomEvent.CLICK, () => {
    hideElement(modalFeedbackSuggestions);
  });

  if (selectorsTriggers?.length) {
    selectorsTriggers.forEach((selector) => {
      const _trigger: NullableHtmlElement = document.querySelector(selector);

      _trigger?.addEventListener(EDomEvent.CLICK, () => {
        showElement(modalFeedbackSuggestions, EStyleDisplay.FLEX);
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
          showElement(modalFeedbackSuggestions, EStyleDisplay.FLEX);
          if (callbackOpenModal) {
            callbackOpenModal();
          }
        });
      });
    });
  }
}

interface IParamsInitModalFeedbackSuggestions
  extends IParamsInitFormFeedbackSuggestions {}

type TCloseModalFeedbackSuggestions = () => void;

export function initModalFeedbackSuggestions({
  formId = "",
  captchaId = "",
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalFeedbackSuggestions): TCloseModalFeedbackSuggestions {
  const clearForm = initFormFeedbackSuggestions({
    formId,
    captchaId,
    popupSuccess,
    popupError,
  });

  closeButtonModalFeedbackSuggestions?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalFeedbackSuggestions);
  };

  initCloseModalByBackgroundEsc(modalFeedbackSuggestions, closeModal);

  return closeModal;
}
