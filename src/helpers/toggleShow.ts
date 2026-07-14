import { EStyleDisplay } from "../enums";

import { NullableHtmlElement } from "../types";

export function toggleShow(
  elem: NullableHtmlElement,
  typeDisplay: EStyleDisplay = EStyleDisplay.BLOCK,
) {
  if (elem) {
    elem.style.display =
      elem.style.display === typeDisplay ? EStyleDisplay.NONE : typeDisplay;
  }
}

export function showElement(
  elem: NullableHtmlElement,
  typeDisplay: EStyleDisplay = EStyleDisplay.BLOCK,
) {
  if (elem) {
    elem.style.display = typeDisplay;
  }
}

export function hideElement(elem: NullableHtmlElement): NullableHtmlElement {
  if (elem) {
    elem.style.display = EStyleDisplay.NONE;
  }

  return elem;
}
