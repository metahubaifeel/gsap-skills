import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { Flip } from "gsap/Flip";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(
  ScrollTrigger,
  SplitText,
  DrawSVGPlugin,
  MotionPathPlugin,
  MorphSVGPlugin,
  Flip,
  Draggable,
  InertiaPlugin,
  ScrambleTextPlugin,
  ScrollToPlugin
);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = window.matchMedia("(max-width: 900px)").matches;

// ─── Cursor (optional — system cursor always visible) ───
function initCursor() {
  if (prefersReducedMotion || isMobile) return;

  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  document.body.classList.add("custom-cursor-active");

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
    el.addEventListener("mouseenter", () => gsap.to(ring, { scale: 1.8, opacity: 1, duration: 0.3 }));
    el.addEventListener("mouseleave", () => gsap.to(ring, { scale: 1, opacity: 0.6, duration: 0.3 }));
  });
}

function initMagnetic() {
  if (isMobile || prefersReducedMotion) return;
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      gsap.to(btn, {
        x: (e.clientX - rect.left - rect.width / 2) * 0.25,
        y: (e.clientY - rect.top - rect.height / 2) * 0.25,
        duration: 0.3,
        ease: "power2.out",
      });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
    });
  });
}

// ─── Hero ───
function initHero() {
  const mm = gsap.matchMedia();

  mm.add(
    { reduceMotion: "(prefers-reduced-motion: reduce)", desktop: "(min-width: 901px)" },
    (context) => {
      const { reduceMotion, desktop } = context.conditions;
      const dur = reduceMotion ? 0 : 1;
      const stagger = reduceMotion ? 0 : 0.08;

      document.querySelectorAll(".hero-line").forEach((line) => {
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

      gsap.from(".hero-eyebrow, .hero-badges .hero-badge", {
        autoAlpha: 0,
        y: reduceMotion ? 0 : 20,
        stagger: 0.06,
        duration: reduceMotion ? 0 : 0.7,
        delay: 0.1,
      });

      const scrambleEl = document.querySelector(".hero-scramble");
      if (scrambleEl && !reduceMotion) {
        gsap.to(scrambleEl, {
          duration: 1.8,
          delay: 0.5,
          scrambleText: {
            text: "The industry standard for web animation",
            chars: "upperCase",
            revealDelay: 0.4,
            speed: 0.35,
          },
        });
      }

      gsap.from(".hero-desc", { autoAlpha: 0, y: reduceMotion ? 0 : 30, duration: reduceMotion ? 0 : 0.8, delay: 0.7 });
      gsap.from(".hero-actions .btn", {
        autoAlpha: 0,
        y: reduceMotion ? 0 : 30,
        stagger: 0.12,
        duration: reduceMotion ? 0 : 0.6,
        delay: 0.9,
        ease: "back.out(1.7)",
      });
      gsap.from(".hero-scroll", { autoAlpha: 0, duration: reduceMotion ? 0 : 1, delay: 1.2 });
      gsap.from(".nav", { y: reduceMotion ? 0 : -20, autoAlpha: 0, duration: reduceMotion ? 0 : 0.8 });

      if (!reduceMotion) {
        gsap.to(".scroll-line", {
          scaleY: 0.3,
          transformOrigin: "top",
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
        });
        gsap.to(".orb-1", { x: 40, y: 30, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".orb-2", { x: -30, y: -40, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".orb-3", { scale: 1.3, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" });

        if (desktop) {
          document.querySelectorAll(".hero-float").forEach((el, i) => {
            gsap.to(el, {
              y: "random(-20, 20)",
              x: "random(-15, 15)",
              duration: "random(3, 5)",
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: i * 0.3,
            });
          });
        }
      }
    }
  );
}

// ─── Marquee ───
function initMarquee() {
  if (prefersReducedMotion) return;

  document.querySelectorAll(".marquee-inner").forEach((inner, i) => {
    const w = inner.scrollWidth / 2;
    gsap.to(inner, {
      x: i === 0 ? -w : -w,
      duration: 25 + i * 5,
      repeat: -1,
      ease: "none",
    });
    if (i === 1) gsap.set(inner, { x: -w / 2 });
  });
}

// ─── Stats ───
function initStats() {
  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";

    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        if (prefersReducedMotion) {
          el.textContent = target + suffix;
          return;
        }
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.val) + suffix;
          },
        });
      },
    });
  });
}

