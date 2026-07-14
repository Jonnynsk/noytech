export function toggleActiveTabClass(tab: HTMLElement, isActive: boolean) {
  isActive
    ? tab.classList.add("tabs__tab_active")
    : tab.classList.remove("tabs__tab_active");
}
