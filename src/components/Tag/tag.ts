import { createElement } from "../../helpers/createDomElement";

export enum ETypeTag {
  ChipWhite = "chipWhite",
  ChipBlue = "chipBlue",
  TagGrey = "tagGrey",
}

interface IParamsCreateTag {
  text: string;
  type: ETypeTag;
}

const modificatorByType = {
  [ETypeTag.ChipWhite]: "white",
  [ETypeTag.ChipBlue]: "blue",
  [ETypeTag.TagGrey]: "grey",
};

export function createTag({
  text = "",
  type = ETypeTag.ChipBlue,
}: IParamsCreateTag): HTMLElement {
  const tag = createElement("span", "tag");

  tag.innerText = text;
  tag.classList.add(`tag_${modificatorByType[type] ?? ""}`);
  return tag;
}