// ─── Manifesto ───
function initManifesto() {
  const section = document.querySelector(".manifesto");
  if (!section) return;

  const title = document.querySelector(".manifesto-title");
  if (title) {
    const split = SplitText.create(title, { type: "lines, words", linesClass: "line-mask", wordsClass: "word" });
    gsap.from(split.words, {
      scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none reverse" },
      y: 50,
      autoAlpha: 0,
      stagger: 0.04,
      duration: 0.7,
      ease: "power3.out",
    });
  }

  gsap.from(".manifesto-body, .pillar", {
    scrollTrigger: { trigger: section, start: "top 70%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 40,
    stagger: 0.1,
    duration: 0.6,
    ease: "power2.out",
  });
}

// ─── Parallax ───
function initParallax() {
  const section = document.querySelector(".parallax-section");
  if (!section || prefersReducedMotion) return;

  gsap.to(".pl-back", {
    y: -80,
    ease: "none",
    scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
  });
  gsap.to(".pl-mid", {
    y: -140,
    ease: "none",
    scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
  });
  gsap.to(".pl-front", {
    y: -200,
    ease: "none",
    scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
  });
  gsap.from(".parallax-content", {
    scrollTrigger: { trigger: section, start: "top 60%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 50,
    duration: 0.8,
  });
}

// ─── Pinned showcase ───
function initShowcase() {
  const section = document.querySelector(".showcase");
  if (!section) return;

  const cards = [".card-1", ".card-2", ".card-3"];
  const dots = document.querySelectorAll(".progress-dots .dot");

  if (prefersReducedMotion) {
    gsap.set(cards, { autoAlpha: 1, scale: 1, y: 0 });
    return;
  }

  gsap.set(cards, { autoAlpha: 0.3, scale: 0.85, y: 40 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=2800",
      pin: ".showcase-pin",
      scrub: 1,
      anticipatePin: 1,
    },
  });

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
      end: "+=2800",
      scrub: true,
      onUpdate: (self) => {
        gsap.set(fill, { scaleX: self.progress });
        const activeIdx = Math.min(Math.floor(self.progress * 3), 2);
        dots.forEach((d, i) => d.classList.toggle("active", i === activeIdx));
      },
    });
  }

  gsap.from(".showcase-text", {
    scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    x: -60,
    duration: 1,
    ease: "power3.out",
  });
}

// ─── Features ───
function initFeatures() {
  gsap.set(".feature-card", { autoAlpha: 0, y: 60 });

  ScrollTrigger.batch(".feature-card", {
    start: "top 88%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        stagger: prefersReducedMotion ? 0 : 0.08,
        duration: prefersReducedMotion ? 0 : 0.65,
        ease: "power3.out",
        overwrite: true,
      });
    },
  });

  gsap.from(".features-header", {
    scrollTrigger: { trigger: ".features-header", start: "top 80%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 40,
    duration: prefersReducedMotion ? 0 : 0.8,
  });

  if (!isMobile && !prefersReducedMotion) {
    document.querySelectorAll(".feature-card").forEach((card) => {
      card.addEventListener("mouseenter", () => gsap.to(card, { y: -8, duration: 0.35, ease: "power2.out" }));
      card.addEventListener("mouseleave", () => gsap.to(card, { y: 0, duration: 0.35, ease: "power2.out" }));
    });
  }
}

// ─── Flip ───
function initFlip() {
  const grid = document.querySelector(".flip-grid");
  const btn = document.querySelector(".flip-shuffle-btn");
  if (!grid || !btn) return;

  gsap.from(".flip-copy", {
    scrollTrigger: { trigger: ".flip-section", start: "top 75%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    x: -40,
    duration: 0.8,
  });
  gsap.from(".flip-card", {
    scrollTrigger: { trigger: grid, start: "top 85%", toggleActions: "play none none reverse" },
    scale: 0,
    autoAlpha: 0,
    stagger: 0.06,
    duration: 0.5,
    ease: "back.out(2)",
  });

  btn.addEventListener("click", () => {
    const state = Flip.getState(".flip-card", { scope: grid.parentElement });
    const items = [...grid.children];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      grid.appendChild(items[j]);
      items.splice(j, 1);
    }
    Flip.from(state, { duration: 0.75, ease: "power2.inOut", stagger: 0.04, absolute: true });
  });
}

