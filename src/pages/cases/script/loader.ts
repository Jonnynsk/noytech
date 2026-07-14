import { hideElement, showElement } from "../../../helpers/toggleShow";
import { NullableHtmlElement } from "../../../types";

export enum EModeLoaderPosition {
  Default = "default",
  Bottom = "bottom",
}

export function toogleShowLoader(
  isLoading: boolean,
  mode?: EModeLoaderPosition,
) {
  const loader: NullableHtmlElement =
    document.querySelector(".js-cases__loader");

  if (loader) {
    loader.style.top =
      mode === EModeLoaderPosition.Bottom ? "auto" : "calc(50% - 40px)";
    loader.style.bottom =
      mode === EModeLoaderPosition.Bottom ? "-70px" : "auto";

    isLoading ? showElement(loader) : hideElement(loader);
  }
}
