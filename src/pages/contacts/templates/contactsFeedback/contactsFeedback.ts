import { toggleActiveTabClass } from "../../../../components/Tabs/tabs";
import { DATA_ATTR_ID } from "../../../../constants";
import { EDomEvent } from "../../../../enums";
import { hideElement, showElement } from "../../../../helpers/toggleShow";
import { NullableHtmlElement } from "../../../../types";

interface IBindingElementsData {
  tab: HTMLElement;
  form: HTMLElement;
  title: string;
}

const DATA_ATTR_CODE = "data-code";
const DATA_ATTR_TITLE = "data-title";

interface IToggleForm {
  activeFormCode: string;
  formsByTabs: Record<string, IBindingElementsData>;
  callback?(): void;
}

function toggleForm({
  activeFormCode = "",
  formsByTabs,
  callback,
}: IToggleForm) {
  if (activeFormCode in formsByTabs) {
    for (let key in formsByTabs) {
      if (key === activeFormCode) {
        showElement(formsByTabs[key].form);
        toggleActiveTabClass(formsByTabs[key].tab, true);
      } else {
        hideElement(formsByTabs[key].form);
        toggleActiveTabClass(formsByTabs[key].tab, false);
      }
    }
  }

  if (callback) {
    callback();
  }
}

export function initContactsFeedback() {
  const tabsElements: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-contactsFeedback__tab",
  );

  const formsElements: NodeListOf<HTMLElement> = document.querySelectorAll(
    ".js-contactsFeedback__form",
  );

  const formTitleElem: NullableHtmlElement = document.querySelector(
    ".js-contactsFeedback__title",
  );

  const arrayTabsElements = Array.from(tabsElements);
  const arrayFormsElements = Array.from(formsElements);

  const formsByTabs: Record<string, IBindingElementsData> = {};

  arrayTabsElements.forEach((tabElem) => {
    const dataCodeTab = tabElem.getAttribute(DATA_ATTR_ID);

    if (dataCodeTab) {
      const formElemByDataCode = arrayFormsElements.find(
        (formElem) => formElem.getAttribute(DATA_ATTR_CODE) === dataCodeTab,
      );

      const titleByForm = formElemByDataCode?.getAttribute(DATA_ATTR_TITLE);

      if (formElemByDataCode) {
        formsByTabs[dataCodeTab] = {
          tab: tabElem,
          form: formElemByDataCode,
          title: titleByForm ?? "",
        };
      }
    }

    tabElem.addEventListener(EDomEvent.CLICK, () => {
      if (dataCodeTab) {
        toggleForm({
          activeFormCode: dataCodeTab,
          formsByTabs: formsByTabs,
        });

        if (formTitleElem) {
          formTitleElem.innerText = formsByTabs[dataCodeTab].title;
        }
      }
    });
  });

  toggleActiveTabClass(arrayTabsElements[0], true);
}
