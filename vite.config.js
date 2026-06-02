import { resolve } from "path";
import { defineConfig } from "vite";

// GitHub Pages: https://metahubaifeel.github.io/gsap-skills/
const base = process.env.GITHUB_PAGES === "true" ? "/gsap-skills/" : "/";

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        showcase: resolve(__dirname, "showcase.html"),
      },
    },
  },
});
