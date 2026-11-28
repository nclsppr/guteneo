import { billingConfigured } from "./billing";

export interface Env {
  SCHEDULED_DISPATCH_ENABLED?: string;
  CUSTOMER_WEBHOOKS_ENABLED?: string;
  CUSTOMER_WEBHOOK_ENCRYPTION_KEY?: string;
  GLOBAL_FETCH_STRICTLY_PUBLIC?: string;
  WRANGLER_VERSION_METADATA?: { id: string };
  DB: D1Database;
  DOCUMENTS: R2Bucket;
  DISPATCH_QUEUE: Queue<{ dispatchId: string }>;
  BULK_QUEUE: Queue<{ dispatchId: string }>;
  ASSETS: Fetcher;
  DOCUMENT_RENDERER?: Fetcher;
  ENVIRONMENT: "local" | "staging" | "production";
  MODE: "simulation" | "production";
  APP_ORIGIN: string;
  /** Exact origin of the separately hosted experience; unset keeps it off. */
  EXPERIENCE_ORIGIN?: string;
  /** Exact origin of the VBS browser edition; independent of the Gare grant. */
  VBS_ORIGIN?: string;
  /** Server-owned, expiring MCP Apps diagnostic; absent by default. */
  MCP_UI_PROBE?: string;
  /** Default-off original-file App; bounded qualification or authorized rollout. */
  MCP_DOCUMENT_UPLOAD_APP?: string;
  DOCUMENT_RENDERER_URL?: string;
  SCANNER?: Fetcher;
  PDF_VALIDATOR?: Fetcher;
  PDF_VALIDATION_ENABLED?: string;
  /** Server secrets only. No public capability exposes this path or privilege. */
  BELVEDERE_SECRET_SLUG?: string;
  BELVEDERE_AUTH0_SUBJECT?: string;
  BELVEDERE_CLOUDFLARE_ACCOUNT_ID?: string;
  BELVEDERE_CLOUDFLARE_API_TOKEN?: string;
  BELVEDERE_CLOUDFLARE_BILLING_TOKEN?: string;
  BELVEDERE_CLOUDFLARE_SCRIPT_NAME?: string;
  AUTH0_DOMAIN?: string;
  /** Browser-login alias; AUTH0_DOMAIN remains the canonical identity issuer. */
  AUTH0_BROWSER_DOMAIN?: string;
  /** Reviewed same-tenant MCP token alias; never changes identity keys. */
  AUTH0_MCP_TRUSTED_DOMAIN?: string;
  AUTH0_MCP_DISCOVERY?: "canonical" | "custom";
  AUTH0_CLIENT_ID?: string;
  AUTH0_CLIENT_SECRET?: string;
  AUTH0_AUDIENCE?: string;
  AUTH0_AUTH_POLICY?: "verified_email" | "verified_email_and_mfa";
  /** Private, plan-bound deletion processing; no public or assistant capability. */
  ACCOUNT_DELETION_ENABLED?: string;
  ACCOUNT_DELETION_OPERATOR_SECRET?: string;
  /** Dedicated delete/read user authority; never used for ordinary sign-in. */
  AUTH0_DELETION_MANAGEMENT_TOKEN?: string;
  SENSITIVE_DOCUMENT_AUTHENTICATION?: string;
  STRIPE_API_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  STRIPE_MODE?: "test" | "live";
  STRIPE_PORTAL_CONFIGURATION_ID?: string;
  LIVE_SENDS_ENABLED?: string;
  LIVE_SEND_CHANNELS?: string;
  POSTAL_DRAFTS_ENABLED?: string;
  TELNYX_API_KEY?: string;
  TELNYX_PUBLIC_KEY?: string;
  TELNYX_CONNECTION_ID?: string;
  TELNYX_ACCOUNT_ID?: string;
  TELNYX_OUTBOUND_VOICE_PROFILE_ID?: string;
  TELNYX_FROM?: string;
  AWS_ACCESS_KEY_ID?: string;
  AWS_SECRET_ACCESS_KEY?: string;
  AWS_REGION?: string;
  EMAIL_PROVIDER?: "ses" | "resend";
  RESEND_API_KEY?: string;
  /** Optional private inspection credential. Sending keeps the separate
   * domain-limited RESEND_API_KEY; maintenance uses this key for fixed GETs. */
  RESEND_READINESS_API_KEY?: string;
  INVITATION_EMAILS_ENABLED?: string;
  INVITATION_EMAIL_FROM?: string;
  /** Private operator notices; separate from tenant communications and off by default. */
  PROVIDER_PREVENTION_EMAILS_ENABLED?: string;
  PROVIDER_PREVENTION_EMAIL_FROM?: string;
  PROVIDER_PREVENTION_EMAIL_TO?: string;
  PROVIDER_PREVENTION_EMAIL_DAILY_LIMIT?: string;
  /** Recipient-facing operational copy: en by default, or explicitly fr. */
  PROVIDER_PREVENTION_EMAIL_LOCALE?: string;
  PROTECTED_DOCUMENTS_KEY?: string;
  /** Versioned envelope key for secure distribution and personal objects. */
  SECURE_DOCUMENTS_KEY?: string;
  SECURE_DOCUMENTS_KEY_ID?: string;
  /** Secret JSON key ring; keep retired wrapping keys until all envelopes migrate. */
  SECURE_DOCUMENTS_KEYS?: string;
  SECURE_DISTRIBUTION_ENABLED?: string;
  RESEND_WEBHOOK_SECRET?: string;
  RESEND_ACCOUNT_ID?: string;
  RESEND_DOMAIN_ID?: string;
  RESEND_VERIFIED_DOMAIN?: string;
  RESEND_SENDS_ENABLED?: string;
  RESEND_TARIFF_QUALIFIED_UNTIL?: string;
  SES_CONFIGURATION_SET?: string;
  SES_SNS_TOPIC_ARN?: string;
  SES_ACCOUNT_ID?: string;
  SES_VERIFIED_RECIPIENTS?: string;
  PINGEN_CLIENT_ID?: string;
  PINGEN_CLIENT_SECRET?: string;
  PINGEN_ORGANIZATION_ID?: string;
  PINGEN_DEFAULT_COUNTRY?: string;
  PINGEN_WEBHOOK_SECRET?: string;
  PROVIDER_URL_SIGNING_SECRET?: string;
  TELNYX_ALLOWED_PREFIXES?: string;
  TELNYX_FAX_DESTINATIONS?: string;
  AWS_SESSION_TOKEN?: string;
  SES_SANDBOX?: string;
  PINGEN_SANDBOX?: string;
  PINGEN_UPLOAD_ORIGINS?: string;
  /** Explicit organization opt-in and a bounded daily budget are also required. */
  DATASET_OPENAI_API_KEY?: string;
  DATASET_OPENAI_MODEL?: string;
}
/** Runtime safety applies to callbacks and scheduled reconciliation too. */
export function assertBaseConfiguration(env: Env, request?: Request): void {
  if (!["local", "staging", "production"].includes(env.ENVIRONMENT))
    throw new Error("INVALID_ENVIRONMENT");
  if (
    env.EMAIL_PROVIDER !== undefined &&
    !["ses", "resend"].includes(env.EMAIL_PROVIDER)
  )
    throw new Error("INVALID_EMAIL_PROVIDER");
  if (!["simulation", "production"].includes(env.MODE))
    throw new Error("INVALID_MODE");
  if (env.ENVIRONMENT === "production" && env.MODE !== "production")
    throw new Error("PRODUCTION_SIMULATION_FORBIDDEN");
  if (
    env.ENVIRONMENT === "local" &&
    request &&
    !["localhost", "127.0.0.1", "[::1]"].includes(new URL(request.url).hostname)
  )
    throw new Error("LOCAL_HOST_REQUIRED");
  if (
    env.ENVIRONMENT !== "local" &&
    new URL(env.APP_ORIGIN).protocol !== "https:"
  )
    throw new Error("HTTPS_REQUIRED");
}

