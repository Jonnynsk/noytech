import { BYTE_IN_MEGABYTE } from "../constants";

export function convertByteToMB(bytes: number) {
  return Number((bytes / BYTE_IN_MEGABYTE).toFixed(3));
}