// ─── Journey pinned ───
function initJourney() {
  const section = document.querySelector(".journey");
  const steps = document.querySelectorAll(".js-step");
  const fill = document.querySelector(".journey-progress-fill");
  if (!section || !steps.length) return;

  if (prefersReducedMotion || isMobile) {
    steps.forEach((s) => s.classList.add("is-active"));
    gsap.set(steps, { opacity: 1, x: 0 });
    return;
  }

  gsap.set(steps, { opacity: 0.35, x: 30 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=3000",
      pin: ".journey-pin",
      scrub: 1,
      anticipatePin: 1,
    },
  });

  steps.forEach((step, i) => {
    tl.to(
      step,
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", onStart: () => step.classList.add("is-active") },
      i * 0.9
    );
    if (i > 0) {
      tl.to(steps[i - 1], { opacity: 0.35, x: -10, duration: 0.4 }, "<");
    }
  });

  if (fill) {
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=3000",
      scrub: true,
      onUpdate: (self) => gsap.set(fill, { width: `${self.progress * 100}%` }),
    });
  }
}

// ─── Testimonials ───
function initTestimonials() {
  gsap.set(".testimonial-card", { autoAlpha: 0, y: 50 });

  ScrollTrigger.batch(".testimonial-card", {
    start: "top 90%",
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        overwrite: true,
      });
    },
  });

  gsap.from(".testimonials-header", {
    scrollTrigger: { trigger: ".testimonials", start: "top 80%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 30,
    duration: 0.7,
  });
}

