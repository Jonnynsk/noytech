import { shortenString } from "../../helpers/shortenString";

const SHORT_TITLE = 45;
const SHORT_TEXT = 124;

const newsCardTitle: NodeListOf<HTMLElement> = document.querySelectorAll(
  ".js-newsCard__title",
);

const newsCardText: NodeListOf<HTMLElement> =
  document.querySelectorAll(".js-newsCard__text");

export function shortTitleNewsCard(title: string) {
  return shortenString(title, SHORT_TITLE);
}

export function shortTextNewsCard(text: string) {
  return shortenString(text, SHORT_TEXT);
}

function initTitles() {
  const titles = Array.from(newsCardTitle);

  titles.forEach((title) => {
    title.innerText = shortTitleNewsCard(title.innerText);
  });
}

function initTexts() {
  const texts = Array.from(newsCardText);

  texts.forEach((text) => {
    text.innerText = shortTextNewsCard(text.innerText);
  });
}

export function initNewsCards({ withText = true } = {}) {
  initTitles();
  if (withText) {
    initTexts();
  }
}
