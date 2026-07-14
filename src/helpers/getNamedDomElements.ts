import { NullableHtmlElement } from "../types";

interface IParamsGetDomElements {
  parent?: HTMLElement | Document;
  namedElements: Record<string, string>; // объект, где ключи это названия искомых элементов, а значения - их селлекторы
}

/**
 *
 * Пример:
 * input -> {parent: formElem, namedElements: {inputDate: "#id_by_inputDate"}}
 * output -> { inputDate } // именованный html элемент
 */

export function getNamedDomElements({
  parent = document,
  namedElements,
}: IParamsGetDomElements): Record<
  keyof typeof namedElements,
  NullableHtmlElement
> {
  let result: Record<keyof typeof namedElements, NullableHtmlElement> = {};

  for (let key in namedElements) {
    const elem: NullableHtmlElement = parent.querySelector(namedElements[key]);
    result[key] = elem;
  }

  return result;
}
