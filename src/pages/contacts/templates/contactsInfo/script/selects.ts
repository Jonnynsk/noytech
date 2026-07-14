import TSpaceYmaps from "yandex-maps";

import { addListenersSelectOptions } from "../../../../../components/Select/select";
import { removeChild } from "../../../../../helpers/removeAllChild";

import {
  ETabPlaceValue,
  OPTION_ALL,
  callFunctionByViewTab,
  globalState,
  setGlobalState,
} from "..";
import { showPlacemarksWithZoom } from "./initMap";
import { ICategory } from "../../../contacts";
import { filterListByGlobal } from "./filters";

import { EDomEvent } from "../../../../../enums";

import { NullableHtmlElement, NullableHtmlInput } from "../../../../../types";
import { renderCardList } from "./cardList";

// ---------------- СЕЛЕКТЫ ---------------------------------------

interface IParamsInitOptionsSelectCountry {
  mainData: Record<ETabPlaceValue, ICategory[]>;
  selectCountry: HTMLElement;
  selectCity: HTMLElement;
  instanceMap: TSpaceYmaps.Map;
}

interface ISelectsLocationInfo {
  code: string;
  label: string;
  cities: Array<ISelectCity>;
}

interface ISelectCity {
  label: string;
  code: string;
}

interface IParamsClickOptonCountry {
  event: MouseEvent;
  instanceMap: TSpaceYmaps.Map;
  mainData: Record<ETabPlaceValue, ICategory[]>;
  cities: ISelectCity[];
  selectCity: HTMLElement;
}

// --- helpers

function createOptionElem(label: string, dataValueAttr: string): HTMLElement {
  const selectClassDefault = "select__option";
  const selectClassScript = "js-custom-select__option";
  const optionElem = document.createElement("li");

  optionElem.classList.add(selectClassDefault);
  optionElem.classList.add(selectClassScript);
  optionElem.innerText = label;
  optionElem.setAttribute("data-value", dataValueAttr);
  return optionElem;
}

function initCitiesOptions(
  cities: ISelectCity[],
  selectCity: HTMLElement,
  instanceMap: TSpaceYmaps.Map,
  mainData: Record<ETabPlaceValue, ICategory[]>,
) {
  const selectCityOptionsWrapper: NullableHtmlElement =
    selectCity.querySelector(".js-contactsInfo__selectCity ul");

  if (selectCityOptionsWrapper) {
    cities.forEach((city) => {
      const option = createOptionElem(
        city?.label ?? "город",
        city?.code ?? "gorod",
      );

      selectCityOptionsWrapper.appendChild(option);

      option.addEventListener(EDomEvent.CLICK, (event) => {
        const cityValue = event.target as HTMLElement;
        if (globalState.tabPlaceValue && cityValue.dataset.value) {
          setGlobalState({
            cityCode: cityValue.dataset.value,
          });
          const points = filterListByGlobal(mainData);

          const showPlacemarkMap = () =>
            showPlacemarksWithZoom(instanceMap, points);
          const showPointsOnList = () => renderCardList(points);

          callFunctionByViewTab(showPlacemarkMap, showPointsOnList);
        }
      });

      addListenersSelectOptions(selectCity);
    });
  }
}

function clearSelect(select: HTMLElement, expectOptionValue?: string) {
  const selectOptionsWrapper: NullableHtmlElement = select.querySelector(
    ".js-contactsInfo__selectCity ul",
  );

  const options: NodeListOf<HTMLElement> | undefined =
    selectOptionsWrapper?.querySelectorAll(".js-custom-select__option");

  const selectInput: NullableHtmlInput = select.querySelector(
    ".js-custom-select__input",
  );

  if (selectOptionsWrapper && selectInput && options) {
    Array.from(options).forEach((child) => {
      if (child?.getAttribute("data-value") !== expectOptionValue) {
        removeChild(selectOptionsWrapper, child);
      }
    });
    selectInput.value = "";
  }
}

