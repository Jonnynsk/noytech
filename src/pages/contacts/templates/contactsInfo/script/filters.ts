import TSpaceYmaps from "yandex-maps";
import {
  addListenerSelect,
  addListenersSelectOptions,
} from "../../../../../components/Select/select";

import {
  ETabPlaceValue,
  ETabViewValue,
  OPTION_ALL,
  callFunctionByViewTab,
  checkIsETabPlaceValue,
  globalState,
  setGlobalState,
} from "..";
import { ICategory } from "../../../contacts";
import { showPlacemarksWithZoom } from "./initMap";
import { initOptionAllCity, initOptionsSelectCountry } from "./selects";
import { filterByPlace, toggleMapOrCards, getTabFromUrl } from "./tabs";

import { EDomEvent } from "../../../../../enums";

import { NullableHtmlInput } from "../../../../../types";
import { renderCardList } from "./cardList";

interface IParamsInitSelects {
  selectCountry: HTMLElement;
  selectCity: HTMLElement;
  instanceMap: TSpaceYmaps.Map;
  mainData: Record<ETabPlaceValue, ICategory[]> | null;
}

interface IParamsInitPlaceTabs {
  placeTabs: HTMLInputElement[];
  instanceMap: TSpaceYmaps.Map;
  mainData: Record<ETabPlaceValue, ICategory[]> | null;
}

interface IParamsInitViewTabs {
  viewTabs: HTMLInputElement[];
  cardsWrapper: HTMLElement;
  mapWrapper: HTMLElement;
  mainData: Record<ETabPlaceValue, ICategory[]> | null;
  instanceMap: TSpaceYmaps.Map;
}

export function filterListByGlobal(
  mainData: Record<ETabPlaceValue, ICategory[]>,
): ICategory[] {
  // основа - таб места (Офис / Склад)
  if (globalState.tabPlaceValue) {
    // страна не выбрана или вариант Все
    if (
      !globalState.countryCode ||
      globalState.countryCode === OPTION_ALL.value
    ) {
      return mainData[globalState.tabPlaceValue];
    }

    // страна выбрана
    const filteredByCountry = mainData[globalState.tabPlaceValue].filter(
      (item) => item.countryCode === globalState.countryCode,
    );

    // если выбран город
    if (globalState.cityCode && globalState.cityCode !== OPTION_ALL.value) {
      return filteredByCountry.filter(
        (i) => i.cityCode === globalState.cityCode,
      );
    }

    return filteredByCountry;
  }

  return [];
}

export function initOptionsSelects({
  selectCountry,
  selectCity,
  instanceMap,
  mainData = null,
}: IParamsInitSelects) {
  addListenerSelect(selectCountry);
  addListenerSelect(selectCity);

  if (mainData) {
    initOptionsSelectCountry({
      selectCountry,
      selectCity,
      instanceMap,
      mainData,
    });

    initOptionAllCity(selectCity, mainData, instanceMap);
  }

  addListenersSelectOptions(selectCountry);
  addListenersSelectOptions(selectCity);
}

export function initListenersViewTabs({
  viewTabs,
  cardsWrapper,
  mapWrapper,
  mainData,
  instanceMap,
}: IParamsInitViewTabs) {
  viewTabs.forEach((input) => {
    input.addEventListener(EDomEvent.CHANGE, (event) => {
      let tabValue = (event.target as HTMLInputElement).defaultValue;
      setGlobalState({
        tabViewValue:
          tabValue === ETabViewValue.LIST
            ? ETabViewValue.LIST
            : ETabViewValue.MAP,
      });
      input.checked = true;

      if (mainData) {
        toggleMapOrCards({ mainData, cardsWrapper, mapWrapper, instanceMap });
      }
    });
  });
}

export function initListenersPlaceTabs({
  placeTabs = [],
  instanceMap,
  mainData = null,
}: IParamsInitPlaceTabs) {
  placeTabs?.forEach((input) => {
    input.addEventListener(EDomEvent.CHANGE, (event) => {
      if (mainData && instanceMap) {
        let place = (event.target as HTMLInputElement).defaultValue;

        if (checkIsETabPlaceValue(place)) {
          filterByPlace(place, instanceMap, mainData);
          input.checked = true;
        }
      }
    });
  });
}

interface IParamsInitDefaultFilters
  extends IParamsInitViewTabs,
    IParamsInitPlaceTabs,
    IParamsInitSelects {
  iconMapPath?: string;
}

export function initDefaultFilters({
  viewTabs,
  placeTabs,
  instanceMap,
  mainData,
  selectCountry,
  selectCity,
}: IParamsInitDefaultFilters) {
  const tabFromUrl = getTabFromUrl();

  setGlobalState({
    countryCode: OPTION_ALL.value,
    cityCode: OPTION_ALL.value,
    tabPlaceValue: tabFromUrl || ETabPlaceValue.OFFICE,
    tabViewValue: ETabViewValue.MAP,
  });

  const inputTabOffice: HTMLInputElement | undefined = placeTabs?.find(
    (item) => item.value === (tabFromUrl || ETabPlaceValue.OFFICE),
  );

  const inputTabMap: HTMLInputElement | undefined = viewTabs?.find(
    (item) => item.value === ETabViewValue.MAP,
  );

  const selectInputCountry: NullableHtmlInput = selectCountry.querySelector(
    ".js-custom-select__input",
  );

  const selectInputCity: NullableHtmlInput = selectCity.querySelector(
    ".js-custom-select__input",
  );

  if (inputTabOffice) {
    inputTabOffice.checked = true;
  }

  if (inputTabMap) {
    inputTabMap.checked = true;
  }

  if (selectInputCountry) {
    selectInputCountry.value = OPTION_ALL.label;
    selectInputCountry.dataset.value = OPTION_ALL.value;
  }

  if (selectInputCity) {
    selectInputCity.value = OPTION_ALL.label;
    selectInputCity.dataset.value = OPTION_ALL.value;
  }

  if (mainData) {
    const initPoints = filterListByGlobal(mainData);
    showPlacemarksWithZoom(instanceMap, initPoints);
    const showPlacemarkMap = () =>
      showPlacemarksWithZoom(instanceMap, initPoints);
    const showPointsOnList = () => renderCardList(initPoints);
    callFunctionByViewTab(showPlacemarkMap, showPointsOnList);
  }
}
