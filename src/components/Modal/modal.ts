import { EDomEvent, EKeyboardCode } from "../../enums";
import { NullableHtmlElement } from "../../types";

export function initCloseModalByBackgroundEsc(
  modal: NullableHtmlElement | undefined,
  onClose: Function,
) {
  const modalBackground: NullableHtmlElement | undefined = modal?.querySelector(
    ".js-modal__background",
  );

  if (modalBackground) {
    modalBackground.addEventListener(EDomEvent.CLICK, () => onClose());
  }

  document.addEventListener(EDomEvent.KEYUP, (e: KeyboardEvent) => {
    if (e.key === EKeyboardCode.ESCAPE) {
      onClose();
    }
  });
}
