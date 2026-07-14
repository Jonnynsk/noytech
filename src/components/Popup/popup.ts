import { EDomEvent } from "../../enums";
import { hideElement } from "../../helpers/toggleShow";
import { NullableHtmlButton, NullableHtmlElement } from "../../types";
import { initCloseModalByBackgroundEsc } from "../Modal/modal";

interface IPopup {
  element: HTMLElement;
  buttonCallback(): void;
  buttonWithHide: boolean;
}
interface IInitResultPopups {
  popups?: IPopup[];
}

export function initResultPopups({ popups }: IInitResultPopups = {}) {
  if (popups?.length) {
    popups.forEach((popup) => {
      const button: NullableHtmlButton =
        popup.element.querySelector(".js-popup__button");

      if (button) {
        button.addEventListener(EDomEvent.CLICK, () => {
          if (popup.buttonCallback) {
            popup.buttonCallback();
          }

          if (popup.buttonWithHide) {
            hideElement(popup.element);
          }
        });
      }

      initCloseModalByBackgroundEsc(popup.element, () =>
        hideElement(popup.element),
      );
    });
  } else {
    const _popups: NodeListOf<HTMLElement> =
      document.querySelectorAll(".js-popup");

    if (_popups.length) {
      Array.from(_popups).forEach((popup) => {
        const button: NullableHtmlButton =
          popup.querySelector(".js-popup__button");

        if (button) {
          button.addEventListener(EDomEvent.CLICK, () => {
            hideElement(popup);
          });
        }

        initCloseModalByBackgroundEsc(popup, () => hideElement(popup));
      });
    }
  }
}

export function setTitlePopup(popup: NullableHtmlElement, text: string) {
  if (popup) {
    const titleElem: NullableHtmlElement =
      popup.querySelector(".js-popup__title");

    if (titleElem) {
      titleElem.innerText = text;
    }
  }
}
