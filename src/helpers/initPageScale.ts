import { EDomEvent } from "../enums";
import { NullableMetaElement } from "../types";

export const mediaOrientationPortrait = window.matchMedia(
  "(orientation: portrait)",
);

export function setChangeOrientationCallback(callback: () => any) {
  mediaOrientationPortrait?.addEventListener(EDomEvent.CHANGE, callback);
}

export function getScreenWidth(isPortrait: boolean) {
  return isPortrait
    ? window.screen.width
    : document.documentElement.clientWidth;
}

function changeMetaViewport(content: string) {
  const meta: NullableMetaElement = document.querySelector(
    "meta[name='viewport']",
  );

  if (meta) {
    meta.setAttribute("content", content);
  }
}

const _changeMetaViewport = () => setMetaTagViewPort(changeMetaViewport);
setChangeOrientationCallback(_changeMetaViewport);

function setMetaTagViewPort(handleChangeViewPort: Function) {
  const laptopWidth = 768;
  const desktopWidth = 1440;
  let screenWidth = 0;

  const isPortrait = mediaOrientationPortrait.matches;

  // при портрете все ок, но при лендскейпе в сафари значения высоты и ширины динамически не меняются, остаются как и при портрете
  // т к в других браузерах window.screen.width === document.documentElement.clientWidth, то ориентир на сафари
  screenWidth = isPortrait
    ? window.screen.width
    : document.documentElement.clientWidth;

  if (screenWidth > laptopWidth && screenWidth < desktopWidth) {
    let scale = Math.floor((screenWidth / desktopWidth) * 100) / 100;
    handleChangeViewPort(
      `width=device-width; initial-scale=${scale}; maximum-scale=${scale}; user-scalable=no;`,
    );
  } else {
    handleChangeViewPort(
      "width=device-width; initial-scale=1; maximum-scale=1.0; user-scalable=no;",
    );
  }
}

// Добавлять функцию на каждую страницу
export function initPageScale() {
  _changeMetaViewport();
}
