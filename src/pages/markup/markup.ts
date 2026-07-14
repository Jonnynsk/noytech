import { initPageScale } from "../../helpers/initPageScale";
import { initLayout } from "../../components/Layout/layout";

import { NullableHtmlElement } from "../../types";

import "./markup.scss";
import { onloadFunctionCaptcha } from "../../components/Form/form";

const popupSuccess: NullableHtmlElement = document.querySelector(
  ".js-resultPopupConfirm",
);
const popupError: NullableHtmlElement = document.querySelector(
  ".js-resultPopupError",
);

initPageScale();
initLayout({ popupError, popupSuccess });

onloadFunctionCaptcha();
