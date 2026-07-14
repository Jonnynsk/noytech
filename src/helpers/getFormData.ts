import { NullableFormDataValue } from "../types";

interface IResultGetFormData {
  nativeData: FormData;
  dataForValidation: Record<string, NullableFormDataValue>;
}

export function getFormData(form: HTMLFormElement): IResultGetFormData {
  const formData = new FormData(form);
  const dataForValidaion: Record<string, NullableFormDataValue> = {};

  for (const pair of formData.entries()) {
    dataForValidaion[pair[0]] = pair[1];
  }

  return {
    nativeData: formData,
    dataForValidation: dataForValidaion,
  };
}
