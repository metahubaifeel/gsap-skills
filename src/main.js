import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);

// ─── Reduced motion check ───
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = window.matchMedia("(max-width: 900px)").matches;

// ─── Custom cursor (quickTo for performance) ───
function initCursor() {
  if (prefersReducedMotion || isMobile) return;

  const cursor = document.querySelector(".cursor");
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!cursor || !dot || !ring) return;

  const xDot = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3" });
  const yDot = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3" });
  const xRing = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
  const yRing = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

  window.addEventListener("mousemove", (e) => {
    xDot(e.clientX);
    yDot(e.clientY);
    xRing(e.clientX);
    yRing(e.clientY);
  });

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(ring, { scale: 1.8, opacity: 1, duration: 0.3 });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(ring, { scale: 1, opacity: 0.5, duration: 0.3 });
    });
  });
}

// ─── Hero entrance ───
function initHero() {
  const mm = gsap.matchMedia();

  mm.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
      desktop: "(min-width: 901px)",
    },
    (context) => {
      const { reduceMotion, desktop } = context.conditions;
      const dur = reduceMotion ? 0 : 1;
      const stagger = reduceMotion ? 0 : 0.08;

      // Split hero title lines into chars
      const lines = document.querySelectorAll(".hero-line");
      lines.forEach((line) => {
        const split = SplitText.create(line, { type: "chars", charsClass: "char" });
        gsap.from(split.chars, {
          y: reduceMotion ? 0 : 120,
          autoAlpha: 0,
          rotationX: reduceMotion ? 0 : -90,
          stagger,
          duration: dur,
          ease: "power4.out",
          delay: 0.2,
        });
      });

      gsap.from(".hero-eyebrow", {
        autoAlpha: 0,
        y: reduceMotion ? 0 : 20,
        duration: reduceMotion ? 0 : 0.8,
        delay: 0.1,
      });

      gsap.from(".hero-desc", {
        autoAlpha: 0,
        y: reduceMotion ? 0 : 30,
        duration: reduceMotion ? 0 : 0.8,
        delay: 0.6,
      });

      gsap.from(".hero-actions .btn", {
        autoAlpha: 0,
        y: reduceMotion ? 0 : 30,
        stagger: 0.15,
        duration: reduceMotion ? 0 : 0.6,
        delay: 0.8,
        ease: "back.out(1.7)",
      });

      gsap.from(".hero-scroll", {
        autoAlpha: 0,
        duration: reduceMotion ? 0 : 1,
        delay: 1.2,
      });

      if (!reduceMotion) {
        gsap.to(".scroll-line", {
          scaleY: 0.3,
          transformOrigin: "top",
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
        });

        // Floating orbs
        gsap.to(".orb-1", {
          x: 40,
          y: 30,
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".orb-2", {
          x: -30,
          y: -40,
          duration: 10,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".orb-3", {
          scale: 1.3,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Nav fade in
      gsap.from(".nav", {
        y: reduceMotion ? 0 : -20,
        autoAlpha: 0,
        duration: reduceMotion ? 0 : 0.8,
        ease: "power2.out",
      });

      // Magnetic buttons
      if (desktop && !reduceMotion) {
        document.querySelectorAll(".magnetic").forEach((btn) => {
          btn.addEventListener("mousemove", (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3, ease: "power2.out" });
          });
          btn.addEventListener("mouseleave", () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
          });
        });
      }
    }
  );
}

// ─── Stats counter ───
function initStats() {
  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = target === 12 ? "M+" : target === 40 ? "+" : "+";

    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        if (prefersReducedMotion) {
          el.textContent = target + suffix.replace("+", "");
          if (suffix.includes("M")) el.textContent = target + "M+";
          else el.textContent = target + suffix;
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            const v = Math.round(obj.val);
            el.textContent = suffix.includes("M") ? v + "M+" : v + suffix;
          },
        });
      },
    });
  });
}

// ─── Pinned showcase ───
function initShowcase() {
  const section = document.querySelector(".showcase");
  if (!section) return;

  const cards = [".card-1", ".card-2", ".card-3"];
  const dots = document.querySelectorAll(".progress-dots .dot");

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=2500",
      pin: ".showcase-pin",
      scrub: prefersReducedMotion ? false : 1,
      anticipatePin: 1,
    },
  });

  if (prefersReducedMotion) {
    gsap.set(cards, { autoAlpha: 1, scale: 1, y: 0 });
    return;
  }

  // Initial state
  gsap.set(cards, { autoAlpha: 0.3, scale: 0.85, y: 40 });

  tl.to(cards[0], { autoAlpha: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" })
    .to(cards[1], { autoAlpha: 1, scale: 1.05, y: 0, duration: 1, ease: "power2.out" }, "+=0.3")
    .to(cards[0], { autoAlpha: 0.4, scale: 0.9, y: -20, duration: 0.5 }, "<")
    .to(cards[2], { autoAlpha: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" }, "+=0.3")
    .to(cards[1], { autoAlpha: 0.4, scale: 0.9, y: -20, duration: 0.5 }, "<");

  const bar = document.querySelector(".progress-bar");
  if (bar) {
    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.style.cssText =
      "position:absolute;inset:0;background:var(--accent);transform-origin:left;transform:scaleX(0)";
    bar.appendChild(fill);

    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=2500",
      scrub: true,
      onUpdate: (self) => {
        gsap.set(fill, { scaleX: self.progress });
        const activeIdx = Math.min(Math.floor(self.progress * 3), 2);
        dots.forEach((d, i) => d.classList.toggle("active", i === activeIdx));
      },
    });
  }

  gsap.from(".showcase-text", {
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    autoAlpha: 0,
    x: -60,
    duration: 1,
    ease: "power3.out",
  });
}

// ─── Feature cards batch ───
function initFeatures() {
  gsap.set(".feature-card", { autoAlpha: 0, y: 60 });

  ScrollTrigger.batch(".feature-card", {
    start: "top 85%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        stagger: prefersReducedMotion ? 0 : 0.12,
        duration: prefersReducedMotion ? 0 : 0.7,
        ease: "power3.out",
        overwrite: true,
      });
    },
  });

  gsap.from(".features-header", {
    scrollTrigger: {
      trigger: ".features-header",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    autoAlpha: 0,
    y: 40,
    duration: prefersReducedMotion ? 0 : 0.8,
    ease: "power3.out",
  });

  // Hover lift (desktop only)
  if (!isMobile && !prefersReducedMotion) {
    document.querySelectorAll(".feature-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, { y: -8, duration: 0.4, ease: "power2.out" });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { y: 0, duration: 0.4, ease: "power2.out" });
      });
    });
  }
}

