import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Plain Vite configuration: deployable to Vercel, Netlify, GitHub Pages, or any static host.
export default defineConfig({
  plugins: [react()],
});
