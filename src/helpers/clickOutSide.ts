import { EDomEvent } from "../enums";
import { NullableHtmlElement } from "../types";

interface IParamsClickOutside {
  element: NullableHtmlElement;
  callbackOutside(): void;
}

export function initClickOutside({
  element = null,
  callbackOutside = () => {},
}: IParamsClickOutside) {
  if (element) {
    document.addEventListener(EDomEvent.MOUSE_DOWN, (e) => {
      if (!element.contains(e.target as Node)) {
        callbackOutside();
      }
    });
  }
}
