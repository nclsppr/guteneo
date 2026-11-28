import { defineConfig, devices } from "@playwright/test";

// guteneo by victor buck services: the local edition fixture (npm run build:vbs:fixture).
// Local fixture checks expect zero API traffic.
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
    baseURL: "http://127.0.0.1:8795",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "iphone", use: { ...devices["iPhone 13"] } },
  ],
  webServer: {
    command:
      "npx wrangler dev --local --config wrangler.preview.jsonc --assets dist/vbs-fixture --port 8795 --ip 127.0.0.1",
    url: "http://127.0.0.1:8795",
    reuseExistingServer: false,
    timeout: 60000,
  },
});