export function assertConfiguration(env: Env, request?: Request): void {
  assertBaseConfiguration(env, request);
  const pathname = request ? new URL(request.url).pathname : undefined;
  const readiness =
    request &&
    ["GET", "HEAD"].includes(request.method) &&
    ["/api/health", "/api/capabilities"].includes(pathname!);
  // Providers authenticate their own callbacks. This only reaches the verifier;
  // it never authorizes a receipt, a browser session, or a send by itself.
  const configuredSesCallback =
    request?.method === "POST" &&
    pathname === "/webhooks/ses" &&
    Boolean(env.SES_SNS_TOPIC_ARN);
  const configuredResendCallback =
    request?.method === "POST" &&
    pathname === "/webhooks/resend" &&
    Boolean(env.RESEND_WEBHOOK_SECRET);
  const configuredTelnyxCallback =
    request?.method === "POST" &&
    pathname === "/webhooks/telnyx" &&
    Boolean(env.TELNYX_PUBLIC_KEY);
  const configuredPingenCallback =
    request?.method === "POST" &&
    pathname === "/webhooks/pingen" &&
    Boolean(env.PINGEN_WEBHOOK_SECRET && env.PINGEN_ORGANIZATION_ID);
  const configuredStripeCallback =
    request?.method === "POST" &&
    pathname === "/webhooks/stripe" &&
    billingConfigured(env);
  if (
    env.ENVIRONMENT !== "local" &&
    !readiness &&
    !configuredSesCallback &&
    !configuredResendCallback &&
    !configuredTelnyxCallback &&
    !configuredPingenCallback &&
    !configuredStripeCallback &&
    (!env.AUTH0_DOMAIN ||
      !env.AUTH0_CLIENT_ID ||
      !env.AUTH0_CLIENT_SECRET ||
      !env.AUTH0_AUDIENCE)
  )
    throw new Error("IDENTITY_NOT_CONFIGURED");
}
