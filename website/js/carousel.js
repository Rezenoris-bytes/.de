/**
 * Case-study carousel (home "Our work"), WAI-ARIA carousel pattern.
 * Markup: build/case-studies.mjs. Styles: "Home: Our work" in components.css.
 *
 * - Slides share one grid cell: the card always has the height of the tallest
 *   slide, so switching never shifts the layout.
 * - Autoplay every data-autoplay ms (6 s), looping. Pauses while hovered or
 *   focused, while off screen or in a background tab, and via the pause button
 *   (WCAG 2.2.2). Manual navigation restarts the timer.
 * - Horizontal slide transition via CSS transforms (direction-aware).
 * - Swipe (touch), ← / → keys, previous/next buttons.
 * - prefers-reduced-motion: no autoplay, no sliding.
 * - Without JS only the first slide is shown and the controls stay hidden.
 */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const TRANSITION_MS = 750;
const SWIPE_MIN = 50;

export function initCarousel() {
  document.querySelectorAll("[data-carousel]").forEach(setupCarousel);
}

function setupCarousel(root) {
  const slides = Array.from(root.querySelectorAll(".case-slide"));
  if (slides.length < 2) return;

  const nav = root.querySelector("[data-carousel-nav]");
  const current = root.querySelector("[data-carousel-current]");
  const bar = root.querySelector("[data-carousel-bar]");
  const toggle = root.querySelector("[data-carousel-toggle]");
  const toggleLabel = root.querySelector("[data-carousel-toggle-label]");
  const status = root.querySelector("[data-carousel-status]");
  const delay = Number(root.dataset.autoplay) || 6000;
  const statusTemplate = root.dataset.statusTemplate || "{n} / {total}";

  let index = 0;
  let animating = false;
  // Pause reasons: any true reason stops the timer
  const paused = { user: false, hover: false, focus: false, offscreen: true, hidden: document.hidden };
  let timer = null;
  let startedAt = 0;
  let remaining = delay;

  const pad = (n) => String(n).padStart(2, "0");
  const autoplayOn = () => !reducedMotion.matches;
  const isPaused = () => Object.values(paused).some(Boolean);

  /* --- Setup ------------------------------------------------------------- */

  root.classList.add("is-ready");
  root.style.setProperty("--carousel-delay", `${delay}ms`);
  root.style.setProperty("--carousel-transition", `${TRANSITION_MS}ms`);
  if (nav) nav.hidden = false;
  if (toggle && !autoplayOn()) toggle.hidden = true;

  slides.forEach((slide, i) => {
    slide.removeAttribute("hidden");
    setSlideState(slide, i === 0);
  });

  function setSlideState(slide, active) {
    slide.classList.toggle("is-active", active);
    slide.inert = !active;
    slide.setAttribute("aria-hidden", String(!active));
  }

  // Load the image of the following slide early, so it is ready when shown
  function preload(i) {
    const img = slides[(i + 1) % slides.length].querySelector("img");
    if (img) img.loading = "eager";
  }

  /* --- Progress bar + timer --------------------------------------------- */

  function restartBar() {
    if (!bar) return;
    root.classList.remove("is-running");
    void bar.offsetWidth; // restart the CSS animation
    root.classList.toggle("is-running", autoplayOn());
  }

  function schedule() {
    clearTimeout(timer);
    root.classList.toggle("is-paused", isPaused() || !autoplayOn());
    if (!autoplayOn() || isPaused()) return;
    startedAt = performance.now();
    timer = setTimeout(() => go(index + 1, 1, false), remaining);
  }

  function pauseFor(reason, value) {
    if (paused[reason] === value) return;
    const wasRunning = autoplayOn() && !isPaused();
    paused[reason] = value;
    if (wasRunning && isPaused()) {
      clearTimeout(timer);
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
    }
    schedule();
  }

  function resetTimer() {
    remaining = delay;
    restartBar();
    schedule();
  }

  /* --- Navigation -------------------------------------------------------- */

  function go(target, direction, fromUser) {
    const next = (target + slides.length) % slides.length;
    if (next === index || animating) return;
    const from = slides[index];
    const to = slides[next];

    if (reducedMotion.matches) {
      setSlideState(from, false);
      setSlideState(to, true);
    } else {
      animating = true;
      const enter = direction > 0 ? "is-enter-right" : "is-enter-left";
      const leave = direction > 0 ? "is-leave-left" : "is-leave-right";
      to.classList.add(enter);
      void to.offsetWidth; // apply the start position before transitioning
      setSlideState(from, false);
      setSlideState(to, true);
      from.classList.add("is-leaving", leave);
      to.classList.remove(enter);
      window.setTimeout(() => {
        from.classList.remove("is-leaving", leave);
        animating = false;
      }, TRANSITION_MS);
    }

    index = next;
    if (current) current.textContent = pad(index + 1);
    if (fromUser && status) {
      status.textContent = statusTemplate.replace("{n}", index + 1).replace("{total}", slides.length);
    }
    preload(index);
    resetTimer();
  }

  root.addEventListener("click", (event) => {
    if (event.target.closest("[data-carousel-prev]")) go(index - 1, -1, true);
    else if (event.target.closest("[data-carousel-next]")) go(index + 1, 1, true);
  });

  root.addEventListener("keydown", (event) => {
    if (event.target.closest("input, textarea, select")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1, -1, true);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1, 1, true);
    }
  });

  toggle?.addEventListener("click", () => {
    const pause = !paused.user;
    toggle.setAttribute("aria-pressed", String(pause));
    if (toggleLabel) toggleLabel.textContent = pause ? toggle.dataset.labelPlay : toggle.dataset.labelPause;
    pauseFor("user", pause);
  });

  /* --- Swipe --------------------------------------------------------------- */

  let touchX = null;
  let touchY = null;
  const viewport = root.querySelector(".case-carousel__viewport") || root;
  viewport.addEventListener("touchstart", (event) => {
    touchX = event.touches[0].clientX;
    touchY = event.touches[0].clientY;
  }, { passive: true });
  viewport.addEventListener("touchend", (event) => {
    if (touchX === null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    const dy = event.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) go(index + 1, 1, true);
      else go(index - 1, -1, true);
    }
  }, { passive: true });

  /* --- Pause triggers ------------------------------------------------------ */

  root.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") pauseFor("hover", true);
  });
  root.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") pauseFor("hover", false);
  });
  root.addEventListener("focusin", (event) => {
    // Keyboard focus pauses; a mouse click on an arrow (which also focuses it)
    // must not, and neither does the pause button itself
    if (event.target !== toggle && event.target.matches(":focus-visible")) pauseFor("focus", true);
  });
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) pauseFor("focus", false);
  });
  document.addEventListener("visibilitychange", () => pauseFor("hidden", document.hidden));

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => pauseFor("offscreen", !entry.isIntersecting), { threshold: 0.35 }).observe(root);
  } else {
    paused.offscreen = false;
  }

  reducedMotion.addEventListener("change", () => {
    if (toggle) toggle.hidden = !autoplayOn();
    resetTimer();
  });

  preload(0);
  resetTimer();
}
