import { stageHTML, btn } from "../helpers.js";

export const pluginDemos = {
  "split-chars": {
    title: "SplitText — Chars",
    skill: "gsap-plugins",
    desc: "按字符拆分文字，逐字 stagger 动画。",
    code: `const split = SplitText.create(".heading", { type: "chars" });
gsap.from(split.chars, {
  y: 40, autoAlpha: 0, stagger: 0.03, duration: 0.4
});`,
    html: stageHTML(`<h3 class="demo-split-heading">ANIMATE</h3>${btn("重播")}`),
    init(container, { gsap, SplitText }) {
      let split;
      const run = () => {
        split?.revert();
        split = SplitText.create(container.querySelector(".demo-split-heading"), { type: "chars" });
        gsap.from(split.chars, { y: 50, autoAlpha: 0, rotationX: -90, stagger: 0.04, duration: 0.5, ease: "back.out(1.7)" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => split?.revert();
    },
  },

  "split-words": {
    title: "SplitText — Words",
    skill: "gsap-plugins",
    desc: "按词拆分，适合标题行级动画。",
    code: `const split = SplitText.create(".text", { type: "words" });
gsap.from(split.words, { y: 30, autoAlpha: 0, stagger: 0.08 });`,
    html: stageHTML(`<p class="demo-split-words">Motion is the soul of interface</p>${btn("重播")}`),
    init(container, { gsap, SplitText }) {
      let split;
      const run = () => {
        split?.revert();
        split = SplitText.create(container.querySelector(".demo-split-words"), { type: "words" });
        gsap.from(split.words, { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => split?.revert();
    },
  },

  "split-mask": {
    title: "SplitText — Mask",
    skill: "gsap-plugins",
    desc: "mask 包裹每行/词/字，实现 reveal 遮罩效果。",
    code: `SplitText.create(".text", {
  type: "lines",
  mask: "lines",
  autoSplit: true,
  onSplit(self) {
    return gsap.from(self.lines, { y: "100%", stagger: 0.08, duration: 0.6 });
  }
});`,
    html: stageHTML(`<p class="demo-split-mask">Reveal each line<br/>with overflow clip</p>${btn("重播")}`),
    init(container, { gsap, SplitText }) {
      let split;
      const run = () => {
        split?.revert();
        split = SplitText.create(container.querySelector(".demo-split-mask"), {
          type: "lines",
          mask: "lines",
        });
        gsap.from(split.lines, { y: "100%", stagger: 0.12, duration: 0.7, ease: "power4.out" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => split?.revert();
    },
  },

  "draw-svg": {
    title: "DrawSVG",
    skill: "gsap-plugins",
    desc: "动画 SVG stroke 的可见区段，实现描边绘制。",
    code: `gsap.from("#path", {
  drawSVG: "0%",
  duration: 2,
  ease: "power2.inOut"
});`,
    html: stageHTML(`
      <svg class="demo-svg" viewBox="0 0 300 120">
        <path class="demo-draw-path" d="M10 60 Q80 10, 150 60 T290 60" stroke="#0ae448" stroke-width="4" fill="none"/>
      </svg>${btn("重播")}`),
    init(container, { gsap }) {
      const path = container.querySelector(".demo-draw-path");
      const run = () => {
        gsap.set(path, { drawSVG: "0%" });
        gsap.to(path, { drawSVG: "100%", duration: 2, ease: "power2.inOut" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(path);
    },
  },

  "morph-svg": {
    title: "MorphSVG",
    skill: "gsap-plugins",
    desc: "路径 morph 变形，点数不必相同。",
    code: `gsap.to("#shape", {
  duration: 1.2,
  morphSVG: "#target",
  ease: "power2.inOut"
});`,
    html: stageHTML(`
      <svg class="demo-svg" viewBox="0 0 200 200">
        <path id="demo-morph" d="M100 20 L180 100 L100 180 L20 100 Z" fill="#0ae448"/>
        <path id="demo-morph-target" d="M100 10 L190 70 L160 190 L40 190 L10 70 Z" fill="none" visibility="hidden"/>
      </svg>
      ${btn("Morph")}${btn("还原", "demo-btn demo-btn-sec")}`),
    init(container, { gsap, MorphSVGPlugin }) {
      const shape = container.querySelector("#demo-morph");
      const target = container.querySelector("#demo-morph-target");
      const btns = container.querySelectorAll(".demo-btn");
      btns[0]?.addEventListener("click", () =>
        gsap.to(shape, { duration: 1.2, morphSVG: target, ease: "power2.inOut" })
      );
      btns[1]?.addEventListener("click", () =>
        gsap.to(shape, { duration: 1.2, morphSVG: "M100 20 L180 100 L100 180 L20 100 Z", ease: "power2.inOut" })
      );
      return () => gsap.killTweensOf(shape);
    },
  },

  "motion-path": {
    title: "MotionPath",
    skill: "gsap-plugins",
    desc: "沿 SVG 路径移动元素，可选 autoRotate。",
    code: `gsap.to(".dot", {
  duration: 3,
  repeat: -1,
  ease: "none",
  motionPath: {
    path: "#curve",
    align: "#curve",
    autoRotate: true
  }
});`,
    html: stageHTML(`
      <svg class="demo-svg" viewBox="0 0 320 160">
        <path id="demo-mpath" d="M20 80 Q160 10, 300 80" stroke="#333" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
        <circle class="demo-mpath-dot" r="10" fill="#0ae448"/>
      </svg>${btn("重播")}`),
    init(container, { gsap }) {
      const dot = container.querySelector(".demo-mpath-dot");
      let tween;
      const run = () => {
        tween?.kill();
        gsap.set(dot, { x: 0, y: 0 });
        tween = gsap.to(dot, {
          duration: 3,
          repeat: -1,
          ease: "none",
          motionPath: { path: "#demo-mpath", align: "#demo-mpath", alignOrigin: [0.5, 0.5], autoRotate: true },
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => tween?.kill();
    },
  },

  flip: {
    title: "Flip",
    skill: "gsap-plugins",
    desc: "FLIP 技术：getState → DOM 变更 → Flip.from 动画过渡。",
    code: `const state = Flip.getState(".item");
// reorder DOM...
Flip.from(state, { duration: 0.6, ease: "power2.inOut" });`,
    html: stageHTML(`
      <div class="demo-flip-grid">
        ${["A", "B", "C", "D", "E", "F"].map((l) => `<div class="demo-box demo-flip-item">${l}</div>`).join("")}
      </div>${btn("Shuffle")}`),
    init(container, { gsap, Flip }) {
      const grid = container.querySelector(".demo-flip-grid");
      container.querySelector(".demo-btn")?.addEventListener("click", () => {
        const state = Flip.getState(".demo-flip-item", { scope: container });
        const items = [...grid.children];
        for (let i = items.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          grid.appendChild(items[j]);
          items.splice(j, 1);
        }
        Flip.from(state, { duration: 0.7, ease: "power2.inOut", stagger: 0.05, absolute: true });
      });
      return () => {};
    },
  },

  draggable: {
    title: "Draggable + Inertia",
    skill: "gsap-plugins",
    desc: "拖拽元素，释放后带惯性滑动。",
    code: `Draggable.create(".box", {
  type: "x,y",
  bounds: ".container",
  inertia: true,
  edgeResistance: 0.65
});`,
    html: stageHTML(`
      <div class="demo-drag-bounds">
        <div class="demo-box demo-drag-box">Drag me</div>
      </div>
      <p class="demo-hint">拖拽并松手感受惯性</p>`),
    init(container, { gsap, Draggable, InertiaPlugin }) {
      const instances = Draggable.create(container.querySelector(".demo-drag-box"), {
        type: "x,y",
        bounds: container.querySelector(".demo-drag-bounds"),
        inertia: true,
        edgeResistance: 0.65,
      });
      return () => instances.forEach((d) => d.kill());
    },
  },

  "scramble-text": {
    title: "ScrambleText",
    skill: "gsap-plugins",
    desc: "文字 scramble 解码效果。",
    code: `gsap.to(".text", {
  duration: 1.2,
  scrambleText: {
    text: "Hello GSAP",
    chars: "01",
    revealDelay: 0.3
  }
});`,
    html: stageHTML(`<div class="demo-scramble">Loading...</div>${btn("Decode")}`),
    init(container, { gsap, ScrambleTextPlugin }) {
      const el = container.querySelector(".demo-scramble");
      const run = () => {
        gsap.to(el, {
          duration: 1.5,
          scrambleText: { text: "Hello GSAP", chars: "upperCase", revealDelay: 0.4, speed: 0.4 },
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(el);
    },
  },

  "custom-ease": {
    title: "CustomEase",
    skill: "gsap-plugins",
    desc: "自定义贝塞尔 或 SVG 路径缓动曲线。",
    code: `const hop = CustomEase.create("hop",
  "M0,0 C0.3,0 0.4,1 0.7,1 1,1 1,0 1,0"
);
gsap.to(".ball", { x: 200, duration: 1.2, ease: hop });`,
    html: stageHTML(`
      <div class="demo-ease-compare">
        <div class="demo-ease-row"><span>power2.out</span><div class="demo-ease-track"><div class="demo-ce-ball ce1"></div></div></div>
        <div class="demo-ease-row"><span>CustomEase hop</span><div class="demo-ease-track"><div class="demo-ce-ball ce2"></div></div></div>
      </div>${btn("对比")}`),
    init(container, { gsap, CustomEase }) {
      const hop = CustomEase.create("hop", "M0,0 C0,0 0.056,0.442 0.175,0.442 0.294,0.442 0.332,0 0.332,0 0.332,0 0.414,1 0.671,1 0.991,1 1,0 1,0");
      const run = () => {
        container.querySelectorAll(".demo-ce-ball").forEach((ball) => {
          gsap.set(ball, { x: 0 });
          gsap.to(ball, {
            x: () => ball.parentElement.offsetWidth - 20,
            duration: 1.4,
            ease: ball.classList.contains("ce2") ? hop : "power2.out",
          });
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(container.querySelectorAll(".demo-ce-ball"));
    },
  },

  observer: {
    title: "Observer",
    skill: "gsap-plugins",
    desc: "统一处理 swipe / wheel / pointer 方向输入。",
    code: `Observer.create({
  target: window,
  onUp: () => gsap.to(box, { y: "-=50" }),
  onDown: () => gsap.to(box, { y: "+=50" }),
  tolerance: 30
});`,
    html: stageHTML(`
      <div class="demo-observer-zone">
        <div class="demo-box demo-obs-box">↑ ↓</div>
        <p>在此区域滑动 / 滚轮</p>
      </div>`),
    init(container, { gsap, Observer }) {
      const box = container.querySelector(".demo-obs-box");
      const obs = Observer.create({
        target: container.querySelector(".demo-observer-zone"),
        type: "wheel,touch,pointer",
        onUp: () => gsap.to(box, { y: "-=40", duration: 0.3, ease: "power2.out" }),
        onDown: () => gsap.to(box, { y: "+=40", duration: 0.3, ease: "power2.out" }),
        onLeft: () => gsap.to(box, { x: "-=40", duration: 0.3, ease: "power2.out" }),
        onRight: () => gsap.to(box, { x: "+=40", duration: 0.3, ease: "power2.out" }),
        tolerance: 20,
      });
      return () => obs.kill();
    },
  },

  "scroll-to": {
    title: "ScrollToPlugin",
    skill: "gsap-plugins",
    desc: "平滑滚动到指定位置或元素。",
    code: `gsap.to(window, {
  duration: 1,
  scrollTo: { y: "#section", offsetY: 50 }
});`,
    html: stageHTML(`
      <div class="demo-scrollto-stage" id="st-stage">
        <div class="demo-scrollto-a">Section A</div>
        <div class="demo-scrollto-b">Section B</div>
        <div class="demo-scrollto-c">Section C</div>
      </div>
      <div class="demo-btn-row">${btn("→ B")}${btn("→ C")}${btn("↑ Top")}</div>`),
    init(container, { gsap, ScrollToPlugin }) {
      const stage = container.querySelector("#st-stage");
      const btns = container.querySelectorAll(".demo-btn");
      btns[0]?.addEventListener("click", () =>
        gsap.to(stage, { duration: 0.8, scrollTo: { y: ".demo-scrollto-b", offsetY: 8 }, ease: "power2.inOut" })
      );
      btns[1]?.addEventListener("click", () =>
        gsap.to(stage, { duration: 0.8, scrollTo: { y: ".demo-scrollto-c", offsetY: 8 }, ease: "power2.inOut" })
      );
      btns[2]?.addEventListener("click", () =>
        gsap.to(stage, { duration: 0.8, scrollTo: { y: 0 }, ease: "power2.inOut" })
      );
      return () => gsap.killTweensOf(stage);
    },
  },

  physics2d: {
    title: "Physics2D",
    skill: "gsap-plugins",
    desc: "2D 物理抛物线动画。",
    code: `gsap.to(".ball", {
  duration: 2,
  physics2D: {
    velocity: 300,
    angle: 60,
    gravity: 400
  }
});`,
    html: stageHTML(`
      <div class="demo-physics-floor">
        <div class="demo-box demo-physics-ball">●</div>
      </div>${btn("Launch")}`),
    init(container, { gsap, Physics2DPlugin }) {
      const ball = container.querySelector(".demo-physics-ball");
      const run = () => {
        gsap.set(ball, { x: 0, y: 0 });
        gsap.to(ball, {
          duration: 2.5,
          physics2D: { velocity: 350, angle: 55, gravity: 500 },
          ease: "none",
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      return () => gsap.killTweensOf(ball);
    },
  },
};
