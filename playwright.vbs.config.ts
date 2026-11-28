import { defineConfig, devices } from "@playwright/test";

// guteneo by victor buck services: the built design edition (npm run build:vbs).
// Set GUTENEO_VBS_URL to check a deployed host instead of the local Worker.
export default defineConfig({
  testDir: "tests/vbs-e2e",
  outputDir: "test-results/vbs",
  fullyParallel: true,
  workers: process.env.CI ? 1 : undefined,
  timeout: 45000,
  expect: { timeout: 12000 },
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile:
          process.env.PLAYWRIGHT_JSON_OUTPUT_NAME ||
          "reports/vbs-playwright.json",
      },
    ],
  ],
  use: {
    locale: "fr-FR",
    baseURL: process.env.GUTENEO_VBS_URL || "http://127.0.0.1:8794",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "iphone", use: { ...devices["iPhone 13"] } },
  ],
  ...(process.env.GUTENEO_VBS_URL
    ? {}
    : {
        webServer: {
          command:
            "npx wrangler dev --config wrangler.vbs.jsonc --port 8794 --ip 127.0.0.1",
          url: "http://127.0.0.1:8794",
          reuseExistingServer: !process.env.CI,
          timeout: 60000,
        },
      }),
});
