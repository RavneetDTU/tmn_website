export function initCatalog() {
  const root = document.querySelector("[data-catalog]");
  if (!(root instanceof HTMLElement)) return;

  const pageSize = Number(root.getAttribute("data-page-size")) || 12;
  const grid = root.querySelector("[data-catalog-grid]");
  const cards = [...root.querySelectorAll("[data-dataset]")].filter((card) => card instanceof HTMLElement);
  const typeButtons = [...root.querySelectorAll("[data-type-button]")].filter(
    (button) => button instanceof HTMLButtonElement,
  );
  const langSelect = root.querySelector("[data-lang-select]");
  const countEl = root.querySelector("[data-result-count]");
  const clearButton = root.querySelector("[data-clear-filters]");
  const empty = root.querySelector("[data-empty]");
  const moreWrap = root.querySelector("[data-more-wrap]");
  const moreButton = root.querySelector("[data-more]");
  const moreCount = root.querySelector("[data-more-count]");

  const validTypes = new Set(typeButtons.map((button) => button.getAttribute("data-type-button")));
  const validLangs = new Set(
    langSelect instanceof HTMLSelectElement ? [...langSelect.options].map((option) => option.value) : [],
  );

  const params = new URLSearchParams(window.location.search);
  const requestedType = params.get("type") ?? "all";
  const requestedLang = params.get("lang") ?? "all";

  let type = validTypes.has(requestedType) ? requestedType : "all";
  let lang = validLangs.has(requestedLang) ? requestedLang : "all";
  let limit = pageSize;

  const writeUrl = () => {
    const url = new URL(window.location.href);
    if (type === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", type);
    if (lang === "all") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    url.hash = "catalog";
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) history.replaceState(null, "", next);
  };

  const apply = (updateUrl) => {
    const langMatched = cards.filter((card) => lang === "all" || card.dataset.lang === lang);
    const counts = new Map([["all", langMatched.length]]);
    langMatched.forEach((card) => {
      const cardType = card.dataset.type ?? "";
      counts.set(cardType, (counts.get(cardType) ?? 0) + 1);
    });

    typeButtons.forEach((button) => {
      const id = button.getAttribute("data-type-button") ?? "";
      button.setAttribute("aria-pressed", String(id === type));
      const count = button.querySelector("[data-type-count]");
      if (count) count.textContent = String(counts.get(id) ?? 0);
    });

    if (langSelect instanceof HTMLSelectElement && langSelect.value !== lang) {
      langSelect.value = lang;
    }

    const filtered = langMatched.filter((card) => type === "all" || card.dataset.type === type);
    const visible = new Set(filtered.slice(0, limit));
    cards.forEach((card) => {
      const show = visible.has(card);
      card.hidden = !show;
      card.classList.toggle("is-more", !show);
    });

    if (countEl) countEl.textContent = String(filtered.length);
    if (empty instanceof HTMLElement) empty.hidden = filtered.length !== 0;
    if (grid instanceof HTMLElement) grid.hidden = filtered.length === 0;

    const remaining = Math.max(0, filtered.length - limit);
    if (moreWrap instanceof HTMLElement) moreWrap.hidden = remaining === 0;
    if (moreCount) moreCount.textContent = String(remaining);
    if (clearButton instanceof HTMLElement) clearButton.hidden = type === "all" && lang === "all";

    if (updateUrl) writeUrl();
    document.documentElement.classList.remove("catalog-pending");
  };

  typeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      type = button.getAttribute("data-type-button") ?? "all";
      limit = pageSize;
      apply(true);
    });
  });

  if (langSelect instanceof HTMLSelectElement) {
    langSelect.addEventListener("change", () => {
      const next = langSelect.value;
      lang = validLangs.has(next) ? next : "all";
      limit = pageSize;
      apply(true);
    });
  }

  if (clearButton instanceof HTMLButtonElement) {
    clearButton.addEventListener("click", () => {
      type = "all";
      lang = "all";
      limit = pageSize;
      apply(true);
    });
  }

  if (moreButton instanceof HTMLButtonElement) {
    moreButton.addEventListener("click", () => {
      limit += pageSize;
      apply(false);
    });
  }

  apply(false);
}

initCatalog();
