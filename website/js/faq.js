/**
 * FAQ deep links: /faq/#q-… opens that question and scrolls it into view
 * (used by the FAQ teaser on the home page). Also works when the hash
 * changes on the same page.
 */

function openFromHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  const item = document.getElementById(id);
  if (!(item instanceof HTMLDetailsElement)) return;
  item.open = true;
  // Instant jump (the site's smooth scrolling would otherwise animate it)
  item.scrollIntoView({ block: "start", behavior: "instant" });
  item.querySelector("summary")?.focus({ preventScroll: true });
}

export function initFaq() {
  if (!document.querySelector(".faq details[id]")) return;
  openFromHash();
  // Images above may still change the layout: land on the question again once loaded
  if (document.readyState !== "complete") window.addEventListener("load", openFromHash, { once: true });
  window.addEventListener("hashchange", openFromHash);
}
