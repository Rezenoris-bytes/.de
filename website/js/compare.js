/**
 * Before/after slider. A native range input drives a CSS custom property,
 * so it is keyboard- and screen-reader-operable without extra ARIA.
 */
import { t } from "./language.js";

export function initCompare() {
  document.querySelectorAll("[data-compare]").forEach((root) => {
    const range = root.querySelector(".compare__range");
    if (!range) return;

    if (!range.getAttribute("aria-label")) range.setAttribute("aria-label", t("compareLabel"));

    const update = () => root.style.setProperty("--pos", `${range.value}%`);
    range.addEventListener("input", update);
    update();
  });
}
