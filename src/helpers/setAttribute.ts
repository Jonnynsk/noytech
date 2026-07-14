export function setAttribute(
  elem: HTMLElement | null,
  name: string,
  value: string,
) {
  if (elem && name && value) {
    elem.setAttribute(name, value);
  }
}
