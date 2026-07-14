const accordionHeaders = document.querySelectorAll(
  ".js-footer__accordionHeader",
);

export function initFooter() {
  accordionHeaders.forEach((accordionHeader) => {
    accordionHeader.addEventListener("click", () => {
      const currentlyActive = document.querySelector(
        ".js-footer__accordionHeader.active",
      );
      if (currentlyActive && currentlyActive !== accordionHeader) {
        currentlyActive.classList.toggle("active");
        const currentlyActiveHeight =
          currentlyActive.nextElementSibling as HTMLElement;
        if (currentlyActive.nextElementSibling) {
          currentlyActiveHeight.style.maxHeight = "0";
        }
      }

      accordionHeader.classList.toggle("active");
      const accordionBody = accordionHeader.nextElementSibling as HTMLElement;

      if (accordionBody) {
        if (accordionHeader.classList.contains("active")) {
          accordionBody.style.maxHeight = accordionBody.scrollHeight + "px";
        } else {
          accordionBody.style.maxHeight = "0";
        }
      }
    });
  });
}
