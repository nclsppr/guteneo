import { isDispatchGroup } from "./dispatch-groups";

/** Canonical application return path for the browser-bound login transaction. */
export function safeReturnPath(value: string | null): string {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    /[\\\u0000-\u0020]/.test(value)
  )
    return "/#/app";
  const parsed = new URL(value, "https://guteneo.invalid");
  return parsed.origin === "https://guteneo.invalid" &&
    !parsed.pathname.startsWith("//")
    ? `${parsed.pathname}${parsed.search}${parsed.hash}`
    : "/#/app";
}

/** Preserve only non-sensitive workspace navigation during authentication. */
export function applicationRecoveryHash(returnTo: string): string {
  const destination = new URL(
    safeReturnPath(returnTo),
    "https://guteneo.invalid",
  );
  // A fragment is navigation data, not an arbitrary URL to parse. Reject it
  // before URL construction so malformed hosts cannot break error recovery.
  if (destination.hash && !/^#\/app(?:[/?]|$)/.test(destination.hash))
    return "#/app";
  const route = destination.hash
    ? new URL(destination.hash.slice(1), "https://guteneo.invalid")
    : destination;
  if (
    route.pathname.length > 512 ||
    !/^\/app(?:\/[A-Za-z0-9_-]+)*\/?$/.test(route.pathname)
  )
    return "#/app";
  // Keep explicit navigation choices, never arbitrary query data or capability
  // tokens. These references still require current authenticated membership.
  const query = new URLSearchParams();
  for (const [key, value] of route.searchParams) {
    if (
      (key === "entry" && value === "direct") ||
      (key === "channel" && ["fax", "email", "postal"].includes(value)) ||
      (key === "group" && isDispatchGroup(value)) ||
      (key === "new" && value === "blank") ||
      (route.pathname === "/app/my-documents" &&
        key === "kind" &&
        value === "personal") ||
      (["document", "connection"].includes(key) &&
        /^[A-Za-z0-9_-]{1,120}$/.test(value))
    )
      query.set(key, value);
  }
  return `#${route.pathname}${query.size ? `?${query}` : ""}`;
}
