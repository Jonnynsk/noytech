const VOLUME_MIN = 0.01;
const VOLUME_MAX = 999.99;
const WEIGHT_MIN = 0.1;
const WEIGHT_MAX = 9999;
const PLACES_MIN = 1;
const PLACES_MAX = 1000;
const DIMENSION_MIN = 0.01;
const DIMENSION_LENGTH_MAX = 10;
const DIMENSION_WIDTH_HEIGHT_MAX = 999.99;
// Максимально допустимая сумма сторон (Д+Ш+В) для обычного калькулятора: 420 см = 4.2 м
export const SUM_OF_SIDES_MAX_M = 4.2;

export const validateVolumeValue = (
  raw: string,
): { ok: boolean; msg?: string } => {
  const s = raw.replace(/,/g, ".");
  if (!/^\d*\.?\d*$/.test(s)) {
    return { ok: false, msg: "Допустимы только цифры и точка" };
  }
  if (s === "" || s === ".") {
    return { ok: false, msg: "Заполните обязательное поле" };
  }
  const num = Number(s);
  if (Number.isNaN(num)) {
    return { ok: false, msg: "Укажите число" };
  }
  if (num < VOLUME_MIN) {
    return { ok: false, msg: `Минимум ${VOLUME_MIN}` };
  }
  if (num > VOLUME_MAX) {
    return { ok: false, msg: `Максимум ${VOLUME_MAX}` };
  }
  const dec = s.split(".")[1];
  if (dec && dec.length > 2) {
    return { ok: false, msg: "Не более 2 знаков после точки" };
  }
  return { ok: true };
};

export const validateWeightValue = (
  raw: string,
): { ok: boolean; msg?: string } => {
  const s = raw.replace(/,/g, ".");
  if (!/^\d*\.?\d*$/.test(s)) {
    return { ok: false, msg: "Допустимы только цифры и точка" };
  }
  if (s === "" || s === ".") {
    return { ok: false, msg: "Заполните обязательное поле" };
  }
  const num = Number(s);
  if (Number.isNaN(num)) {
    return { ok: false, msg: "Укажите число" };
  }
  if (num < WEIGHT_MIN) {
    return { ok: false, msg: `Минимум ${WEIGHT_MIN}` };
  }
  if (num > WEIGHT_MAX) {
    return { ok: false, msg: `Максимум ${WEIGHT_MAX}` };
  }
  const dec = s.split(".")[1];
  if (dec && dec.length > 2) {
    return { ok: false, msg: "Не более 2 знаков после точки" };
  }
  return { ok: true };
};

export const normalizeDecimalInput = (
  raw: string,
  maxFractionDigits: number = 2,
): string => {
  // Запятая -> точка; удаляем все, кроме цифр и точки; оставляем только первую точку
  let s = raw.replace(/,/g, ".").replace(/[^0-9.]/g, "");
  const firstDot = s.indexOf(".");
  if (firstDot !== -1) {
    // убираем все последующие точки
    s = s.slice(0, firstDot + 1) + s.slice(firstDot + 1).replace(/\./g, "");
  }
  // ограничим до 2 знаков после точки, если есть
  if (firstDot !== -1) {
    const [intPart, fracPart = ""] = s.split(".");
    const digits =
      maxFractionDigits >= 0 ? fracPart.slice(0, maxFractionDigits) : fracPart;
    s = intPart + "." + digits;
  }
  // убираем лидирующие нули типа 0001 -> 1 (кроме случаев 0.xx)
  if (s.startsWith("0") && !s.startsWith("0.") && s.length > 1) {
    s = String(parseInt(s, 10));
  }
  return s;
};

export const normalizeWeightInput = (raw: string): string => {
  // цифры и одна точка, запятая -> точка; максимум 2 знака после точки
  return normalizeDecimalInput(raw, 2);
};

export const normalizeIntegerInput = (
  raw: string,
  maxDigits?: number,
): string => {
  // оставляем только цифры, опционально ограничиваем кол-во символов
  let s = raw.replace(/\D/g, "");
  if (typeof maxDigits === "number" && maxDigits >= 0) {
    s = s.slice(0, maxDigits);
  }
  // убираем лидирующие нули (кроме единственного нуля)
  if (s.length > 1) s = s.replace(/^0+/, "");
  return s;
};

export const validatePlacesValue = (
  raw: string,
): { ok: boolean; msg?: string } => {
  const s = raw.trim();
  if (!/^\d*$/.test(s)) {
    return { ok: false, msg: "Допустимы только цифры" };
  }
  if (s === "") {
    return { ok: false, msg: "Заполните обязательное поле" };
  }
  const num = Number(s);
  if (!Number.isInteger(num)) {
    return { ok: false, msg: "Укажите целое число" };
  }
  if (num < PLACES_MIN) {
    return { ok: false, msg: `Минимум ${PLACES_MIN}` };
  }
  if (num > PLACES_MAX) {
    return { ok: false, msg: `Укажите не больше 1000 мест` };
  }
  return { ok: true };
};

function _validateDimensionWithMax(
  raw: string,
  max: number,
): { ok: boolean; msg?: string } {
  const s = raw.replace(/,/g, ".");
  if (!/^\d*\.?\d*$/.test(s)) {
    return { ok: false, msg: "Допустимы только цифры и точка" };
  }
  if (s === "" || s === ".") {
    return { ok: false, msg: "Заполните обязательное поле" };
  }
  const num = Number(s);
  if (Number.isNaN(num)) {
    return { ok: false, msg: "Укажите число" };
  }
  if (num < DIMENSION_MIN) {
    return { ok: false, msg: `Минимум ${DIMENSION_MIN}` };
  }
  if (num > max) {
    return { ok: false, msg: `Максимум ${max}` };
  }
  const dec = s.split(".")[1];
  if (dec && dec.length > 2) {
    return { ok: false, msg: "Не более 2 знаков после точки" };
  }
  return { ok: true };
}

export const validateLengthValue = (
  raw: string,
): { ok: boolean; msg?: string } =>
  _validateDimensionWithMax(raw, DIMENSION_LENGTH_MAX);

export const validateWidthHeightValue = (
  raw: string,
): { ok: boolean; msg?: string } =>
  _validateDimensionWithMax(raw, DIMENSION_WIDTH_HEIGHT_MAX);

// Проверка суммы сторон. Ожидает строки, допускает запятую как разделитель.
// Если одно из значений некорректно/пусто — возвращает ok: true (пусть сначала сработает покомпонентная валидация).
export const validateSumOfSides = (
  lengthRaw: string,
  widthRaw: string,
  heightRaw: string,
  limitM: number = SUM_OF_SIDES_MAX_M,
): { ok: boolean; msg?: string } => {
  const toNum = (s: string) => Number((s || "").replace(/,/g, "."));
  const L = toNum(lengthRaw);
  const W = toNum(widthRaw);
  const H = toNum(heightRaw);
  if (!Number.isFinite(L) || !Number.isFinite(W) || !Number.isFinite(H)) {
    return { ok: true };
  }
  if (L <= 0 || W <= 0 || H <= 0) {
    return { ok: true };
  }
  const sum = L + W + H;
  if (sum > limitM) {
    const limStr = String(limitM).replace(".", ",");
    return {
      ok: false,
      msg: `Сумма сторон (Д+Ш+В) не должна превышать ${limStr} м (420 см)`,
    };
  }
  return { ok: true };
};
