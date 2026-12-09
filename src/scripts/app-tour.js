export function initAppTour() {
  const root = document.querySelector("[data-app-tour]");
  if (!(root instanceof HTMLElement)) return;

  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  const image = root.querySelector("[data-tour-image]");
  const placeholder = root.querySelector("[data-tour-placeholder]");

  const select = (index) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute("aria-selected", String(on));
      tab.setAttribute("tabindex", on ? "0" : "-1");
      tab.classList.toggle("is-active", on);
    });
    panels.forEach((panel, i) => {
      if (panel instanceof HTMLElement) {
        panel.hidden = i !== index;
      }
    });
    const tab = tabs[index];
    if (tab instanceof HTMLElement) {
      const src = tab.dataset.image;
      if (image instanceof HTMLImageElement && src) {
        image.src = src;
      }
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      if (!(event instanceof KeyboardEvent)) return;
      let next = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(next);
      if (tabs[next] instanceof HTMLElement) tabs[next].focus();
    });
  });

  if (image instanceof HTMLImageElement) {
    image.addEventListener("error", () => {
      image.hidden = true;
      if (placeholder instanceof HTMLElement) placeholder.hidden = false;
    });
    image.addEventListener("load", () => {
      image.hidden = false;
      if (placeholder instanceof HTMLElement) placeholder.hidden = true;
    });
  }
}

initAppTour();
