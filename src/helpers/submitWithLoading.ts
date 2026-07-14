import { NullableHtmlButton, NullableHtmlElement } from "../types";
import { hideElement, showElement } from "./toggleShow";

export async function submitWithLoading<T>(
  submitButton: NullableHtmlButton,
  loader: NullableHtmlElement,
  asyncSubmit: () => Promise<T>,
) {
  if (submitButton) {
    submitButton.disabled = true;
  }
  if (loader) {
    showElement(loader);
  }

  await asyncSubmit();

  if (loader) {
    hideElement(loader);
  }

  if (submitButton) {
    submitButton.disabled = false;
  }
}
