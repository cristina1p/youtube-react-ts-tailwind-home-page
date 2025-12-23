import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/youtube-react-ts-tailwind-home-page/",
  plugins: [react(), tailwindcss()],
});
