import { buildStaticSite } from "./build-preview.mjs";

if (
  process.argv.length > 3 ||
  (process.argv[2] && process.argv[2] !== "--fixture")
)
  throw new Error("Usage: node scripts/build-vbs.mjs [--fixture]");
await buildStaticSite(process.argv[2] === "--fixture" ? "vbs-fixture" : "vbs");
