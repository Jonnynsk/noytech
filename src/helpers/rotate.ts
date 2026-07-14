export function rotate(elem: HTMLElement | null, degrees: number) {
  if (elem) {
    elem.style.transform = `rotate(${degrees}deg)`;
    elem.style.transition = "0.3s ease";
  }
}
