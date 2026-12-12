import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from https://hemosgf.github.io/cpit-405-lab-9/
// If your repo has a different name, change it here.
export default defineConfig({
  plugins: [react()],
  base: "/cpit-405-lab-9/",
});
