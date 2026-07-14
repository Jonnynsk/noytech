import { shortenString } from "../../helpers/shortenString";

const SHORT_TITLE = 86;
const SHORT_TEXT = 124;

const casesCardTitle: NodeListOf<HTMLElement> = document.querySelectorAll(
  ".js-casesCard__title",
);

const casesCardText: NodeListOf<HTMLElement> = document.querySelectorAll(
  ".js-casesCard__text",
);

export function shortTitleCasesCard(title: string) {
  return shortenString(title, SHORT_TITLE);
}

export function shortTextCasesCard(text: string) {
  return shortenString(text, SHORT_TEXT);
}

function initTitles() {
  const titles = Array.from(casesCardTitle);

  titles.forEach((title) => {
    title.innerText = shortTitleCasesCard(title.innerText);
  });
}

function initTexts() {
  const texts = Array.from(casesCardText);

  texts.forEach((text) => {
    text.innerText = shortTextCasesCard(text.innerText);
  });
}

export function initCasesCards({ withText = true } = {}) {
  initTitles();
  if (withText) {
    initTexts();
  }
}
