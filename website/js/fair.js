/**
 * Trade fair popup (home page, <dialog data-fair-popup>).
 * Opens on every home page load, DELAY ms after the page is usable (it does
 * not wait for every image to finish loading), and never after the date in
 * data-until. If the cookie panel is showing, it waits until the visitor has
 * made a choice and opens shortly afterwards, so the two never overlap.
 * Closes with the × button, Escape, a click on the backdrop or the "meet us"
 * link. Nothing is stored on the device.
 */

const DELAY = 1200;        // after the page is ready
const AFTER_CONSENT = 600; // after the cookie panel has closed
const RETRY = 700;         // while a menu or another dialog is open

export function initFairPopup() {
  const dialog = document.querySelector("[data-fair-popup]");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const until = Date.parse(dialog.dataset.until || "");
  if (Number.isFinite(until) && Date.now() >= until) return;

  const close = () => {
    if (dialog.open) dialog.close();
  };

  dialog.querySelectorAll("[data-fair-close]").forEach((el) => el.addEventListener("click", close));

  // Click on the backdrop (outside the card) closes it
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  const open = () => {
    if (!dialog.isConnected || dialog.open) return;

    // Cookie panel first: open the popup once the visitor has chosen
    const consent = document.querySelector(".consent");
    if (consent) {
      const watch = new MutationObserver(() => {
        if (!document.querySelector(".consent")) {
          watch.disconnect();
          window.setTimeout(open, AFTER_CONSENT);
        }
      });
      watch.observe(document.body, { childList: true });
      return;
    }

    // Do not interrupt another open dialog (e.g. the video player) or an open menu
    if (document.querySelector("dialog[open]") || document.querySelector(".primary-nav.is-open")) {
      window.setTimeout(open, RETRY);
      return;
    }
    dialog.showModal();
  };

  // The module runs once the HTML is parsed – no need to wait for all images
  window.setTimeout(open, DELAY);
}
