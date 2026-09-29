/**
 * Consent manager (TDDDG §25 / GDPR oriented).
 *
 * - Nothing optional is loaded before an explicit, affirmative choice.
 * - No pre-ticked optional categories.
 * - "Reject optional" is as prominent as "Accept all".
 * - The choice itself is stored in localStorage (strictly necessary to
 *   respect the user's decision); no cookie is set by this script.
 * - Choice can be changed at any time via [data-consent-open].
 *
 * The panel is built with createElement/textContent only (no innerHTML).
 */
import { CONSENT_CONFIG } from "../data/consent-config.js";
import { currentLocale } from "./language.js";

const TEXT = {
  de: {
    title: "Cookie-Einstellungen",
    intro: "Wir verwenden nur technisch notwendige Speicherungen. Optionale Dienste werden erst nach Ihrer Einwilligung geladen. Sie können Ihre Auswahl jederzeit über „Cookie-Einstellungen“ im Fußbereich ändern.",
    none: "Diese Website nutzt derzeit keine optionalen Dienste wie Analyse-, Marketing- oder externe Medienangebote. Es werden keine Cookies gesetzt.",
    policy: "Mehr dazu in der Cookie-Richtlinie",
    policyHref: "/cookie-richtlinie/",
    essential: ["Notwendig", "Speichert Ihre Cookie-Auswahl. Immer aktiv."],
    media: ["Externe Medien", "z. B. eingebettete Videos von Drittanbietern."],
    analytics: ["Statistik", "Anonyme Auswertung der Nutzung zur Verbesserung der Website."],
    marketing: ["Marketing", "Messung und Personalisierung von Werbung."],
    acceptAll: "Alle akzeptieren",
    rejectAll: "Nur notwendige",
    save: "Auswahl speichern",
    close: "Schließen",
  },
  en: {
    title: "Cookie settings",
    intro: "We only use technically necessary storage. Optional services are loaded only after you consent. You can change your choice at any time via “Cookie settings” in the footer.",
    none: "This website currently uses no optional services such as analytics, marketing or external media. No cookies are set.",
    policy: "Read the cookie policy",
    policyHref: "/en/cookie-policy/",
    essential: ["Necessary", "Stores your cookie choice. Always active."],
    media: ["External media", "e.g. embedded videos from third-party providers."],
    analytics: ["Statistics", "Anonymous usage analysis to improve the website."],
    marketing: ["Marketing", "Measurement and personalisation of advertising."],
    acceptAll: "Accept all",
    rejectAll: "Necessary only",
    save: "Save selection",
    close: "Close",
  },
};

const listeners = new Set();

function text() {
  return TEXT[currentLocale()] || TEXT.de;
}

function activeCategories() {
  return CONSENT_CONFIG.categories.filter((cat) =>
    CONSENT_CONFIG.services.some((service) => service.category === cat)
  );
}

export function readConsent() {
  try {
    const raw = window.localStorage.getItem(CONSENT_CONFIG.storageKey);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data?.version !== CONSENT_CONFIG.version || typeof data.categories !== "object") return null;
    return data;
  } catch {
    return null;
  }
}

function writeConsent(categories) {
  const record = {
    version: CONSENT_CONFIG.version,
    timestamp: new Date().toISOString(),
    categories,
  };
  try {
    window.localStorage.setItem(CONSENT_CONFIG.storageKey, JSON.stringify(record));
  } catch {
    /* Storage blocked: choice applies for this page view only */
  }
  listeners.forEach((fn) => fn(record));
  return record;
}

export function hasConsent(category) {
  return Boolean(readConsent()?.categories?.[category]);
}

export function onConsentChange(fn) {
  listeners.add(fn);
}

/* --- Loading gated resources -------------------------------------------- */

function applyConsent() {
  // <script type="text/plain" data-consent="analytics" data-src="/js/vendor/x.js">
  document.querySelectorAll('script[type="text/plain"][data-consent]').forEach((placeholder) => {
    if (!hasConsent(placeholder.dataset.consent) || placeholder.dataset.loaded) return;
    const src = placeholder.dataset.src;
    if (!src) return;
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    placeholder.dataset.loaded = "true";
    placeholder.after(script);
  });

  document.querySelectorAll("[data-consent-embed]").forEach((gate) => {
    if (hasConsent(gate.dataset.consentEmbed)) loadEmbed(gate);
  });
}

