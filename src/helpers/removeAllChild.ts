export function removeAllChild(elem: HTMLElement) {
  while (elem.firstChild) {
    elem.removeChild(elem.firstChild);
  }
}

export function removeChild(parent: HTMLElement, child: HTMLElement) {
  parent.removeChild(child);
}
