import { EDomEvent } from "../enums";

// types
export type Nullable<T> = T | null;
export type NullableHtmlElement = Nullable<HTMLElement>;
export type NullableHtmlInput = Nullable<HTMLInputElement>;
export type NullableHtmlButton = Nullable<HTMLButtonElement>;
export type NullableMetaElement = HTMLMetaElement | null;
export type NullableFormDataValue = FormDataEntryValue | null;
export type NullableFormElement = HTMLFormElement | null;

export type TCallback = (e: Event | MouseEvent) => void;
export type NullableString = string | null;
export type NullableNumber = number | null;

// interfaces
export interface IParamListener {
  elem: HTMLElement | null;
  userEvent: keyof HTMLElementEventMap | EDomEvent;
  callback: TCallback;
}