function loadEmbed(gate) {
  const src = gate.dataset.src;
  if (!src || gate.dataset.loaded) return;
  let url;
  try {
    url = new URL(src);
  } catch {
    return;
  }
  // Only origins declared in the consent config may be embedded
  const allowed = CONSENT_CONFIG.services.some((s) => s.origin === url.origin);
  if (!allowed || url.protocol !== "https:") return;

  const iframe = document.createElement("iframe");
  iframe.src = url.href;
  iframe.title = gate.dataset.title || "";
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.setAttribute("allowfullscreen", "");
  iframe.width = "1600";
  iframe.height = "900";
  gate.dataset.loaded = "true";
  gate.replaceChildren(iframe);
}

/* --- Panel UI ------------------------------------------------------------ */

let panel = null;

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "text") node.textContent = value;
    else if (key === "className") node.className = value;
    else node.setAttribute(key, value);
  });
  children.forEach((child) => child && node.append(child));
  return node;
}

function buildPanel() {
  const tx = text();
  const categories = activeCategories();
  const current = readConsent()?.categories || {};

  const heading = el("h2", { id: "consent-title", text: tx.title });
  const intro = el("p", { text: categories.length ? tx.intro : tx.none });
  const policy = el("p", {}, [el("a", { href: tx.policyHref, text: tx.policy })]);

  const fieldset = el("fieldset", { className: "consent__categories" }, [
    el("legend", { className: "visually-hidden", text: tx.title }),
  ]);

  const essential = el("input", { type: "checkbox", checked: "", disabled: "", id: "consent-essential" });
  fieldset.append(
    el("label", { className: "consent__category", for: "consent-essential" }, [
      essential,
      el("div", {}, [el("strong", { text: tx.essential[0] }), el("span", { text: tx.essential[1] })]),
    ])
  );

  categories.forEach((cat) => {
    const input = el("input", { type: "checkbox", id: `consent-${cat}`, name: cat });
    input.checked = Boolean(current[cat]); // never pre-ticked without prior consent
    fieldset.append(
      el("label", { className: "consent__category", for: `consent-${cat}` }, [
        input,
        el("div", {}, [el("strong", { text: tx[cat][0] }), el("span", { text: tx[cat][1] })]),
      ])
    );
  });

  const actions = el("div", { className: "consent__actions" });

  const choose = (mode) => {
    const result = {};
    categories.forEach((cat) => {
      if (mode === "all") result[cat] = true;
      else if (mode === "none") result[cat] = false;
      else result[cat] = Boolean(fieldset.querySelector(`#consent-${cat}`)?.checked);
    });
    writeConsent(result);
    applyConsent();
    closePanel();
  };

  if (categories.length) {
    const accept = el("button", { type: "button", className: "btn btn--primary", text: tx.acceptAll });
    const reject = el("button", { type: "button", className: "btn btn--primary", text: tx.rejectAll });
    const save = el("button", { type: "button", className: "btn btn--ghost", text: tx.save });
    accept.addEventListener("click", () => choose("all"));
    reject.addEventListener("click", () => choose("none"));
    save.addEventListener("click", () => choose("custom"));
    actions.append(reject, accept, save);
  } else {
    const close = el("button", { type: "button", className: "btn btn--ghost", text: tx.close });
    close.addEventListener("click", closePanel);
    actions.append(close);
  }

  const root = el(
    "section",
    { className: "consent", role: "dialog", "aria-modal": "false", "aria-labelledby": "consent-title" },
    [heading, intro, fieldset, policy, actions]
  );

  root.addEventListener("keydown", (event) => {
    // Escape only closes when a choice already exists (otherwise must choose)
    if (event.key === "Escape" && (readConsent() || !categories.length)) closePanel();
  });

  return root;
}

let returnFocus = null;

function openPanel() {
  closePanel();
  returnFocus = document.activeElement;
  panel = buildPanel();
  document.body.append(panel);
  panel.querySelector("h2").setAttribute("tabindex", "-1");
  panel.querySelector("h2").focus();
}

function closePanel() {
  if (!panel) return;
  panel.remove();
  panel = null;
  if (returnFocus instanceof HTMLElement) returnFocus.focus();
}

export function initConsent() {
  document.querySelectorAll("[data-consent-open]").forEach((button) => {
    button.addEventListener("click", openPanel);
  });

  // Click-to-load buttons inside embed gates (one-off, category consent)
  document.querySelectorAll("[data-consent-embed] [data-consent-accept]").forEach((button) => {
    button.addEventListener("click", () => {
      const gate = button.closest("[data-consent-embed]");
      const existing = readConsent()?.categories || {};
      writeConsent({ ...existing, [gate.dataset.consentEmbed]: true });
      applyConsent();
    });
  });

  applyConsent();

  // Ask automatically only if optional services exist and no valid choice is stored
  if (activeCategories().length && !readConsent()) openPanel();
}
