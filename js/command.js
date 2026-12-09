const cmdDialog = document.getElementById("command-palette");
const cmdInput = document.querySelector("[data-cmd-input]");
const cmdItems = [...document.querySelectorAll("[data-cmd-target]")];

function openCommandPalette() {
  if (!cmdDialog) return;
  if (cmdInput) cmdInput.value = "";
  cmdItems.forEach((btn) => (btn.parentElement.hidden = false));
  cmdDialog.showModal();
  if (cmdInput) cmdInput.focus();
}

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (cmdDialog && cmdDialog.open) {
      cmdDialog.close();
    } else {
      openCommandPalette();
    }
  }
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-cmd-open]")) {
    openCommandPalette();
    return;
  }

  const item = event.target.closest("[data-cmd-target]");
  if (item && cmdDialog) {
    const targetId = item.getAttribute("data-cmd-target");
    cmdDialog.close();
    const section = document.querySelector(targetId);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  }
});

if (cmdInput) {
  cmdInput.addEventListener("input", () => {
    const query = cmdInput.value.trim().toLowerCase();
    cmdItems.forEach((btn) => {
      const match = btn.textContent.toLowerCase().includes(query);
      btn.parentElement.hidden = !match;
    });
  });
}