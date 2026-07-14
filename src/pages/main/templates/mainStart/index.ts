export function makeBackgroundToText(): string[] {
  const pElement = document.querySelector(".mainStart__text");
  if (!pElement) return [];

  const text = pElement.textContent || "";
  const items = text
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (items.length > 0) {
    const firstItemText = items[0];
    const span = document.createElement("span");
    span.textContent = firstItemText;
    span.style.backgroundColor = "#e4f1fd";
    span.style.padding = "6px";
    span.style.borderRadius = "16px";
    span.style.fontWeight = "600";

    const originalText = pElement.textContent || "";
    const newText = originalText.replace(firstItemText, span.outerHTML);
    pElement.innerHTML = newText;
  }

  return items;
}
