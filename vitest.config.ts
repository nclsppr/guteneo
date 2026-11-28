import { defineConfig } from "vitest/config";
export default defineConfig({
  // Unit tests exercise the canonical edition (apps/web/src/vite-env.d.ts).
  define: { __VBS_EDITION__: "false" },
  test: {
    include: ["tests/unit/**/*.test.ts", "tests/integration/**/*.test.ts"],
    testTimeout: 30000,
    hookTimeout: 30000,
    fileParallelism: false,
    reporters: ["default", "json"],
    outputFile: { json: "reports/vitest.json" },
  },
});
