export function createElement(tagName: string, className: string | string[]) {
  const elem = document.createElement(tagName);

  if (elem) {
    if (Array.isArray(className)) {
      className.forEach((classItem) => {
        elem.classList.add(classItem);
      });
    } else {
      elem.classList.add(className);
    }
  }

  return elem;
}
