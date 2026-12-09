const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!(form instanceof HTMLFormElement)) return;

  const status = form.querySelector("[data-form-status]");
  const endpoint = form.getAttribute("data-endpoint") ?? "";

  const setStatus = (message, kind) => {
    if (!(status instanceof HTMLElement)) return;
    status.textContent = message;
    status.classList.remove("error", "success");
    if (kind) status.classList.add(kind);
  };

  const setFieldError = (name, message) => {
    const el = form.querySelector(`[data-error-for="${name}"]`);
    if (el instanceof HTMLElement) el.textContent = message;
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLElement) {
      if (message) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") ?? "").trim(),
      workEmail: String(data.get("workEmail") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      interest: String(data.get("interest") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    let valid = true;
    const required = [
      ["fullName", "Enter your full name."],
      ["workEmail", "Enter a work email."],
      ["company", "Enter your company."],
      ["interest", "Choose what you are interested in."],
      ["message", "Enter a message."],
    ];

    required.forEach(([name, message]) => {
      const value = payload[name];
      if (!value) {
        setFieldError(name, message);
        valid = false;
      } else {
        setFieldError(name, "");
      }
    });

    if (payload.workEmail && !EMAIL.test(payload.workEmail)) {
      setFieldError("workEmail", "Enter a valid email address.");
      valid = false;
    }

    if (!valid) {
      setStatus("Please fix the highlighted fields.", "error");
      return;
    }

    if (!endpoint) {
      setStatus("Could not send your message. Please try again.", "error");
      return;
    }

    const submit = form.querySelector('button[type="submit"]');
    if (submit instanceof HTMLButtonElement) submit.disabled = true;
    setStatus("Sending…", "");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("Message sent. We will reply within 1 business day.", "success");
    } catch {
      setStatus("Could not send your message. Please try again.", "error");
    } finally {
      if (submit instanceof HTMLButtonElement) submit.disabled = false;
    }
  });
}

function applyPrefill(trigger) {
  const form = document.querySelector("[data-contact-form]");
  if (!(form instanceof HTMLFormElement)) return;

  const interest = trigger.getAttribute("data-interest");
  const message = trigger.getAttribute("data-message");
  if (interest) {
    const field = form.elements.namedItem("interest");
    if (field instanceof HTMLSelectElement) field.value = interest;
  }
  if (message != null) {
    const field = form.elements.namedItem("message");
    if (field instanceof HTMLTextAreaElement) field.value = message;
  }
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const trigger = target.closest("[data-prefill]");
  if (!(trigger instanceof HTMLElement)) return;
  applyPrefill(trigger);
});

initContactForm();
