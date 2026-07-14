import {
  changeButtonListTitle,
  initOnClickCrossForButtonList,
  toggleShowCrossForButtonList,
} from "../components/ButtonList/buttonList";

import { DATA_ATTR_ID } from "../constants";
import { BUTTON_LIST_TITLE } from "../constants/translatedText";
import { EDomEvent } from "../enums";

import { NullableHtmlInput } from "../types";

interface IParamsClearTags {
  buttonWithMenu: HTMLElement;
  callbackForEachCheckbox?(tagCode: string, tagTitle: string): void;
  callbackGeneral?(): void;
}

export interface ITag {
  title: string;
  code: string;
  checked: boolean;
}

// -------------- helpers ---------------------------

function generateButtonListTitle(tagTitles: string[]) {
  if (tagTitles.length) {
    return tagTitles.length === 1
      ? tagTitles[0]
      : `${tagTitles[0]} и еще ${tagTitles.length - 1}`;
  } else {
    return BUTTON_LIST_TITLE;
  }
}

// -------------------------------------------------

function clearAllTags({
  buttonWithMenu,
  callbackGeneral = () => {},
  callbackForEachCheckbox = () => {},
}: IParamsClearTags) {
  resetTagsView(buttonWithMenu, callbackForEachCheckbox);

  if (callbackGeneral) {
    callbackGeneral();
  }
}

function resetTagsView(
  buttonWithMenu: HTMLElement,
  callback: (tagCode: string, tagTitle: string) => void,
) {
  const checkboxesWithLabels: NodeListOf<HTMLInputElement> =
    buttonWithMenu.querySelectorAll(".js-checkbox");

  checkboxesWithLabels.forEach((item) => {
    const hiddenCheckbox: NullableHtmlInput = item.querySelector(
      ".js-checkbox__hiddenCheckbox",
    );
    const tagTitle = item.innerText;

    if (hiddenCheckbox) {
      let tagCode = hiddenCheckbox.getAttribute(DATA_ATTR_ID);

      if (tagCode) {
        hiddenCheckbox.checked = false;

        const title = generateButtonListTitle([]);
        changeButtonListTitle(buttonWithMenu, title);

        toggleShowCrossForButtonList({
          buttonWithMenu: buttonWithMenu,
          isVisible: false,
        });

        callback(tagCode, tagTitle);
      }
    }
  });
}

function updateButtonListTitle(
  buttonListWrapper: HTMLElement,
  checkedTagsTitles: string[],
) {
  const title = generateButtonListTitle(checkedTagsTitles);
  changeButtonListTitle(buttonListWrapper, title);
}

interface IParamsOnClickCheckboxTag {
  event: MouseEvent;
  buttonListWrapper: HTMLElement;
  getCheckedTags(): ITag[];
  onClickTag: (event: MouseEvent) => void;
}

function onClickCheckboxTag({
  event,
  buttonListWrapper,
  getCheckedTags = () => [],
  onClickTag = () => {},
}: IParamsOnClickCheckboxTag) {
  onClickTag(event);

  const checkedTags = getCheckedTags();
  const checkedTagsTitles = checkedTags.slice().map((item) => item.title);

  updateButtonListTitle(buttonListWrapper, checkedTagsTitles);
  toggleShowCrossForButtonList({
    buttonWithMenu: buttonListWrapper,
    isVisible: Boolean(checkedTagsTitles.length),
  });
}

interface IParamsInitButtonListWrapper {
  tagCodesByParams?: string[];
  buttonListWrapper: HTMLElement;
  getCheckedTags: () => ITag[];
  onClickTag(event: MouseEvent, tag: ITag): void;
  setTagData(tag: ITag): void;
}

function initCheckboxes({
  tagCodesByParams = [],
  buttonListWrapper,
  getCheckedTags = () => [],
  onClickTag = () => {},
  setTagData = () => {},
}: IParamsInitButtonListWrapper) {
  const checkboxesWithLabels: NodeListOf<HTMLInputElement> =
    buttonListWrapper.querySelectorAll(".js-checkbox");

  checkboxesWithLabels?.forEach((checkboxWithLabel) => {
    const hiddenCheckbox: NullableHtmlInput = checkboxWithLabel.querySelector(
      ".js-checkbox__hiddenCheckbox",
    );

    if (hiddenCheckbox) {
      const tagCode = hiddenCheckbox.getAttribute(DATA_ATTR_ID);

      if (tagCode) {
        hiddenCheckbox.checked = tagCodesByParams.includes(tagCode);

        setTagData({
          title: checkboxWithLabel.innerText,
          code: tagCode ?? "",
          checked: hiddenCheckbox.checked,
        });

        hiddenCheckbox.addEventListener(EDomEvent.CLICK, async (e) => {
          onClickCheckboxTag({
            event: e,
            buttonListWrapper: buttonListWrapper,
            getCheckedTags: getCheckedTags,
            onClickTag: () =>
              onClickTag(e, {
                title: checkboxWithLabel.innerText,
                code: tagCode ?? "",
                checked: hiddenCheckbox.checked,
              }),
          });
        });
      }
    }
  });

  if (tagCodesByParams.length) {
    toggleShowCrossForButtonList({
      buttonWithMenu: buttonListWrapper,
      isVisible: true,
    });
  }
}

interface IParamsInitTags {
  tagCodesByParams?: string[];
  buttonListWrapper: HTMLElement;
  onClickTag(event: MouseEvent, tag: ITag): void;
  getCheckedTags(): ITag[];
  setTagData(tag: ITag): void;
  callbackClearGeneral?(): void;
  callbackClearForEachCheckbox?(tagCode: string, tagTitle: string): void;
}

export function initTags({
  tagCodesByParams = [],
  buttonListWrapper,
  onClickTag = () => {},
  callbackClearGeneral = () => {},
  callbackClearForEachCheckbox = () => {},
  getCheckedTags = () => [],
  setTagData = () => {},
}: IParamsInitTags) {
  if (tagCodesByParams.length) {
    const checkedTags = getCheckedTags();
    const checkedTagsTitles = checkedTags.slice().map((item) => item.title);

    updateButtonListTitle(buttonListWrapper, checkedTagsTitles);
  }

  initCheckboxes({
    tagCodesByParams,
    buttonListWrapper,
    getCheckedTags,
    onClickTag,
    setTagData,
  });

  initOnClickCrossForButtonList(buttonListWrapper, () =>
    clearAllTags({
      buttonWithMenu: buttonListWrapper,
      callbackGeneral: callbackClearGeneral,
      callbackForEachCheckbox: callbackClearForEachCheckbox,
    }),
  );
}
