/**
 * Home "Our service process" stage ([data-pstage]): step tabs on the left,
 * one large photo on the right that cross-fades to the active step.
 *
 * Scroll mode (≥ 64em, inside [data-pstage-track]): the stage stays pinned
 * while the visitor scrolls through a taller track; scroll position picks the
 * step 1 → 2 → 3 → 4 (and back when scrolling up). The yellow line in the
 * active tab shows progress through that step. Clicking a step or using the
 * keyboard scrolls to it.
 *
 * Timer mode (smaller screens): auto-advances every STEP_MS, pauses on
 * hover/focus, off screen or in a background tab, stops once a step is picked.
 *
 * Keyboard: arrow keys, Home, End (WAI-ARIA tabs pattern, roving tabindex).
 * Reduced motion: no timer, instant scroll jumps.
 * Without JS the first photo shows and every step description is visible.
 */

const STEP_MS = 6000;
const SCROLL_QUERY = "(min-width: 64em)";

export function initProcessStage() {
  document.querySelectorAll("[data-pstage]").forEach(setup);
}

function setup(stage) {
  const tabs = Array.from(stage.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
  if (!tabs.length || panels.some((p) => !p)) return;

  const track = stage.closest("[data-pstage-track]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = window.matchMedia(SCROLL_QUERY);
  const n = tabs.length;

  let current = -1;
  let scrollMode = false;

  // ---- shared: show one step ----------------------------------------------
  panels.forEach((p) => {
    p.hidden = false;
  });

  const show = (i, focus = false) => {
    i = Math.max(0, Math.min(n - 1, i));
    const changed = i !== current;
    current = i;
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[k].classList.toggle("is-active", on);
      panels[k].inert = !on;
      panels[k].setAttribute("aria-hidden", String(!on));
    });
    if (focus) tabs[i].focus({ preventScroll: true });
    return changed;
  };

  // ---- timer mode -----------------------------------------------------------
  let manual = reduce;
  const pause = new Set();
  let timer = 0;
  let remaining = STEP_MS;
  let startedAt = 0;

  const run = () => {
    window.clearTimeout(timer);
    timer = 0;
    if (scrollMode || manual || pause.size) return;
    startedAt = performance.now();
    timer = window.setTimeout(() => {
      timer = 0;
      show(current + 1 >= n ? 0 : current + 1);
      remaining = STEP_MS;
      run();
    }, remaining);
  };

  const hold = () => {
    if (!timer) return;
    window.clearTimeout(timer);
    timer = 0;
    remaining = Math.max(0, remaining - (performance.now() - startedAt));
  };

  const setPaused = (reason, on) => {
    const was = pause.size > 0;
    if (on) pause.add(reason);
    else pause.delete(reason);
    const now = pause.size > 0;
    stage.classList.toggle("is-paused", now);
    if (now && !was) hold();
    if (!now && was) run();
  };

  // ---- scroll mode ----------------------------------------------------------
  const geometry = () => {
    const rect = track.getBoundingClientRect();
    const stick = parseFloat(getComputedStyle(stage).top) || 0;
    const range = Math.max(1, rect.height - stage.offsetHeight);
    return { rect, stick, range };
  };

  const onScroll = () => {
    if (!scrollMode) return;
    const { rect, stick, range } = geometry();
    const p = Math.max(0, Math.min(1, (stick - rect.top) / range));
    const pos = p * n;
    const i = Math.min(n - 1, Math.floor(pos));
    show(i);
    stage.style.setProperty("--p", String(Math.min(1, pos - i)));
  };

  // Lock the stage to its tallest state (the step with the longest
  // description open) so its height never changes while scrolling – a
  // changing height would move the step boundaries and make steps jump.
  // The track is that height plus one scroll segment per extra step.
  const measure = () => {
    if (!track) return;
    const keep = current;
    stage.style.minHeight = "";
    stage.classList.add("is-measuring");
    let tallest = 0;
    for (let k = 0; k < n; k++) {
      show(k);
      tallest = Math.max(tallest, stage.offsetHeight);
    }
    show(keep);
    stage.classList.remove("is-measuring");
    stage.style.minHeight = `${tallest}px`;
    track.style.setProperty("--pstage-h", `${tallest}px`);
  };

  // Scroll events already arrive at most once per frame, so update directly
  const requestUpdate = () => onScroll();

  // Scroll so that step i is in the middle of its scroll segment
  const scrollToStep = (i) => {
    const { rect, stick, range } = geometry();
    const target = window.scrollY + rect.top - stick + ((i + 0.5) / n) * range;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  // ---- mode switching ---------------------------------------------------------
  const setMode = () => {
    const next = Boolean(track) && wide.matches;
    scrollMode = next;
    stage.classList.toggle("is-scroll", next);
    track?.classList.toggle("is-scroll", next);
    if (next) {
      window.clearTimeout(timer);
      timer = 0;
      measure();
      onScroll();
    } else {
      stage.style.removeProperty("--p");
      stage.style.minHeight = "";
      stage.classList.toggle("is-manual", manual);
      remaining = STEP_MS;
      run();
    }
  };

  // ---- input ------------------------------------------------------------------
  const pick = (i, focus) => {
    i = (i + n) % n;
    if (scrollMode) {
      show(i, focus);
      scrollToStep(i);
    } else {
      manual = true;
      window.clearTimeout(timer);
      timer = 0;
      stage.classList.add("is-manual");
      show(i, focus);
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => pick(i, false));
    tab.addEventListener("keydown", (event) => {
      const map = { ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: n - 1 };
      if (!(event.key in map)) return;
      event.preventDefault();
      pick(map[event.key], true);
    });
  });

  stage.addEventListener("pointerenter", () => setPaused("hover", true));
  stage.addEventListener("pointerleave", () => setPaused("hover", false));
  stage.addEventListener("focusin", () => setPaused("focus", true));
  stage.addEventListener("focusout", (e) => {
    if (!stage.contains(e.relatedTarget)) setPaused("focus", false);
  });
  document.addEventListener("visibilitychange", () => setPaused("hidden", document.hidden));

  if ("IntersectionObserver" in window) {
    setPaused("offscreen", true);
    new IntersectionObserver(([entry]) => setPaused("offscreen", !entry.isIntersecting), { threshold: 0.35 }).observe(stage);
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (scrollMode) measure();
      requestUpdate();
    }, 150);
  });
  wide.addEventListener("change", setMode);

  show(0);
  stage.classList.add("is-ready");
  setMode();
}
