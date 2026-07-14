import { shortenString } from "../../helpers/shortenString";

import { NullableHtmlElement } from "../../types";

export function initReviewBigCards() {
  const _cards: NodeListOf<HTMLElement> =
    document.querySelectorAll(".js-reviewBigCard");

  const arrayCards = Array.from(_cards);
  const countCharsShort = 134;

  if (arrayCards.length) {
    arrayCards.forEach((item) => {
      const text: NullableHtmlElement = item.querySelector(
        ".js-reviewBigCard__text",
      );

      if (text) {
        text.innerText = shortenString(text.innerText, countCharsShort);
      }
    });
  }
}
