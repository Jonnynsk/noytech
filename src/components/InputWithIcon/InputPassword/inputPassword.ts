import { hideElement, showElement } from "../../../helpers/toggleShow";

import {
  NullableHtmlButton,
  NullableHtmlElement,
  NullableHtmlInput,
} from "../../../types";

import { ETypeInput } from "../../../enums";

function togglePassword(
  input: NullableHtmlInput,
  eye: NullableHtmlElement,
  eyeClose: NullableHtmlElement,
) {
  if (input && eye && eyeClose) {
    let isTypeText = input.getAttribute("type") === ETypeInput.TEXT;

    if (isTypeText) {
      input.setAttribute("type", ETypeInput.PASSWORD);
      showElement(eye);
      hideElement(eyeClose);
    } else {
      input.setAttribute("type", ETypeInput.TEXT);
      showElement(eyeClose);
      hideElement(eye);
    }
  }
}

export function initInputPassword() {
  const wrapperInputPassword = document.querySelector(".js-inputPassword");

  if (wrapperInputPassword) {
    const nativeInputs = wrapperInputPassword.getElementsByTagName("input");
    const _input: NullableHtmlInput = nativeInputs[0] ?? null;
    const button: NullableHtmlButton = wrapperInputPassword.querySelector(
      ".js-inputPassword__buttonEye",
    );
    const eye: NullableHtmlElement | undefined = button?.querySelector(
      ".js-inputPassword__iconEye",
    );
    const eyeClose: NullableHtmlElement | undefined = button?.querySelector(
      ".js-inputPassword__iconCloseEye",
    );

    if (_input) {
      _input.setAttribute("type", ETypeInput.PASSWORD);
    }

    if (eye && eyeClose) {
      showElement(eye);
      hideElement(eyeClose);
    }

    if (button && eye && eyeClose) {
      button.addEventListener("click", () =>
        togglePassword(_input, eye, eyeClose),
      );
    }
  }
}
