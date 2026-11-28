// The live VBS client uses Guteneo's existing host-only browser session.
// The canonical client and both fixture previews keep their original transport.
export const usesVbsService =
  __VBS_EDITION__ && import.meta.env.VITE_PUBLIC_PREVIEW !== "true";

export function serviceOrigin(): string {
  if (!usesVbsService) return "";
  if (
    import.meta.env.DEV &&
    typeof location !== "undefined" &&
    location.protocol === "http:" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)
  ) {
    const port = Number(import.meta.env.VITE_VBS_LOCAL_API_PORT ?? 8787);
    if (!Number.isInteger(port) || port < 1 || port > 65535)
      throw new Error("VITE_VBS_LOCAL_API_PORT must be a valid loopback port.");
    return `http://${location.hostname}:${port}`;
  }
  return "https://guteneo.com";
}

/** Service paths are constructed by the app, never taken from a response URL. */
export function serviceHref(path: `/${string}`): string {
  return `${serviceOrigin()}${path}`;
}

/** Never follow redirects carrying an authenticated cross-origin API request. */
export function fetchService(path: `/api${string}`, init: RequestInit) {
  return fetch(serviceHref(path), {
    ...init,
    ...(usesVbsService
      ? {
          credentials: "include",
          redirect: "error",
          referrerPolicy: "no-referrer",
        }
      : { credentials: "same-origin" }),
  });
}
