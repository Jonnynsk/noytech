export function checkIsHtmlElement(item: unknown): item is HTMLElement {
  return item instanceof HTMLElement;
}
