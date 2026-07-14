import TSpaceYmaps from "yandex-maps";
import { getCardTitle } from "..";
import {
  ZOOM_INIT,
  ZOOM_INCREASED,
  INDENTATIONS_FROM_MAP_BORDERS_IF_MANY_POINTS,
} from "../../../../../constants";
import { EDomEvent } from "../../../../../enums";
import { ICategory } from "../../../contacts";

declare let ymaps: any;

function removeDefaultMapDetails(map: TSpaceYmaps.Map) {
  map.controls.remove("geolocationControl");
  map.controls.remove("searchControl");
  map.controls.remove("trafficControl");
  map.controls.remove("typeSelector");
  map.controls.remove("fullscreenControl");
  map.controls.remove("zoomControl");
  map.controls.remove("rulerControl");
}

interface IResultRenderPlacemarks {
  placemarks: TSpaceYmaps.Placemark[];
}

function renderPlacemarks(
  map: TSpaceYmaps.Map,
  items: ICategory[],
): IResultRenderPlacemarks {
  const placemarks: TSpaceYmaps.Placemark[] = [];

  items.forEach((item) => {
    let placemark = new ymaps.Placemark(
      item.coordinates,
      {
        autoPan: true,
        balloonContent: `<div class="contactsInfo__balloonContent"><p class="contactsInfo__balloonTitle">${getCardTitle(item)}</p><p>${item.subtitle}</p><p>${item.schedule}</p>${item.email ? `<p>${item.email}</p>` : ""}<p>${item.phone}</p>${item?.phone2 ? `<p>${item.phone2}</p>` : ""}</div>`,
      },
      {
        iconLayout: "default#image",
        iconImageHref: item.iconMap,
        iconImageSize: [37, 55],
        iconImageOffset: [-22, -55],
        hideIconOnBalloonOpen: false,
      },
    );

    map.geoObjects.add(placemark);
    placemarks.push(placemark);
  });

  return { placemarks };
}

export function showPlacemarksWithZoom(
  map: TSpaceYmaps.Map,
  items: ICategory[],
) {
  map.geoObjects.removeAll();

  if (!items.length) {
    map.setZoom(ZOOM_INIT);
    return;
  }

  if (items.length === 1) {
    map.setZoom(ZOOM_INCREASED);
    map.setCenter(items[0].coordinates);
  }

  const { placemarks }: IResultRenderPlacemarks = renderPlacemarks(map, items);

  if (placemarks.length === 1) {
    placemarks[0].balloon.open();
  } else {
    let _bounds = map.geoObjects.getBounds();
    if (_bounds) {
      map.setBounds(_bounds, {
        zoomMargin: [INDENTATIONS_FROM_MAP_BORDERS_IF_MANY_POINTS],
      });
    }
  }
}

export function firstInitMap(map: TSpaceYmaps.Map) {
  removeDefaultMapDetails(map);
  map.events.add(EDomEvent.CLICK, function () {
    map.balloon.close();
  });
}
