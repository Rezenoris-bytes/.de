/**
 * Enquiry form: client-side validation + submission to a configurable
 * endpoint. Client-side checks are for usability only — the receiving
 * endpoint MUST validate, rate-limit and encode everything again.
 *
 * Configuration: set data-endpoint="https://…" on the <form>.
 * The endpoint origin must also be allowed in CSP form-action/connect-src.
 * While data-endpoint is empty the form reports honestly that nothing was
 * sent — there is never a success message without a successful response.
 *
 * Nothing typed into the form is stored in localStorage or the URL.
 */
import { t } from "./language.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500; // faster than this is almost certainly a bot

function fieldError(input) {
  if (input.type === "checkbox") {
    return input.required && !input.checked ? t("formPrivacy") : "";
  }
  const value = input.value.trim();
  if (input.required && !value) return t("formRequired");
  if (input.type === "email" && value && !EMAIL.test(value)) return t("formEmail");
  if (input.maxLength > 0 && value.length > input.maxLength) return t("formRequired");
  return "";
}

function showError(input, message) {
  const error = document.getElementById(input.getAttribute("aria-describedby")?.split(" ").find((id) => id.endsWith("-error")) || "");
  input.setAttribute("aria-invalid", message ? "true" : "false");
  if (error) error.textContent = message;
}

function setStatus(form, state, message) {
  const status = form.querySelector("[data-form-status]");
  if (!status) return;
  status.dataset.state = state;
  status.textContent = message;
}

export function initForms() {
  document.querySelectorAll("form[data-enquiry-form]").forEach((form) => {
    const startedAt = Date.now();
    form.noValidate = true; // we render accessible messages ourselves
    const inputs = Array.from(form.querySelectorAll("input:not([type=hidden]):not([data-honeypot]), select, textarea"));

    inputs.forEach((input) => {
      input.addEventListener("blur", () => {
        if (input.value || input.getAttribute("aria-invalid") === "true") showError(input, fieldError(input));
      });
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") showError(input, fieldError(input));
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      let firstInvalid = null;
      inputs.forEach((input) => {
        const message = fieldError(input);
        showError(input, message);
        if (message && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        setStatus(form, "error", t("formFixErrors"));
        firstInvalid.focus();
        return;
      }

      const honeypot = form.querySelector("[data-honeypot]");
      if ((honeypot && honeypot.value) || Date.now() - startedAt < MIN_FILL_MS) {
        setStatus(form, "error", t("formFailed"));
        return;
      }

      const endpoint = (form.dataset.endpoint || "").trim();
      if (!endpoint) {
        setStatus(form, "error", t("formNotConnected"));
        return;
      }

      const button = form.querySelector('[type="submit"]');
      button?.setAttribute("disabled", "");
      setStatus(form, "pending", t("formSending"));

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
          credentials: "omit",
          referrerPolicy: "strict-origin-when-cross-origin",
        });
        if (response.status === 429) {
          setStatus(form, "error", t("formRate"));
          return;
        }
        if (response.status === 422) {
          setStatus(form, "error", t("formFixErrors"));
          return;
        }
        if (!response.ok) throw new Error(String(response.status));
        form.reset();
        setStatus(form, "success", t("formSuccess"));
      } catch {
        setStatus(form, "error", t("formFailed"));
      } finally {
        button?.removeAttribute("disabled");
      }
    });
  });
}
