export function initCatalog() {
  const root = document.querySelector("[data-catalog]");
  if (!(root instanceof HTMLElement)) return;

  const countEl = root.querySelector("[data-result-count]");
  const search = root.querySelector("[data-search]");
  const empty = root.querySelector("[data-empty]");
  const cards = [...root.querySelectorAll("[data-dataset]")];
  const typeButtons = [...root.querySelectorAll("[data-filter-group='type'] [data-value]")];
  const langButtons = [...root.querySelectorAll("[data-filter-group='lang'] [data-value]")];
  const reset = root.querySelector("[data-reset]");

  let type = "All";
  let lang = "All";
  let query = "";

  const setPressed = (buttons, value) => {
    buttons.forEach((button) => {
      const on = button.getAttribute("data-value") === value;
      button.setAttribute("aria-pressed", String(on));
      const box = button.querySelector("[data-box]");
      if (box instanceof HTMLElement) {
        box.classList.toggle("is-checked", on);
      }
    });
  };

  const apply = () => {
    const q = query.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      if (!(card instanceof HTMLElement)) return;
      const matchType = type === "All" || card.dataset.type === type;
      const matchLang = lang === "All" || card.dataset.lang === lang;
      const haystack = `${card.dataset.title ?? ""} ${card.dataset.lang ?? ""} ${card.dataset.type ?? ""}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      const show = matchType && matchLang && matchQuery;
      card.hidden = !show;
      card.classList.remove("is-featured");
      if (show) {
        if (visible === 1) card.classList.add("is-featured");
        visible += 1;
      }
    });
    if (countEl) countEl.textContent = `${visible} Results`;
    if (empty instanceof HTMLElement) empty.hidden = visible !== 0;
  };

  typeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      type = button.getAttribute("data-value") ?? "All";
      setPressed(typeButtons, type);
      apply();
    });
  });

  langButtons.forEach((button) => {
    button.addEventListener("click", () => {
      lang = button.getAttribute("data-value") ?? "All";
      setPressed(langButtons, lang);
      apply();
    });
  });

  if (search instanceof HTMLInputElement) {
    search.addEventListener("input", () => {
      query = search.value;
      apply();
    });
  }

  if (reset instanceof HTMLButtonElement) {
    reset.addEventListener("click", () => {
      type = "All";
      lang = "All";
      query = "";
      if (search instanceof HTMLInputElement) search.value = "";
      setPressed(typeButtons, type);
      setPressed(langButtons, lang);
      apply();
    });
  }

  apply();
}

initCatalog();
