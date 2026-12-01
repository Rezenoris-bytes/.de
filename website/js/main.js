/**
 * Entry point. Loaded as a module with `defer` semantics, so the DOM is
 * parsed before any init runs. Each feature is independent and no-ops
 * when its markup is not on the page.
 */
import { initNavigation, initMobileCta } from "./navigation.js";
import { initAnimations, initAutoFlip } from "./animations.js";
import { initTabs } from "./tabs.js";
import { initCompare } from "./compare.js";
import { initForms } from "./forms.js";
import { initConsent } from "./consent.js";
import { initHeroVideo, initVideoDialog } from "./video.js";
import { initCarousel } from "./carousel.js";
import { initFairPopup } from "./fair.js";
import { initCursor } from "./cursor.js";
import { initProcessStage } from "./process.js";
import { initAnalytics } from "./analytics.js";
import { initFaq } from "./faq.js";

document.documentElement.classList.replace("no-js", "js");

// Pre-launch: ?review in the URL outlines unverified claims (see css/draft.css)
if (new URLSearchParams(window.location.search).has("review")) {
  document.documentElement.classList.add("claim-review");
}

const features = [initNavigation, initMobileCta, initTabs, initCompare, initForms, initConsent, initAnimations, initHeroVideo, initVideoDialog, initCarousel, initAutoFlip, initFairPopup, initCursor, initProcessStage, initAnalytics, initFaq];

features.forEach((init) => {
  try {
    init();
  } catch (error) {
    // One failing feature must never break the rest of the page
    console.error(`[laser-experts] ${init.name} failed`, error);
  }
});
