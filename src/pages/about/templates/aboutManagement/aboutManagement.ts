import { deleteElements } from "../../../../helpers/deleteDomElements";

import { NullableHtmlElement } from "../../../../types";

export function initAboutManagement() {
  const cardsContainer: NullableHtmlElement = document.querySelector(
    ".js-aboutManagement__list",
  );

  const visibleCountCardsMobile = 4;
  let isMobile = window.innerWidth <= 375;

  if (isMobile && cardsContainer) {
    const cardsManagers: NodeListOf<HTMLElement> =
      cardsContainer.querySelectorAll(".js-managerCard");
    const _cards: HTMLElement[] = Array.from(cardsManagers);

    if (isMobile && _cards.length > visibleCountCardsMobile) {
      deleteElements(cardsContainer, _cards, visibleCountCardsMobile);
    }
  }
}
