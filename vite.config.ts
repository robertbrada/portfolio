import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { staticPages } from "./vite/staticPages";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), staticPages()],
});
