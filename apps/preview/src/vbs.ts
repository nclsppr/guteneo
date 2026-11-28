import { serveStaticSite } from "./index";

export default {
  fetch(request: Request, env: PreviewEnv) {
    return serveStaticSite(request, env, "vbs");
  },
};
