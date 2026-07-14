import { NullableHtmlElement } from "../types";

export function setTextElement(elem: NullableHtmlElement, text: string) {
  if (elem) {
    elem.innerText = text;
  }
}
