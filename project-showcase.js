/**
 * Project showcase: scroll reveal + cursor-follow / spring tilt (respects reduced motion).
 */
(() => {
  function initReveal() {
    const cards = document.querySelectorAll(
      ".project-showcase .project-card"
    );
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { root: null, rootMargin: "0px", threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
  }

  function initInteraction() {
    const showcase = document.querySelector(".project-showcase");
    const grid = document.querySelector(".project-showcase-grid");
    const cards = [
      ...document.querySelectorAll(".project-showcase .project-card"),
    ];
    if (!showcase || !cards.length) return;

    const surfaces = cards.map(
      (card) =>
        card.querySelector(".project-card-surface") || card
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
          card.classList.add("is-active");
          grid.classList.add("has-active");
        });
        card.addEventListener("mouseleave", () => {
          card.classList.remove("is-active");
          grid.classList.remove("has-active");
        });
      });
      return;
    }

    const cursorEl = document.createElement("div");
    cursorEl.className = "showcase-cursor";
    document.body.appendChild(cursorEl);

    const mouse = { x: -200, y: -200 };
    const cursorSmooth = { x: -200, y: -200 };
    let insideShowcase = false;
    let activeCard = null;

    const springs = surfaces.map(() => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      tx: 0,
      ty: 0,
    }));

    const STIFFNESS = 0.09;
    const DAMPING = 0.72;
    const PULL_X = 0.055;
    const PULL_Y = 0.045;
    const LERP = 0.14;

    showcase.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!insideShowcase) {
        cursorSmooth.x = mouse.x;
        cursorSmooth.y = mouse.y;
        insideShowcase = true;
        cursorEl.classList.add("is-visible");
      }
    });

    showcase.addEventListener("mouseleave", () => {
      insideShowcase = false;
      cursorEl.classList.remove("is-visible", "is-hovering");
      deactivate();
    });

    function activate(card) {
      if (activeCard === card) return;
      deactivate();
      activeCard = card;
      card.classList.add("is-active");
      grid.classList.add("has-active");
      cursorEl.classList.add("is-hovering");
    }

    function deactivate() {
      if (!activeCard) return;
      const idx = cards.indexOf(activeCard);
      if (idx !== -1) {
        springs[idx].tx = 0;
        springs[idx].ty = 0;
      }
      activeCard.classList.remove("is-active");
      activeCard = null;
      grid.classList.remove("has-active");
      cursorEl.classList.remove("is-hovering");
    }

    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => activate(card));
      card.addEventListener("mouseleave", () => deactivate());
    });

    function tick() {
      cursorSmooth.x += (mouse.x - cursorSmooth.x) * LERP;
      cursorSmooth.y += (mouse.y - cursorSmooth.y) * LERP;
      cursorEl.style.left = cursorSmooth.x + "px";
      cursorEl.style.top = cursorSmooth.y + "px";

      if (activeCard) {
        const idx = cards.indexOf(activeCard);
        const rect = surfaces[idx].getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        springs[idx].tx = (mouse.x - cx) * PULL_X;
        springs[idx].ty = (mouse.y - cy) * PULL_Y;
      }

      for (let i = 0; i < springs.length; i++) {
        const s = springs[i];
        s.vx += (s.tx - s.x) * STIFFNESS;
        s.vy += (s.ty - s.y) * STIFFNESS;
        s.vx *= DAMPING;
        s.vy *= DAMPING;
        s.x += s.vx;
        s.y += s.vy;

        if (Math.abs(s.x) > 0.02 || Math.abs(s.y) > 0.02) {
          surfaces[i].style.translate = s.x + "px " + s.y + "px";
        } else if (s.tx === 0 && s.ty === 0) {
          surfaces[i].style.translate = "";
          s.x = 0;
          s.y = 0;
          s.vx = 0;
          s.vy = 0;
        }
      }

      requestAnimationFrame(tick);
    }

    tick();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initReveal();
      initInteraction();
    }, { once: true });
  } else {
    initReveal();
    initInteraction();
  }
})();
