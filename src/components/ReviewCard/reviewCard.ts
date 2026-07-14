import { shortenString } from "../../helpers/shortenString";

import { NullableHtmlElement } from "../../types";

const reviewCards: NodeListOf<HTMLElement> =
  document.querySelectorAll(".js-reviewCard");

export function initReviewCards() {
  const _reviews: HTMLElement[] = Array.from(reviewCards);
  const tabletMobileBetweenbBeakpoint = 565;
  const isMobile = window.innerWidth <= tabletMobileBetweenbBeakpoint;
  const countCharsShort = isMobile ? 55 : 118;

  if (_reviews.length) {
    _reviews.forEach((review) => {
      const text: NullableHtmlElement = review.querySelector(
        ".js-reviewCard__text",
      );

      if (text) {
        text.innerText = shortenString(text.innerText, countCharsShort);
      }
    });
  }
}
