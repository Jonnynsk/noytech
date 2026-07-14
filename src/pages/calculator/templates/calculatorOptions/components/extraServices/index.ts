import { EDomEvent } from "../../../../../../enums";

const extraServicesList = document.querySelector(".js-extraServices__servicesList");

// Синхронизация чекбоксов «Погрузочно‑разгрузочные работы» ↔ «У отправителя/У получателя»
const loadingInput = extraServicesList?.querySelector<HTMLInputElement>(
  '.js-checkbox__hiddenCheckbox[data-id="loading"]',
);
const senderInput = extraServicesList?.querySelector<HTMLInputElement>(
  '.js-checkbox__hiddenCheckbox[data-id="at_the_sender"]',
);
const receiverInput = extraServicesList?.querySelector<HTMLInputElement>(
  '.js-checkbox__hiddenCheckbox[data-id="at_the_recipient"]',
);

export function initExtraServices() {
  const lastTwoChilds = Array.from(extraServicesList?.children || []).slice(-2);

  lastTwoChilds.forEach((child) => {
    child.classList.add("extraServices__servicesList_last");
  });

  if (loadingInput && senderInput && receiverInput) {
    let isSyncing = false;

    const setChecked = (el: HTMLInputElement, checked: boolean) => {
      if (el.checked === checked) return;
      el.checked = checked;
      el.dispatchEvent(new Event(EDomEvent.CHANGE, { bubbles: true }));
    };

    loadingInput.addEventListener(EDomEvent.CHANGE, () => {
      if (isSyncing) return;
      isSyncing = true;
      const next = loadingInput.checked;
      setChecked(senderInput, next);
      setChecked(receiverInput, next);
      isSyncing = false;
    });

    const handleChildChange = () => {
      if (isSyncing) return;
      isSyncing = true;
      const shouldBeParentChecked =
        senderInput.checked || receiverInput.checked;
      setChecked(loadingInput, shouldBeParentChecked);
      isSyncing = false;
    };

    senderInput.addEventListener(EDomEvent.CHANGE, handleChildChange);
    receiverInput.addEventListener(EDomEvent.CHANGE, handleChildChange);
  }
}
