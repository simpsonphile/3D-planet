import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import glsl from "vite-plugin-glsl";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), glsl(), vanillaExtractPlugin(), tsConfigPaths()],
  assetsInclude: ["**/*.glb", "**/*.gltf", "**/*.hdr"],
});
