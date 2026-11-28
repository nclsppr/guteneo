// "guteneo by victor buck services": the fictional, browser-only design
// edition served at vbs.guteneo.com. Same fixtures and Worker as the public
// design preview, with the VBS presentation edition. See docs/VBS_EDITION.md.
import { buildDesignPreview } from "./build-preview.mjs";

await buildDesignPreview("vbs");