// ─── Code block highlight ───
function initCodeSection() {
  gsap.from(".code-copy, .code-block", {
    scrollTrigger: { trigger: ".code-section", start: "top 75%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 40,
    stagger: 0.15,
    duration: 0.7,
  });
}

// ─── Draggable strip ───
function initDragStrip() {
  const track = document.querySelector(".drag-track");
  const viewport = document.querySelector(".drag-viewport");
  if (!track || !viewport) return;

  gsap.from(".drag-card", {
    scrollTrigger: { trigger: ".drag-section", start: "top 80%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 30,
    stagger: 0.06,
    duration: 0.5,
  });

  if (prefersReducedMotion) return;

  Draggable.create(track, {
    type: "x",
    bounds: viewport,
    inertia: true,
    edgeResistance: 0.65,
    cursor: "grab",
    activeCursor: "grabbing",
  });
}

// ─── Horizontal scroll ───
function initHorizontal() {
  const section = document.querySelector(".horizontal-section");
  const track = document.querySelector(".horizontal-track");
  if (!section || !track) return;

  if (prefersReducedMotion || isMobile) {
    gsap.from(".horizontal-panel", {
      scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none reverse" },
      autoAlpha: 0,
      y: 40,
      stagger: 0.12,
      duration: 0.6,
    });
    return;
  }

  const scrollTween = gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth + 48),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${track.scrollWidth}`,
      pin: ".horizontal-pin",
      scrub: 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });

  track.querySelectorAll(".horizontal-panel").forEach((panel) => {
    gsap.from(panel.querySelector(".panel-content"), {
      scrollTrigger: {
        containerAnimation: scrollTween,
        trigger: panel,
        start: "left 75%",
        toggleActions: "play none none reverse",
      },
      autoAlpha: 0,
      x: 50,
      duration: 0.5,
    });
    gsap.from(panel.querySelector(".panel-tag"), {
      scrollTrigger: {
        containerAnimation: scrollTween,
        trigger: panel,
        start: "left 60%",
        toggleActions: "play none none reverse",
      },
      scale: 0,
      autoAlpha: 0,
      duration: 0.4,
      ease: "back.out(2)",
    });
  });
}

// ─── SVG + Morph ───
function initSVG() {
  const section = document.querySelector(".svg-section");
  if (!section) return;

  gsap.from(".svg-content", {
    scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 30,
    duration: prefersReducedMotion ? 0 : 0.8,
  });

  if (prefersReducedMotion) return;

  gsap.from(".draw-path-1", {
    drawSVG: "0%",
    scrollTrigger: { trigger: section, start: "top 55%", end: "center center", scrub: 1 },
    ease: "none",
  });
  gsap.from(".draw-path-2", {
    drawSVG: "0%",
    scrollTrigger: { trigger: section, start: "top 45%", end: "bottom 45%", scrub: 1 },
    ease: "none",
  });
  gsap.from(".draw-path-3", {
    drawSVG: "0%",
    scrollTrigger: { trigger: section, start: "top 40%", end: "bottom 35%", scrub: 1 },
    ease: "none",
  });

  gsap.to(".motion-dot", {
    motionPath: { path: ".draw-path-1", align: ".draw-path-1", alignOrigin: [0.5, 0.5] },
    scrollTrigger: { trigger: section, start: "top 55%", end: "center center", scrub: 1 },
    ease: "none",
  });

  const shape = document.querySelector(".morph-shape");
  const morphBtn = document.querySelector(".morph-btn");
  const shapes = [
    "M60 15 L105 60 L60 105 L15 60 Z",
    "M60 8 L112 45 L95 112 L25 112 L8 45 Z",
    "M60 20 C90 20, 100 50, 100 60 C100 90, 75 100, 60 100 C45 100, 20 90, 20 60 C20 50, 30 20, 60 20 Z",
  ];
  let morphIdx = 0;

  morphBtn?.addEventListener("click", () => {
    morphIdx = (morphIdx + 1) % shapes.length;
    gsap.to(shape, { duration: 1, morphSVG: shapes[morphIdx], ease: "power2.inOut" });
  });

  gsap.to(shape, {
    rotation: 360,
    transformOrigin: "50% 50%",
    scrollTrigger: { trigger: section, start: "top 60%", end: "bottom 30%", scrub: 1 },
    ease: "none",
  });
}

// ─── Library promo ───
function initLibraryPromo() {
  gsap.from(".library-copy", {
    scrollTrigger: { trigger: ".library-promo", start: "top 75%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    x: -40,
    duration: 0.8,
  });
  gsap.from(".lib-preview-card", {
    scrollTrigger: { trigger: ".library-preview", start: "top 85%", toggleActions: "play none none reverse" },
    scale: 0.8,
    autoAlpha: 0,
    stagger: 0.08,
    duration: 0.5,
    ease: "back.out(1.7)",
  });
}

// ─── FAQ ───
function initFAQ() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        gsap.from(item.querySelector("p"), { autoAlpha: 0, y: 10, duration: 0.35, ease: "power2.out" });
      }
    });
  });
  gsap.from(".faq-header", {
    scrollTrigger: { trigger: ".faq-section", start: "top 80%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 20,
    duration: 0.6,
  });
}

// ─── CTA ───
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

  gsap.from(".cta-desc, .cta-code, .cta-actions .btn", {
    scrollTrigger: { trigger: cta, start: "top 70%", toggleActions: "play none none reverse" },
    autoAlpha: 0,
    y: 30,
    stagger: 0.12,
    duration: prefersReducedMotion ? 0 : 0.6,
    delay: prefersReducedMotion ? 0 : 0.25,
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

  document.querySelector(".copy-btn")?.addEventListener("click", () => {
    navigator.clipboard.writeText("npm install gsap");
    const btn = document.querySelector(".copy-btn");
    gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: "back.out(2)" });
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = "Copy"; }, 2000);
  });
}

// ─── Nav + smooth anchor ───
function initNav() {
  ScrollTrigger.create({
    start: "top -80",
    onUpdate: (self) => {
      gsap.to(".nav", {
        background: self.progress > 0 ? "rgba(10,10,15,0.95)" : "rgba(10,10,15,0.7)",
        duration: 0.3,
      });
    },
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      gsap.to(window, { duration: 1, scrollTo: { y: target, offsetY: 80 }, ease: "power2.inOut" });
    });
  });
}

function init() {
  initCursor();
  initMagnetic();
  initHero();
  initMarquee();
  initStats();
  initManifesto();
  initParallax();
  initShowcase();
  initFeatures();
  initFlip();
  initJourney();
  initTestimonials();
  initCodeSection();
  initDragStrip();
  initHorizontal();
  initSVG();
  initLibraryPromo();
  initFAQ();
  initCTA();
  initNav();

  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

init();
