import { NullableHtmlElement } from "../../../../types";

function deleteElements(
  parent: HTMLElement,
  elements: HTMLElement[],
  visibleCount: number,
) {
  if (elements.length) {
    elements.forEach((item, index) => {
      if (index >= visibleCount) {
        parent.removeChild(item);
      }
    });
  }
}

export function initAboutDirectionActivity() {
  const cardsContainer: NullableHtmlElement = document.querySelector(
    ".js-aboutDirectionActivity__list",
  );

  const visibleCountCardsLaptop = 6;
  const visibleCountCardsMobile = 3;
  let isLaptop = window.innerWidth <= 768;
  let isMobile = window.innerWidth <= 375;

  if (cardsContainer) {
    const servicesCards: NodeListOf<HTMLElement> =
      cardsContainer.querySelectorAll(
        ".js-aboutDirectionActivity__serviceCard",
      );
    const _cards: HTMLElement[] = Array.from(servicesCards);

    if (isLaptop && _cards.length > visibleCountCardsLaptop) {
      deleteElements(cardsContainer, _cards, visibleCountCardsLaptop);
    }

    if (isMobile && _cards.length > visibleCountCardsMobile) {
      deleteElements(cardsContainer, _cards, visibleCountCardsMobile);
    }
  }
}
