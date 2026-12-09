document.addEventListener("click", (event) => {
  const openBtn = event.target.closest("[data-modal-open]");
  if (openBtn) {
    const id = openBtn.getAttribute("data-modal-open");
    const dialog = document.getElementById(id);
    if (dialog) dialog.showModal();
    return;
  }

  const closeBtn = event.target.closest("[data-modal-close]");
  if (closeBtn) {
    const dialog = closeBtn.closest("dialog");
    if (dialog) dialog.close();
    return;
  }

  // Close when clicking the dark backdrop outside the dialog box
  if (event.target.tagName === "DIALOG") {
    event.target.close();
  }
});