/**
 * Navigation
 *  - Drawer (< 64em): disclosure button, Escape closes, focus handling.
 *  - Dropdowns: buttons with aria-expanded (disclosure pattern). On desktop
 *    they also open on hover / focus via CSS; Escape or an outside click
 *    closes them explicitly. In the drawer they act as accordions.
 */
import { t } from "./language.js";

const desktop = window.matchMedia("(min-width: 64em)");

function initSubmenus(nav) {
  const toggles = Array.from(nav.querySelectorAll("[data-subnav-toggle]"));

  const setExpanded = (toggle, open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.parentElement.classList.toggle("is-closed", !open && desktop.matches);
  };

  const closeAll = (except) => toggles.forEach((tg) => tg !== except && setExpanded(tg, false));

  toggles.forEach((toggle) => {
    const item = toggle.parentElement;

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      if (desktop.matches) closeAll(toggle);
      setExpanded(toggle, open);
    });

    // Re-enable hover opening once the pointer or focus has left the item
    item.addEventListener("mouseleave", () => {
      if (toggle.getAttribute("aria-expanded") !== "true") item.classList.remove("is-closed");
    });
    item.addEventListener("focusout", (event) => {
      if (!item.contains(event.relatedTarget)) {
        if (desktop.matches) setExpanded(toggle, false);
        item.classList.remove("is-closed");
      }
    });
  });

  nav.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const item = event.target.closest(".has-sub");
    if (!item) return;
    const toggle = item.querySelector("[data-subnav-toggle]");
    const wasOpen = toggle.getAttribute("aria-expanded") === "true" || desktop.matches;
    if (!wasOpen) return;
    event.stopPropagation(); // do not also close the drawer
    setExpanded(toggle, false);
    item.classList.add("is-closed");
    toggle.focus();
  });

  document.addEventListener("click", (event) => {
    if (desktop.matches && !nav.contains(event.target)) closeAll();
  });

  desktop.addEventListener("change", () => {
    toggles.forEach((tg) => {
      tg.setAttribute("aria-expanded", "false");
      tg.parentElement.classList.remove("is-closed");
    });
  });
}

export function initNavigation() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.getElementById(toggle?.getAttribute("aria-controls") || "");
  if (!toggle || !nav) return;

  initSubmenus(nav);

  const label = toggle.querySelector("[data-nav-label]");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    // The drawer starts right below the header, wherever the header is right now
    // (the top bar above it scrolls away)
    if (open) nav.style.setProperty("--drawer-top", `${Math.round(toggle.closest("header")?.getBoundingClientRect().bottom ?? 0)}px`);
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (label) label.textContent = open ? t("navClose") : t("navOpen");
    if (open) nav.querySelector("a, button")?.focus();
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close the drawer when a link inside it is used (e.g. in-page anchors)
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a") && !desktop.matches) setOpen(false);
  });

  desktop.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
}

/**
 * Sticky mobile enquiry button: hidden while the hero (which has its own CTA),
 * the page's enquiry section or the footer is on screen.
 */
export function initMobileCta() {
  const cta = document.querySelector("[data-mobile-cta]");
  if (!cta || !("IntersectionObserver" in window)) return;

  document.body.classList.add("has-mobile-cta");
  cta.classList.add("is-hidden"); // until the first observation says otherwise
  const targets = document.querySelectorAll(".hero, .page-hero, [data-hide-mobile-cta], .site-footer");
  const visible = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    cta.classList.toggle("is-hidden", visible.size > 0);
  });

  targets.forEach((el) => observer.observe(el));
}
