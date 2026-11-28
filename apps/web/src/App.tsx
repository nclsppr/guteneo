import { ApplicationTimeScope } from "./application-time";
import { msg, msgIn } from "./messages";
import { isAdvancedLocalPreview } from "./local-preview";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ActionOutcomeTray } from "./action-outcome-tray";
import { CommandPalette, type NavigationCommand } from "./command-palette";
import { TableViewScope } from "./table-view-scope";
import {
  clientNavigationRevision,
  createWorkspaceSwitchPreflightEvent,
  confirmWorkspaceSwitch,
} from "./client-navigation";
import {
  ArrowRight,
  Check,
  FileLock,
  FilePdf,
  FileText,
  PaperPlaneTilt,
  Printer,
  SquaresFour,
  Stack,
  Table,
  PlugsConnected,
  ChartBar,
  Wrench,
  Plus,
  Receipt,
  DownloadSimple,
  UsersThree,
  ListChecks,
  List,
  AddressBook,
  WarningCircle,
  type Icon,
} from "@phosphor-icons/react";
import {
  sessionAuthorityKey,
  api,
  ApiError,
  canAdminister,
  isPublicPreview,
  permissionsFor,
  SESSION_EXPIRED_EVENT,
  setSession,
  type Session,
} from "./api";
import { t, initializeLocale, useLocale } from "./locale";
import {
  readInitialWorkspaceSession,
  readInitialPersonalSession,
} from "./client-session-bootstrap";
import { canonicalPublicLocation } from "../../../packages/contracts/src/public-routes";
import { PublicHomepage } from "./public-homepage";
import { VbsHomepage } from "./vbs-homepage";
import { EditionSignature } from "./vbs-brand";
import { Glyph, type GlyphName } from "./guteneo-icons";
import { PublicSitePage } from "./public-site-pages";
import {
  isPublicSitePage,
  getPublicSitePageMetadata,
} from "./public-site-metadata";
import { syncPublicSharing } from "./public-sharing";
import { usePublicLocation } from "./public-navigation";
import { Brand } from "./brand";
import {
  administrationRoutes,
  navigationEntryFor,
  spaceHome,
  spaceOf,
  studioRoutes,
  type AdministrationEntry,
  type StudioEntry,
  type WorkshopEntry,
} from "./app-routes";
import {
  ApplicationSwitcher,
  WorkspaceSwitcher,
  type SwitcherWorkspace,
  type WorkspaceApplication,
} from "./space-switcher";
import {
  DateTimezone,
  ErrorNotice,
  go,
  Loading,
  useRouteState,
  useResource,
  WorkspaceRouteProvider,
} from "./components";
import { PdfCheckPage } from "./pdf-check-offer";
import { Login } from "./login-page";
import { personalApi, type PersonalSessionRead } from "./personal-api";
import {
  preloadWorkspaceRoute,
  workspaceRouteModules,
} from "./workspace-route-loader";
import { WorkspaceIdentity } from "./workspace-identity";
import { WorkspaceRouteBoundary } from "./workspace-route-boundary";
import { RolePermissionNotice } from "./role-guide";
import { InvitationPage } from "./invitation-page";
import { LegalPage } from "./legal-page";
import { InformationPage, getInformationPages } from "./information-page";
import { DeveloperPage } from "./developer-page";
import { ArticlePage, JournalPage } from "./editorial/pages";
import { getArticles, articlePath } from "./editorial/articles";
import { getPublicSocialCopy } from "./editorial/social-copy";
import { AssistantsPage } from "./assistants-page";
import { clearPendingDocumentInvitation } from "./document-invitation";
import "./secure-documents.css";

const publicPreview = import.meta.env.VITE_PUBLIC_PREVIEW === "true";
const LocalPreviewControls =
  import.meta.env.DEV &&
  import.meta.env.VITE_PUBLIC_PREVIEW === "true" &&
  isAdvancedLocalPreview
    ? lazy(() => import("./local-preview-controls"))
    : null;
const EmailPreferencesPage = lazy(() => import("./email-preferences"));
const RememberDirectChoice = lazy(() =>
  import("./assistant-state").then((module) => ({
    default: module.RememberDirectChoice,
  })),
);

