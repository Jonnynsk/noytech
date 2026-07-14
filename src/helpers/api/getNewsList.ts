import { getData } from "./get";

import { IApp, MOCK_APP } from "../../mock";

interface ITag {
  text: string;
}

export interface INewsCard {
  img: string;
  link: string;
  date: string;
  title: string;
  text: string;
  category: string;
  tags: ITag[];
}

export interface IResponseNewsList {
  list: INewsCard[];
  pagination: {
    total: number;
    page: number;
    lastPage: number;
  };
}

export interface IParamsGetNewsList {
  categoryCode: string;
  tagCodes: string[];
  page: number;
  limit: number;
}

declare const APP: IApp;

let _newsListUrl = MOCK_APP.newsListUrl;

if (typeof APP !== "undefined" && APP.newsListUrl) {
  _newsListUrl = APP.newsListUrl;
} else {
  console.log(
    "Error: переменная APP не найдена. Используется моковое значение newsListUrl",
  );
}

export async function getNewsList({
  categoryCode = "",
  tagCodes = [],
  page = 0,
  limit = 0,
}: IParamsGetNewsList): Promise<IResponseNewsList | null> {
  let result: IResponseNewsList | null = {
    list: [],
    pagination: {
      total: 0,
      page: 0,
      lastPage: 0,
    },
  };

  const data = {
    categoryCode,
    tagCodes,
    page,
    limit,
    lang: APP.lang,
  };

  try {
    let response = await getData<IResponseNewsList>(_newsListUrl, data);

    if (response.status) {
      result = response.data;
    }
  } catch (error) {
    console.log("Error GET method: ", _newsListUrl, " ", error);
  }

  return result;
}
