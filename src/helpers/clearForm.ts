import { NullableHtmlElement } from "../types";

export function clearForm(
  form: HTMLFormElement,
  formErrorElements: Record<string, NullableHtmlElement>,
) {
  form.reset();
  for (let key in formErrorElements) {
    let elem: NullableHtmlElement = formErrorElements[key];
    if (elem) {
      elem.innerText = "";
    }
  }
}
