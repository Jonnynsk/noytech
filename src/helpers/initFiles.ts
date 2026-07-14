import { createFileView } from "../components/File/createFileView";
import { EDomEvent } from "../enums";
import { NullableHtmlElement } from "../types";
import { clearInput } from "./clearInput";
import { convertByteToMB } from "./convertByteToMB";

interface IParamsAddFile {
  event: Event;
  inputFile: HTMLInputElement;
  wrapperFiles: NullableHtmlElement;
  addStateFile(value: File): void;
  deleteStateFile(value: File): void;
}

interface IParamsCallbackDeleteFile {
  name: string;
  file: File;
  wrapperFiles: NullableHtmlElement;
  inputFile: HTMLInputElement;
  deleteStateFile(value: File): void;
}

function deleteFileView(fileName: string, wrapperFiles: NullableHtmlElement) {
  const deleteElem = wrapperFiles?.querySelector(`[data-name="${fileName}"]`);
  if (deleteElem && wrapperFiles) {
    wrapperFiles.removeChild(deleteElem);
  }
}

function callbackDeleteFile({
  name,
  file,
  wrapperFiles,
  inputFile,
  deleteStateFile = () => {},
}: IParamsCallbackDeleteFile) {
  deleteFileView(name, wrapperFiles);
  clearInput(inputFile);
  deleteStateFile(file);
}

function addFile({
  event,
  inputFile,
  wrapperFiles,
  addStateFile = () => {},
  deleteStateFile = () => {},
}: IParamsAddFile) {
  let input = event.target as HTMLInputElement;
  let files: FileList | null = input.files;

  if (files) {
    Array.from(files).forEach((file) => {
      addStateFile(file);

      const fileElem = createFileView({
        name: file.name,
        size: convertByteToMB(file.size),
        callbackDelete: (name) =>
          callbackDeleteFile({
            name,
            wrapperFiles,
            inputFile,
            file,
            deleteStateFile,
          }),
      });

      if (wrapperFiles) {
        wrapperFiles.appendChild(fileElem);
      }
    });
  }
}

interface IInitFiles {
  wrapperFiles: NullableHtmlElement;
  inputFile: HTMLInputElement;
  addStateFile(value: File): void;
  deleteStateFile(value: File): void;
}

export interface IInitFileResult {
  deleteAllFileView(): void;
}

export function initFiles({
  wrapperFiles,
  inputFile,
  addStateFile = () => {},
  deleteStateFile = () => {},
}: IInitFiles) {
  inputFile?.addEventListener(EDomEvent.CHANGE, (event: Event) => {
    addFile({
      event,
      inputFile,
      wrapperFiles,
      addStateFile,
      deleteStateFile,
    });
  });
}
