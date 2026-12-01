/**
 * Consent configuration — the single source of truth for which optional
 * (non-essential) services the site uses.
 *
 * Current state: two optional services:
 *   • Google Analytics 4 (category "analytics", js/analytics.js)
 *   • Google Ads conversion tracking (category "marketing", js/analytics.js)
 * Both load only after consent; first-time visitors are asked automatically,
 * the footer link reopens the panel.
 *
 * To add a service (e.g. a video platform):
 *  1. Add it to `services` with its category.
 *  2. Load it only via <script type="text/plain" data-consent="CATEGORY" data-src="…">
 *     or an embed gate <div data-consent-embed="CATEGORY" data-src="…">.
 *  3. Add its origin to the CSP (see /deploy/) and describe it in the
 *     Datenschutzerklärung and Cookie-Richtlinie.
 *  4. Increase `version` so every visitor is asked again.
 */

export const CONSENT_CONFIG = {
  version: 3,
  storageKey: "le-consent",
  categories: ["media", "analytics", "marketing"],
  services: [
    { id: "google-analytics", category: "analytics", origin: "https://www.googletagmanager.com" },
    { id: "google-ads", category: "marketing", origin: "https://www.googletagmanager.com" },
    // Example (inactive):
    // { id: "youtube", category: "media", origin: "https://www.youtube-nocookie.com" },
  ],
};

