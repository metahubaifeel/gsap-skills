import { coreDemos } from "./demos/core.js";
import { timelineDemos } from "./demos/timeline.js";
import { scrollDemos } from "./demos/scrolltrigger.js";
import { pluginDemos } from "./demos/plugins.js";
import { utilsDemos } from "./demos/utils.js";
import { performanceDemos, metaDemos } from "./demos/meta.js";

export const categories = [
  {
    id: "core",
    label: "Core 核心",
    skill: "gsap-core",
    icon: "⚡",
    demos: Object.entries(coreDemos).map(([id, d]) => ({ id, ...d })),
  },
  {
    id: "timeline",
    label: "Timeline 时间轴",
    skill: "gsap-timeline",
    icon: "🎬",
    demos: Object.entries(timelineDemos).map(([id, d]) => ({ id, ...d })),
  },
  {
    id: "scrolltrigger",
    label: "ScrollTrigger",
    skill: "gsap-scrolltrigger",
    icon: "📜",
    demos: Object.entries(scrollDemos).map(([id, d]) => ({ id, ...d })),
  },
  {
    id: "plugins",
    label: "Plugins 插件",
    skill: "gsap-plugins",
    icon: "🧩",
    demos: Object.entries(pluginDemos).map(([id, d]) => ({ id, ...d })),
  },
  {
    id: "utils",
    label: "Utils 工具",
    skill: "gsap-utils",
    icon: "🔧",
    demos: Object.entries(utilsDemos).map(([id, d]) => ({ id, ...d })),
  },
  {
    id: "performance",
    label: "Performance",
    skill: "gsap-performance",
    icon: "🚀",
    demos: Object.entries(performanceDemos).map(([id, d]) => ({ id, ...d })),
  },
  {
    id: "meta",
    label: "框架 & 综合",
    skill: "gsap-react",
    icon: "📚",
    demos: Object.entries(metaDemos).map(([id, d]) => ({ id, ...d })),
  },
];

export const allDemos = categories.flatMap((c) =>
  c.demos.map((d) => ({ ...d, categoryId: c.id, categoryLabel: c.label }))
);

export function getDemoById(id) {
  return allDemos.find((d) => d.id === id);
}

export function getDemoIndex(id) {
  return allDemos.findIndex((d) => d.id === id);
}
