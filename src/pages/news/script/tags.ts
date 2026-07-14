import {
  deleteSearchParam,
  setSearchParam,
} from "../../../helpers/searchParams";
import { initTags } from "../../../helpers/tagsCheckboxes";

interface ITag {
  title: string;
  code: string;
  checked: boolean;
}

interface IGlobalTagsState {
  dataTags: Map<string, ITag>;
}

const SEARCH_PARAM_TAG_KEY = "tag[]";
const SEARCH_PARAM_KEY_FOR_GET_TAG_FUNC = "tag";

export const globalTagsState: IGlobalTagsState = {
  dataTags: new Map(),
};

function setTagData(value: ITag) {
  globalTagsState.dataTags.set(value.code, {
    title: value.title,
    code: value.code,
    checked: value.checked,
  });
}

function getCheckedTags(): ITag[] {
  let result: ITag[] = [];
  globalTagsState.dataTags.forEach((item) => {
    if (item.checked) {
      result.push(item);
    }
  });

  return result;
}

function resetTagState(tagCode: string, tagTitle: string) {
  globalTagsState.dataTags.set(tagCode, {
    title: tagTitle,
    code: tagCode ?? "",
    checked: false,
  });

  globalTagsState.dataTags.forEach((value) => {
    deleteSearchParam(SEARCH_PARAM_TAG_KEY, value.code);
  });
}

export function getTagsSelectedCodes() {
  const selectedCodes: string[] = [];
  globalTagsState.dataTags.forEach((item) => {
    if (item.checked) {
      selectedCodes.push(item.code);
    }
  });
  return selectedCodes;
}

function changeSearchParams(tagCode: string, e: MouseEvent) {
  if (e.target instanceof HTMLInputElement && e.target.checked) {
    setSearchParam(SEARCH_PARAM_TAG_KEY, tagCode);
  } else {
    deleteSearchParam(SEARCH_PARAM_TAG_KEY, tagCode);
  }
}

function getTagCodesByParams() {
  const params = window.location.search;
  const arrQuery = params.substring(1).split("&");
  let tagsCodes: string[] = [];

  arrQuery.forEach((item) => {
    if (item.includes(SEARCH_PARAM_KEY_FOR_GET_TAG_FUNC)) {
      tagsCodes.push(item.split("=")[1]);
    }
  });

  return tagsCodes;
}

interface IParamsOnClickCheckboxTag {
  event: MouseEvent;
  tagData: ITag;
  getCardList: () => Promise<void>;
}

async function onClickTag({
  event,
  tagData,
  getCardList,
}: IParamsOnClickCheckboxTag) {
  if (tagData.code) {
    changeSearchParams(tagData.code, event);
    setTagData(tagData);
  }

  await getCardList();
}

export function initTagsNews(getCardList: () => Promise<void>) {
  const tagCodesByParam = getTagCodesByParams();

  const buttonListWrappers: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-buttonListWrapper",
  );

  buttonListWrappers?.forEach((buttonListWrapper) => {
    initTags({
      tagCodesByParams: tagCodesByParam,
      buttonListWrapper: buttonListWrapper,
      onClickTag: (event, tag) =>
        onClickTag({ event, tagData: tag, getCardList: getCardList }),
      getCheckedTags: getCheckedTags,
      setTagData: setTagData,
      callbackClearForEachCheckbox: resetTagState,
      callbackClearGeneral: async () => await getCardList(),
    });
  });
}