/** Load personal code and personal authority together, scoped to this visit. */
function PersonalEntry({ route }: { route: string }) {
  const [initialSession, setInitialSession] = useState<PersonalSessionRead>();
  const [area, setArea] = useState<{
    Component: Awaited<
      ReturnType<typeof workspaceRouteModules.personal>
    >["default"];
  }>();
  const [codeError, setCodeError] = useState<Error>();
  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    void workspaceRouteModules.personal().then(
      (module) => {
        if (alive) setArea({ Component: module.default });
      },
      (error: Error) => {
        if (alive) setCodeError(error);
      },
    );
    const invalidate = () => controller.abort();
    // A hidden entry waits for the personal shell's normal visible read.
    const read: PersonalSessionRead = {
      signal: controller.signal,
      result: new Promise((resolve) => {
        if (document.visibilityState === "hidden") {
          controller.abort();
          resolve({ error: new DOMException("Entry hidden", "AbortError") });
          return;
        }
        controller.signal.addEventListener(
          "abort",
          () =>
            resolve({
              error: new DOMException("Entry obsolete", "AbortError"),
            }),
          { once: true },
        );
        void readInitialPersonalSession(controller.signal).then(
          (session) => resolve({ session }),
          (error: Error) => resolve({ error }),
        );
      }),
    };
    window.addEventListener("focus", invalidate);
    document.addEventListener("visibilitychange", invalidate);
    setInitialSession(read);
    return () => {
      alive = false;
      invalidate();
      window.removeEventListener("focus", invalidate);
      document.removeEventListener("visibilitychange", invalidate);
    };
  }, []);
  if (codeError) throw codeError;
  // Render resolved code directly: an initial lazy retry can hold Suspense's
  // fallback for another 300 ms after code and identity are already available.
  return area && initialSession ? (
    <area.Component route={route} initialSession={initialSession} />
  ) : (
    <Loading />
  );
}

const Overview = lazy(() =>
  workspaceRouteModules
    .overview()
    .then((module) => ({ default: module.Overview })),
);
const Documents = lazy(() =>
  workspaceRouteModules
    .documents()
    .then((module) => ({ default: module.Documents })),
);
const PrepareDispatch = lazy(() =>
  workspaceRouteModules.prepare().then((module) => ({
    default: module.PrepareDispatch,
  })),
);
const DispatchList = lazy(() =>
  workspaceRouteModules.dispatchList().then((module) => ({
    default: module.DispatchList,
  })),
);
const DispatchDetailPage = lazy(() =>
  workspaceRouteModules.dispatchDetail().then((module) => ({
    default: module.DispatchDetailPage,
  })),
);
const Campaigns = lazy(() =>
  workspaceRouteModules
    .workspace()
    .then((module) => ({ default: module.Campaigns })),
);
const CampaignDetail = lazy(() =>
  workspaceRouteModules.workspace().then((module) => ({
    default: module.CampaignDetail,
  })),
);
const Senders = lazy(() =>
  workspaceRouteModules
    .workspace()
    .then((module) => ({ default: module.Senders })),
);
const PostalReviewPage = lazy(() =>
  workspaceRouteModules.postal().then((module) => ({
    default: module.PostalReviewPage,
  })),
);
const Account = lazy(() =>
  workspaceRouteModules
    .account()
    .then((module) => ({ default: module.Account })),
);
const Connection = lazy(() =>
  workspaceRouteModules.connection().then((module) => ({
    default: module.Connection,
  })),
);
const DocumentStudio = lazy(() => workspaceRouteModules.studio());
const Administration = lazy(() => workspaceRouteModules.administration());
const RecipientPages = lazy(() => workspaceRouteModules.recipients());
const SchedulePages = lazy(() => workspaceRouteModules.schedules());
const DistributionPage = lazy(() => workspaceRouteModules.distribution());
const SecureDistributionPage = lazy(() =>
  workspaceRouteModules.secureDistribution().then((module) => ({
    default: module.SecureDistributionPage,
  })),
);
const personalPage = (page: string) =>
  /^\/app\/(my-documents|services|personal-account)(\/|$)/.test(
    page.split("?")[0] ?? "",
  );

export function Landing() {
  return __VBS_EDITION__ ? <VbsHomepage /> : <PublicHomepage />;
}

