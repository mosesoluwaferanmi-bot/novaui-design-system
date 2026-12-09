const toastStack = document.querySelector("[data-toast-stack]");

function showToast(message, variant = "info") {
  if (!toastStack) return;

  const toast = document.createElement("div");
  toast.className = `toast toast--${variant}`;
  toast.setAttribute("role", "status");

  const text = document.createElement("span");
  text.textContent = message;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "toast-close";
  closeBtn.setAttribute("aria-label", "Dismiss notification");
  closeBtn.textContent = "✕";

  const removeToast = () => toast.remove();
  closeBtn.addEventListener("click", removeToast);

  toast.append(text, closeBtn);
  toastStack.appendChild(toast);

  setTimeout(removeToast, 3000);
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-toast-message]");
  if (!trigger) return;

  const message = trigger.getAttribute("data-toast-message");
  const variant = trigger.getAttribute("data-toast-variant") || "info";
  showToast(message, variant);
});