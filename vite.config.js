import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cpSync, existsSync } from "node:fs";
import path from "node:path";

// GitHub project Pages: https://<user>.github.io/<repo>/
const base = process.env.GITHUB_PAGES_BASE || "/";

function copyRootAssets() {
  return {
    name: "copy-root-assets",
    closeBundle() {
      const from = path.resolve("assets");
      const to = path.resolve("dist", "assets");
      if (existsSync(from)) {
        cpSync(from, to, { recursive: true });
      }
    }
  };
}

export default defineConfig({
  base,
  plugins: [react(), copyRootAssets()]
});
