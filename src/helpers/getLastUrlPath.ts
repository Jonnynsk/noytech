export function getLastUrlPath(): string {
  let url = new URL(window.location.href);

  const pathNameArr = url.pathname ? url.pathname.split("/") : [""];

  return pathNameArr[pathNameArr.length - 1];
}
