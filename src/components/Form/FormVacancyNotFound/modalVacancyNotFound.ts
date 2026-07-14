import { hideElement, showElement } from "../../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../../types";

import { initFormVacancyNotFound } from "./formVacancyNotFound";
import { initCloseModalByBackgroundEsc } from "../../Modal/modal";

interface IInitVacancyNotFound {
  selectorsTriggers: string[];
  isManyElementsBySelector?: boolean;

  callbackOpenModal?(trigger: HTMLElement): void;
}

const modalVacancyNotFound: NullableHtmlElement = document.querySelector(
  ".js-modalVacancyNotFound",
);

const closeButtonModalVacancyNotFound: NullableHtmlButton =
  document.querySelector(".js-modalVacancyNotFound__closeButton");

// прокидывать селекторы вместе с символом (например . или #)
// можно использовать initTriggersModalVacancyNotFound в разных компонентах, если за раз прокинуть селекторы не удается
export function initTriggersModalVacancyNotFound({
  selectorsTriggers,
  callbackOpenModal,
  isManyElementsBySelector = false,
}: IInitVacancyNotFound) {
  closeButtonModalVacancyNotFound?.addEventListener(EDomEvent.CLICK, () => {
    hideElement(modalVacancyNotFound);
  });

  if (selectorsTriggers?.length) {
    selectorsTriggers.forEach((selector) => {
      if (isManyElementsBySelector) {
        const _triggers: NodeListOf<HTMLElement> =
          document.querySelectorAll(selector);
        _triggers.forEach((trigger) => {
          trigger?.addEventListener(EDomEvent.CLICK, () => {
            showElement(modalVacancyNotFound, EStyleDisplay.FLEX);
            if (callbackOpenModal) {
              callbackOpenModal(trigger);
            }
          });
        });
      } else {
        const _trigger: NullableHtmlElement = document.querySelector(selector);
        _trigger?.addEventListener(EDomEvent.CLICK, () => {
          showElement(modalVacancyNotFound, EStyleDisplay.FLEX);
          if (callbackOpenModal) {
            callbackOpenModal(_trigger);
          }
        });
      }
    });
  }
}

interface IParamsInitModalVacancyNotFound {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

type TCloseModalVacancyNotFound = () => void;

const TYPE_VACANCY = "typeVacancy";

export function initModalVacancyNotFound({
  formId = "",
  captchaId,
  popupSuccess = null,
  popupError = null,
}: IParamsInitModalVacancyNotFound): TCloseModalVacancyNotFound {
  const clearForm = initFormVacancyNotFound({
    formId,
    captchaId,
    popupSuccess,
    popupError,
    formPreSubmitCallback: (formData) => {
      formData.set(TYPE_VACANCY, getTypeVacancy());
    },
    formAfterSubmitCallback: (formData) => {
      formData.delete(TYPE_VACANCY);
    },
  });

  closeButtonModalVacancyNotFound?.addEventListener(EDomEvent.CLICK, () => {
    clearForm();
  });

  const closeModal = () => {
    clearForm();
    hideElement(modalVacancyNotFound);
  };

  initCloseModalByBackgroundEsc(modalVacancyNotFound, closeModal);

  //- @TODO: селект с направленностью временно скрыт
  // initSelects(
  //   Array.from(
  //     document.querySelectorAll(".js-formVacancyNotFound__selectFocus"),
  //   ),
  // );

  return closeModal;
}

interface IGlobalStateModalVacancyNotFound {
  typeVacancy: string;
}

const globalStateModalVacancyNotFound: IGlobalStateModalVacancyNotFound = {
  typeVacancy: "",
};

export function setTypeVacancy(type: string) {
  globalStateModalVacancyNotFound.typeVacancy = type;
}

export function getTypeVacancy() {
  return globalStateModalVacancyNotFound.typeVacancy;
}

export function setTypeVacancyWithView(type: string) {
  setTypeVacancy(type);
  setViewTypeVacancy(type);
  setHiddenViewTypeVacancy(type);
}

function setViewTypeVacancy(title: string) {
  const viewTypeVacancy: NullableHtmlElement | undefined =
    modalVacancyNotFound?.querySelector(".js-formVacancyNotFound__vacancyName");

  if (viewTypeVacancy) {
    viewTypeVacancy.innerText = title;
  }
}

function setHiddenViewTypeVacancy(title: string) {
  const viewTypeVacancyHidden: NullableHtmlElement | undefined =
    modalVacancyNotFound
      ?.querySelector(".js-formVacancyNotFound__hiddenInput")
      ?.querySelector("input");

  if (viewTypeVacancyHidden) {
    viewTypeVacancyHidden.setAttribute("value", title);
  }
}
