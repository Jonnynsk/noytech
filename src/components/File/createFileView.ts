import { MEGABYTE } from "../../constants/translatedText";
import { EDomEvent } from "../../enums";
import { createElement } from "../../helpers/createDomElement";

export interface IParamsCreateFileElement {
  name: string;
  size: number;
  callbackDelete(name: string): void;
}

export function createFileView({
  name = "",
  size = 0,
  callbackDelete,
}: IParamsCreateFileElement) {
  const fileWrapper = createElement("div", "file");
  fileWrapper.setAttribute("data-name", name);

  const icon = createElement("img", "file__icon");
  icon.setAttribute(
    "src",
    `${import.meta.env.VITE_ROOT_ICONS}/blueIcons/file.svg`,
  );
  icon.setAttribute("alt", "file icon");

  const fileInfo = createElement("div", "file__info");
  const titleElem = createElement("p", "file__title");
  titleElem.innerText = name;

  const sizeElem = createElement("p", "file__size");
  sizeElem.innerText = `${size} ${MEGABYTE}`;

  const deleteButton = createElement("button", [
    "deleteButton",
    "file__delete",
  ]) as HTMLButtonElement;
  deleteButton.type = "button";

  const iconButton = createElement("img", "file__icon");
  iconButton.setAttribute(
    "src",
    `${import.meta.env.VITE_ROOT_ICONS}/close-grey.svg`,
  );
  iconButton.setAttribute("alt", "close icon");

  deleteButton.appendChild(iconButton);

  deleteButton.addEventListener(EDomEvent.CLICK, () => {
    if (callbackDelete) {
      callbackDelete(name);
    }
  });

  fileInfo.appendChild(titleElem);
  fileInfo.appendChild(sizeElem);

  fileWrapper.appendChild(icon);
  fileWrapper.appendChild(fileInfo);
  fileWrapper.appendChild(deleteButton);

  return fileWrapper;
}
