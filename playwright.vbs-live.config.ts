import { defineConfig, devices } from "@playwright/test";

const state = ".wrangler/vbs-e2e";
const wrangler = "node node_modules/wrangler/bin/wrangler.js";
const apiOrigin = "http://localhost:8887";
const editionOrigin = "http://localhost:8894";
const releaseOrigin = "http://127.0.0.1:8796";

// Separate databases keep this pair of synthetic accounts isolated from
// normal development and other browser suites in the same checkout.
const canonical = [
  "node -e \"require('node:fs').mkdirSync('dist/web',{recursive:true})\"",
  `npm run db:migrate -- --persist-to ${state}`,
  ...["scripts/seed.sql", "scripts/seed-content.sql"].map(
    (file) =>
      `${wrangler} d1 execute guteneo-local --local --persist-to ${state} --file ${file}`,
  ),
  `${wrangler} dev --local --persist-to ${state} --ip 127.0.0.1 --port 8887 --inspector-port 0 --var APP_ORIGIN:${apiOrigin} --var VBS_ORIGIN:${editionOrigin}`,
].join(" && ");

export default defineConfig({
  testDir: "tests/vbs-live-e2e",
  outputDir: "test-results/vbs-live",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  workers: process.env.CI ? 1 : 2,
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile:
          process.env.PLAYWRIGHT_JSON_OUTPUT_NAME ||
          "reports/vbs-live-playwright.json",
      },
    ],
  ],
  use: {
    baseURL: releaseOrigin,
    locale: "fr-FR",
    serviceWorkers: "block",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: [
    {
      command: `${wrangler} dev --local --config wrangler.vbs.jsonc --ip 127.0.0.1 --port 8796 --inspector-port 0`,
      url: releaseOrigin,
      reuseExistingServer: false,
    },
    {
      command:
        "node node_modules/vite/bin/vite.js --config apps/web/vite.config.ts --host localhost --port 8894 --strictPort",
      env: {
        VITE_PUBLIC_PREVIEW: "false",
        VITE_EDITION: "vbs",
        VITE_VBS_LOCAL_API_PORT: "8887",
      },
      url: editionOrigin,
      reuseExistingServer: false,
    },
    {
      command: canonical,
      url: apiOrigin + "/api/capabilities",
      reuseExistingServer: false,
      timeout: 180_000,
    },
  ],
});
