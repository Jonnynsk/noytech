/**
 * Из объекта формирует параметры для get запроса
 *
 * @param {string} url
 * @param {object} object - параметры
 * @returns {string} - url с параметрами
 */
export function attachParamsToUrl(
  url: string,
  object: Record<
    string,
    Array<string | boolean | number | null> | string | number
  >,
) {
  let params = Object.keys(object)
    .filter((key) => typeof object[key] !== "undefined" && object[key] !== null)
    .map((key) => {
      let value = object[key];
      if (Array.isArray(value)) {
        return value.map((v) => `${key}[]=${v}`).join("&");
      } else {
        return `${key}=${encodeURIComponent(value)}`;
      }
    })
    .join("&");
  return url + "?" + params;
}

/**
 * @param {string} url
 * @param {object} data - данные будут добавлены в параметры
 * @param {object} params - параметры запроса, например { credentials: "include" }
 * @return {Object} - {
 *    status: true/false,
 *    errors: [ // если статус false ]
 *    data: { // данные ответа }
 * }
 */
export async function getData<TData>(url: string, data = {}, params = {}) {
  interface IResult {
    status: boolean;
    errors: unknown[];
    data: TData | null;
  }
  let result: IResult = {
    status: true,
    errors: [],
    data: null,
  };
  try {
    let fullURL = attachParamsToUrl(url, data);
    let response = await fetch(fullURL, {
      method: "GET",
      ...params,
    });
    let responseData = await response.json();
    if (response.ok) {
      result.data = responseData;
    } else {
      throw new Error(responseData.error);
    }
  } catch (error) {
    result.status = false;
    result.errors.push(error);
  }
  return result;
}
