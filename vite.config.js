import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works on GitHub Pages (user.github.io/repo-name/)
// as well as on a custom domain or any static host.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
