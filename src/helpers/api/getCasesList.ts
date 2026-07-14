import { getData } from "./get";

import { IApp, MOCK_APP } from "../../mock";

interface ITag {
  text: string;
}

export interface ICasesCard {
  img: string;
  link: string;
  date: string;
  title: string;
  text: string;
  categories: string[];
  tags: ITag[];
}

export interface IResponseCasesList {
  list: ICasesCard[];
  pagination: {
    total: number;
    page: number;
    lastPage: number;
  };
}

export interface IParamsGetCasesList {
  service: string;
  page: number;
  limit: number;
}

declare const APP: IApp;

let _casesListUrl = MOCK_APP.casesListUrl;

if (typeof APP !== "undefined" && APP.casesListUrl) {
  _casesListUrl = APP.casesListUrl;
} else {
  console.log(
    "Error: переменная APP не найдена. Используется моковое значение casesListUrl",
  );
}

export async function getCasesList({
  service = "",
  page = 0,
  limit = 0,
}: IParamsGetCasesList): Promise<IResponseCasesList | null> {
  let result: IResponseCasesList | null = {
    list: [],
    pagination: {
      total: 0,
      page: 0,
      lastPage: 0,
    },
  };

  const data = {
    service,
    page,
    limit,
    lang: APP.lang,
  };

  try {
    let response = await getData<IResponseCasesList>(_casesListUrl, data);

    if (response.status) {
      result = response.data;
    }
  } catch (error) {
    console.log("Error GET method: ", _casesListUrl, " ", error);
  }

  return result;
}
