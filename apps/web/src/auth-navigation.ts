import { getLocale } from "./locale";
import { serviceHref, usesVbsService } from "./service-origin";
import { applicationRecoveryHash } from "../../../packages/contracts/src/browser-return";

function workspaceReturnTo(path: string): string {
  const route = path.startsWith("/#")
    ? path.slice(2)
    : path.startsWith("#")
      ? path.slice(1)
      : path;
  return route.length <= 2048 &&
    /^\/app(?:[/?]|$)/.test(route) &&
    !/[\\\u0000-\u0020]/.test(route)
    ? `/#${route}`
    : "/#/app";
}

/** Auth0 always uses the canonical application and its host-only login cookie. */
export function authenticationHref(
  kind: "login" | "signup",
  path: string,
  options: {
    fresh?: boolean;
    personal?: boolean;
    switchAccount?: boolean;
  } = {},
) {
  // The canonical Belvédère account menu returns to its pathname.
  const destination =
    options.switchAccount && path === "/belvedere"
      ? path
      : workspaceReturnTo(path);
  const returnTo = usesVbsService
    ? `/auth/vbs?${new URLSearchParams({ path: "/" + applicationRecoveryHash(destination) })}`
    : destination;
  return serviceHref(
    `/auth/${kind}?${new URLSearchParams({
      ...(options.fresh ? { fresh: "1" } : {}),
      ...(options.personal ? { context: "personal" } : {}),
      ...(options.switchAccount ? { intent: "switch-account" } : {}),
      locale: getLocale(),
      returnTo,
    })}`,
  );
}

/** Browser recovery returns to the current share without resuming a write. */
export function workspaceAuthenticationRecoveryHref(fresh = true): string {
  const path =
    typeof window === "undefined"
      ? "/app"
      : window.location.hash || window.location.pathname;
  // Only a persisted application path crosses the sign-in handoff. Query and
  // secondary fragment values may contain invitation secrets or private input.
  const route = path.replace(/^#/, "").split(/[?#]/)[0] ?? "/app";
  return authenticationHref("login", route, { fresh });
}

export function freshWorkspaceAuthenticationHref(): string {
  return workspaceAuthenticationRecoveryHref();
}

/** Keep development authentication off for a live edition, including local release checks. */
export function usesLocalSignIn() {
  return (
    !usesVbsService &&
    typeof window !== "undefined" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)
  );
}

/** Public entry points go straight to the hosted sign-in, including in SSR. */
export function workspaceEntryHref(path = "/app"): string {
  if (import.meta.env.VITE_PUBLIC_PREVIEW === "true" || usesLocalSignIn())
    return path;
  return authenticationHref("login", path);
}
