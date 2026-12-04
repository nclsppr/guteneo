import path from "node:path";

/**
 * The VBS end card renders the site's stamp and postmark from
 * apps/web/src/vbs-philately.tsx, whose React import would otherwise resolve
 * to the repository root's copy. Resolve every React import to the film's own
 * copy so hooks run on the renderer that Remotion uses.
 */
export function withFilmReact(config, filmRoot) {
  const modules = path.join(filmRoot, "node_modules");
  return {
    ...config,
    resolve: {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        react: path.join(modules, "react"),
        "react-dom": path.join(modules, "react-dom"),
      },
    },
  };
}
