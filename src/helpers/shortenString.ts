// сокращение строки до кол-ва символов, добавить троеточие

import { SPACE } from "../constants";

export function shortenString(
  text: string,
  countLetters: number,
  callbackMore?: Function,
) {
  let result = "";

  if (text.length <= countLetters) {
    result = text;
  } else {
    const _text = text.slice(0, countLetters);
    if (text[countLetters - 1] === SPACE || text[countLetters] === SPACE) {
      result = _text + "...";
    } else {
      const index = _text.lastIndexOf(SPACE);
      result = _text.slice(0, index) + "...";
    }

    if (callbackMore) {
      callbackMore();
    }
  }

  return result;
}
