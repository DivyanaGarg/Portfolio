import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// base "./" lets the build work at username.github.io or username.github.io/repo
export default defineConfig({ plugins: [react()], base: "./" });
