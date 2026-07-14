import { ICasesCard } from "../../helpers/api/getCasesList";
import { createElement } from "../../helpers/createDomElement";

import { ETypeTag, createTag } from "../Tag/tag";
import { shortTextCasesCard, shortTitleCasesCard } from "./casesCard";

export function createCasesCard({
  img = "",
  date = "",
  title = "",
  text = "",
  categories = [],
  tags = [],
  link = "",
}: ICasesCard) {
  const casesCard = createElement("article", "casesCard");
  const casesCardLink = createElement(
    "a",
    ["casesCard__link", "casesCard__inner", "js-casesCard"],
  ) as HTMLLinkElement;
  const imgElem = createElement("img", "casesCard__img") as HTMLImageElement;
  casesCardLink.href = link;
  imgElem.src = img;
  imgElem.alt = title;

  const contentElem = createElement("div", "casesCard__content");
  const dateElem = createElement("time", "casesCard__time");
  dateElem.innerText = date;

  const textContentElem = createElement("div", "casesCard__textContent");
  const titleElem = createElement("h3", "casesCard__title");
  titleElem.innerText = shortTitleCasesCard(title);

  const textElem = createElement("p", "casesCard__text");
  textElem.innerText = shortTextCasesCard(text);

  const tagsWrapper = createElement("div", "casesCard__tags");

  categories.forEach((category) => {
    const tagElement = createTag({ text: category, type: ETypeTag.ChipWhite });
    tagsWrapper.appendChild(tagElement);
  });

  if (tags.length) {
    tags.forEach((tag) => {
      const tagElement = createTag({ text: tag.text, type: ETypeTag.TagGrey });
      tagsWrapper.appendChild(tagElement);
    });
  }

  // build card

  casesCard.appendChild(casesCardLink);
  casesCardLink.appendChild(imgElem);
  casesCardLink.appendChild(contentElem);

  contentElem.appendChild(textContentElem);
  contentElem.appendChild(tagsWrapper);

  textContentElem.appendChild(dateElem);
  textContentElem.appendChild(titleElem);
  textContentElem.appendChild(textElem);

  return casesCard;
}
