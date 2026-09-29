/**
 * Consent configuration — the single source of truth for which optional
 * (non-essential) services the site uses.
 *
 * Current state: NO optional services are in use. The site sets no
 * cookies and loads no third-party trackers. Therefore the banner does not
 * appear automatically; the footer link "Cookie-Einstellungen" still opens
 * the settings panel so the state is transparent and auditable.
 *
 * To add a service (e.g. analytics or a video platform):
 *  1. Add it to `services` with its category.
 *  2. Load it only via <script type="text/plain" data-consent="CATEGORY" data-src="…">
 *     or an embed gate <div data-consent-embed="CATEGORY" data-src="…">.
 *  3. Add its origin to the CSP (see /deploy/) and describe it in the
 *     Datenschutzerklärung and Cookie-Richtlinie.
 *  4. Increase `version` so every visitor is asked again.
 */

export const CONSENT_CONFIG = {
  version: 1,
  storageKey: "le-consent",
  categories: ["media", "analytics", "marketing"],
  services: [
    // Example (inactive):
    // { id: "youtube", category: "media", origin: "https://www.youtube-nocookie.com" },
  ],
};
