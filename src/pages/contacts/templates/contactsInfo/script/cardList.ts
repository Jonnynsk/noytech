import { cardsListWrapper, getCardTitle } from "..";
import { CONTACTS_EMPTY_LIST } from "../../../../../constants/translatedText";
import { createElement } from "../../../../../helpers/createDomElement";
import { removeAllChild } from "../../../../../helpers/removeAllChild";

import { ICategory } from "../../../contacts";

interface IParamsCreateContactCard {
  title: string;
  subtitle: string;
  phone: string;
  phone2?: string;
  schedule: string;
  iconPath: string;
  email: string | null;
}

function createContactCard({
  title = "",
  subtitle = "",
  phone = "",
  phone2 = "",
  schedule = "",
  iconPath = "",
  email = "",
}: IParamsCreateContactCard): HTMLElement {
  const container = createElement("div", "contactCard");

  const pin = createElement("img", "contactCard__icon");
  pin.setAttribute("src", iconPath);
  pin.setAttribute("alt", "point icon");

  const elemTitle = createElement("h4", "contactCard__title");
  elemTitle.innerText = title;

  const elemSubtitle = createElement("h5", "contactCard__subtitle");
  elemSubtitle.innerText = subtitle;

  const elemSchedule = createElement("p", "contactCard__schedule");
  elemSchedule.innerText = schedule;

  let elemEmail = null;
  if (email) {
    elemEmail = createElement("a", "contactCard__link") as HTMLLinkElement;
    elemEmail.href = `mailto:${email}`;
    elemEmail.innerText = email;
  }

  const elemPhone = createElement("a", "contactCard__link") as HTMLLinkElement;
  elemPhone.href = `tel:${phone}`;
  elemPhone.innerText = phone;

  let elemPhone2 = null;

  if (phone2) {
    elemPhone2 = createElement("a", "contactCard__link") as HTMLLinkElement;
    elemPhone2.href = `tel:${phone2}`;
    elemPhone2.innerText = phone2;
  }

  container.appendChild(pin);
  container.appendChild(elemTitle);
  container.appendChild(elemSubtitle);
  container.appendChild(elemSchedule);
  elemEmail && container.appendChild(elemEmail);
  container.appendChild(elemPhone);

  if (elemPhone2) {
    container.appendChild(elemPhone2);
  }

  return container;
}

function createEmptyListState() {
  const container = createElement("div", "contactsInfo__cardsEmpty");

  const text = createElement("span", "contactsInfo__cardsEmptyText");
  text.innerText = CONTACTS_EMPTY_LIST;

  container.appendChild(text);

  return container;
}

export function renderCardList(points: ICategory[]) {
  if (cardsListWrapper) {
    removeAllChild(cardsListWrapper);
    if (!points.length) {
      const emptyList = createEmptyListState();
      cardsListWrapper?.appendChild(emptyList);
      return;
    }

    const sortedPoints = [...points].sort(
      (a, b) => (a.sort ?? 0) - (b.sort ?? 0),
    );

    sortedPoints.forEach((point) => {
      const _cardElem = createContactCard({
        title: getCardTitle(point),
        subtitle: point.subtitle,
        phone: point.phone,
        phone2: point?.phone2 ?? undefined,
        schedule: point.schedule,
        iconPath: point.iconCard,
        email: point.email,
      });

      cardsListWrapper?.appendChild(_cardElem);
    });
  }
}
