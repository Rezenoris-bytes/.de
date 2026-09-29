/**
 * Accessible tabs (WAI-ARIA Authoring Practices, manual activation on
 * click, automatic on arrow keys). Used by the service finder.
 * Markup works without JS: all panels are visible (see .no-js rules).
 */

export function initTabs() {
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    const select = (tab, focus = false) => {
      tabs.forEach((other) => {
        const selected = other === tab;
        other.setAttribute("aria-selected", String(selected));
        other.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        const vertical = root.getAttribute("aria-orientation") === "vertical"
          || root.querySelector('[role="tablist"]')?.getAttribute("aria-orientation") === "vertical";
        const next = vertical ? "ArrowDown" : "ArrowRight";
        const prev = vertical ? "ArrowUp" : "ArrowLeft";
        let target = null;

        if (event.key === next) target = tabs[(index + 1) % tabs.length];
        else if (event.key === prev) target = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === "Home") target = tabs[0];
        else if (event.key === "End") target = tabs[tabs.length - 1];

        if (target) {
          event.preventDefault();
          select(target, true);
        }
      });
    });

    select(tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0]);
  });
}
