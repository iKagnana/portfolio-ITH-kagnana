// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import path from "path";

// https://astro.build/config
export default defineConfig({
  integrations: [react(), tailwind({ applyBaseStyles: false })],
  output: "static",
  vite: {
    server: {
      allowedHosts: ["sb-1m5z4u6nh84n.vercel.run"],
    },
    resolve: {
      alias: {
        "@": path.resolve("./src"),
      },
    },
  },
});
