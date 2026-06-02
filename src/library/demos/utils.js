import { stageHTML, boxes, btn } from "../helpers.js";

export const utilsDemos = {
  "clamp-maprange": {
    title: "clamp & mapRange",
    skill: "gsap-utils",
    desc: "限制范围 + 映射输入区间到输出区间。",
    code: `const map = gsap.utils.mapRange(0, 300, 0, 360);
const clamp = gsap.utils.clamp(0, 360);
onMove: (x) => gsap.set(box, { rotation: clamp(map(x)) });`,
    html: stageHTML(`
      <div class="demo-map-track">
        <div class="demo-box demo-map-box">↻</div>
        <input type="range" class="demo-map-slider" min="0" max="300" value="0" />
      </div>
      <div class="demo-readout">rotation: <span id="map-val">0</span>°</div>`),
    init(container, { gsap }) {
      const box = container.querySelector(".demo-map-box");
      const slider = container.querySelector(".demo-map-slider");
      const val = container.querySelector("#map-val");
      const map = gsap.utils.mapRange(0, 300, 0, 360);
      const clamp = gsap.utils.clamp(0, 360);
      slider?.addEventListener("input", () => {
        const rot = clamp(map(Number(slider.value)));
        gsap.set(box, { rotation: rot });
        val.textContent = Math.round(rot);
      });
      return () => {};
    },
  },

  interpolate: {
    title: "interpolate",
    skill: "gsap-utils",
    desc: "在两点间按 progress 插值，支持数字和颜色。",
    code: `const lerp = gsap.utils.interpolate("#0ae448", "#6366f1");
gsap.to(obj, {
  p: 1,
  duration: 2,
  onUpdate: () => el.style.background = lerp(obj.p)
});`,
    html: stageHTML(`
      <div class="demo-interp-box"></div>
      <input type="range" class="demo-map-slider" min="0" max="100" value="0" />`),
    init(container, { gsap }) {
      const box = container.querySelector(".demo-interp-box");
      const slider = container.querySelector(".demo-map-slider");
      const lerp = gsap.utils.interpolate("#0ae448", "#6366f1");
      slider?.addEventListener("input", () => {
        box.style.background = lerp(Number(slider.value) / 100);
      });
      box.style.background = lerp(0);
      return () => {};
    },
  },

  "random-tween": {
    title: "random 随机值",
    skill: "gsap-utils",
    desc: 'tween vars 中 "random(-100,100)" 为每个 target 生成随机值。',
    code: `gsap.to(".item", {
  x: "random(-80, 80, 5)",
  backgroundColor: "random([#0ae448,#6366f1,#ec4899])",
  duration: 0.8,
  stagger: 0.05
});`,
    html: stageHTML(`<div class="demo-grid">${boxes(16, "demo-box demo-rand")}</div>${btn("Randomize")}`),
    init(container, { gsap }) {
      const items = container.querySelectorAll(".demo-rand");
      const run = () => {
        gsap.to(items, {
          x: "random(-60, 60, 5)",
          y: "random(-40, 40, 5)",
          rotation: "random(-180, 180)",
          backgroundColor: "random([#0ae448,#6366f1,#ec4899,#f59e0b])",
          duration: 0.8,
          stagger: 0.03,
          ease: "back.out(1.7)",
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(items);
    },
  },

  "snap-grid": {
    title: "snap 吸附",
    skill: "gsap-utils",
    desc: "snap 属性或 utils.snap 对齐到网格。",
    code: `gsap.to(".box", {
  x: 200,
  y: 150,
  snap: { x: 40, y: 40 },
  duration: 0.6
});`,
    html: stageHTML(`
      <div class="demo-snap-grid-bg">
        <div class="demo-box demo-snap-drag">Snap</div>
      </div>
      <p class="demo-hint">点击网格任意位置移动（40px 吸附）</p>`),
    init(container, { gsap }) {
      const bg = container.querySelector(".demo-snap-grid-bg");
      const box = container.querySelector(".demo-snap-drag");
      bg?.addEventListener("click", (e) => {
        const rect = bg.getBoundingClientRect();
        const x = e.clientX - rect.left - 24;
        const y = e.clientY - rect.top - 24;
        gsap.to(box, { x, y, snap: { x: 40, y: 40 }, duration: 0.5, ease: "power2.out" });
      });
      return () => gsap.killTweensOf(box);
    },
  },

  distribute: {
    title: "distribute",
    skill: "gsap-utils",
    desc: "按 index 分布不同 scale/opacity 等值。",
    code: `gsap.to(".item", {
  scale: gsap.utils.distribute({
    base: 0.5,
    amount: 1.5,
    from: "center",
    ease: "power1.inOut"
  }),
  duration: 0.8
});`,
    html: stageHTML(`<div class="demo-row demo-distribute-row">${boxes(11, "demo-box demo-dist")}</div>${btn("播放")}`),
    init(container, { gsap }) {
      const items = container.querySelectorAll(".demo-dist");
      const run = () => {
        gsap.set(items, { scale: 1 });
        gsap.to(items, {
          scale: gsap.utils.distribute({ base: 0.4, amount: 1.2, from: "center", ease: "power1.inOut" }),
          duration: 0.8,
          ease: "power2.inOut",
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(items);
    },
  },

  "wrap-yoyo": {
    title: "wrap & wrapYoyo",
    skill: "gsap-utils",
    desc: "循环包裹数值，wrapYoyo 在边界反弹。",
    code: `gsap.utils.wrap(0, 360, 370);      // 10
gsap.utils.wrapYoyo(0, 100, 150); // 50`,
    html: stageHTML(`
      <div class="demo-wrap-viz">
        <div class="demo-wrap-bar"><div class="demo-wrap-marker"></div></div>
        <div class="demo-btn-row">${btn("+50")}${btn("wrap")}${btn("wrapYoyo")}</div>
        <div class="demo-readout">value: <span id="wrap-val">0</span></div>
      </div>`),
    init(container, { gsap }) {
      let val = 0;
      const marker = container.querySelector(".demo-wrap-marker");
      const readout = container.querySelector("#wrap-val");
      const wrapFn = gsap.utils.wrap(0, 100);
      const wrapY = gsap.utils.wrapYoyo(0, 100);
      const update = (v) => {
        val = v;
        readout.textContent = val.toFixed(0);
        gsap.to(marker, { x: `${val}%`, xPercent: -50, duration: 0.3 });
      };
      const btns = container.querySelectorAll(".demo-btn");
      btns[0]?.addEventListener("click", () => update(val + 50));
      btns[1]?.addEventListener("click", () => update(wrapFn(val)));
      btns[2]?.addEventListener("click", () => update(wrapY(val)));
      update(0);
      return () => gsap.killTweensOf(marker);
    },
  },

  quickto: {
    title: "gsap.quickTo()",
    skill: "gsap-performance",
    desc: "高频更新属性时复用 tween，避免每帧创建新动画。",
    code: `const xTo = gsap.quickTo(".dot", "x", { duration: 0.4 });
const yTo = gsap.quickTo(".dot", "y", { duration: 0.4 });
onMove: (e) => { xTo(e.clientX); yTo(e.clientY); }`,
    html: stageHTML(`
      <div class="demo-quickto-zone">
        <div class="demo-quickto-dot"></div>
        <p>移动鼠标</p>
      </div>`),
    init(container, { gsap }) {
      const zone = container.querySelector(".demo-quickto-zone");
      const dot = container.querySelector(".demo-quickto-dot");
      const xTo = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3" });
      const yTo = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3" });
      const onMove = (e) => {
        const rect = zone.getBoundingClientRect();
        xTo(e.clientX - rect.left - 8);
        yTo(e.clientY - rect.top - 8);
      };
      zone.addEventListener("mousemove", onMove);
      return () => zone.removeEventListener("mousemove", onMove);
    },
  },

  pipe: {
    title: "pipe 函数组合",
    skill: "gsap-utils",
    desc: "pipe(f1,f2,f3)(value) 链式变换数值。",
    code: `const fn = gsap.utils.pipe(
  (v) => gsap.utils.normalize(0, 100, v),
  (v) => gsap.utils.snap(0.1, v),
  (v) => gsap.utils.mapRange(0, 1, 0, 360, v)
);`,
    html: stageHTML(`
      <input type="range" class="demo-map-slider" min="0" max="100" value="50" />
      <div class="demo-readout">output: <span id="pipe-val">—</span>°</div>
      <div class="demo-box demo-pipe-box">↻</div>`),
    init(container, { gsap }) {
      const slider = container.querySelector(".demo-map-slider");
      const val = container.querySelector("#pipe-val");
      const box = container.querySelector(".demo-pipe-box");
      const fn = gsap.utils.pipe(
        (v) => gsap.utils.normalize(0, 100, v),
        (v) => gsap.utils.snap(0.05, v),
        (v) => gsap.utils.mapRange(0, 1, 0, 360, v)
      );
      slider?.addEventListener("input", () => {
        const out = fn(Number(slider.value));
        val.textContent = out.toFixed(0);
        gsap.set(box, { rotation: out });
      });
      slider.dispatchEvent(new Event("input"));
      return () => {};
    },
  },

  shuffle: {
    title: "shuffle & normalize",
    skill: "gsap-utils",
    desc: "shuffle 随机排列数组，normalize 归一化到 0-1。",
    code: `const order = gsap.utils.shuffle([1,2,3,4,5,6]);
gsap.utils.normalize(0, 100, 50); // 0.5`,
    html: stageHTML(`<div class="demo-row demo-shuffle-row">${boxes(6, "demo-box demo-shuf")}</div>${btn("Shuffle")}`),
    init(container, { gsap }) {
      const row = container.querySelector(".demo-shuffle-row");
      const run = () => {
        const items = [...row.children];
        const order = gsap.utils.shuffle(items);
        order.forEach((el) => row.appendChild(el));
        gsap.from(order, { scale: 0, autoAlpha: 0, stagger: 0.06, duration: 0.4, ease: "back.out(2)" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      return () => gsap.killTweensOf(row.children);
    },
  },
};
