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
    intro: "Wir nutzen Statistik- und Marketing-Cookies (Google Analytics, Google Ads) nur mit Ihrer Einwilligung, um die Website zu verbessern und den Erfolg unserer Anzeigen zu messen. Ihre Auswahl können Sie jederzeit unter „Cookie-Einstellungen“ im Fußbereich ändern.",
    none: "Diese Website nutzt derzeit keine optionalen Dienste wie Analyse-, Marketing- oder externe Medienangebote. Es werden keine Cookies gesetzt.",
    policy: "Cookie-Richtlinie",
    policyHref: "/cookie-richtlinie/",
    essential: ["Notwendig", "Speichert Ihre Cookie-Auswahl. Immer aktiv."],
    media: ["Externe Medien", "z. B. eingebettete Videos von Drittanbietern."],
    analytics: ["Statistik", "Anonyme Auswertung der Nutzung zur Verbesserung der Website."],
    marketing: ["Marketing", "Messung und Personalisierung von Werbung."],
    acceptAll: "Alle akzeptieren",
    rejectAll: "Nur notwendige",
    save: "Auswahl speichern",
    customize: "Einstellungen anpassen",
    alwaysOn: "Immer aktiv",
    close: "Schließen",
  },
  en: {
    title: "Cookie settings",
    intro: "We use statistics and marketing cookies (Google Analytics, Google Ads) only with your consent, to improve the website and measure the success of our ads. You can change your choice at any time via “Cookie settings” in the footer.",
    none: "This website currently uses no optional services such as analytics, marketing or external media. No cookies are set.",
    policy: "Cookie policy",
    policyHref: "/en/cookie-policy/",
    essential: ["Necessary", "Stores your cookie choice. Always active."],
    media: ["External media", "e.g. embedded videos from third-party providers."],
    analytics: ["Statistics", "Anonymous usage analysis to improve the website."],
    marketing: ["Marketing", "Measurement and personalisation of advertising."],
    acceptAll: "Accept all",
    rejectAll: "Necessary only",
    save: "Save selection",
    customize: "Customise settings",
    alwaysOn: "Always on",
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

const SVG_NS = "http://www.w3.org/2000/svg";

// Small shield icon for the panel header (built without innerHTML)
function shieldIcon() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  [["path", { d: "M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3z" }], ["path", { d: "m8.8 12.2 2.2 2.2 4.4-4.6" }]].forEach(([tag, attrs]) => {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    svg.append(node);
  });
  return svg;
}

function buildPanel() {
  const tx = text();
  const categories = activeCategories();
  const stored = readConsent();
  const current = stored?.categories || {};

  const head = el("div", { className: "consent__head" }, [
    el("span", { className: "consent__icon" }, [shieldIcon()]),
    el("h2", { id: "consent-title", text: tx.title }),
  ]);

  const intro = el("p", { className: "consent__intro" }, [
    document.createTextNode(`${categories.length ? tx.intro : tx.none} `),
    el("a", { href: tx.policyHref, text: tx.policy }),
  ]);

  // Categories as switches; "necessary" is always on
  const fieldset = el("fieldset", { className: "consent__categories", id: "consent-categories" }, [
    el("legend", { className: "visually-hidden", text: tx.title }),
  ]);

  const row = (id, title, desc, input, badge) =>
    el("label", { className: "consent__category", for: id }, [
      el("span", { className: "consent__text" }, [el("strong", { text: title }), el("span", { text: desc })]),
      badge || null,
      input,
    ]);

  const essential = el("input", { type: "checkbox", role: "switch", checked: "", disabled: "", id: "consent-essential", className: "consent__switch" });
  fieldset.append(row("consent-essential", tx.essential[0], tx.essential[1], essential, el("span", { className: "consent__badge", text: tx.alwaysOn })));

  categories.forEach((cat) => {
    const input = el("input", { type: "checkbox", role: "switch", id: `consent-${cat}`, name: cat, className: "consent__switch" });
    input.checked = Boolean(current[cat]); // never pre-ticked without prior consent
    fieldset.append(row(`consent-${cat}`, tx[cat][0], tx[cat][1], input));
  });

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

  const actions = el("div", { className: "consent__actions" });
  const footer = el("div", { className: "consent__footer" });

  const root = el(
    "section",
    { className: "consent", role: "dialog", "aria-modal": "false", "aria-labelledby": "consent-title" },
    [head, intro, fieldset, actions, footer]
  );

  if (categories.length) {
    // Reject and accept: same size, same weight (equally prominent)
    const reject = el("button", { type: "button", className: "btn consent__btn consent__btn--reject", text: tx.rejectAll });
    const accept = el("button", { type: "button", className: "btn consent__btn consent__btn--accept", text: tx.acceptAll });
    reject.addEventListener("click", () => choose("none"));
    accept.addEventListener("click", () => choose("all"));
    actions.append(reject, accept);

    const save = el("button", { type: "button", className: "consent__link", text: tx.save });
    save.addEventListener("click", () => choose("custom"));

    // First visit: compact view, settings on request. From the footer link: expanded.
    const expanded = Boolean(stored);
    const toggle = el("button", { type: "button", className: "consent__link", "aria-expanded": String(expanded), "aria-controls": "consent-categories", text: tx.customize });
    const setExpanded = (on) => {
      root.classList.toggle("is-expanded", on);
      toggle.setAttribute("aria-expanded", String(on));
      fieldset.hidden = !on;
      toggle.hidden = on;
      save.hidden = !on;
    };
    toggle.addEventListener("click", () => {
      setExpanded(true);
      fieldset.querySelector("input:not([disabled])")?.focus();
    });
    footer.append(toggle, save);
    setExpanded(expanded);
  } else {
    const close = el("button", { type: "button", className: "btn consent__btn consent__btn--reject", text: tx.close });
    close.addEventListener("click", closePanel);
    actions.append(close);
  }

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
