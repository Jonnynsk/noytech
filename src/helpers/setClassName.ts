export function addClassName(elem: HTMLElement | null, className: string) {
  if (elem && className) {
    elem.classList.add(className);
  }
}

export function removeClassName(elem: HTMLElement | null, className: string) {
  if (elem && className) {
    elem.classList.remove(className);
  }
}
