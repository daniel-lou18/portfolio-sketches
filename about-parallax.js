/**
 * About section: scroll-driven horizontal pan on the profile photo
 * (image wider than frame; translateX eases as the section crosses the viewport).
 * Movement is smoothed with exponential interpolation toward the scroll target.
 */
(function () {
  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  /** Higher = snappier, lower = more inertia (0.08–0.2 typical). */
  const SMOOTHING = 0.05;
  const SNAP_PX = 0.35;

  function smoothstep(t) {
    const x = Math.min(1, Math.max(0, t));
    return x * x * (3 - 2 * x);
  }

  function init() {
    const section = document.querySelector(".about");
    const frame = document.querySelector(".about-photo-frame");
    const img = document.querySelector(".about-photo");
    if (!section || !frame || !img) return;

    let currentTx = null;
    let rafId = 0;

    function computeTargetTx() {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const range = Math.max(rect.height + vh, 1);
      const raw = (vh - rect.top) / range;
      const progress = smoothstep(raw);

      const w = frame.offsetWidth;
      if (w <= 0) return 0;

      const overflowRatio = 0.45;
      const maxShift = w * overflowRatio;
      return -progress * maxShift;
    }

    function applyReducedMotion() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      img.style.removeProperty("transform");
      currentTx = null;
    }

    function tick() {
      rafId = 0;

      if (mqReduce.matches) {
        applyReducedMotion();
        return;
      }

      const targetTx = computeTargetTx();

      if (currentTx === null) {
        currentTx = targetTx;
      } else {
        currentTx += (targetTx - currentTx) * SMOOTHING;
      }

      if (Math.abs(targetTx - currentTx) < SNAP_PX) {
        currentTx = targetTx;
      }

      img.style.transform = `translate3d(${currentTx}px, 0, 0)`;

      if (Math.abs(targetTx - currentTx) > 0.02) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function requestTick() {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function onScroll() {
      requestTick();
    }

    function onResize() {
      currentTx = null;
      requestTick();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    function onMotionPreferenceChange() {
      if (mqReduce.matches) {
        applyReducedMotion();
      } else {
        currentTx = null;
        requestTick();
      }
    }

    if (typeof mqReduce.addEventListener === "function") {
      mqReduce.addEventListener("change", onMotionPreferenceChange);
    } else if (typeof mqReduce.addListener === "function") {
      mqReduce.addListener(onMotionPreferenceChange);
    }

    requestTick();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
