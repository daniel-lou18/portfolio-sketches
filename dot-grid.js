/**
 * Interactive dot-grid canvas: one RAF loop, multiple `.dot-grid-host` instances.
 * Colors and spacing come from CSS (--dot-grid-* on :root or per-host overrides).
 */
(() => {
  const HOST_SELECTOR = ".dot-grid-host";
  const CANVAS_SELECTOR = ".dot-grid-canvas";

  const DOT_BASE_RADIUS = 1;
  const BULGE_RADIUS = 160;
  const BULGE_STRENGTH = 16;
  const LERP_SPEED = 0.05;
  const ALPHA_BASE = 0.22;
  const ALPHA_EASE_RANGE = 0.48;
  const RADIUS_EASE_RANGE = 1.8;
  const TWO_PI = Math.PI * 2;

  /** @type {{ host: HTMLElement; canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; mouse: { x: number; y: number }; smooth: { x: number; y: number }; colors: { dotR: number; dotG: number; dotB: number; accentR: number; accentG: number; accentB: number } }[]} */
  const instances = [];

  function spacingPx() {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue("--dot-grid-spacing")
      .trim();
    const n = Number.parseFloat(raw);
    return Number.isFinite(n) && n > 0 ? n : 24;
  }

  function parseRgbTuple(cs, prop) {
    const parts = cs
      .getPropertyValue(prop)
      .trim()
      .split(/\s+/)
      .map((s) => Number.parseFloat(s));
    return {
      r: Number.isFinite(parts[0]) ? parts[0] : 0,
      g: Number.isFinite(parts[1]) ? parts[1] : 0,
      b: Number.isFinite(parts[2]) ? parts[2] : 0,
    };
  }

  function readHostColors(host) {
    const cs = getComputedStyle(host);
    const dot = parseRgbTuple(cs, "--dot-grid-dot-rgb");
    const accent = parseRgbTuple(cs, "--dot-grid-accent-rgb");
    return {
      dotR: dot.r,
      dotG: dot.g,
      dotB: dot.b,
      accentR: accent.r,
      accentG: accent.g,
      accentB: accent.b,
    };
  }

  function resizeOne(inst) {
    const { host, canvas, ctx } = inst;
    const rect = host.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inst.colors = readHostColors(host);
  }

  function resizeAll() {
    for (const inst of instances) resizeOne(inst);
  }

  function drawOne(inst, spacing) {
    const { canvas, ctx, mouse, smooth, colors } = inst;
    smooth.x += (mouse.x - smooth.x) * LERP_SPEED;
    smooth.y += (mouse.y - smooth.y) * LERP_SPEED;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    ctx.clearRect(0, 0, w, h);

    const cols = Math.ceil(w / spacing) + 2;
    const rows = Math.ceil(h / spacing) + 2;
    const padX = (w - (cols - 1) * spacing) / 2;
    const padY = (h - (rows - 1) * spacing) / 2;

    const br2 = BULGE_RADIUS * BULGE_RADIUS;
    const { dotR, dotG, dotB, accentR, accentG, accentB } = colors;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const baseX = padX + c * spacing;
        const baseY = padY + r * spacing;

        const dx = baseX - smooth.x;
        const dy = baseY - smooth.y;
        const dist2 = dx * dx + dy * dy;

        let x = baseX;
        let y = baseY;
        let radius = DOT_BASE_RADIUS;
        let alpha = ALPHA_BASE;
        let colorR = dotR;
        let colorG = dotG;
        let colorB = dotB;

        if (dist2 < br2) {
          const dist = Math.sqrt(dist2);
          const t = 1 - dist / BULGE_RADIUS;
          const ease = t * t * (3 - 2 * t);

          const angle = Math.atan2(dy, dx);
          const push = ease * BULGE_STRENGTH;
          x += Math.cos(angle) * push;
          y += Math.sin(angle) * push;

          radius = DOT_BASE_RADIUS + ease * RADIUS_EASE_RANGE;
          alpha = ALPHA_BASE + ease * ALPHA_EASE_RANGE;

          colorR = Math.round(dotR + (accentR - dotR) * ease);
          colorG = Math.round(dotG + (accentG - dotG) * ease);
          colorB = Math.round(dotB + (accentB - dotB) * ease);
        }

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, TWO_PI);
        ctx.fillStyle = `rgba(${colorR},${colorG},${colorB},${alpha})`;
        ctx.fill();
      }
    }
  }

  function frame() {
    const spacing = spacingPx();
    for (const inst of instances) drawOne(inst, spacing);
    requestAnimationFrame(frame);
  }

  function bindPointer(inst) {
    const { host } = inst;

    host.addEventListener("mousemove", (e) => {
      const rect = host.getBoundingClientRect();
      inst.mouse.x = e.clientX - rect.left;
      inst.mouse.y = e.clientY - rect.top;
      if (inst.smooth.x < -9000) {
        inst.smooth.x = inst.mouse.x;
        inst.smooth.y = inst.mouse.y;
      }
    });

    host.addEventListener("mouseleave", () => {
      inst.mouse.x = -9999;
      inst.mouse.y = -9999;
    });
  }

  function init() {
    const hosts = document.querySelectorAll(HOST_SELECTOR);
    for (const host of hosts) {
      const canvas = host.querySelector(CANVAS_SELECTOR);
      if (!(canvas instanceof HTMLCanvasElement)) continue;
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;

      const inst = {
        host,
        canvas,
        ctx,
        mouse: { x: -9999, y: -9999 },
        smooth: { x: -9999, y: -9999 },
        colors: readHostColors(host),
      };
      instances.push(inst);
      bindPointer(inst);
      resizeOne(inst);
    }

    if (!instances.length) return;

    const ro = new ResizeObserver(() => resizeAll());
    for (const inst of instances) ro.observe(inst.host);

    window.addEventListener("resize", resizeAll);
    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