function SessionExpiredNotice({ onReconnect }: { onReconnect: () => void }) {
  const local =
    publicPreview ||
    ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
  const returnTo = encodeURIComponent("/" + (window.location.hash || "#/app"));
  return (
    <div className="session-expired" role="alert">
      <WarningCircle size={22} aria-hidden="true" />
      <div>
        <strong>{t.sessionExpired.title}</strong>
        <p>{t.sessionExpired.body}</p>
      </div>
      {local ? (
        <button
          type="button"
          className="button small primary"
          onClick={onReconnect}
        >
          {t.sessionExpired.action}
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      ) : (
        <a
          className="button small primary"
          href={`/auth/login?returnTo=${returnTo}`}
        >
          {t.sessionExpired.action}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

// One glyph per destination; workshop documents are the PDF library. Studio
// authoring has its own space and navigation in the same workspace session.
type NavigationItem<Entry> = { id: Entry; path: string; Icon: Icon };
const workshopNavigation: readonly NavigationItem<WorkshopEntry>[] = [
  // Assistants stay immediately after Overview (see ASSISTANT_HUB.md).
  { id: "overview", path: "/app", Icon: SquaresFour },
  { id: "connection", path: "/app/connection", Icon: PlugsConnected },
  { id: "documents", path: "/app/documents", Icon: FilePdf },
  {
    id: "secure-distributions",
    path: "/app/secure-distributions",
    Icon: FileLock,
  },
  { id: "dispatches", path: "/app/dispatches", Icon: PaperPlaneTilt },
  { id: "campaigns", path: "/app/campaigns", Icon: Stack },
  { id: "senders", path: "/app/senders", Icon: AddressBook },
  { id: "recipients", path: "/app/recipients", Icon: AddressBook },
  { id: "schedules", path: "/app/schedules", Icon: ListChecks },
  { id: "pdfChecks", path: "/app/pdf-checks", Icon: Check },
];
// Workspace management, moved out of Correspondence and the personal profile.
// Report entries also serve supervisors with report permission.
const administrationNavigation: readonly (NavigationItem<AdministrationEntry> & {
  admin: boolean;
})[] = [
  {
    id: "administrationOverview",
    path: administrationRoutes.home,
    Icon: SquaresFour,
    admin: false,
  },
  {
    id: "administrationActivity",
    path: administrationRoutes.activity,
    Icon: PaperPlaneTilt,
    admin: false,
  },
  {
    id: "administrationConsumption",
    path: administrationRoutes.consumption,
    Icon: ChartBar,
    admin: false,
  },
  {
    id: "administrationReports",
    path: administrationRoutes.reports,
    Icon: DownloadSimple,
    admin: false,
  },
  {
    id: "administrationMembers",
    path: administrationRoutes.members,
    Icon: UsersThree,
    admin: true,
  },
  {
    id: "administrationConnections",
    path: administrationRoutes.connections,
    Icon: PlugsConnected,
    admin: true,
  },
  {
    id: "administrationAudit",
    path: administrationRoutes.audit,
    Icon: ListChecks,
    admin: true,
  },
  {
    id: "administrationWebhooks",
    path: administrationRoutes.webhooks,
    Icon: PlugsConnected,
    admin: true,
  },
  {
    id: "administrationBilling",
    path: administrationRoutes.billing,
    Icon: Receipt,
    admin: true,
  },
  {
    id: "administrationOperations",
    path: administrationRoutes.operations,
    Icon: ListChecks,
    admin: true,
  },
  {
    id: "administrationSettings",
    path: administrationRoutes.settings,
    Icon: Wrench,
    admin: true,
  },
];
const administrationLabels: Record<AdministrationEntry, () => string> = {
  administrationOverview: () => msg("Overview"),
  administrationActivity: () => msg("Activity"),
  administrationConsumption: () => msg("Consumption"),
  administrationReports: () => msg("Reports"),
  administrationMembers: () => msg("Members"),
  administrationConnections: () => msg("Access"),
  administrationWebhooks: () => msg("Customer webhooks"),
  administrationAudit: () => msg("Audit log"),
  administrationBilling: () => msg("Billing"),
  administrationSettings: () => msg("Settings"),
  administrationOperations: () => msg("Operations"),
};
const studioNavigation: readonly NavigationItem<StudioEntry>[] = [
  { id: "templates", path: studioRoutes.templates, Icon: FileText },
  { id: "datasets", path: studioRoutes.datasets, Icon: Table },
  { id: "generations", path: studioRoutes.generations, Icon: Printer },
];
type NavigationEntry = WorkshopEntry | AdministrationEntry | StudioEntry;
// Duotone glyphs of the guteneo by victor buck services edition; the
// canonical edition keeps its Phosphor icons. See docs/VBS_EDITION.md.
const navigationGlyphs: Record<NavigationEntry, GlyphName> = {
  overview: "overview",
  connection: "plug",
  documents: "document",
  "secure-distributions": "shield",
  dispatches: "dispatch",
  campaigns: "campaign",
  senders: "signature",
  recipients: "contacts",
  schedules: "calendar",
  pdfChecks: "documentCheck",
  administrationOverview: "overview",
  administrationActivity: "dispatch",
  administrationConsumption: "chart",
  administrationReports: "download",
  administrationMembers: "team",
  administrationConnections: "plug",
  administrationAudit: "audit",
  administrationWebhooks: "signal",
  administrationBilling: "quote",
  administrationOperations: "operations",
  administrationSettings: "settings",
  templates: "template",
  datasets: "data",
  generations: "generation",
};
function NavigationIcon({ id, Icon }: { id: NavigationEntry; Icon: Icon }) {
  return __VBS_EDITION__ ? (
    <Glyph name={navigationGlyphs[id]} size={21} />
  ) : (
    <Icon size={21} aria-hidden="true" />
  );
}

export function App() {
  const [scenarioRevision, setScenarioRevision] = useState(0);
  return (
    <>
      {LocalPreviewControls && (
        <Suspense fallback={null}>
          <LocalPreviewControls
            onApplied={() => setScenarioRevision((value) => value + 1)}
          />
        </Suspense>
      )}
      <Application key={scenarioRevision} />
    </>
  );
}

function Application() {
  const publicLocation = usePublicLocation();
  const locale = useLocale();
  const { route, pending: routePending } = useRouteState();
  const personalRoute =
    personalPage(route) && (!publicPreview || isAdvancedLocalPreview);
  const emailPreferencesRoute = route.split("?")[0] === "/email-preferences";
  const workspaceRoute = route.startsWith("/app") && !personalRoute;
  const canonicalLocation = canonicalPublicLocation(
    window.location.pathname,
    window.location.search,
    window.location.hash,
  );
  if (
    canonicalLocation !==
    window.location.pathname + window.location.search + window.location.hash
  )
    window.history.replaceState(window.history.state, "", canonicalLocation);
  const [session, updateSession] = useState<Session | null>(null);
  const [readyContext, setReadyContext] = useState<
    "public" | "workspace" | null
  >(null);
  const ready = readyContext === (workspaceRoute ? "workspace" : "public");
  useEffect(() => {
    // Personal routes authenticate independently. A workshop session must not
    // block their first read or survive a later return to another workshop.
    setReadyContext(null);
    if (personalRoute || emailPreferencesRoute) {
      setSession(null, false);
      updateSession(null);
      return;
    }
    // Public HTML already has its language. No authenticated read may translate
    // an already visible page; private entry resolves its own session below.
    if (!workspaceRoute) {
      setSession(null, false);
      updateSession(null);
      setReadyContext("public");
      return;
    }
    // Route code and authority are independent; private reads still wait for
    // the verified session before the requested screen can mount.
    void preloadWorkspaceRoute(window.location.hash.slice(1) || "/app").catch(
      () => undefined,
    );
    let alive = true;
    const controller = new AbortController();
    readInitialWorkspaceSession(controller.signal)
      .then((s) => {
        if (alive) {
          setSession(s, !isPublicPreview);
          updateSession(s);
        }
      })
      .catch(async () => {
        if (!alive) return;
        // Authentication failed: discard the non-authoritative account hint.
        initializeLocale(true);
        const requested = window.location.hash.slice(1);
        if (
          isPublicPreview ||
          !requested.startsWith("/app") ||
          personalPage(requested)
        )
          return;
        try {
          await personalApi("/personal/session", undefined, {
            signal: controller.signal,
          });
          if (alive)
            go(
              requested === "/app"
                ? "/app/services?next=%2Fapp"
                : `/app/services?next=${encodeURIComponent(requested)}`,
            );
        } catch {
          // No personal account is authenticated; the normal sign-in remains.
        }
      })
      .finally(() => {
        if (alive) setReadyContext("workspace");
      });
    return () => {
      alive = false;
      controller.abort();
    };
  }, [personalRoute, emailPreferencesRoute, workspaceRoute]);
  useEffect(() => {
    const path = window.location.pathname;
    const publicCopy = window.location.hash.startsWith("#/")
      ? null
      : getPublicSocialCopy(path, locale);
    const information = getInformationPages()[path];
    const publicSitePage = getPublicSitePageMetadata(path);
    const article = getArticles().find(
      (item) => articlePath(item.slug) === path,
    );
    const label =
      publicSitePage?.title ??
      information?.label ??
      article?.title ??
      (path.startsWith("/assistants")
        ? msg("Assistants")
        : path === "/developers/"
          ? msg("Developers")
          : path === "/legal/"
            ? msg("Legal notice")
            : path === "/journal/"
              ? msg("The journal")
              : `${msg("Prepare your documents.")} ${msg("Choose how they travel.")}`);
    document.title =
      publicCopy?.title ??
      `${emailPreferencesRoute ? msg("Email preferences") : label} | guteneo`;
    const description =
      publicCopy?.description ??
      publicSitePage?.description ??
      information?.description ??
      article?.description ??
      (path === "/"
        ? msg(
            "Email, fax and post. Prepare in Guteneo or with your assistant, review the details, then approve your dispatch.",
          )
        : t.landing.intro);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    syncPublicSharing();
  }, [locale, emailPreferencesRoute, publicLocation]);
  useEffect(() => {
    // Private pages name their application in the tab, after the public
    // metadata effect above, instead of keeping the homepage title.
    if (!route.startsWith("/app") || emailPreferencesRoute) return;
    const path = route.split("?")[0] ?? "";
    const application = {
      personal:
        path === "/app/services"
          ? msg("Use Guteneo")
          : path === "/app/personal-account"
            ? msg("Account and security")
            : msg("My documents"),
      studio: msgIn("application", "Studio"),
      workshop: msgIn("application", "Correspondence"),
      administration: msgIn("application", "Administration"),
    }[spaceOf(path)];
    // The longest matching menu entry names the page, so tabs and history
    // tell pages of one application apart.
    const entry = [
      ...workshopNavigation,
      ...studioNavigation,
      ...administrationNavigation,
    ]
      .filter(
        (item) =>
          item.path !== "/app" &&
          (path === item.path || path.startsWith(`${item.path}/`)),
      )
      .sort((a, b) => b.path.length - a.path.length)[0];
    const pageName = entry
      ? entry.id in administrationLabels
        ? administrationLabels[entry.id as AdministrationEntry]()
        : entry.id === "secure-distributions"
          ? msg("Secure distribution")
          : entry.id === "recipients"
            ? msg("Saved recipients")
            : entry.id === "schedules"
              ? msg("Scheduled dispatches")
              : t.nav[
                  entry.id as Exclude<
                    WorkshopEntry | StudioEntry,
                    "secure-distributions" | "recipients" | "schedules"
                  >
                ]
      : path === "/app/prepare"
        ? t.dispatch.new
        : path === "/app/account"
          ? t.nav.account
          : /^\/app\/(dispatch|postal)\//.test(path)
            ? t.nav.dispatches
            : path.startsWith("/app/campaign/")
              ? t.nav.campaigns
              : path === "/app" || path === "/app/"
                ? t.nav.overview
                : undefined;
    document.title = `${pageName && pageName !== application ? `${pageName} · ` : ""}${application} | guteneo`;
  }, [route, locale, emailPreferencesRoute, publicLocation]);
  if (emailPreferencesRoute)
    return (
      <Suspense fallback={<Loading />}>
        <EmailPreferencesPage key={route} route={route} />
      </Suspense>
    );
  const publicPath = window.location.pathname;
  if (publicPath === "/invitation" || publicPath === "/invitation/")
    return <InvitationPage />;
  const information = getInformationPages()[publicPath];
  if (information)
    return (
      <InformationPage
        key={publicPath}
        content={information}
        path={publicPath}
      />
    );
  if (publicPath === "/assistants" || publicPath.startsWith("/assistants/"))
    return (
      <AssistantsPage
        key={publicPath}
        assistantId={publicPath.split("/")[2] || undefined}
      />
    );
  if (window.location.pathname === "/developers/") return <DeveloperPage />;
  if (isPublicSitePage(publicPath))
    return <PublicSitePage key={publicPath} path={publicPath} />;

  return (
    <WorkspaceRouteProvider route={route}>
      <WorkspaceApplication
        key={publicPath}
        route={route}
        routePending={routePending}
        session={session}
        updateSession={updateSession}
        ready={ready}
      />
    </WorkspaceRouteProvider>
  );
}

function WorkspaceApplication({
  route,
  routePending,
  session,
  updateSession,
  ready,
}: {
  route: string;
  routePending: boolean;
  session: Session | null;
  updateSession: (session: Session | null) => void;
  ready: boolean;
}) {
  const page = route.split("?")[0] ?? "/";
  const personalRoute =
    personalPage(page) && (!publicPreview || isAdvancedLocalPreview);
  useEffect(() => {
    if (
      session &&
      page.startsWith("/app") &&
      !isPublicPreview &&
      !personalRoute
    )
      setSession(session);
  }, [page, session, personalRoute]);
  const navigationSummary = useRef<HTMLElement>(null);
  const workspaceSwitchPending = useRef(false);
  const [navigationOpen, setNavigationOpen] = useState(
    () => window.matchMedia("(min-width: 1025px)").matches,
  );
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1025px)");
    const update = () => setNavigationOpen(desktop.matches);
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (window.matchMedia("(max-width: 1024px)").matches)
      setNavigationOpen(false);
  }, [route]);
  const capabilities = useResource<{
    scanner: string;
    registration?: { enabled: boolean };
  }>(
    page.startsWith("/app") &&
      !personalRoute &&
      (session || new URLSearchParams(window.location.search).has("auth"))
      ? "/capabilities"
      : null,
  );
  const [logoutError, setLogoutError] = useState<Error>();
  const [logoutNeedsReconnect, setLogoutNeedsReconnect] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const lastSessionRead = useRef(0);
  useEffect(() => {
    const expire = () => setSessionExpired(true);
    window.addEventListener(SESSION_EXPIRED_EVENT, expire);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, expire);
  }, []);
  useEffect(() => {
    if (personalRoute) return;
    if (!session && !sessionExpired) return;
    // Cookies are shared across tabs: reconcile a different account/workshop
    // even while this tab's previous session appeared healthy.
    let alive = true;
    let pending = false;
    let recheckRequested = false;
    let recheckTimer: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();
    const recheck = () => {
      if (document.visibilityState !== "visible") return;
      if (pending) {
        recheckRequested = true;
        return;
      }
      const now = Date.now();
      const remaining = 1000 - (now - lastSessionRead.current);
      if (remaining > 0) {
        recheckTimer ??= setTimeout(() => {
          recheckTimer = undefined;
          recheck();
        }, remaining);
        return;
      }
      clearTimeout(recheckTimer);
      recheckTimer = undefined;
      lastSessionRead.current = now;
      pending = true;
      api<Session>("/session", { signal: controller.signal })
        .then((current) => {
          if (!alive || recheckRequested) return;
          // Another account or workshop starts with fresh pages.
          if (
            current.user.id !== session?.user.id ||
            current.organization.id !== session?.organization.id
          )
            go(spaceHome[spaceOf(page)]);
          setSession(current, !isPublicPreview && page.startsWith("/app"));
          updateSession(current);
          setSessionExpired(false);
        })
        .catch((error: unknown) => {
          if (
            alive &&
            !recheckRequested &&
            error instanceof ApiError &&
            [401, 403].includes(error.status)
          )
            setSessionExpired(true);
        })
        .finally(() => {
          pending = false;
          if (alive && recheckRequested) {
            recheckRequested = false;
            recheck();
          }
        });
    };
    window.addEventListener("focus", recheck);
    document.addEventListener("visibilitychange", recheck);
    return () => {
      alive = false;
      clearTimeout(recheckTimer);
      controller.abort();
      window.removeEventListener("focus", recheck);
      document.removeEventListener("visibilitychange", recheck);
    };
  }, [sessionExpired, session, updateSession, page, personalRoute]);
  const pathname = window.location.pathname;
  if (pathname === "/journal/") return <JournalPage />;
  const article = getArticles().find(
    (item) => articlePath(item.slug) === pathname,
  );
  if (article) return <ArticlePage article={article} />;
  if (pathname === "/legal/") return <LegalPage />;
  if (page === "/legal") return <LegalPage />;
  if (!page.startsWith("/app")) return <Landing />;
  if (personalRoute)
    return (
      <WorkspaceRouteBoundary route={route}>
        <PersonalEntry route={route} />
      </WorkspaceRouteBoundary>
    );
  if (!ready)
    return (
      <div className="initial-loading">
        <Loading />
      </div>
    );
  if (!session)
    return logoutNeedsReconnect ? (
      <div className="access-page">
        <main className="access-main" id="main-content" tabIndex={-1}>
          <SessionExpiredNotice
            onReconnect={() => setLogoutNeedsReconnect(false)}
          />
        </main>
      </div>
    ) : (
      <Login
        onLogin={(current) => {
          setSessionExpired(false);
          updateSession(current);
        }}
        registrationAvailable={
          capabilities.data?.registration?.enabled === true
        }
      />
    );
  const refreshSession = async () => {
    const authority = sessionAuthorityKey();
    try {
      const updated = await api<Session>("/session");
      if (sessionAuthorityKey() !== authority) return;
      setSession(updated, !isPublicPreview);
      updateSession(updated);
    } catch (error) {
      if (sessionAuthorityKey() !== authority) return;
      if (error instanceof ApiError && [401, 403].includes(error.status)) {
        setSession(null);
        updateSession(null);
      } else throw error;
    }
  };
  const permissions = permissionsFor(session);
  let content;
  if (/^\/app\/(secure-distributions|secure-distribution)(\/|$)/.test(page))
    content = (
      <Suspense fallback={<Loading />}>
        <SecureDistributionPage route={route} session={session} />
      </Suspense>
    );
  else if (/^\/app\/distribution(\/|$)/.test(page))
    content = (
      <Suspense fallback={<Loading />}>
        <DistributionPage
          key={`${session.organization.id}:${session.user.id}:${route}`}
          route={route}
          session={session}
        />
      </Suspense>
    );
  else if (/^\/app\/studio(\/|$)/.test(page))
    content = (
      <Suspense fallback={<Loading />}>
        <DocumentStudio route={route} session={session} />
      </Suspense>
    );
  else if (/^\/app\/administration(\/|$)/.test(page))
    content = (
      <Suspense fallback={<Loading />}>
        <Administration
          key={sessionAuthorityKey(session)}
          route={route}
          session={session}
          onUpdated={refreshSession}
        />
      </Suspense>
    );
  else if (page === "/app/documents")
    content = <Documents canPrepare={permissions.prepareDispatches} />;
  else if (/^\/app\/recipients(\/|$)/.test(page))
    content =
      permissions.prepareDispatches && !isPublicPreview ? (
        <RecipientPages
          key={`${sessionAuthorityKey(session)}:${page}`}
          route={route}
        />
      ) : (
        <RolePermissionNotice />
      );
  else if (/^\/app\/schedules(\/|$)/.test(page))
    content =
      permissions.prepareDispatches && !isPublicPreview ? (
        <SchedulePages
          key={`${sessionAuthorityKey(session)}:${page}`}
          route={route}
          session={session}
        />
      ) : (
        <RolePermissionNotice />
      );
  else if (page === "/app/prepare" && !permissions.prepareDispatches)
    content = <RolePermissionNotice />;
  else if (page === "/app/prepare")
    content = (
      <>
        {new URLSearchParams(route.split("?")[1]).get("entry") === "direct" && (
          <RememberDirectChoice session={session} />
        )}
        <PrepareDispatch
          identity={sessionAuthorityKey(session)}
          simulation={session.simulation}
          workspaceName={session.organization.name}
          emailLocale={session.user.preferredLocale ?? "fr"}
          initialDocument={
            new URLSearchParams(route.split("?")[1]).get("document") ?? ""
          }
        />
      </>
    );
  else if (page.startsWith("/app/postal/"))
    content = (
      <PostalReviewPage
        key={page}
        id={page.slice("/app/postal/".length)}
        canApprove={permissions.approveDispatches}
        canPrepare={permissions.prepareDispatches}
      />
    );
  else if (page === "/app/dispatches")
    content = (
      <DispatchList
        canPrepare={permissions.prepareDispatches}
        canViewReports={permissions.viewReports}
      />
    );
  else if (page.startsWith("/app/dispatch/"))
    content = (
      <DispatchDetailPage
        key={`${route}:${sessionAuthorityKey(session)}`}
        identity={sessionAuthorityKey(session)}
        id={page.slice("/app/dispatch/".length)}
        simulation={session.simulation}
        canApprove={permissions.approveDispatches}
        canPrepare={permissions.prepareDispatches}
      />
    );
  else if (page === "/app/campaigns")
    content = (
      <Campaigns
        simulation={session.simulation}
        canPrepare={permissions.prepareDispatches}
      />
    );
  else if (page.startsWith("/app/campaign/"))
    content = <CampaignDetail id={page.slice("/app/campaign/".length)} />;
  else if (page === "/app/connection" || page.startsWith("/app/connection/"))
    content = (
      <Connection
        session={session}
        assistantId={
          page.slice("/app/connection/".length).replace(/\/$/, "") || undefined
        }
      />
    );
  else if (page === "/app/senders")
    content = (
      <Senders
        canManage={permissions.manageOrganization}
        canPrepare={permissions.prepareDispatches}
      />
    );
  else if (page === "/app/pdf-checks" || page === "/app/plan")
    content = <PdfCheckPage session={session} />;
  else if (page === "/app/account")
    content = <Account session={session} onUpdated={refreshSession} />;
  else if (page === "/app" || page === "/app/")
    content = <Overview session={session} />;
  // A mistyped address says so instead of showing Overview under it.
  else
    content = (
      <div className="notice info" role="note">
        <p>
          {msg("This page does not exist.")}{" "}
          <a href="#/app">{msg("Back to Overview")}</a>
        </p>
      </div>
    );
  const navigationLabel = (
    id: WorkshopEntry | StudioEntry | AdministrationEntry,
  ) =>
    id in administrationLabels
      ? administrationLabels[id as AdministrationEntry]()
      : id === "recipients"
        ? msg("Saved recipients")
        : id === "schedules"
          ? msg("Scheduled dispatches")
          : id === "secure-distributions"
            ? msg("Secure distribution")
            : t.nav[
                id as Exclude<
                  WorkshopEntry | StudioEntry,
                  "secure-distributions" | "recipients" | "schedules"
                >
              ];
  const routeSpace = spaceOf(page);
  const space: WorkspaceApplication =
    routeSpace === "personal" ? "workshop" : routeSpace;
  const canOpenAdministration =
    canAdminister(session) || permissions.viewReports;
  const navigation: readonly NavigationItem<
    WorkshopEntry | StudioEntry | AdministrationEntry
  >[] =
    space === "studio"
      ? studioNavigation
      : space === "administration"
        ? administrationNavigation.filter(
            (entry) =>
              canOpenAdministration &&
              (!entry.admin || canAdminister(session)) &&
              (!publicPreview || entry.id !== "administrationWebhooks"),
          )
        : workshopNavigation.filter(
            (entry) =>
              !["recipients", "schedules"].includes(entry.id) ||
              (permissions.prepareDispatches && !isPublicPreview),
          );
  const commandEntries: NavigationCommand[] = [
    ...workshopNavigation.filter(
      (entry) =>
        !["recipients", "schedules"].includes(entry.id) ||
        (permissions.prepareDispatches && !isPublicPreview),
    ),
    ...studioNavigation,
    ...administrationNavigation.filter(
      (entry) =>
        canOpenAdministration &&
        (!entry.admin || canAdminister(session)) &&
        (!publicPreview || entry.id !== "administrationWebhooks"),
    ),
  ].map((entry) => ({
    id: entry.id,
    label: navigationLabel(entry.id),
    route: entry.path,
  }));
  if (permissions.prepareDispatches)
    commandEntries.unshift({
      id: "prepare",
      label: t.dispatch.new,
      route: "/app/prepare",
    });
  const navigationName =
    space === "studio"
      ? msg("Studio navigation")
      : space === "administration"
        ? msg("Administration navigation")
        : msg("Correspondence navigation");
  const enterWorkspace = async (id: string, target: WorkspaceApplication) => {
    if (workspaceSwitchPending.current) return;
    workspaceSwitchPending.current = true;
    try {
      const authority = sessionAuthorityKey();
      const href = window.location.href;
      const navigation = clientNavigationRevision();
      if (
        !(await confirmWorkspaceSwitch(createWorkspaceSwitchPreflightEvent()))
      )
        return;
      // A dialog grants no authority and cannot outlive its original visit.
      if (
        sessionAuthorityKey() !== authority ||
        navigation !== clientNavigationRevision() ||
        window.location.href !== href
      )
        return;
      const next = await api<Session>("/account/workspace", {
        method: "POST",
        body: { organizationId: id },
      });
      if (sessionAuthorityKey() !== authority) return;
      const redirect =
        navigation === clientNavigationRevision() &&
        window.location.href === href;
      setSession(next, !isPublicPreview);
      // Remount before routing, so the previous editor cannot ask a second time.
      flushSync(() => updateSession(next));
      if (redirect) go(spaceHome[target]);
    } finally {
      workspaceSwitchPending.current = false;
    }
  };
  const logout = async () => {
    const authority = sessionAuthorityKey();
    const navigation = clientNavigationRevision();
    const href = window.location.href;
    const ownsVisit = () =>
      navigation === clientNavigationRevision() &&
      window.location.href === href;
    setLogoutError(undefined);
    try {
      await api("/logout", { method: "POST", body: {} });
      if (sessionAuthorityKey() !== authority) return;
      const redirect = ownsVisit();
      clearPendingDocumentInvitation();
      // Unmount private readers before publishing signed-out authority; a
      // delayed document navigation must not start fresh unauthenticated reads.
      flushSync(() => {
        setLogoutNeedsReconnect(true);
        updateSession(null);
      });
      setSession(null);
      // Leave the protected route before Login can restart an Auth0 SSO flow.
      if (redirect) window.location.replace("/");
    } catch (e) {
      if (sessionAuthorityKey() !== authority || !ownsVisit()) return;
      setLogoutError(e as Error);
    }
  };
  return (
    <div className="workspace workspace-v2 app-frame-v2">
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        {t.skip}
      </a>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <Brand app />
          {__VBS_EDITION__ && <EditionSignature compact />}
        </div>
        <div className="sidebar-context">
          <ApplicationSwitcher
            application={space}
            hasWorkspace
            canAdministerWorkspace={canOpenAdministration}
            canAccessBelvedere={session.canAccessBelvedere === true}
            preview={publicPreview}
          />
          <WorkspaceSwitcher
            key={session.user.id}
            application={space}
            workspace={session.organization}
            identity={sessionAuthorityKey(session)}
            preview={publicPreview}
            loadWorkspaces={async (signal) => {
              const { items } = await api<{ items?: SwitcherWorkspace[] }>(
                "/account/workspaces",
                { signal },
              );
              return Array.isArray(items) ? items : [];
            }}
            enterWorkspace={enterWorkspace}
          />
        </div>
        <details
          className="workspace-navigation"
          open={navigationOpen}
          onToggle={(event) => setNavigationOpen(event.currentTarget.open)}
          onKeyDown={(event) => {
            if (
              event.key === "Escape" &&
              window.matchMedia("(max-width: 1024px)").matches
            ) {
              event.preventDefault();
              // Native details opens before its queued toggle updates React.
              // Close the DOM too when the state is still already false.
              event.currentTarget.open = false;
              setNavigationOpen(false);
              navigationSummary.current?.focus();
            }
          }}
        >
          <summary ref={navigationSummary}>
            <List size={21} aria-hidden="true" />
            {navigationName}
          </summary>
          <nav aria-label={navigationName}>
            {/* Present on every workshop page so the entries never move. */}
            {space === "workshop" && permissions.prepareDispatches && (
              <a className="button workspace-create" href="#/app/prepare">
                <Plus size={19} aria-hidden="true" />
                {t.dispatch.new}
              </a>
            )}
            {navigation
              .filter((n) => !publicPreview || n.id !== "secure-distributions")
              .map(({ id, path, Icon }) => (
                <a
                  key={id}
                  href={`#${path}`}
                  onClick={() => {
                    if (window.matchMedia("(max-width: 1024px)").matches) {
                      setNavigationOpen(false);
                      // A changed route moves focus in useRoute. Schedule it
                      // here only when opening the already selected page.
                      if (route === path)
                        requestAnimationFrame(() =>
                          document
                            .getElementById("main-content")
                            ?.focus({ preventScroll: true }),
                        );
                    }
                  }}
                  aria-current={
                    navigationEntryFor(route) === id ? "page" : undefined
                  }
                >
                  <NavigationIcon id={id} Icon={Icon} />
                  <span>{navigationLabel(id)}</span>
                </a>
              ))}
          </nav>
        </details>
        {/* Sign-out lives in the account menu, outside the navigation. */}
        <div className="sidebar-account">
          <WorkspaceIdentity session={session} onLogout={logout} />
        </div>
      </aside>
      <div className="workspace-main">
        <div className="workspace-tools" key={sessionAuthorityKey(session)}>
          <CommandPalette commands={commandEntries} />
          <ActionOutcomeTray />
        </div>
        {session.simulation && (
          <div className="simulation-banner" role="note">
            <span className="simulation-stamp">{t.simulation}</span>
            <p>
              {t.simulationBody}
              {publicPreview && (
                <span className="scanner-warning">
                  {msg(
                    "Preview in this tab only. Data resets when you reload.",
                  )}
                </span>
              )}
              {capabilities.data?.scanner ===
                "disabled_in_local_simulation" && (
                <span className="scanner-warning">{t.scanDisabled}</span>
              )}
            </p>
          </div>
        )}
        {sessionExpired && (
          <SessionExpiredNotice
            onReconnect={() => {
              // Local and preview sign-in happen in this page; the hash keeps
              // the current route for the next session.
              setSession(null);
              updateSession(null);
              setSessionExpired(false);
            }}
          />
        )}
        {/* A new identity starts from fresh pages, without the previous state. */}
        <TableViewScope
          value={{
            userId: session.user.id,
            workspaceId: session.organization.id,
            area: "workspace",
          }}
        >
          <main
            id="main-content"
            tabIndex={-1}
            inert={routePending}
            aria-busy={routePending || undefined}
            key={`${session.organization.id}:${session.user.id}`}
          >
            <DateTimezone />
            <ApplicationTimeScope>
              <ErrorNotice error={logoutError} />
              <WorkspaceRouteBoundary route={route}>
                <Suspense fallback={<Loading />}>{content}</Suspense>
              </WorkspaceRouteBoundary>
            </ApplicationTimeScope>
          </main>
        </TableViewScope>
      </div>
    </div>
  );
}
