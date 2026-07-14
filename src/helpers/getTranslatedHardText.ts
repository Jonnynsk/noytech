import { EKeysTranslateHardText, IApp, MOCK_APP } from "./../mock";
import { TLangContent } from "../mock";

declare const APP: IApp;

let _lang = MOCK_APP.lang;

if (typeof APP !== "undefined" && APP.lang) {
  _lang = APP.lang;
} else {
  console.log(
    "Error: переменная APP не найдена. Используется моковое значение lang",
  );
}

interface IGetTranslatedHardText {
  langContent: TLangContent;
  item: EKeysTranslateHardText;
}

export function getTranslatedHardText({
  langContent,
  item,
}: IGetTranslatedHardText): string {
  if (_lang in langContent && item in langContent[_lang]) {
    return langContent[_lang][item];
  }
  return "";
}
