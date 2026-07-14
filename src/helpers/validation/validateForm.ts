import { IRules, Validator } from "validator-pyrobyte";

import { setTextElement } from "../setTextElement";

import { NullableFormDataValue, NullableHtmlElement } from "../../types";
import { NO_ERROR_TEXT } from "../../constants";
import {
  ERROR_REQUIRED_VALUE,
  ERROR_PHONE,
  ERROR_CONSENT,
  ERROR_EMAIL,
} from "../../constants/translatedText";

interface IParamsValidateForm<TRules> {
  rules: IRules<TRules>;
  formErrorElements: Record<keyof Partial<TRules>, NullableHtmlElement>;
  formData: Record<keyof Partial<TRules>, NullableFormDataValue>;
  changeRuleValues?: IChangeRule[] | null;
}

export function validateForm<TRules>({
  rules,
  formErrorElements,
  formData,
  changeRuleValues,
}: IParamsValidateForm<TRules>) {
  const validator = new Validator(rules);
  let isValidForm = true;

  if (changeRuleValues?.length) {
    changeRuleValues.map((newRule) => {
      validator.changeRule(
        newRule.nameRule,
        newRule.handler,
        newRule.errorText,
      );
    });
  }

  for (let key in rules) {
    let validRes = validator.check(key, formData[key]);

    setTextElement(formErrorElements[key], validRes.errors[0] ?? NO_ERROR_TEXT);
    if (!validRes.passed) {
      isValidForm = false;
    }
  }

  return isValidForm;
}

interface IParamsValidateFormCustom<TRules>
  extends IParamsValidateForm<TRules> {}

export function validateFormWithCustom<TRules>({
  rules,
  formErrorElements,
  formData,
}: IParamsValidateFormCustom<TRules>) {
  const newRules = [];

  const newRuleRequired = {
    nameRule: "required",
    handler: (v: string) => {
      return Boolean(v) || v === "0";
    },
    errorText: ERROR_REQUIRED_VALUE,
  };
  newRules.push(newRuleRequired);

  const newRuleEmail = {
    nameRule: "email",
    handler: (v: string) => {
      return /^.+@.+$/.test(v);
    },
    errorText: ERROR_EMAIL,
  };
  newRules.push(newRuleEmail);

  const newRulePhone = {
    nameRule: "phone",
    handler: (v: string) => {
      return /^\+?[0-9\(\)\s\-]+$/.test(v);
    },
    errorText: ERROR_PHONE,
  };
  newRules.push(newRulePhone);

  const newRuleConsent = {
    nameRule: "consent",
    handler: (v: string | undefined) => {
      return v === "on";
    },
    errorText: ERROR_CONSENT,
  };
  newRules.push(newRuleConsent);

  return validateForm({
    rules,
    formData,
    formErrorElements,
    changeRuleValues: newRules,
  });
}

interface IChangeRule {
  nameRule: string;
  handler(v: unknown): boolean;
  errorText: string;
}

interface IParamsValidateInput<TRules> {
  value: unknown;
  singleRule: IRules<TRules>;
  nameRule: keyof Partial<TRules>;
  errorElement: NullableHtmlElement;
  changeRuleValue?: IChangeRule | null;
}

export function validateSingleValue<TRules>({
  value,
  errorElement,
  singleRule,
  nameRule,
  changeRuleValue = null,
}: IParamsValidateInput<TRules>) {
  const validator = new Validator(singleRule);

  if (changeRuleValue) {
    validator.changeRule(
      changeRuleValue.nameRule,
      changeRuleValue.handler,
      changeRuleValue.errorText,
    );
  }

  let validInput = validator.check(nameRule, value);
  setTextElement(errorElement, validInput.errors[0] ?? NO_ERROR_TEXT);

  return validInput.passed;
}

interface IValidateLength<T> {
  value: T;
  errorElement: NullableHtmlElement;
  maxLength: number;
  errorText?: string;
}

export function validateLength<T extends { length: number }>({
  value,
  errorElement,
  maxLength,
  errorText = "",
}: IValidateLength<T>) {
  const rule = {
    itemWithLength: { maxLength },
  };

  const changedRules = {
    nameRule: "maxLength",
    handler: (v: File[]) => v.length <= maxLength,
    errorText: errorText,
  };

  let isValidFiles = validateSingleValue({
    value: value,
    errorElement: errorElement,
    singleRule: rule,
    nameRule: "itemWithLength",
    changeRuleValue: changedRules,
  });

  return isValidFiles;
}
