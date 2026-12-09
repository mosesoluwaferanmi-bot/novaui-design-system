function activateTab(tabList, nextTab) {
  const tabs = [...tabList.querySelectorAll('[role="tab"]')];
  const container = tabList.closest("[data-tabs]");

  tabs.forEach((tab) => {
    const isSelected = tab === nextTab;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.setAttribute("tabindex", isSelected ? "0" : "-1");

    const panelId = tab.getAttribute("aria-controls");
    const panel = container.querySelector(`#${panelId}`);
    if (panel) panel.hidden = !isSelected;
  });

  nextTab.focus();
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (!tab) return;

  const tabList = tab.closest('[role="tablist"]');
  if (tabList) activateTab(tabList, tab);
});

document.addEventListener("keydown", (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (!tab) return;

  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

  const tabList = tab.closest('[role="tablist"]');
  const tabs = [...tabList.querySelectorAll('[role="tab"]')];
  const index = tabs.indexOf(tab);
  const step = event.key === "ArrowRight" ? 1 : -1;
  const nextIndex = (index + step + tabs.length) % tabs.length;

  activateTab(tabList, tabs[nextIndex]);
});