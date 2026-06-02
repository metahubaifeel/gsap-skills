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
import { CustomEase } from "gsap/CustomEase";
import { Observer } from "gsap/Observer";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";

import { categories, allDemos, getDemoById, getDemoIndex } from "./catalog.js";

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
  CustomEase,
  Observer,
  ScrollToPlugin,
  Physics2DPlugin
);

const ctx = {
  gsap,
  ScrollTrigger,
  SplitText,
  MorphSVGPlugin,
  Flip,
  Draggable,
  InertiaPlugin,
  ScrambleTextPlugin,
  CustomEase,
  Observer,
  ScrollToPlugin,
  Physics2DPlugin,
};

let currentCleanup = null;
let currentId = null;

const els = {
  sidebar: document.getElementById("lib-sidebar"),
  navList: document.getElementById("lib-nav"),
  stage: document.getElementById("lib-stage"),
  title: document.getElementById("lib-title"),
  desc: document.getElementById("lib-desc"),
  skill: document.getElementById("lib-skill"),
  code: document.getElementById("lib-code"),
  counter: document.getElementById("lib-counter"),
  search: document.getElementById("lib-search"),
  prev: document.getElementById("lib-prev"),
  next: document.getElementById("lib-next"),
  replay: document.getElementById("lib-replay"),
};

function buildNav(filter = "") {
  const q = filter.toLowerCase();
  els.navList.innerHTML = categories
    .map((cat) => {
      const demos = cat.demos.filter(
        (d) =>
          !q ||
          d.title.toLowerCase().includes(q) ||
          d.desc.toLowerCase().includes(q) ||
          d.skill.includes(q)
      );
      if (!demos.length) return "";
      return `
        <div class="lib-cat" data-cat="${cat.id}">
          <div class="lib-cat-head">
            <span>${cat.icon}</span>
            <span>${cat.label}</span>
            <span class="lib-cat-count">${demos.length}</span>
          </div>
          <ul class="lib-cat-list">
            ${demos
              .map(
                (d) =>
                  `<li><button type="button" class="lib-nav-item${d.id === currentId ? " active" : ""}" data-id="${d.id}">${d.title}</button></li>`
              )
              .join("")}
          </ul>
        </div>`;
    })
    .join("");

  els.navList.querySelectorAll(".lib-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.dataset.id));
  });
}

function destroyCurrent() {
  currentCleanup?.();
  currentCleanup = null;
  ScrollTrigger.getAll().forEach((t) => {
    const tr = t.trigger;
    const sc = typeof t.scroller === "object" ? t.scroller : null;
    if ((tr && els.stage.contains(tr)) || (sc && els.stage.contains(sc))) t.kill();
  });
  gsap.killTweensOf(els.stage.querySelectorAll("*"));
}

function loadDemo(id) {
  const demo = getDemoById(id);
  if (!demo) return;

  destroyCurrent();
  currentId = id;

  els.title.textContent = demo.title;
  els.desc.textContent = demo.desc;
  els.skill.textContent = demo.skill;
  els.skill.href = `https://github.com/greensock/gsap-skills/tree/main/skills/${demo.skill}`;
  els.code.textContent = demo.code;

  const idx = getDemoIndex(id);
  els.counter.textContent = `${idx + 1} / ${allDemos.length}`;
  els.prev.disabled = idx <= 0;
  els.next.disabled = idx >= allDemos.length - 1;

  els.stage.innerHTML = demo.html || "";
  document.title = `${demo.title} — GSAP Library`;

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    currentCleanup = demo.init(els.stage, ctx) || null;
  });

  buildNav(els.search.value);
  document.querySelector(`.lib-nav-item[data-id="${id}"]`)?.scrollIntoView({ block: "nearest" });

  history.replaceState(null, "", `#${id}`);
}

function navigate(id) {
  if (getDemoById(id)) loadDemo(id);
}

function initUI() {
  buildNav();

  els.search?.addEventListener("input", () => buildNav(els.search.value));

  els.prev?.addEventListener("click", () => {
    const idx = getDemoIndex(currentId);
    if (idx > 0) loadDemo(allDemos[idx - 1].id);
  });

  els.next?.addEventListener("click", () => {
    const idx = getDemoIndex(currentId);
    if (idx < allDemos.length - 1) loadDemo(allDemos[idx + 1].id);
  });

  els.replay?.addEventListener("click", () => {
    if (currentId) loadDemo(currentId);
  });

  document.getElementById("lib-toggle")?.addEventListener("click", () => {
    els.sidebar.classList.toggle("collapsed");
  });

  window.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea")) return;
    const idx = getDemoIndex(currentId);
    if (e.key === "ArrowLeft" && idx > 0) loadDemo(allDemos[idx - 1].id);
    if (e.key === "ArrowRight" && idx < allDemos.length - 1) loadDemo(allDemos[idx + 1].id);
    if (e.key === "r" && !e.metaKey && !e.ctrlKey) loadDemo(currentId);
  });

  const hash = location.hash.slice(1);
  const startId = getDemoById(hash) ? hash : allDemos[0].id;
  loadDemo(startId);

  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (id && getDemoById(id) && id !== currentId) loadDemo(id);
  });
}

initUI();