// ─── Horizontal scroll section ───
function initHorizontal() {
  const section = document.querySelector(".horizontal-section");
  const track = document.querySelector(".horizontal-track");
  if (!section || !track) return;

  if (prefersReducedMotion || isMobile) {
    gsap.from(".horizontal-panel", {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      autoAlpha: 0,
      y: 40,
      stagger: 0.15,
      duration: 0.6,
    });
    return;
  }

  const panels = track.querySelectorAll(".horizontal-panel");
  const totalScroll = track.scrollWidth - window.innerWidth + 120;

  const scrollTween = gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth + 48),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${totalScroll}`,
      pin: ".horizontal-pin",
      scrub: 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });

  panels.forEach((panel) => {
    gsap.from(panel.querySelector(".panel-content"), {
      scrollTrigger: {
        containerAnimation: scrollTween,
        trigger: panel,
        start: "left 80%",
        toggleActions: "play none none reverse",
      },
      autoAlpha: 0,
      x: 40,
      duration: 0.6,
      ease: "power2.out",
    });
  });
}

// ─── SVG Draw + MotionPath ───
function initSVG() {
  const section = document.querySelector(".svg-section");
  if (!section) return;

  gsap.from(".svg-content", {
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    autoAlpha: 0,
    y: 30,
    duration: prefersReducedMotion ? 0 : 0.8,
  });

  if (prefersReducedMotion) return;

  gsap.from(".draw-path-1", {
    drawSVG: "0%",
    scrollTrigger: {
      trigger: section,
      start: "top 60%",
      end: "center center",
      scrub: 1,
    },
    ease: "none",
  });

  gsap.from(".draw-path-2", {
    drawSVG: "0%",
    scrollTrigger: {
      trigger: section,
      start: "top 50%",
      end: "bottom 40%",
      scrub: 1,
    },
    ease: "none",
  });

  gsap.to(".motion-dot", {
    motionPath: {
      path: ".draw-path-1",
      align: ".draw-path-1",
      alignOrigin: [0.5, 0.5],
    },
    scrollTrigger: {
      trigger: section,
      start: "top 60%",
      end: "center center",
      scrub: 1,
    },
    ease: "none",
  });
}

// ─── CTA section ───
function initCTA() {
  const cta = document.querySelector(".cta");
  if (!cta) return;

  const split = SplitText.create(".cta-title", { type: "chars", charsClass: "char" });

  ScrollTrigger.create({
    trigger: cta,
    start: "top 75%",
    once: true,
    onEnter: () => {
      gsap.from(split.chars, {
        autoAlpha: 0,
        y: prefersReducedMotion ? 0 : 40,
        rotationX: prefersReducedMotion ? 0 : -60,
        stagger: prefersReducedMotion ? 0 : 0.04,
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: "back.out(1.7)",
      });
    },
  });

  gsap.from(".cta-desc, .cta-code, .cta .btn", {
    scrollTrigger: {
      trigger: cta,
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    autoAlpha: 0,
    y: 30,
    stagger: 0.15,
    duration: prefersReducedMotion ? 0 : 0.6,
    delay: prefersReducedMotion ? 0 : 0.3,
  });

  if (!prefersReducedMotion) {
    gsap.to(".cta-orbs .cta-orb", {
      x: "random(-30, 30)",
      y: "random(-20, 20)",
      duration: "random(4, 7)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5,
    });
  }

  // Copy button
  const copyBtn = document.querySelector(".copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText("npm install gsap");
      gsap.fromTo(copyBtn, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: "back.out(2)" });
      copyBtn.textContent = "Copied!";
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
    });
  }
}

// ─── Nav scroll effect ───
function initNav() {
  ScrollTrigger.create({
    start: "top -80",
    onUpdate: (self) => {
      const nav = document.querySelector(".nav");
      if (!nav) return;
      gsap.to(nav, {
        background: self.progress > 0 ? "rgba(10,10,15,0.95)" : "rgba(10,10,15,0.7)",
        duration: 0.3,
      });
    },
  });
}

// ─── Init ───
function init() {
  initCursor();
  initHero();
  initStats();
  initShowcase();
  initFeatures();
  initHorizontal();
  initSVG();
  initCTA();
  initNav();

  // Refresh after fonts load
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

init();
