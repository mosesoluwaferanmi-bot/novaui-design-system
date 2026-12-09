function closeAllDropdowns() {
  document.querySelectorAll("[data-dropdown]").forEach((dropdown) => {
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    const menu = dropdown.querySelector("[data-dropdown-menu]");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    if (menu) menu.hidden = true;
  });
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-dropdown-trigger]");

  if (trigger) {
    const dropdown = trigger.closest("[data-dropdown]");
    const menu = dropdown.querySelector("[data-dropdown-menu]");
    const isOpen = !menu.hidden;

    closeAllDropdowns();
    menu.hidden = isOpen;
    trigger.setAttribute("aria-expanded", String(!isOpen));
    return;
  }

  if (!event.target.closest("[data-dropdown-menu]")) {
    closeAllDropdowns();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAllDropdowns();
  }
});