/**
 * Google Analytics 4 (gtag.js) — measurement ID G-C1R761SEKX
 * Google Ads conversion tracking — tag ID AW-18295729482
 *
 * Both tags share the same gtag.js library and dataLayer, but are gated
 * behind separate consent categories:
 *   • GA4   → "analytics" consent  (analytics_storage)
 *   • G-Ads → "marketing" consent  (ad_storage, ad_user_data, ad_personalization)
 *
 * Loaded ONLY after the visitor has consented (TDDDG §25(1), GDPR Art. 6(1)(a)).
 * Implemented as an external module so the strict CSP needs no inline script.
 * If consent is withdrawn, measurement is switched off for the session and
 * cookies are deleted.
 */
import { hasConsent, onConsentChange } from "./consent.js";

const GA_ID  = "G-C1R761SEKX";
const ADS_ID = "AW-18295729482";

let scriptLoaded = false;   // gtag.js <script> injected
let gaActive     = false;   // GA4 config sent
let adsActive    = false;   // Google Ads config sent

function gtag() {
  // gtag.js expects the arguments object itself, not an array
  window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
}

/** Inject the shared gtag.js script (once) and set up defaults. */
function ensureScript() {
  if (scriptLoaded) return;
  scriptLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;

  // Start with everything denied; individual load/stop functions grant or
  // revoke each signal independently.
  gtag("consent", "default", {
    analytics_storage:  "denied",
    ad_storage:         "denied",
    ad_user_data:       "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.append(script);
}

/* --- GA4 (analytics consent) -------------------------------------------- */

function loadGA() {
  ensureScript();
  window[`ga-disable-${GA_ID}`] = false;
  if (gaActive) {
    gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }
  gaActive = true;
  gtag("consent", "update", { analytics_storage: "granted" });
  gtag("config", GA_ID);
}

function stopGA() {
  window[`ga-disable-${GA_ID}`] = true;
  if (scriptLoaded) gtag("consent", "update", { analytics_storage: "denied" });
  // Remove GA cookies (_ga, _ga_<container>) on this and the parent domain
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie.split(";").map((c) => c.trim().split("=")[0]).filter((name) => name === "_ga" || name.startsWith("_ga_")).forEach((name) => {
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}

/* --- Google Ads (marketing consent) ------------------------------------- */

function loadAds() {
  ensureScript();
  if (adsActive) {
    gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
    return;
  }
  adsActive = true;
  gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
  gtag("config", ADS_ID);
}

function stopAds() {
  if (scriptLoaded) gtag("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  // Remove Google Ads cookies (_gcl_*) on this and the parent domain
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie.split(";").map((c) => c.trim().split("=")[0]).filter((name) => name.startsWith("_gcl_")).forEach((name) => {
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    });
  });
}

/* --- Init --------------------------------------------------------------- */

export function initAnalytics() {
  if (hasConsent("analytics")) loadGA();
  if (hasConsent("marketing")) loadAds();

  onConsentChange((record) => {
    if (record?.categories?.analytics) loadGA(); else stopGA();
    if (record?.categories?.marketing) loadAds(); else stopAds();
  });
}
