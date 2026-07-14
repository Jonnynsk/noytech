import { createNewsCard } from "../components/NewsCard/createNewsCard";
import { DATA_ATTR_ID } from "../constants";
import { NullableHtmlElement } from "../types";
import { INewsCard } from "./api/getNewsList";
import { createElement } from "./createDomElement";
import { hideElement } from "./toggleShow";

export function renderContainerForList(
  parent: NullableHtmlElement,
  dataId: string,
  classNamesContainer: string[],
) {
  const container = createElement("div", classNamesContainer);
  container.setAttribute(DATA_ATTR_ID, dataId);
  parent?.appendChild(container);

  return container;
}

interface IParamsHideContainers {
  containersWrapper: NullableHtmlElement;
  excludeContainerId: string;
  containersClass: string;
}

export function hideContainers({
  containersWrapper,
  excludeContainerId,
  containersClass,
}: IParamsHideContainers) {
  if (containersWrapper) {
    const containers: NodeListOf<HTMLElement> =
      containersWrapper.querySelectorAll(containersClass);

    containers.forEach((container) => {
      if (container.getAttribute(DATA_ATTR_ID) !== excludeContainerId) {
        hideElement(container);
      }
    });
  }
}

export function appendChildNewsList(
  parent: HTMLElement,
  listData: INewsCard[],
) {
  listData.forEach((item) => {
    parent.appendChild(createNewsCard(item));
  });
}
