import { stageHTML, boxes, btn, scrollStage } from "../helpers.js";

function getScroller(container) {
  return container.querySelector(".demo-scroll-stage");
}

export const scrollDemos = {
  "st-toggle": {
    title: "ScrollTrigger toggleActions",
    skill: "gsap-scrolltrigger",
    desc: "onEnter / onLeave / onEnterBack / onLeaveBack 四段行为。",
    code: `gsap.to(".box", {
  x: 120,
  scrollTrigger: {
    trigger: ".box",
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play reverse play reverse"
  }
});`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer"></div>
         <div class="demo-box demo-st-trigger">Scroll me</div>
         <div class="demo-scroll-spacer"></div>`
      ) + `<p class="demo-hint">在下方滚动区域内滚动</p>`
    ),
    init(container, { gsap, ScrollTrigger }) {
      const scroller = getScroller(container);
      const el = container.querySelector(".demo-st-trigger");
      gsap.set(el, { x: 0 });
      const tween = gsap.to(el, {
        x: 120,
        rotation: 180,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse",
        },
      });
      return () => tween.scrollTrigger?.kill();
    },
  },

  "st-scrub": {
    title: "ScrollTrigger Scrub",
    skill: "gsap-scrolltrigger",
    desc: "动画进度与滚动位置绑定，scrub:true 或数字延迟。",
    code: `gsap.to(".box", {
  x: 200,
  rotation: 360,
  ease: "none",
  scrollTrigger: {
    trigger: ".section",
    scroller: ".container",
    scrub: 1,
    start: "top center",
    end: "bottom center"
  }
});`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer sm"></div>
         <div class="demo-scrub-section">
           <div class="demo-box demo-scrub-box"></div>
         </div>
         <div class="demo-scroll-spacer sm"></div>`
      )
    ),
    init(container, { gsap }) {
      const scroller = getScroller(container);
      const el = container.querySelector(".demo-scrub-box");
      gsap.set(el, { x: 0, rotation: 0 });
      const tween = gsap.to(el, {
        x: 180,
        rotation: 360,
        ease: "none",
        scrollTrigger: {
          trigger: container.querySelector(".demo-scrub-section"),
          scroller,
          scrub: 1,
          start: "top center",
          end: "bottom center",
        },
      });
      return () => tween.scrollTrigger?.kill();
    },
  },

  "st-pin": {
    title: "ScrollTrigger Pin",
    skill: "gsap-scrolltrigger",
    desc: "滚动时固定元素，animate 子元素而非 pinned 元素本身。",
    code: `gsap.timeline({
  scrollTrigger: {
    trigger: ".panel",
    scroller: ".container",
    pin: true,
    start: "top top",
    end: "+=600",
    scrub: 1
  }
}).to(".child", { x: 150, opacity: 1 });`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer sm"></div>
         <div class="demo-pin-panel">
           <span>Pinned</span>
           <div class="demo-box demo-pin-child">Child</div>
         </div>
         <div class="demo-scroll-spacer"></div>`
      )
    ),
    init(container, { gsap }) {
      const scroller = getScroller(container);
      const panel = container.querySelector(".demo-pin-panel");
      const child = container.querySelector(".demo-pin-child");
      gsap.set(child, { x: 0, autoAlpha: 0.3 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          scroller,
          pin: true,
          pinSpacing: true,
          start: "top top",
          end: "+=500",
          scrub: 1,
        },
      });
      tl.to(child, { x: 120, autoAlpha: 1, scale: 1.2, ease: "power1.out" });
      return () => tl.scrollTrigger?.kill();
    },
  },

  "st-batch": {
    title: "ScrollTrigger.batch()",
    skill: "gsap-scrolltrigger",
    desc: "批量触发多个元素，协调 stagger 入场。",
    code: `ScrollTrigger.batch(".card", {
  scroller: ".container",
  onEnter: (els) => gsap.from(els, { y: 60, autoAlpha: 0, stagger: 0.1 }),
  start: "top 85%"
});`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer sm"></div>
         <div class="demo-batch-grid">${boxes(12, "demo-box demo-batch-card")}</div>
         <div class="demo-scroll-spacer sm"></div>`
      )
    ),
    init(container, { gsap, ScrollTrigger }) {
      const scroller = getScroller(container);
      const cards = container.querySelectorAll(".demo-batch-card");
      gsap.set(cards, { y: 60, autoAlpha: 0 });
      const triggers = ScrollTrigger.batch(cards, {
        scroller,
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.5, ease: "power2.out", overwrite: true });
        },
      });
      return () => triggers.forEach((t) => t.kill());
    },
  },

  "st-once": {
    title: "ScrollTrigger once",
    skill: "gsap-scrolltrigger",
    desc: "动画触发一次后 kill ScrollTrigger。",
    code: `scrollTrigger: {
  trigger: ".box",
  start: "top 80%",
  once: true
}`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer"></div>
         <div class="demo-box demo-once-box">Once</div>
         <div class="demo-scroll-spacer"></div>`
      )
    ),
    init(container, { gsap }) {
      const scroller = getScroller(container);
      const el = container.querySelector(".demo-once-box");
      gsap.set(el, { scale: 0.5, autoAlpha: 0 });
      const tween = gsap.to(el, {
        scale: 1,
        autoAlpha: 1,
        rotation: 360,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: el, scroller, start: "top 85%", once: true },
      });
      return () => tween.scrollTrigger?.kill();
    },
  },

  "st-snap": {
    title: "ScrollTrigger Snap",
    skill: "gsap-scrolltrigger",
    desc: "滚动吸附到 timeline 进度节点。",
    code: `scrollTrigger: {
  trigger: ".panel",
  scrub: 1,
  snap: { snapTo: "labels", duration: 0.4, ease: "power1.inOut" }
}`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer sm"></div>
         <div class="demo-snap-panel">
           <div class="demo-snap-dots"><span>1</span><span>2</span><span>3</span></div>
           <div class="demo-box demo-snap-box"></div>
         </div>
         <div class="demo-scroll-spacer"></div>`
      )
    ),
    init(container, { gsap }) {
      const scroller = getScroller(container);
      const panel = container.querySelector(".demo-snap-panel");
      const box = container.querySelector(".demo-snap-box");
      const dots = container.querySelectorAll(".demo-snap-dots span");
      gsap.set(box, { x: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          scroller,
          start: "top center",
          end: "bottom center",
          scrub: 1,
          snap: { snapTo: "labels", duration: 0.3, ease: "power1.inOut" },
        },
      });
      tl.addLabel("s1")
        .to(box, { x: 60, ease: "none" })
        .addLabel("s2")
        .to(box, { x: 120, ease: "none" })
        .addLabel("s3")
        .to(box, { x: 180, ease: "none" });

      tl.eventCallback("onUpdate", () => {
        const p = tl.progress();
        dots.forEach((d, i) => d.classList.toggle("active", p >= i / 3 && p < (i + 1) / 3 + 0.01));
      });
      return () => tl.scrollTrigger?.kill();
    },
  },

  "st-horizontal": {
    title: "横向滚动 containerAnimation",
    skill: "gsap-scrolltrigger",
    desc: "垂直滚动驱动内部水平移动，ease 必须为 none。",
    code: `const scrollTween = gsap.to(track, {
  x: () => -(track.scrollWidth - innerWidth),
  ease: "none",
  scrollTrigger: { trigger: panel, pin: true, scrub: 1 }
});
gsap.to(".item", {
  scrollTrigger: { containerAnimation: scrollTween, trigger: ".item", start: "left center" }
});`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer sm"></div>
         <div class="demo-h-pin">
           <div class="demo-h-track">
             ${[1, 2, 3, 4].map((n) => `<div class="demo-h-panel"><div class="demo-box">${n}</div></div>`).join("")}
           </div>
         </div>
         <div class="demo-scroll-spacer"></div>`,
        360
      )
    ),
    init(container, { gsap }) {
      const scroller = getScroller(container);
      const pin = container.querySelector(".demo-h-pin");
      const track = container.querySelector(".demo-h-track");
      const scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - pin.offsetWidth + 32),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          scroller,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
      container.querySelectorAll(".demo-h-panel .demo-box").forEach((box) => {
        gsap.from(box, {
          scale: 0.5,
          autoAlpha: 0.3,
          scrollTrigger: {
            containerAnimation: scrollTween,
            trigger: box.parentElement,
            scroller,
            start: "left 70%",
            end: "left 30%",
            scrub: true,
          },
        });
      });
      return () => scrollTween.scrollTrigger?.kill();
    },
  },

  "st-standalone": {
    title: "ScrollTrigger.create()",
    skill: "gsap-scrolltrigger",
    desc: "无补间的独立 ScrollTrigger，用 onUpdate 驱动 UI。",
    code: `ScrollTrigger.create({
  trigger: ".section",
  scroller: ".container",
  start: "top center",
  end: "bottom center",
  onUpdate: (self) => {
    bar.style.width = self.progress * 100 + "%";
  }
});`,
    html: stageHTML(
      scrollStage(
        `<div class="demo-scroll-spacer sm"></div>
         <div class="demo-standalone-section">
           <div class="demo-progress-readout">0%</div>
           <div class="demo-standalone-bar"><div class="demo-standalone-fill"></div></div>
         </div>
         <div class="demo-scroll-spacer"></div>`
      )
    ),
    init(container, { gsap, ScrollTrigger }) {
      const scroller = getScroller(container);
      const section = container.querySelector(".demo-standalone-section");
      const fill = container.querySelector(".demo-standalone-fill");
      const readout = container.querySelector(".demo-progress-readout");
      const st = ScrollTrigger.create({
        trigger: section,
        scroller,
        start: "top center",
        end: "bottom center",
        onUpdate: (self) => {
          const p = Math.round(self.progress * 100);
          fill.style.width = `${p}%`;
          readout.textContent = `${p}%`;
        },
      });
      return () => st.kill();
    },
  },
};
