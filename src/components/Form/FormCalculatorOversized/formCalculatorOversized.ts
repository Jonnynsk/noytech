import { NullableHtmlElement } from "../../../types/index";
import {
  POPUP_RESULT_TEXT_ERROR,
  POPUP_RESULT_TEXT_REQUEST,
} from "../../../constants/translatedText";
import { TClearForm, initForm } from "../form";
import {
  isAccurateTabActive,
  isGeneralTabActive,
} from "../../../pages/calculator/templates/calculatorOptions";

const ERROR_ELEMENTS_CALCULATOR_ID = {
  name: "#js-formCalculatorOversized__inputNameError",
  phone: "#js-formCalculatorOversized__inputPhoneError",
  email: "#js-formCalculatorOversized__inputEmailError",
  comment: "#js-formCalculatorOversized__inputCommentError",
  consent: "#js-formCalculatorOversized__checkboxError",
};

export interface IParamsInitFormCalculatorOversized {
  formId: string;
  captchaId: string;
  popupSuccess: NullableHtmlElement;
  popupError: NullableHtmlElement;
}

export function initFormCalculatorOversized({
  formId,
  captchaId,
  popupSuccess,
  popupError,
}: IParamsInitFormCalculatorOversized): TClearForm {
  const validateRules = {
    name: { required: true },
    phone: { required: true, phone: true },
    email: { required: true, email: true },
    consent: { consent: true },
  };

  const clearForm = initForm({
    formId,
    captchaId,
    popupSuccess,
    popupError,
    errorElementsSelectors: ERROR_ELEMENTS_CALCULATOR_ID,
    validateRules: validateRules,
    popupResultText: {
      success: POPUP_RESULT_TEXT_REQUEST,
      error: POPUP_RESULT_TEXT_ERROR,
    },
    selectorLoader: ".js-formCalculatorOversized__loader",
    selectorSubmitButton: ".js-formCalculatorOversized__button",
    overridePopupTitles: false,

    formPreSubmitCallback: (nativeData) => {
      // selects
      const selectFromInput = document.querySelector(
        ".js-calculatorOptions__selectFrom .js-custom-select__input",
      ) as HTMLInputElement | null;
      const selectToInput = document.querySelector(
        ".js-calculatorOptions__selectTo .js-custom-select__input",
      ) as HTMLInputElement | null;

      // radios
      const radioFrom = document.querySelector(
        ".js-calculatorOptions__radioFrom",
      );
      const radioTo = document.querySelector(".js-calculatorOptions__radioTo");

      // checkboxes
      const rigid_packaging = document.querySelector<HTMLInputElement>(
        '.js-checkbox__hiddenCheckbox[data-id="rigid_packaging"]',
      );
      const return_of_documents = document.querySelector<HTMLInputElement>(
        '.js-checkbox__hiddenCheckbox[data-id="return_of_documents"]',
      );
      const cargo_insurance = document.querySelector<HTMLInputElement>(
        '.js-checkbox__hiddenCheckbox[data-id="cargo_insurance"]',
      );
      const at_the_sender = document.querySelector<HTMLInputElement>(
        '.js-checkbox__hiddenCheckbox[data-id="at_the_sender"]',
      );
      const at_the_recipient = document.querySelector<HTMLInputElement>(
        '.js-checkbox__hiddenCheckbox[data-id="at_the_recipient"]',
      );

      // inputs
      const volumeGeneralInput = document.querySelector<HTMLInputElement>(
        ".js-calculatorOptions__inputVolume .input__nativeInput",
      );
      const weightGeneralInput = document.querySelector<HTMLInputElement>(
        ".js-calculatorOptions__inputWeight .input__nativeInput",
      );

      const fromValue = selectFromInput?.dataset?.value || "";
      const toValue = selectToInput?.dataset?.value || "";
      const radioFromValue =
        radioFrom?.querySelector<HTMLInputElement>(
          'input[type="radio"]:checked',
        )?.value || "";
      const radioToValue =
        radioTo?.querySelector<HTMLInputElement>('input[type="radio"]:checked')
          ?.value || "";

      nativeData.set("oversized", "1");

      nativeData.set("city_from", fromValue);
      nativeData.set("city_to", toValue);
      nativeData.set("delivery_from", radioFromValue);
      nativeData.set("delivery_to", radioToValue);

      nativeData.set(
        "services[rigid_packaging]",
        rigid_packaging?.checked ? "1" : "0",
      );
      nativeData.set(
        "services[return_of_documents]",
        return_of_documents?.checked ? "1" : "0",
      );
      nativeData.set(
        "services[cargo_insurance]",
        cargo_insurance?.checked ? "1" : "0",
      );
      nativeData.set(
        "services[at_the_sender]",
        at_the_sender?.checked ? "1" : "0",
      );
      nativeData.set(
        "services[at_the_recipient]",
        at_the_recipient?.checked ? "1" : "0",
      );

      if (isGeneralTabActive()) {
        nativeData.set(
          "goods_params_general[volume]",
          volumeGeneralInput?.value || "",
        );
        nativeData.set(
          "goods_params_general[weight]",
          weightGeneralInput?.value || "",
        );
      }

      const cargoCheckboxes = document.querySelectorAll<HTMLInputElement>(
        ".formCalculatorOversized__typesOfCargoList .js-checkbox__hiddenCheckbox",
      );

      nativeData.delete("type_of_cargo[]");

      cargoCheckboxes.forEach((checkbox) => {
        if (checkbox.checked && checkbox.dataset.id) {
          nativeData.append("type_of_cargo[]", checkbox.dataset.id);
        }
      });

      // accurate dimensions array
      const accurateForm = document.querySelector(
        ".calculatorOptions__formAccurate",
      );
      const dimensionsContainer = accurateForm?.querySelector(
        ".calculatorOptions__dimensionsInputs",
      );
      const accurateItems = Array.from(
        (dimensionsContainer?.querySelectorAll(".accurateDimensions") ||
          []) as NodeListOf<HTMLElement>,
      );

      accurateItems.forEach((item, idx) => {
        const dimsRoot = item.querySelector(
          ".accurateDimensions__inputDimensions",
        );
        const lengthInput = dimsRoot?.querySelector<HTMLInputElement>(
          'input[name="length"]',
        );
        const widthInput = dimsRoot?.querySelector<HTMLInputElement>(
          'input[name="width"]',
        );
        const heightInput = dimsRoot?.querySelector<HTMLInputElement>(
          'input[name="height"]',
        );

        const volumeInput = item.querySelector<HTMLInputElement>(
          ".js-accurateDimensions__inputVolume .input__nativeInput",
        );
        const weightInput = item.querySelector<HTMLInputElement>(
          ".js-accurateDimensions__inputWeight .input__nativeInput",
        );
        const countInput = item.querySelector<HTMLInputElement>(
          ".js-accurateDimensions__inputPlaces .input__nativeInput",
        );

        if (isAccurateTabActive()) {
          nativeData.set(
            `goods_params_accurate[${idx}][dimensions][length]`,
            lengthInput?.value || "",
          );
          nativeData.set(
            `goods_params_accurate[${idx}][dimensions][width]`,
            widthInput?.value || "",
          );
          nativeData.set(
            `goods_params_accurate[${idx}][dimensions][height]`,
            heightInput?.value || "",
          );
          nativeData.set(
            `goods_params_accurate[${idx}][volume]`,
            volumeInput?.value || "",
          );
          nativeData.set(
            `goods_params_accurate[${idx}][weight]`,
            weightInput?.value || "",
          );
          nativeData.set(
            `goods_params_accurate[${idx}][count]`,
            countInput?.value || "",
          );
        }
      });
    },
  });

  return clearForm;
}
