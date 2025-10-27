import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  // Use 'static' for fully static site generation
  output: "static",
  devToolbar: {
    enabled: false,
  },
});
