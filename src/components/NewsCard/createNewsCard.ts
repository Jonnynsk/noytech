import { INewsCard } from "../../helpers/api/getNewsList";
import { createElement } from "../../helpers/createDomElement";

import { ETypeTag, createTag } from "../Tag/tag";
import { shortTextNewsCard, shortTitleNewsCard } from "./newsCard";

export function createNewsCard({
  img = "",
  date = "",
  title = "",
  text = "",
  category = "",
  tags = [],
  link = "",
}: INewsCard) {
  const newsCard = createElement("article", ["newsCard", "js-newsCard"]);
  const newsCardLink = createElement("a", "newsCard__link") as HTMLLinkElement;
  const imgElem = createElement("img", "newsCard__img") as HTMLImageElement;
  newsCardLink.href = link;
  imgElem.src = img;
  imgElem.alt = title;

  const contentElem = createElement("div", "newsCard__content");
  const dateElem = createElement("time", "newsCard__time");
  dateElem.innerText = date;

  const textContentElem = createElement("div", "newsCard__textContent");
  const titleElem = createElement("h3", "newsCard__title");
  titleElem.innerText = shortTitleNewsCard(title);

  const textElem = createElement("p", "newsCard__text");
  textElem.innerText = shortTextNewsCard(text);

  const tagsWrapper = createElement("div", "newsCard__tags");
  const categoryTag = createTag({ text: category, type: ETypeTag.ChipWhite });

  tagsWrapper.appendChild(categoryTag);

  if (tags.length) {
    tags.forEach((tag) => {
      tagsWrapper.appendChild(
        createTag({ text: tag.text, type: ETypeTag.TagGrey }),
      );
    });
  }

  // build card

  newsCard.appendChild(newsCardLink);
  newsCardLink.appendChild(imgElem);
  newsCardLink.appendChild(contentElem);

  contentElem.appendChild(textContentElem);
  contentElem.appendChild(tagsWrapper);

  textContentElem.appendChild(dateElem);
  textContentElem.appendChild(titleElem);
  textContentElem.appendChild(textElem);

  return newsCard;
}
