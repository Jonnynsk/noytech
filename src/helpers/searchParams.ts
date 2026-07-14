export function setSearchParam(name: string, value: string) {
  const url = new URL(window.location.toString());

  let haveSearchParam = url.searchParams.getAll(name).includes(value);

  if (!haveSearchParam) {
    url.searchParams.append(name, value);
    history.replaceState(history.state, "", url);
  }
}

export function deleteSearchParam(name: string, value: string) {
  const url = new URL(window.location.toString());
  url.searchParams.delete(name, value);
  history.replaceState(history.state, "", url);
}

export function getCurrentSearchParam(name: string) {
  const url = new URL(window.location.toString());

  return url.searchParams.get(name);
}
