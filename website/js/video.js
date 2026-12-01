/**
 * Hero background video.
 *
 * The hero photo is the LCP element and stays visible underneath. The video
 * (≈ 21 MB) is only requested:
 *   - after the page has fully loaded,
 *   - on screens ≥ 48em (tablet/desktop),
 *   - when the user has not asked for reduced motion,
 *   - when the browser does not signal data saver / a slow connection.
 * It fades in once it can play, loops from data-start, pauses when the hero
 * is off screen or the tab is hidden, and has a visible pause button
 * (WCAG 2.2.2 — moving content longer than 5 s must be pausable).
 */
import { t } from "./language.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const largeScreen = window.matchMedia("(min-width: 48em)");

function connectionAllowsVideo() {
  const c = navigator.connection;
  if (!c) return true;
  if (c.saveData) return false;
  return !["slow-2g", "2g", "3g"].includes(c.effectiveType);
}

export function initHeroVideo() {
  const video = document.querySelector("[data-hero-video]");
  const hero = video?.closest(".hero");
  const toggle = document.querySelector("[data-video-toggle]");
  if (!video || !hero) return;

  // Reason the video is not loaded right now (shown in DevTools as data-skip)
  const skipReason = () =>
    reducedMotion.matches ? "reduced-motion" : !largeScreen.matches ? "small-screen" : !connectionAllowsVideo() ? "connection" : "";

  const start = Number(video.dataset.start || 0);
  const label = toggle?.querySelector("[data-video-label]");
  let userPaused = false;
  let inView = true;

  const setToggle = (playing) => {
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", String(!playing));
    toggle.classList.toggle("is-paused", !playing);
    if (label) label.textContent = playing ? t("videoPause") : t("videoPlay");
  };

  const play = () => {
    if (userPaused || !inView || document.hidden) return;
    video.play().then(() => setToggle(true)).catch(() => setToggle(false));
  };

  // Can the browser jump to the start point? Only if the server supports byte
  // ranges. Never force a seek otherwise — that traps the video on a black frame.
  const canSeekTo = (time) => {
    const s = video.seekable;
    for (let i = 0; i < s.length; i++) if (s.start(i) <= time && s.end(i) >= time) return true;
    return false;
  };

  // The photo stays visible until playback has reached the start point, so the
  // intro scene (desk, name caption) is never shown — with or without seeking.
  const updateVisibility = () => {
    hero.classList.toggle("has-video", video.currentTime >= start - 0.1 && video.readyState >= 2);
  };

  const load = () => {
    // "#t=" asks the browser to begin at the start point where the host allows it
    video.src = start ? `${video.dataset.src}#t=${start}` : video.dataset.src;
    video.load();

    video.addEventListener("loadedmetadata", () => {
      if (!start) return;
      if (canSeekTo(start)) {
        if (video.currentTime < start) video.currentTime = start;
      } else {
        // No seeking possible: let the browser loop natively; the photo covers
        // the first seconds of every loop (see updateVisibility).
        video.loop = true;
      }
    }, { once: true });

    video.addEventListener("timeupdate", updateVisibility);
    video.addEventListener("seeked", updateVisibility);

    video.addEventListener("canplay", () => {
      updateVisibility();
      setToggle(false); // "Play" until playback has actually started
      if (toggle) toggle.hidden = false;
      play();
    }, { once: true });

    // Loop: back to the start point if possible, otherwise from 0 (hidden until start)
    video.addEventListener("ended", () => {
      video.currentTime = start && canSeekTo(start) ? start : 0;
      updateVisibility();
      play();
    });

    video.addEventListener("error", () => {
      hero.classList.remove("has-video");
      if (toggle) toggle.hidden = true;
    });
  };

  toggle?.addEventListener("click", () => {
    if (video.paused) {
      userPaused = false;
      play();
    } else {
      userPaused = true;
      video.pause();
      setToggle(false);
    }
  });

  // Save CPU/battery: pause off screen and in background tabs
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!video.src) return;
      if (inView) play();
      else video.pause();
    }).observe(hero);
  }

  document.addEventListener("visibilitychange", () => {
    if (!video.src) return;
    if (document.hidden) video.pause();
    else play();
  });

  // Respect a reduced-motion change made while the page is open
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      userPaused = true;
      video.pause();
      setToggle(false);
    }
  });

  // Decide after the page has loaded; if the window later grows to a large
  // screen, load then. Loading happens at most once.
  const tryLoad = () => {
    if (video.getAttribute("src")) return;
    const reason = skipReason();
    if (reason) {
      video.dataset.skip = reason;
      return;
    }
    delete video.dataset.skip;
    load();
  };

  largeScreen.addEventListener("change", (event) => {
    if (event.matches) tryLoad();
  });

  if (document.readyState === "complete") tryLoad();
  else window.addEventListener("load", tryLoad, { once: true });
}


/**
 * "Watch our service process": plays the full video (with sound and native
 * controls) in a modal <dialog>. The file is requested only on first open;
 * the background video pauses meanwhile. Escape, the close button and a click
 * on the backdrop close it; the browser returns focus to the opener.
 */
export function initVideoDialog() {
  const dialog = document.getElementById("video-dialog");
  const opener = document.querySelector("[data-video-dialog-open]");
  if (!dialog || !opener || typeof dialog.showModal !== "function") {
    opener?.setAttribute("hidden", "");
    return;
  }

  const video = dialog.querySelector("video");
  const background = document.querySelector("[data-hero-video]");
  let backgroundWasPlaying = false;

  opener.addEventListener("click", () => {
    if (!video.getAttribute("src")) video.src = video.dataset.src;
    backgroundWasPlaying = background && !background.paused;
    background?.pause();
    dialog.showModal();
    video.currentTime = 0;
    video.play().catch(() => {}); // user can press play if autoplay is refused
  });

  // Stop playback synchronously on every way of closing — the "close" event
  // can be delayed by the browser, and sound must never keep playing.
  const stop = () => {
    video.pause();
    if (backgroundWasPlaying) {
      backgroundWasPlaying = false;
      background.play().catch(() => {});
    }
  };

  const closeDialog = () => {
    stop();
    if (dialog.open) dialog.close();
  };

  dialog.querySelector("[data-video-dialog-close]")?.addEventListener("click", closeDialog);

  // Click on the backdrop (outside the dialog box) closes it
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });

  // Escape key
  dialog.addEventListener("cancel", stop);

  // Safety net (e.g. closed by other code)
  dialog.addEventListener("close", stop);
}
