const toast = document.querySelector("[data-copy-toast]");
let toastTimer = null;

document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy-var]");
  if (!button) return;

  const tokenVar = button.getAttribute("data-copy-var");
  const cssText = `var(${tokenVar})`;

  try {
    await navigator.clipboard.writeText(cssText);

    if (toast) {
      toast.textContent = `Copied ${cssText}`;
      toast.classList.add("is-visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove("is-visible");
      }, 1800);
    }
  } catch {
    // Clipboard may be blocked on non-HTTPS or restricted contexts
  }
});

document.addEventListener("click", async (event) => {
  const copyBtn = event.target.closest("[data-copy-code]");
  if (!copyBtn) return;

  const block = copyBtn.closest(".code-block");
  const codeEl = block ? block.querySelector("code") : null;
  if (!codeEl) return;

  try {
    await navigator.clipboard.writeText(codeEl.textContent.trim());
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1500);
  } catch {
    // Clipboard unavailable
  }
});