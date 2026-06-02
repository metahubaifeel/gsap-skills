import { stageHTML, boxes, btn } from "../helpers.js";

export const timelineDemos = {
  "timeline-sequence": {
    title: "Timeline 顺序编排",
    skill: "gsap-timeline",
    desc: "用 timeline 串联多个补间，替代 delay 链式调用。",
    code: `const tl = gsap.timeline();
tl.to(".a", { x: 80, duration: 0.5 })
  .to(".b", { y: 60, duration: 0.5 })
  .to(".c", { rotation: 360, duration: 0.6 });`,
    html: stageHTML(`
      <div class="demo-row">
        <div class="demo-box demo-a">A</div>
        <div class="demo-box demo-b">B</div>
        <div class="demo-box demo-c">C</div>
      </div>${btn("重播")}`),
    init(container, { gsap }) {
      const [a, b, c] = ["demo-a", "demo-b", "demo-c"].map((c) => container.querySelector(`.${c}`));
      const run = () => {
        gsap.set([a, b, c], { clearProps: "all" });
        const tl = gsap.timeline();
        tl.to(a, { x: 80, duration: 0.5, ease: "power2.out" })
          .to(b, { y: 60, duration: 0.5, ease: "power2.out" })
          .to(c, { rotation: 360, duration: 0.6, ease: "back.out(1.7)" });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf([a, b, c]);
    },
  },

  "position-parameter": {
    title: "Position 参数",
    skill: "gsap-timeline",
    desc: "< 与上一个同时开始，> 在上一个结束后，+=/-= 相对偏移。",
    code: `tl.to(".a", { x: 60 }, 0)
  .to(".b", { x: 60 }, "<")      // 与 a 同时
  .to(".c", { x: 60 }, "+=0.2")  // 0.2s 后
  .to(".d", { x: 60 }, "<0.3");  // b 开始后 0.3s`,
    html: stageHTML(`
      <div class="demo-timeline-viz">
        <div class="demo-row">${["A", "B", "C", "D"].map((l) => `<div class="demo-box demo-pos demo-${l.toLowerCase()}">${l}</div>`).join("")}</div>
        <div class="demo-time-ruler"></div>
      </div>${btn("重播")}`),
    init(container, { gsap }) {
      const els = container.querySelectorAll(".demo-pos");
      const run = () => {
        gsap.set(els, { x: 0 });
        const tl = gsap.timeline({ defaults: { duration: 0.6, ease: "power2.out" } });
        tl.to(els[0], { x: 70 }, 0)
          .to(els[1], { x: 70 }, "<")
          .to(els[2], { x: 70 }, "+=0.2")
          .to(els[3], { x: 70 }, "<0.3");
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(els);
    },
  },

  "timeline-labels": {
    title: "Timeline Labels",
    skill: "gsap-timeline",
    desc: "addLabel 标记时间点，可读性更好的编排。",
    code: `tl.addLabel("intro")
  .to(".a", { scale: 1.2 }, "intro")
  .addLabel("move", "+=0.3")
  .to(".a", { x: 100 }, "move")
  .to(".b", { x: 100 }, "move");`,
    html: stageHTML(`
      <div class="demo-row"><div class="demo-box demo-lbl-a">A</div><div class="demo-box demo-lbl-b">B</div></div>
      <div class="demo-label-bar"><span>intro</span><span>move</span></div>
      ${btn("重播")}${btn("从 move 播放", "demo-btn demo-btn-sec")}`),
    init(container, { gsap }) {
      const a = container.querySelector(".demo-lbl-a");
      const b = container.querySelector(".demo-lbl-b");
      let tl;
      const build = () => {
        gsap.set([a, b], { clearProps: "all" });
        tl = gsap.timeline();
        tl.addLabel("intro")
          .to(a, { scale: 1.3, duration: 0.4, ease: "back.out(2)" }, "intro")
          .addLabel("move", "+=0.3")
          .to(a, { x: 90, duration: 0.5 }, "move")
          .to(b, { x: 90, duration: 0.5 }, "move");
      };
      container.querySelectorAll(".demo-btn")[0]?.addEventListener("click", () => {
        build();
        tl.restart();
      });
      container.querySelectorAll(".demo-btn")[1]?.addEventListener("click", () => {
        if (tl) tl.play("move");
      });
      build();
      return () => tl?.kill();
    },
  },

  "timeline-defaults": {
    title: "Timeline Defaults",
    skill: "gsap-timeline",
    desc: "constructor 传入 defaults，子补间自动继承 duration/ease。",
    code: `const tl = gsap.timeline({
  defaults: { duration: 0.5, ease: "power2.out" }
});
tl.to(".a", { x: 60 }).to(".b", { y: 40 }).to(".c", { rotation: 180 });`,
    html: stageHTML(`<div class="demo-row">${boxes(5)}</div>${btn("重播")}`),
    init(container, { gsap }) {
      const items = container.querySelectorAll(".demo-box");
      const run = () => {
        gsap.set(items, { clearProps: "all" });
        gsap
          .timeline({ defaults: { duration: 0.5, ease: "power2.out" } })
          .to(items[0], { x: 50 })
          .to(items[1], { y: 40 })
          .to(items[2], { rotation: 180 })
          .to(items[3], { scale: 1.3 })
          .to(items[4], { x: -50 });
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf(items);
    },
  },

  "nested-timeline": {
    title: "嵌套 Timeline",
    skill: "gsap-timeline",
    desc: "子 timeline 嵌入 master timeline，模块化复杂动画。",
    code: `const intro = gsap.timeline();
intro.to(".a", { x: 60 }).to(".b", { y: 40 });
const master = gsap.timeline();
master.add(intro, 0).to(".c", { scale: 0 }, "+=0.2");`,
    html: stageHTML(`
      <div class="demo-nested">
        <div class="demo-nested-group"><span>intro</span>${boxes(2, "demo-box demo-n-a")}</div>
        <div class="demo-nested-group"><span>master</span><div class="demo-box demo-n-c">C</div></div>
      </div>${btn("重播")}`),
    init(container, { gsap }) {
      const [a, b] = container.querySelectorAll(".demo-n-a");
      const c = container.querySelector(".demo-n-c");
      const run = () => {
        gsap.set([a, b, c], { clearProps: "all" });
        const intro = gsap.timeline();
        intro.to(a, { x: 50, duration: 0.4 }).to(b, { y: 40, duration: 0.4 }, "<0.1");
        const master = gsap.timeline();
        master.add(intro, 0).to(c, { scale: 1.5, rotation: 180, duration: 0.5 }, "+=0.2");
      };
      container.querySelector(".demo-btn")?.addEventListener("click", run);
      run();
      return () => gsap.killTweensOf([a, b, c]);
    },
  },

  "timeline-controls": {
    title: "Timeline 播放控制",
    skill: "gsap-timeline",
    desc: "pause / play / reverse / restart / progress / time。",
    code: `tl.pause();
tl.play();
tl.reverse();
tl.restart();
tl.progress(0.5);
tl.time(1.2);`,
    html: stageHTML(`
      <div class="demo-progress-wrap">
        <div class="demo-box demo-ctrl-box">▶</div>
        <input type="range" class="demo-scrubber" min="0" max="100" value="0" />
      </div>
      <div class="demo-btn-row">
        ${btn("▶")}${btn("⏸")}${btn("◀")}${btn("↺")}
      </div>`),
    init(container, { gsap }) {
      const box = container.querySelector(".demo-ctrl-box");
      const scrubber = container.querySelector(".demo-scrubber");
      gsap.set(box, { x: 0 });
      const tl = gsap.timeline({ repeat: -1, yoyo: true, paused: true });
      tl.to(box, { x: 200, rotation: 360, duration: 2, ease: "none" });
      tl.play();

      scrubber?.addEventListener("input", () => {
        tl.progress(scrubber.value / 100);
      });
      tl.eventCallback("onUpdate", () => {
        scrubber.value = Math.round(tl.progress() * 100);
      });

      const btns = container.querySelectorAll(".demo-btn");
      btns[0]?.addEventListener("click", () => tl.play());
      btns[1]?.addEventListener("click", () => tl.pause());
      btns[2]?.addEventListener("click", () => tl.reverse());
      btns[3]?.addEventListener("click", () => tl.restart());

      return () => tl.kill();
    },
  },
};
