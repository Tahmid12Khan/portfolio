import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project Pages live at https://tahmid12khan.github.io/portfolio/,
// so assets must be served from the /portfolio/ base. A user site
// (Tahmid12Khan.github.io) or custom domain would use base: "/".
export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
});
