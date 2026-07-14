import TSpaceYmaps from "yandex-maps";
import { hideElement, showElement } from "../../../../../helpers/toggleShow";
import { showPlacemarksWithZoom } from "./initMap";

import { EStyleDisplay } from "../../../../../enums";

import { ICategory } from "../../../contacts";
import {
  ETabPlaceValue,
  callFunctionByViewTab,
  checkIsETabPlaceValue,
  setGlobalState,
} from "..";
import { filterListByGlobal } from "./filters";
import { renderCardList } from "./cardList";

export const getTabFromUrl = (): ETabPlaceValue | null => {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  return tab && checkIsETabPlaceValue(tab) ? tab : null;
};

// офисы или склады
export function filterByPlace(
  place: string,
  instanceMap: TSpaceYmaps.Map,
  mainData: Record<ETabPlaceValue, ICategory[]>,
) {
  if (checkIsETabPlaceValue(place)) {
    setGlobalState({
      tabPlaceValue: place,
    });

    // Обновляем URL
    const url = new URL(window.location.href);
    url.searchParams.set("tab", place);
    window.history.pushState({}, "", url);

    const points = filterListByGlobal(mainData);

    const showPlacemarkMap = () => showPlacemarksWithZoom(instanceMap, points);
    const showPointsOnList = () => renderCardList(points);

    callFunctionByViewTab(showPlacemarkMap, showPointsOnList);
  }
}

export function initTabFromUrl(
  instanceMap: TSpaceYmaps.Map,
  mainData: Record<ETabPlaceValue, ICategory[]>,
) {
  const tabFromUrl = getTabFromUrl();
  if (tabFromUrl) {
    filterByPlace(tabFromUrl, instanceMap, mainData);
  }
}

interface IParamsToggleMapOrCards {
  mainData: Record<ETabPlaceValue, ICategory[]>;
  cardsWrapper: HTMLElement;
  mapWrapper: HTMLElement;
  instanceMap: TSpaceYmaps.Map;
}

export function toggleMapOrCards({
  mainData,
  cardsWrapper,
  mapWrapper,
  instanceMap,
}: IParamsToggleMapOrCards) {
  const points = filterListByGlobal(mainData);

  const showList = () => {
    showElement(cardsWrapper, EStyleDisplay.GRID);
    hideElement(mapWrapper);
    renderCardList(points);
  };

  const showMap = () => {
    showElement(mapWrapper, EStyleDisplay.BLOCK);
    hideElement(cardsWrapper);
    showPlacemarksWithZoom(instanceMap, points);
  };

  callFunctionByViewTab(showMap, showList);
}
