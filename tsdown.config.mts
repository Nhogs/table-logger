import { defineConfig } from "tsdown";
import path from "node:path";

export default defineConfig({
  entry: ["./src/index.ts"],
  format: ["esm", "cjs"],
  clean: true,
  dts: true,
  sourcemap: true,
  alias: {
    "@": path.resolve(import.meta.dirname, "./src"),
  },
});
