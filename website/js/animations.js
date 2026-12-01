/**
 * Motion system. One shared IntersectionObserver drives:
 *  - [data-reveal]           fade-up / fade / mask reveal
 *  - [data-draw-line]        measurement line drawing (CSS --progress)
 *  - [data-count-to]         number counter (only for verified figures)
 * Everything is skipped when the user prefers reduced motion; content is
 * then visible immediately because html.motion-ok is never set.
 */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export function motionAllowed() {
  return !reducedMotion.matches && "IntersectionObserver" in window;
}

function animateCount(el) {
  const target = Number(el.dataset.countTo);
  if (!Number.isFinite(target)) return;

  const decimals = Number(el.dataset.decimals || 0);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  const format = new Intl.NumberFormat(document.documentElement.lang || "de", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const final = `${prefix}${format.format(target)}${suffix}`;
  const duration = 1200;
  const start = performance.now();
  let frame = 0;

  // Keep the final value available to assistive tech throughout
  el.setAttribute("aria-label", final);

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${prefix}${format.format(target * eased)}${suffix}`;
    if (progress < 1) frame = requestAnimationFrame(tick);
  };

  frame = requestAnimationFrame(tick);
  // Cancellable: stop if the page is hidden mid-animation
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        el.textContent = final;
      }
    },
    { once: true }
  );
}

export function initAnimations() {
  const hero = document.querySelector(".hero");

  if (!motionAllowed()) {
    hero?.classList.add("is-loaded");
    return;
  }

  document.documentElement.classList.add("motion-ok");

  // Stagger siblings inside [data-reveal-group]
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    group.querySelectorAll("[data-reveal]").forEach((el, i) => {
      el.style.setProperty("--reveal-delay", `${Math.min(i * 90, 450)}ms`);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        if (el.hasAttribute("data-count-to")) animateCount(el);
        observer.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
  );

  document
    .querySelectorAll("[data-reveal], [data-draw-line], [data-count-to]")
    .forEach((el) => observer.observe(el));

  // Subtle one-off hero image settle (no continuous parallax)
  if (hero) requestAnimationFrame(() => hero.classList.add("is-loaded"));

  // If the user switches reduced motion on mid-session, show everything
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ok");
    }
  });
}

/**
 * Home "What we do": every few seconds one random card turns by itself and
 * shows its photo, then turns back. Pauses while a card is hovered, while the
 * list is off screen and while the tab is hidden. Off with reduced motion.
 */
export function initAutoFlip() {
  const list = document.querySelector(".svc-list");
  const cards = list ? Array.from(list.querySelectorAll(".svc-card")) : [];
  if (cards.length < 2 || !motionAllowed()) return;

  const SHOW = 2600;
  const EVERY = 4200;
  let onScreen = false;
  let hovering = false;
  let last = -1;
  let timer = 0;

  const flipOne = () => {
    if (onScreen && !hovering && !document.hidden) {
      let i;
      do i = Math.floor(Math.random() * cards.length);
      while (i === last);
      last = i;
      const card = cards[i];
      card.classList.add("is-auto");
      window.setTimeout(() => card.classList.remove("is-auto"), SHOW);
    }
    timer = window.setTimeout(flipOne, EVERY);
  };

  list.addEventListener("pointerenter", () => {
    hovering = true;
    cards.forEach((c) => c.classList.remove("is-auto"));
  });
  list.addEventListener("pointerleave", () => {
    hovering = false;
  });

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
  }, { threshold: 0.25 }).observe(list);

  timer = window.setTimeout(flipOne, 1800);
}
