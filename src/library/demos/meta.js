import { stageHTML, btn } from "../helpers.js";

export const performanceDemos = {
  "transform-vs-layout": {
    title: "Transform vs Layout",
    skill: "gsap-performance",
    desc: "x/y (transform) 比 left/top (layout) 性能更好，避免 reflow。",
    code: `// ✅ 推荐 — compositor 层
gsap.to(el, { x: 200, duration: 1 });

// ❌ 避免 — 触发 layout
gsap.to(el, { left: 200, duration: 1 });`,
    html: stageHTML(`
      <div class="demo-perf-compare">
        <div class="demo-perf-col">
          <span class="demo-badge good">transform x</span>
          <div class="demo-box demo-perf-transform">✓</div>
        </div>
        <div class="demo-perf-col">
          <span class="demo-badge warn">left</span>
          <div class="demo-box demo-perf-layout">✗</div>
        </div>
      </div>${btn("同时播放")}`),
    init(container, { gsap }) {
      const t = container.querySelector(".demo-perf-transform");
      const l = container.querySelector(".demo-perf-layout");
      gsap.set(l, { position: "relative", left: 0 });
      const run = () => {
        gsap.set([t, l], { x: 0, left: 0 });
        gsap.to(t, { x: 140, duration: 1.2, ease: "power2.inOut" });
        gsap.to(l, { left: 140, duration: 1.2, ease: "power2.inOut" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf([t, l]);
    },
  },

  "stagger-efficiency": {
    title: "Stagger 效率",
    skill: "gsap-performance",
    desc: "单个 tween + stagger 比 N 个独立 tween 更高效。",
    code: `// ✅ 一个 tween
gsap.to(".item", { y: -20, stagger: 0.05 });

// ❌ N 个 tween + delay
items.forEach((el, i) =>
  gsap.to(el, { y: -20, delay: i * 0.05 })
);`,
    html: stageHTML(`
      <div class="demo-grid">${Array.from({ length: 20 }, (_, i) => `<div class="demo-box demo-stag-eff">${i + 1}</div>`).join("")}</div>
      ${btn("Stagger")}${btn("Many tweens", "demo-btn demo-btn-sec")}`),
    init(container, { gsap }) {
      const items = container.querySelectorAll(".demo-stag-eff");
      const reset = () => gsap.set(items, { y: 0 });
      container.querySelectorAll(".demo-btn")[0]?.addEventListener("click", () => {
        reset();
        gsap.to(items, { y: -30, stagger: 0.04, duration: 0.4, ease: "power2.out" });
      });
      container.querySelectorAll(".demo-btn")[1]?.addEventListener("click", () => {
        reset();
        items.forEach((el, i) => gsap.to(el, { y: -30, delay: i * 0.04, duration: 0.4, ease: "power2.out" }));
      });
      return () => gsap.killTweensOf(items);
    },
  },
};

export const metaDemos = {
  "react-usegsap": {
    title: "React — useGSAP",
    skill: "gsap-react",
    desc: "React 中推荐 @gsap/react 的 useGSAP hook，自动 cleanup + scope。",
    code: `import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

function Box() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(".item", { y: 40, autoAlpha: 0, stagger: 0.1 });
  }, { scope: ref });
  return <div ref={ref}><div className="item" /></div>;
}`,
    html: stageHTML(`
      <div class="demo-code-only">
        <p>此为模式参考 — 当前为 Vanilla 库，完整 React 示例见 <code>@gsap/react</code> 文档。</p>
        <a href="https://gsap.com/resources/React" target="_blank" rel="noopener" class="demo-link">gsap.com/resources/React →</a>
      </div>`),
    init() {
      return () => {};
    },
  },

  "frameworks-vue": {
    title: "Vue / Svelte 模式",
    skill: "gsap-frameworks",
    desc: "在 onMounted / onMount 中创建 gsap.context()，卸载时 revert。",
    code: `// Vue 3
onMounted(() => {
  ctx = gsap.context(() => {
    gsap.to(".box", { x: 100 });
  }, containerRef.value);
});
onUnmounted(() => ctx.revert());`,
    html: stageHTML(`
      <div class="demo-code-only">
        <p>框架通用模式：<strong>mount 时 context()</strong>，<strong>unmount 时 revert()</strong>。</p>
        <a href="https://gsap.com/docs/v3/GSAP/gsap.context()" target="_blank" rel="noopener" class="demo-link">gsap.context() 文档 →</a>
      </div>`),
    init() {
      return () => {};
    },
  },

  "full-showcase": {
    title: "完整落地页 Demo",
    skill: "gsap-core",
    desc: "之前做的 Motion Crafted 全页展示，含 Hero + Pin + 横向滚动 + SVG。",
    code: `// 见 showcase.html — 综合 ScrollTrigger + SplitText + DrawSVG`,
    html: stageHTML(`
      <div class="demo-showcase-link">
        <p>打开完整 Showcase 页面体验所有章节动画。</p>
        <a href="/showcase.html" class="btn btn-primary">打开 Showcase →</a>
      </div>`),
    init() {
      return () => {};
    },
  },
};
