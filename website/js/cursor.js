/**
 * Cursor tracking (mouse/trackpad only, off with reduced motion):
 * 1. Spark trail – moving the mouse sheds small orange-yellow sparks that fly
 *    off, fall with gravity and fade, like cutting sparks. Full intensity over
 *    hero banners, a light trickle everywhere else so reading stays calm.
 *    Drawn on one fixed canvas; the loop only runs while sparks are alive.
 *    The normal mouse pointer stays.
 * 2. Card spotlight – cards get --mx/--my (pointer position inside the card),
 *    which CSS uses for a soft radial glow.
 */

const SPARK_ZONES = ".hero, .page-hero, .about-hero, .contact-hero";
const CARDS = ".fix-card, .gain-card, .feat-row__item, .member, .brand-card, .philo-card, .fit-card, .svc-card, .proto__step, .tl-card, .vm-card, .leader, .person, .location";

const MAX_SPARKS = 220;
const GRAVITY = 0.22;
const DRAG = 0.965;

export function initCursor() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!fine.matches || reduce.matches) return;

  const root = document.documentElement;
  root.classList.add("has-cursor");

  const canvas = document.createElement("canvas");
  canvas.className = "spark-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");

  let dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const sparks = [];
  let raf = 0;
  let lastX = null;
  let lastY = null;

  // strength: 1 = hero banner, LIGHT = rest of the page
  const LIGHT = 0.6;
  const emit = (x, y, dx, dy, strength) => {
    const speed = Math.hypot(dx, dy);
    let count = Math.min(6, Math.max(1, Math.round(speed / 9)));
    if (strength < 1) {
      // Outside the banner: one or two sparks, and only on most moves
      if (Math.random() > strength + Math.min(speed, 40) / 200) return;
      count = speed > 18 ? 2 : 1;
    }
    for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
      // Thrown backwards from the movement, mostly upwards, with scatter
      const angle = Math.atan2(-dy, -dx) + (Math.random() - 0.5) * 1.6;
      const v = 1.2 + Math.random() * 3.2 + Math.min(speed, 40) * 0.05;
      sparks.push({
        x, y,
        px: x, py: y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v - 1.6 - Math.random() * 1.8,
        life: 0,
        max: (28 + Math.random() * 30) * (strength < 1 ? 0.85 : 1),
        w: (0.8 + Math.random() * 1.4) * (strength < 1 ? 0.9 : 1),
        hue: 32 + Math.random() * 18, // orange → yellow
      });
    }
  };

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.px = s.x;
      s.py = s.y;
      s.vx *= DRAG;
      s.vy = s.vy * DRAG + GRAVITY;
      s.x += s.vx;
      s.y += s.vy;
      s.life++;
      const t = s.life / s.max;
      if (t >= 1) {
        sparks.splice(i, 1);
        continue;
      }
      const alpha = 1 - t * t;
      // Hot white-yellow core turning orange as it cools
      ctx.strokeStyle = `hsla(${s.hue - t * 14}, 100%, ${78 - t * 26}%, ${alpha})`;
      ctx.lineWidth = s.w * (1 - t * 0.5);
      ctx.beginPath();
      ctx.moveTo(s.px - s.vx * 1.5, s.py - s.vy * 1.5);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
    }

    raf = sparks.length ? requestAnimationFrame(tick) : 0;
    if (!raf) ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
  };

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const x = event.clientX;
    const y = event.clientY;
    const target = event.target instanceof Element ? event.target : null;

    // Card spotlight: position inside the card under the pointer
    const card = target && target.closest(CARDS);
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${x - r.left}px`);
      card.style.setProperty("--my", `${y - r.top}px`);
    }

    // Full sparks over hero banners, a light trickle elsewhere; none while a dialog is open
    if (target && !document.querySelector("dialog[open]") && lastX !== null && !document.hidden) {
      const dx = x - lastX;
      const dy = y - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 2) {
        emit(x, y, dx, dy, target.closest(SPARK_ZONES) ? 1 : LIGHT);
        if (!raf) raf = requestAnimationFrame(tick);
      }
    }
    lastX = x;
    lastY = y;
  }, { passive: true });

  document.documentElement.addEventListener("mouseleave", () => {
    lastX = null;
    lastY = null;
  });

  // If the user switches on reduced motion or the device loses its mouse, stop
  const off = () => {
    if (fine.matches && !reduce.matches) return;
    sparks.length = 0;
    canvas.remove();
    root.classList.remove("has-cursor");
  };
  fine.addEventListener("change", off);
  reduce.addEventListener("change", off);
}
