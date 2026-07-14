import { NullableHtmlElement, NullableHtmlInput } from "../../../types";
import { hideElement, toggleShow } from "../../../helpers/toggleShow";
import { EStyleDisplay } from "../../../enums";
import { EDomEvent } from "../../../enums";

let lastScrollTop = 0;

const getScrollThreshold = () => {
  const header = document.querySelector(".js-header") as HTMLElement;
  return header ? parseInt(header.dataset.scrollThreshold || "100", 10) : 100;
};

const handleScroll = () => {
  const headerBottom = document.querySelector(
    ".js-header__bottom",
  ) as NullableHtmlElement;
  const burgerButtonHide = document.querySelector(
    ".js-header__burgerButtonHide",
  ) as NullableHtmlElement;
  const headerTop = document.querySelector(
    ".js-header__top",
  ) as NullableHtmlElement;
  const header = document.querySelector(".js-header") as NullableHtmlElement;

  if (!headerBottom || !burgerButtonHide || !headerTop || !header) return;

  const currentScrollTop = window.scrollY || document.documentElement.scrollTop;
  const threshold = getScrollThreshold();

  if (currentScrollTop > threshold) {
    if (currentScrollTop > lastScrollTop) {
      headerBottom.classList.add("header__bottom--hidden");
      burgerButtonHide.classList.add("header__burgerButtonHide--visible");
      headerTop.classList.add("header__top--hidden");
    } else {
      headerBottom.classList.remove("header__bottom--hidden");
      burgerButtonHide.classList.remove("header__burgerButtonHide--visible");
      headerTop.classList.remove("header__top--hidden");
    }
  } else {
    headerBottom.classList.remove("header__bottom--hidden");
    burgerButtonHide.classList.remove("header__burgerButtonHide--visible");
    headerTop.classList.remove("header__top--hidden");
  }

  lastScrollTop = currentScrollTop;
};

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("scroll", handleScroll);

  const headerTop = document.querySelector(
    ".header__top",
  ) as NullableHtmlElement;
  const headerBottom = document.querySelector(
    ".header__bottom",
  ) as NullableHtmlElement;
  const burgerButtonHide = document.querySelector(
    ".header__burgerButtonHide",
  ) as NullableHtmlElement;
  const burgerButton = document.querySelector(
    ".header__burgerButton",
  ) as NullableHtmlElement;

  if (headerTop && headerBottom && burgerButtonHide && burgerButton) {
    headerTop.addEventListener("mouseenter", () => {
      headerBottom.classList.remove("header__bottom--hidden");
      burgerButtonHide.classList.remove("header__burgerButtonHide--visible");
    });

    headerBottom.addEventListener("mouseenter", () => {
      headerBottom.classList.remove("header__bottom--hidden");
      burgerButtonHide.classList.remove("header__burgerButtonHide--visible");
    });

    burgerButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      window.removeEventListener("scroll", handleScroll);
      setTimeout(() => {
        window.addEventListener("scroll", handleScroll);
      }, 100);
    });
  }
});

const searchButtons: NodeListOf<HTMLButtonElement> = document.querySelectorAll(
  ".js-header__searchButton",
);
const searchBar: NullableHtmlElement = document.querySelector(".js-search");
const closeSearchBar: NullableHtmlElement = document.querySelector(
  ".js-search__buttonClose",
);

function clearSearchInput() {
  const searchBarInput: NullableHtmlInput | undefined =
    searchBar?.querySelector("#js-search__input");
  if (searchBarInput) {
    searchBarInput.value = "";
  }
}

export function initSearch(
  moveMenuDown: (offsetTopPx: number, headerHeight: number) => void,
) {
  const _searchButtons: HTMLButtonElement[] = Array.from(searchButtons);
  const moveMenuToDefaultPosition = (headerHeight: number) =>
    moveMenuDown(0, headerHeight);
  const header: NullableHtmlElement = document.querySelector(".js-header");

  if (_searchButtons.length) {
    _searchButtons.forEach((btn) => {
      btn?.addEventListener(EDomEvent.CLICK, () => {
        toggleShow(searchBar);
        const currentHeaderHeight = header?.clientHeight ?? 0;

        if (searchBar?.style.display !== EStyleDisplay.NONE) {
          const heightSearch = searchBar?.clientHeight ?? 0;
          moveMenuDown(heightSearch, currentHeaderHeight);
          btn.classList.add("header__searchButton_activeBackground");
          header?.classList.add("header_search");
        } else {
          moveMenuToDefaultPosition(currentHeaderHeight);
          clearSearchInput();
          btn.classList.remove("header__searchButton_activeBackground");
          header?.classList.remove("header_search");
        }
      });
    });
  }

  closeSearchBar?.addEventListener(EDomEvent.CLICK, () => {
    const currentHeaderHeight = header?.clientHeight ?? 0;

    hideElement(searchBar);
    moveMenuToDefaultPosition(currentHeaderHeight);
    clearSearchInput();
    _searchButtons.forEach((btn) => {
      btn.classList.remove("header__searchButton_activeBackground");
    });
    header?.classList.remove("header_search");
  });
}
