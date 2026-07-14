import { NullableHtmlElement } from "../../../types";

export function changeLastBreadcrumb(text: string) {
  const mainBreadcrumbs = document.querySelector(".js-news__breadcrumbs");
  const lastBreadcrumbSpan: NullableHtmlElement | undefined =
    mainBreadcrumbs?.querySelector(".js-breadcrumb__last");

  if (lastBreadcrumbSpan) {
    lastBreadcrumbSpan.innerText = text;
  }
}