function getLocationDataMap(
  dataList: ICategory[],
  dataMap: Map<string, ILocationCountryItem>,
) {
  dataList.forEach((office) => {
    const countryCurrent = dataMap.get(office.countryCode);

    // если страны нет в списке, добавить
    if (!countryCurrent) {
      dataMap.set(office.countryCode, {
        label: office.countryLabel,
        code: office.countryCode,
        cities: [
          {
            label: office.cityLabel,
            code: office.cityCode,
          },
        ],
      });
    }

    // если страна уже есть, добавить город в нее
    if (countryCurrent) {
      let haveCity = countryCurrent.cities.some(
        (item: { label: string; code: string }) =>
          office.cityCode === item.code,
      );

      if (!haveCity) {
        const newObj = {
          ...countryCurrent,
          cities: [
            ...countryCurrent.cities,
            {
              label: office.cityLabel,
              code: office.cityCode,
            },
          ],
        };
        dataMap.set(office.countryCode, newObj);
      }
    }
  });
}

interface ILocationCityItem {
  label: string;
  code: string;
}
export interface ILocationCountryItem {
  label: string;
  code: string;
  cities: ILocationCityItem[];
}

function getSelectsLocationInfo(
  mainData: Record<ETabPlaceValue, ICategory[]>,
): Map<string, ISelectsLocationInfo> {
  const mapLocationInfo: Map<string, ILocationCountryItem> = new Map();

  mapLocationInfo.set("All", {
    cities: [],
    code: OPTION_ALL.value,
    label: OPTION_ALL.label,
  });

  if (mainData.office && Array.isArray(mainData.office)) {
    getLocationDataMap(mainData.office, mapLocationInfo);
  }

  if (mainData.storage && Array.isArray(mainData.storage)) {
    getLocationDataMap(mainData.storage, mapLocationInfo);
  }

  return mapLocationInfo;
}

// functions interactive

function onClickOptionCountry({
  event,
  instanceMap,
  mainData,
  cities = [],
  selectCity,
}: IParamsClickOptonCountry) {
  let countryValue = event.target as HTMLElement;
  clearSelect(selectCity, OPTION_ALL.value);

  if (countryValue.dataset.value && globalState.tabPlaceValue) {
    setGlobalState({
      countryCode: countryValue.dataset.value,
      cityCode: "",
    });
    const points = filterListByGlobal(mainData);
    const showPlacemarkMap = () => showPlacemarksWithZoom(instanceMap, points);
    const showPointsOnList = () => renderCardList(points);

    callFunctionByViewTab(showPlacemarkMap, showPointsOnList);
  }
  initCitiesOptions(cities, selectCity, instanceMap, mainData);
}

// inits

export function initOptionAllCity(
  selectCity: HTMLElement,
  mainData: Record<ETabPlaceValue, ICategory[]>,
  map: TSpaceYmaps.Map,
) {
  const selectCityOptionsWrapper: NullableHtmlElement =
    selectCity.querySelector(".js-contactsInfo__selectCity ul");

  if (selectCityOptionsWrapper) {
    const optionAll = createOptionElem(OPTION_ALL.label, OPTION_ALL.value);
    selectCityOptionsWrapper.appendChild(optionAll);

    optionAll.addEventListener(EDomEvent.CLICK, () => {
      setGlobalState({
        cityCode: OPTION_ALL.value,
      });
      const points = filterListByGlobal(mainData);
      const showPlacemarkMap = () => showPlacemarksWithZoom(map, points);
      const showPointsOnList = () => renderCardList(points);

      callFunctionByViewTab(showPlacemarkMap, showPointsOnList);
    });
  }
}

export function initOptionsSelectCountry({
  mainData,
  selectCountry,
  instanceMap,
  selectCity,
}: IParamsInitOptionsSelectCountry) {
  const countriesDataMap = getSelectsLocationInfo(mainData);
  const selectCountryOptionsList: NullableHtmlElement =
    selectCountry.querySelector(".js-contactsInfo__selectCountry ul");

  countriesDataMap.forEach((item) => {
    const option = createOptionElem(
      item?.label ?? "страна",
      item?.code ?? "strana",
    );
    selectCountryOptionsList?.appendChild(option);

    option.addEventListener(EDomEvent.CLICK, (event) => {
      onClickOptionCountry({
        event,
        instanceMap,
        mainData,
        cities: item.cities,
        selectCity,
      });
    });
  });
}
