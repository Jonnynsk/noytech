export function changeNewsLastUrlPath(newPath: string) {
  let url = new URL(window.location.href);

  let baseUrlWithLang = url.href.split("/news")[0];
  let newUrl;

  if (newPath === "news") {
    newUrl = `${baseUrlWithLang}/${newPath}/`;
  } else {
    newUrl = `${baseUrlWithLang}/news/${newPath}/`;
  }

  const searchParamsString = url.searchParams.toString();

  window.history.replaceState(
    {},
    "",
    searchParamsString.length ? `${newUrl}?${searchParamsString}` : newUrl,
  );
}

export function changeCasesLastUrlPath(newPath: string) {
  let url = new URL(window.location.href);

  let baseUrlWithLang = url.href.split("/cases")[0];
  let newUrl;

  if (newPath === "cases") {
    newUrl = `${baseUrlWithLang}/${newPath}/`;
  } else {
    newUrl = `${baseUrlWithLang}/cases/?service=${newPath}`;
  }

  window.history.replaceState({}, "", newUrl);
}
