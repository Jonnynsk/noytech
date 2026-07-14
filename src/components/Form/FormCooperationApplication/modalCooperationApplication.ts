import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";
import {
  IParamsInitFormCooperation,
  initFormCooperation,
} from "./formCooperationApplication";

// @TODO: селект сервиса временно скрыт, удалить, если не понадобится
// import { initSelects } from "../../Select/select";
import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

interface IInitCooperationApplication {
  selectorsTriggers: string[];
  selectorsTriggersByAll?: string[]; // если нужно повешать листенер на все элементы по этому селектору
  callbackOpenModal?(): void;
}

const modalCooperationApplication: NullableHtmlElement = document.querySelector(
  ".js-modalCooperationApplication",
);

const closeButtonModalCooperation: NullableHtmlButton = document.querySelector(
  ".js-modalCooperationApplication__closeButton",
);

// прокидывать селекторы вместе с символом (например . или #)
// можно использовать initTriggersModalCooperation в разных компонентах, если за раз прокинуть селекторы не удается
export function initTriggersModalCooperation({
  selectorsTriggers,
  selectorsTriggersByAll,
  callbackOpenModal,
}: IInitCooperationApplication) {
  closeButtonModalCooperation?.addEventListener(EDomEvent.CLICK, () => {
    hideElement(modalCooperationApplication);
    // Очищаем атрибут при закрытии модалки
    modalCooperationApplication?.removeAttribute("data-triggered-by");
  });

  if (selectorsTriggers?.length) {
    selectorsTriggers.forEach((selector) => {
      const _trigger: NullableHtmlElement = document.querySelector(selector);

      _trigger?.addEventListener(EDomEvent.CLICK, () => {
        // Устанавливаем атрибут для отслеживания источника триггера
        modalCooperationApplication?.setAttribute(
          "data-triggered-by",
          selector,
        );
        showElement(modalCooperationApplication, EStyleDisplay.FLEX);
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
          // Устанавливаем атрибут для отслеживания источника триггера
          modalCooperationApplication?.setAttribute(
            "data-triggered-by",
            selector,
          );
          showElement(modalCooperationApplication, EStyleDisplay.FLEX);
          if (callbackOpenModal) {
            callbackOpenModal();
          }
        });
      });
    });
  }
}

interface IParamsInitModalCooperation extends IParamsInitFormCooperation {}

type TCloseModalCooperation = () => void;

export function initModalCooperation({
  formId = "",
  captchaId = "",
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalCooperation): TCloseModalCooperation {
  // инит формы

  // @TODO: селект сервиса временно скрыт, удалить, если не понадобится
  // const _select: NullableHtmlElement = document.querySelector(
  //   ".js-formCooperationApplication__selectService",
  // );

  // initSelects(_select);

  const clearForm = initFormCooperation({
    formId,
    captchaId,
    popupSuccess,
    popupError,
  });

  closeButtonModalCooperation?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalCooperationApplication);
    // Очищаем атрибут при закрытии модалки
    modalCooperationApplication?.removeAttribute("data-triggered-by");
  };

  initCloseModalByBackgroundEsc(modalCooperationApplication, closeModal);

  return closeModal;
}
