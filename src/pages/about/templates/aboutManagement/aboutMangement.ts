import { shortenString } from "../../../../helpers/shortenString";
import { NullableHtmlElement } from "../../../../types";

const managersCardList: NodeListOf<HTMLElement> =
  document.querySelectorAll(".js-managerCard");

export function initManagerCards() {
  const _list: HTMLElement[] = Array.from(managersCardList);
  const maxLengthText = 52;

  if (_list.length) {
    _list.forEach((item) => {
      const _text: NullableHtmlElement = item.querySelector(
        ".js-managerCard__text",
      );

      if (_text) {
        _text.innerText = shortenString(_text?.innerText ?? "", maxLengthText);
      }
    });
  }
}
