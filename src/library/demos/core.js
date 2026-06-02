import { stageHTML, boxes, btn } from "../helpers.js";

export const coreDemos = {
  "gsap-to": {
    title: "gsap.to()",
    skill: "gsap-core",
    desc: "从当前状态动画到目标值。最基础的补间方式。",
    code: `gsap.to(".box", {
  x: 120,
  rotation: 360,
  duration: 1.2,
  ease: "power2.inOut"
});`,
    html: stageHTML(`<div class="demo-row">${boxes(3)}</div>${btn("播放")}`),
    init(container, { gsap }) {
      const run = () => {
        gsap.set(container.querySelectorAll(".demo-box"), { x: 0, rotation: 0 });
        gsap.to(container.querySelectorAll(".demo-box"), {
          x: 120,
          rotation: 360,
          duration: 1.2,
          ease: "power2.inOut",
          stagger: 0.1,
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(container.querySelectorAll(".demo-box"));
    },
  },

  "gsap-from": {
    title: "gsap.from()",
    skill: "gsap-core",
    desc: "从指定初始状态动画到元素当前样式。适合入场动画。",
    code: `gsap.from(".box", {
  y: 80,
  autoAlpha: 0,
  scale: 0.5,
  duration: 0.8,
  ease: "back.out(1.7)"
});`,
    html: stageHTML(`<div class="demo-row">${boxes(4)}</div>${btn("重播")}`),
    init(container, { gsap }) {
      const targets = container.querySelectorAll(".demo-box");
      const run = () => {
        gsap.set(targets, { clearProps: "all" });
        gsap.from(targets, {
          y: 80,
          autoAlpha: 0,
          scale: 0.5,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.08,
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(targets);
    },
  },

  "gsap-fromTo": {
    title: "gsap.fromTo()",
    skill: "gsap-core",
    desc: "显式指定起始和结束状态，不依赖当前 DOM 值。",
    code: `gsap.fromTo(".box",
  { x: -100, backgroundColor: "#6366f1" },
  { x: 100, backgroundColor: "#0ae448", duration: 1 }
);`,
    html: stageHTML(`<div class="demo-single demo-box demo-box-lg">A</div>${btn("播放")}`),
    init(container, { gsap }) {
      const el = container.querySelector(".demo-box");
      const run = () => {
        gsap.fromTo(
          el,
          { x: -100, backgroundColor: "#6366f1" },
          { x: 100, backgroundColor: "#0ae448", duration: 1, ease: "power2.inOut" }
        );
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(el);
    },
  },

  "auto-alpha": {
    title: "autoAlpha",
    skill: "gsap-core",
    desc: "比 opacity 更好：为 0 时自动 visibility:hidden，避免阻挡点击。",
    code: `gsap.to(".box", {
  autoAlpha: 0,
  duration: 0.6,
  onComplete: () => gsap.to(".box", { autoAlpha: 1, duration: 0.6 })
});`,
    html: stageHTML(
      `<div class="demo-row"><div class="demo-box">可见</div><div class="demo-box demo-target">淡出</div></div>${btn("切换")}`
    ),
    init(container, { gsap }) {
      const el = container.querySelector(".demo-target");
      let visible = true;
      const toggle = () => {
        visible = !visible;
        gsap.to(el, { autoAlpha: visible ? 1 : 0, duration: 0.5 });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", toggle);
      return () => gsap.killTweensOf(el);
    },
  },

  "stagger-basic": {
    title: "Stagger 基础",
    skill: "gsap-core",
    desc: "数字 stagger：每个元素延迟固定秒数。",
    code: `gsap.from(".item", {
  y: 40,
  autoAlpha: 0,
  stagger: 0.12,
  duration: 0.5
});`,
    html: stageHTML(`<div class="demo-grid">${boxes(9, "demo-box demo-item")}</div>${btn("重播")}`),
    init(container, { gsap }) {
      const items = container.querySelectorAll(".demo-item");
      const run = () => {
        gsap.set(items, { clearProps: "all" });
        gsap.from(items, { y: 40, autoAlpha: 0, stagger: 0.12, duration: 0.5, ease: "power2.out" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(items);
    },
  },

  "stagger-advanced": {
    title: "Stagger 高级",
    skill: "gsap-core",
    desc: "对象语法：from center、random、edges 等分布方式。",
    code: `gsap.from(".item", {
  scale: 0,
  autoAlpha: 0,
  stagger: { amount: 0.6, from: "center" },
  duration: 0.4,
  ease: "back.out(2)"
});`,
    html: stageHTML(
      `<div class="demo-stagger-modes">
        ${btn("from: center", "demo-btn demo-mode active")}
        ${btn("from: random", "demo-btn demo-mode")}
        ${btn("from: edges", "demo-btn demo-mode")}
      </div>
      <div class="demo-grid">${boxes(16, "demo-box demo-item")}</div>`
    ),
    init(container, { gsap }) {
      const items = container.querySelectorAll(".demo-item");
      const modes = container.querySelectorAll(".demo-mode");
      let mode = "center";
      const run = () => {
        gsap.set(items, { clearProps: "all" });
        gsap.from(items, {
          scale: 0,
          autoAlpha: 0,
          stagger: { amount: 0.6, from: mode },
          duration: 0.4,
          ease: "back.out(2)",
        });
      };
      modes.forEach((m) => {
        m.addEventListener("click", () => {
          modes.forEach((x) => x.classList.remove("active"));
          m.classList.add("active");
          mode = m.textContent.includes("random") ? "random" : m.textContent.includes("edges") ? "edges" : "center";
          run();
        });
      });
      run();
      return () => gsap.killTweensOf(items);
    },
  },

  "eases-gallery": {
    title: "Easing 缓动库",
    skill: "gsap-core",
    desc: "内置 power、back、elastic、expo 等缓动曲线对比。",
    code: `const eases = ["power1.out", "power4.out", "back.out(1.7)", "elastic.out(1,0.3)"];
gsap.to(".ball", { x: 200, duration: 1.2, ease: eases[i] });`,
    html: stageHTML(`
      <div class="demo-ease-list">
        ${["power1.out", "power4.out", "back.out(1.7)", "elastic.out(1,0.3)", "bounce.out", "circ.inOut"]
          .map(
            (e) =>
              `<div class="demo-ease-row"><span class="demo-ease-label">${e}</span><div class="demo-ease-track"><div class="demo-ball" data-ease="${e}"></div></div></div>`
          )
          .join("")}
      </div>${btn("全部重播")}`),
    init(container, { gsap }) {
      const run = () => {
        container.querySelectorAll(".demo-ball").forEach((ball) => {
          gsap.set(ball, { x: 0 });
          gsap.to(ball, {
            x: () => ball.parentElement.offsetWidth - 24,
            duration: 1.4,
            ease: ball.dataset.ease,
            delay: 0.05,
          });
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(container.querySelectorAll(".demo-ball"));
    },
  },

  "repeat-yoyo": {
    title: "Repeat & Yoyo",
    skill: "gsap-core",
    desc: "repeat 重复次数，yoyo 往返交替。",
    code: `gsap.to(".box", {
  x: 100,
  repeat: -1,
  yoyo: true,
  duration: 0.8,
  ease: "power1.inOut"
});`,
    html: stageHTML(`<div class="demo-single demo-box demo-box-lg">↔</div>${btn("暂停/播放")}`),
    init(container, { gsap }) {
      const el = container.querySelector(".demo-box");
      const tween = gsap.to(el, {
        x: 100,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "power1.inOut",
      });
      container.querySelector(".demo-btn")?.addEventListener("click", () => {
        tween.paused(!tween.paused());
      });
      return () => tween.kill();
    },
  },

  "function-values": {
    title: "函数式属性值",
    skill: "gsap-core",
    desc: "vars 值可以是函数，按 index 为每个 target 计算不同值。",
    code: `gsap.to(".item", {
  x: (i) => i * 40,
  rotation: (i) => i * 15,
  stagger: 0.05,
  duration: 0.8
});`,
    html: stageHTML(`<div class="demo-row">${boxes(6, "demo-box demo-item")}</div>${btn("播放")}`),
    init(container, { gsap }) {
      const items = container.querySelectorAll(".demo-item");
      const run = () => {
        gsap.set(items, { x: 0, rotation: 0 });
        gsap.to(items, {
          x: (i) => i * 40,
          rotation: (i) => i * 15,
          stagger: 0.05,
          duration: 0.8,
          ease: "power2.out",
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(items);
    },
  },

  "relative-values": {
    title: "相对值 += / -=",
    skill: "gsap-core",
    desc: "相对当前值增减，适合连续交互式动画。",
    code: `gsap.to(".box", { x: "+=80", rotation: "-=45", duration: 0.5 });`,
    html: stageHTML(
      `<div class="demo-single demo-box demo-box-lg demo-relative">+</div>
       <div class="demo-btn-row">${btn("+X")}${btn("+旋转")}${btn("重置")}</div>`
    ),
    init(container, { gsap }) {
      const el = container.querySelector(".demo-relative");
      const reset = () => gsap.set(el, { x: 0, rotation: 0 });
      const btns = container.querySelectorAll(".demo-btn");
      btns[0]?.addEventListener("click", () => gsap.to(el, { x: "+=80", duration: 0.4, ease: "power2.out" }));
      btns[1]?.addEventListener("click", () => gsap.to(el, { rotation: "-=45", duration: 0.4, ease: "power2.out" }));
      btns[2]?.addEventListener("click", reset);
      return () => gsap.killTweensOf(el);
    },
  },

  "gsap-set": {
    title: "gsap.set()",
    skill: "gsap-core",
    desc: "立即应用属性（duration 0），无过渡。",
    code: `gsap.set(".box", { x: 100, rotation: 45, backgroundColor: "#0ae448" });`,
    html: stageHTML(
      `<div class="demo-single demo-box demo-box-lg" id="set-target">0</div>
       <div class="demo-btn-row">${btn("位置 A")}${btn("位置 B")}${btn("位置 C")}</div>`
    ),
    init(container, { gsap }) {
      const el = container.querySelector("#set-target");
      const presets = [
        { x: 0, rotation: 0, backgroundColor: "#6366f1" },
        { x: 80, rotation: 90, backgroundColor: "#0ae448" },
        { x: -60, rotation: -45, backgroundColor: "#ec4899" },
      ];
      container.querySelectorAll(".demo-btn").forEach((b, i) => {
        b.addEventListener("click", () => gsap.set(el, presets[i]));
      });
      gsap.set(el, presets[0]);
      return () => {};
    },
  },

  "css-variables": {
    title: "CSS 变量动画",
    skill: "gsap-core",
    desc: "动画自定义 CSS 属性，驱动复杂视觉效果。",
    code: `gsap.to(".circle", {
  "--hue": 280,
  "--size": 120,
  duration: 2,
  ease: "power2.inOut"
});`,
    html: stageHTML(`<div class="demo-css-var-circle"></div>${btn("切换")}`),
    init(container, { gsap }) {
      const el = container.querySelector(".demo-css-var-circle");
      let state = 0;
      const animate = () => {
        state = 1 - state;
        gsap.to(el, {
          "--hue": state ? 280 : 140,
          "--size": state ? 120 : 80,
          duration: 1.2,
          ease: "power2.inOut",
        });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", animate);
      animate();
      return () => gsap.killTweensOf(el);
    },
  },

  "match-media": {
    title: "gsap.matchMedia()",
    skill: "gsap-core",
    desc: "响应式断点 + prefers-reduced-motion 自动 revert。",
    code: `mm.add({
  isDesktop: "(min-width: 768px)",
  reduceMotion: "(prefers-reduced-motion: reduce)"
}, (ctx) => {
  const { isDesktop, reduceMotion } = ctx.conditions;
  gsap.to(".box", {
    rotation: isDesktop ? 360 : 180,
    duration: reduceMotion ? 0 : 2
  });
});`,
    html: stageHTML(`
      <div class="demo-match-info">
        <span class="demo-badge" id="mm-desktop">—</span>
        <span class="demo-badge" id="mm-motion">—</span>
      </div>
      <div class="demo-single demo-box demo-box-lg demo-mm-box">◎</div>
      <p class="demo-hint">调整窗口宽度或系统「减少动态效果」查看变化</p>`),
    init(container, { gsap }) {
      const el = container.querySelector(".demo-mm-box");
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { isDesktop, reduceMotion } = ctx.conditions;
          container.querySelector("#mm-desktop").textContent = isDesktop ? "Desktop" : "Mobile";
          container.querySelector("#mm-motion").textContent = reduceMotion ? "Reduced Motion" : "Full Motion";
          gsap.to(el, {
            rotation: isDesktop ? 360 : 180,
            scale: isDesktop ? 1.2 : 0.9,
            duration: reduceMotion ? 0 : 1.5,
            ease: "power2.inOut",
            repeat: reduceMotion ? 0 : -1,
            yoyo: !reduceMotion,
          });
        }
      );
      return () => mm.revert();
    },
  },
};
