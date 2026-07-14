export function setActiveMenuAdaptiveButton() {
  const menuItems = document.querySelectorAll(".menu__menuAdaptiveButton");
  const fullPathName = window.location.pathname.split("/");
  let actualIndex: number;

  if (fullPathName.includes("en")) {
    actualIndex = 1;
  } else {
    actualIndex = 0;
  }

  let currentPath = fullPathName[1 + actualIndex];

  menuItems.forEach((item) => {
    const link = item.querySelector(".menu__menuAdaptiveLink");
    const isActive =
      link?.getAttribute("href")?.split("/")[1 + actualIndex] === currentPath;

    if (isActive) {
      item.classList.add("menu__menuAdaptiveButton_active");
    } else {
      item.classList.remove("menu__menuAdaptiveButton_active");
    }
  });
}