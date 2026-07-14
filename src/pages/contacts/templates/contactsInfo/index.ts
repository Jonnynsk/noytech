import TSpaceYmaps from "yandex-maps";

import { NullableHtmlElement } from "../../../../types";
import { ICategory } from "../../contacts";
import {
  initOptionsSelects,
  initListenersPlaceTabs,
  initListenersViewTabs,
  initDefaultFilters,
} from "./script/filters";
import { firstInitMap } from "./script/initMap";
import { OPTION_ALL_LABEL } from "../../../../constants/translatedText";
import { initTabFromUrl } from "./script/tabs";

const CENTER_RUSSIA = [55.778355, 37.623375];

declare let ymaps: any;
const mapWrapper = document.querySelector<HTMLElement>("#js-contactsInfo__map");

export const cardsListWrapper: NullableHtmlElement = document.querySelector(
  ".js-contactsInfo__cardsWrapper",
);

// табы карта / список
const viewTabs: NodeListOf<HTMLInputElement> = document.querySelectorAll(
  ".js-contactsInfo__radioView",
);
// табы офис / склад
const placeTabs: NodeListOf<HTMLInputElement> = document.querySelectorAll(
  ".js-contactsInfo__radioPlace",
);
// селект Страна
const selectCountry: NullableHtmlElement =
  document.querySelector<HTMLInputElement>(".js-contactsInfo__selectCountry");

// селект Город
const selectCity: NullableHtmlElement =
  document.querySelector<HTMLInputElement>(".js-contactsInfo__selectCity");

// GLOBAL STATE
export enum ETabPlaceValue {
  OFFICE = "office",
  STORAGE = "storage",
}

export enum ETabViewValue {
  MAP = "map",
  LIST = "list",
}
export interface IGlobalState {
  tabPlaceValue: ETabPlaceValue | null;
  tabViewValue: ETabViewValue | null;
  countryCode: string;
  cityCode: string;
}

export let globalState: IGlobalState = {
  tabPlaceValue: null,
  tabViewValue: null,
  countryCode: "",
  cityCode: "",
};

export const OPTION_ALL = {
  label: OPTION_ALL_LABEL,
  value: "all",
};

export function setGlobalState(value: Partial<IGlobalState>) {
  globalState = { ...globalState, ...value };
}

// init

function yandexMapBuild() {
  const instanceMap: TSpaceYmaps.Map = new ymaps.Map("js-contactsInfo__map", {
    center: CENTER_RUSSIA,
    zoom: 5,
  });

  firstInitMap(instanceMap);
  return instanceMap;
}

// helpers

export function checkIsETabPlaceValue(value: string): value is ETabPlaceValue {
  return value === ETabPlaceValue.OFFICE || value === ETabPlaceValue.STORAGE;
}

export function callFunctionByViewTab(
  functionMap: Function,
  functionList: Function,
) {
  if (globalState.tabViewValue === ETabViewValue.MAP) {
    functionMap();
  }

  if (globalState.tabViewValue === ETabViewValue.LIST) {
    functionList();
  }
}

export function getCardTitle(point: ICategory) {
  return [point?.cityLabel, point?.address].filter(Boolean).join(", ");
}

// ------------ CONTACTS INIT --------------------------

export async function initContacts(
  mainData: Record<ETabPlaceValue, ICategory[]> | null,
) {
  let instanceMap: TSpaceYmaps.Map | null = null;

  await ymaps.ready(() => {
    instanceMap = yandexMapBuild();
    if (mainData && instanceMap) {
      // инит таба из URL
      initTabFromUrl(instanceMap, mainData);

      // tabs
      // инит слушателей табов Офис / склад
      initListenersPlaceTabs({
        placeTabs: Array.from(placeTabs),
        instanceMap,
        mainData,
      });

      // инит слушателей табов На карте / Списком
      if (viewTabs && mapWrapper && cardsListWrapper) {
        initListenersViewTabs({
          viewTabs: Array.from(viewTabs),
          cardsWrapper: cardsListWrapper,
          mapWrapper: mapWrapper,
          mainData,
          instanceMap,
        });
      }

      // инит слушателей селектов
      if (selectCountry && selectCity) {
        initOptionsSelects({
          selectCountry,
          selectCity,
          instanceMap: instanceMap,
          mainData,
        });
      }

      if (
        mainData &&
        viewTabs &&
        selectCountry &&
        selectCity &&
        cardsListWrapper &&
        mapWrapper
      ) {
        // установить дефолтные фильтры
        initDefaultFilters({
          viewTabs: Array.from(viewTabs),
          placeTabs: Array.from(placeTabs),
          cardsWrapper: cardsListWrapper,
          mapWrapper,
          instanceMap,
          mainData,
          selectCountry,
          selectCity,
        });
      }
    }
  });
}
