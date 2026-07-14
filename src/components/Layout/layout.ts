import { initMenu } from "./Header";
import { initSearch } from "./Header/header";
import { initFooter } from "./Footer";
import { initMenuSelectLang } from "../MenuSelect/menuSelect";
import { initMenuItems } from "../MenuItem/menuItem";
import { setActiveMenuAdaptiveButton } from "../Menu/menu";

import { hideElement, showElement } from "../../helpers/toggleShow";
import { EXPIRES_COOKIE_DAYS, USE_COOKIE_NAME } from "../../constants";

import { EDomEvent, EStyleDisplay } from "../../enums";
import { NullableHtmlButton, NullableHtmlElement } from "../../types";
import { initTriggersModalCooperation } from "../Form/FormCooperationApplication/modalCooperationApplication";
import { initFormSubscribeMini } from "../Form/FormSubscribeMini/formSubscribeMini";

const cookie: NullableHtmlButton = document.querySelector(".js-layout__cookie");

function initButtonCloseCookie() {
  const cookieButton: NullableHtmlButton = document.querySelector(
    ".js-layout__cookie button",
  );

  const setCookie = () => {
    let expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + EXPIRES_COOKIE_DAYS);

    document.cookie =
      "acceptCookie=accept; expires=" +
      expiryDate.toUTCString() +
      "; path=/; secure";
  };

  cookieButton?.addEventListener(EDomEvent.CLICK, () => {
    console.log("cookie?");
    hideElement(cookie);
    setCookie();
  });
}

interface IParamsInitLayout {
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

export function initLayout({
  popupSuccess = null,
  popupError = null,
}: IParamsInitLayout) {
  if (document.cookie.includes(USE_COOKIE_NAME)) {
    hideElement(cookie);
  }

  initButtonCloseCookie();
  const upButton: NullableHtmlButton =
    document.querySelector(".js-layout__btnUp");

  const PositionYShowUpButton = 500;

  if (upButton) {
    window.addEventListener(EDomEvent.SCROLL, () => {
      if (window.scrollY >= PositionYShowUpButton) {
        showElement(upButton, EStyleDisplay.FLEX);
      } else {
        hideElement(upButton);
      }
    });

    upButton.addEventListener(EDomEvent.CLICK, () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    });
  }

  const { moveDownMenu } = initMenu();
  initSearch(moveDownMenu);
  initFooter();
  initMenuSelectLang();
  initMenuItems();
  setActiveMenuAdaptiveButton(); 

  initTriggersModalCooperation({
    selectorsTriggers: [".js-menu__adaptiveMenubButtonCooperation"],
  });

  initFormSubscribeMini({
    formId: "#formSubscribeMini",
    captchaId: "formSubscribeMiniCaptcha",
    popupError,
    popupSuccess,
  });

  initFormSubscribeMini({
    formId: "#formSubscribeMiniAdaptive",
    captchaId: "formSubscribeMiniCaptcha",
    popupError,
    popupSuccess,
  });
}
