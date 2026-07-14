import { toggleActiveTabClass } from "../components/Tabs/tabs";
import { DATA_ATTR_ID } from "../constants";
import { EDomEvent } from "../enums";
import { NullableHtmlInput } from "../types";

function activateTab(tab: HTMLElement) {
  toggleActiveTabClass(tab, true);
  let input: NullableHtmlInput = tab.querySelector(".js-tabs__hiddenInput");
  input?.setAttribute("checked", "true");
}

function resetTabs(tabs: HTMLElement[]) {
  tabs.forEach((tab) => {
    let input: NullableHtmlInput = tab.querySelector(".js-tabs__hiddenInput");
    input?.setAttribute("checked", "false");
    toggleActiveTabClass(tab, false);
  });
}

interface IParamClickTab {
  tabs: HTMLElement[];
  activeTab: HTMLElement;
  callback(tab: HTMLElement): void;
}

function onClickTab({ tabs, activeTab, callback }: IParamClickTab) {
  resetTabs(Array.from(tabs));
  activateTab(activeTab);

  if (callback) {
    callback(activeTab);
  }
}

interface IParamsInitTabs {
  firstTabIsActive?: boolean;
  activeTabCode?: string;
  onClickTabCallback(tab: HTMLElement): void;
}

export function initTabs({
  firstTabIsActive = false,
  activeTabCode = "",
  onClickTabCallback = () => {},
}: IParamsInitTabs) {
  const tabs: NodeListOf<HTMLElement> =
    document.querySelectorAll(".js-tabs__tab");

  if (tabs.length) {
    tabs.forEach((tab, index) => {
      let tabId = tab.getAttribute(DATA_ATTR_ID);
      let hiddenInput: NullableHtmlInput = tab.querySelector(
        ".js-tabs__hiddenInput",
      );

      if (!activeTabCode && firstTabIsActive && index === 0) {
        activateTab(tab);
      } else if (tabId === activeTabCode) {
        activateTab(tab);
      }

      hiddenInput?.addEventListener(EDomEvent.CLICK, () => {
        onClickTab({
          tabs: Array.from(tabs),
          activeTab: tab,
          callback: onClickTabCallback,
        });
      });
    });
  }
}
