import { initClickOutside } from "../../helpers/clickOutSide";
import { hideElement, showElement } from "../../helpers/toggleShow";

import { EDomEvent, EStyleDisplay } from "../../enums";

import { NullableHtmlButton, NullableHtmlElement } from "../../types";

function initButtonCopyLink(button: HTMLButtonElement) {
  button.addEventListener(EDomEvent.CLICK, () => {
    if (typeof window !== "undefined") {
      let url = document.location.href;

      navigator.clipboard.writeText(url).then(
        function () {
          console.log("Copied!");
        },
        function (e) {
          console.log("Copy error", e);
        },
      );
    }
  });
}

export function initButtonShare(classNameWrapper: string) {
  const wrapperElem: NullableHtmlElement =
    document.querySelector(classNameWrapper);

  let isVisiblePopup: boolean = false;

  const setIsVisible = (value: boolean) => (isVisiblePopup = value);

  if (wrapperElem) {
    const button: NullableHtmlButton =
      wrapperElem.querySelector(".js-buttonShare");
    const popupShare: NullableHtmlElement =
      wrapperElem.querySelector(".js-sharePopup");

    const copyButton: NullableHtmlButton = popupShare
      ? popupShare.querySelector(".js-sharePopup__copy")
      : null;

    if (copyButton) {
      initButtonCopyLink(copyButton);
    }

    const showPopup = () => {
      setIsVisible(true);
      showElement(popupShare, EStyleDisplay.FLEX);
    };

    const hidePopup = () => {
      setIsVisible(false);
      hideElement(popupShare);
    };

    button &&
      popupShare &&
      button.addEventListener(EDomEvent.CLICK, () =>
        isVisiblePopup ? hidePopup() : showPopup(),
      );

    initClickOutside({
      element: popupShare,
      callbackOutside: hidePopup,
    });
  }
}
