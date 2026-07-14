export function deleteElements(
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
