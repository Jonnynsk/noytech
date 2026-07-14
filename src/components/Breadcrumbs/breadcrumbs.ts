import { NullableHtmlElement } from "../../types";

export function initBreadcrumbs() {
  const _breadcrumbsWrapper: NullableHtmlElement =
    document.querySelector(".js-breadcrumbs");

  if (_breadcrumbsWrapper) {
    _breadcrumbsWrapper.scrollLeft = _breadcrumbsWrapper.scrollWidth;
  }
}
