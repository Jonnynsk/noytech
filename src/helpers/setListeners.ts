import { IParamListener } from "../types";

export function setListener({
  elem = null,
  userEvent = "click",
  callback = () => {},
}: IParamListener) {
  elem?.addEventListener(userEvent, (e) => {
    e.preventDefault();
    callback(e);
  });
}

export function removeListener({
  elem = null,
  userEvent = "click",
  callback = () => {},
}: IParamListener) {
  elem?.removeEventListener(userEvent, callback);
}
