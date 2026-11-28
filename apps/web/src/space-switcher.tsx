import { serviceHref } from "./service-origin";
import { isAdvancedLocalPreview, useLocalBelvedereHref } from "./local-preview";
import {
  CaretDown,
  Check,
  EnvelopeSimple,
  Files,
  PenNib,
  Plus,
  SlidersHorizontal,
  ShieldCheck,
  type Icon,
} from "@phosphor-icons/react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { getSessionAuthorityKey, subscribeSessionAuthority } from "./api";
import { Glyph, type GlyphName } from "./guteneo-icons";
import {
  clientNavigationRevision,
  subscribeClientNavigation,
} from "./client-navigation";
import { spaceHome, type ApplicationSpace } from "./app-routes";
import { workspaceBridgeRoute } from "./workspace-entry";
import { ErrorNotice, NAVIGATION_PANEL_OPEN, useAction } from "./components";
import { msg, msgIn } from "./messages";
import "./space-switcher.css";

/** Applications that work inside the current workspace session. */
export type WorkspaceApplication = Exclude<ApplicationSpace, "personal">;
/** A membership; the current workspace always comes from the active session. */
export type SwitcherWorkspace = { id: string; name: string };

function initial(name: string) {
  return Array.from(name.trim())[0]?.toLocaleUpperCase() ?? "";
}

/** Open state shared by both switchers: any navigation, Escape or outside press closes. */
function usePanel() {
  const navigation = useSyncExternalStore(
    subscribeClientNavigation,
    clientNavigationRevision,
    clientNavigationRevision,
  );
  const authority = useSyncExternalStore(
    subscribeSessionAuthority,
    getSessionAuthorityKey,
    getSessionAuthorityKey,
  );
  const [openOn, setOpenOn] = useState<{
    navigation: number;
    authority: string;
  }>();
  // A pending route can commit after a newer panel opens. Its accepted visit
  // already owns that panel; only a later visit or authority epoch closes it.
  const open =
    openOn?.navigation === navigation && openOn.authority === authority;
  const area = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const close = () => setOpenOn(undefined);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!area.current?.contains(event.target as Node)) setOpenOn(undefined);
    };
    // Safari does not focus a clicked button, so Escape may reach the document.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpenOn(undefined);
      trigger.current?.focus();
    };
    const anotherPanel = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) setOpenOn(undefined);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape, true);
    document.addEventListener(NAVIGATION_PANEL_OPEN, anotherPanel);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape, true);
      document.removeEventListener(NAVIGATION_PANEL_OPEN, anotherPanel);
    };
  }, [open, id]);
  return {
    open,
    area,
    trigger,
    id,
    close,
    toggle: () => {
      if (open) close();
      else {
        document.dispatchEvent(
          new CustomEvent(NAVIGATION_PANEL_OPEN, { detail: id }),
        );
        setOpenOn({
          navigation: clientNavigationRevision(),
          authority: getSessionAuthorityKey(),
        });
      }
    },
    // Safari blurs without a target when a pointer selects an item.
    onBlur: (event: React.FocusEvent<HTMLDivElement>) => {
      if (
        event.relatedTarget &&
        !event.currentTarget.contains(event.relatedTarget)
      )
        close();
    },
  };
}

const applications: {
  id: ApplicationSpace | "belvedere";
  Icon: Icon;
  /** Duotone glyph of the guteneo by victor buck services edition. */
  glyph: GlyphName;
  name: () => string;
  needsWorkspace: boolean;
}[] = [
  {
    id: "studio",
    Icon: PenNib,
    glyph: "nib",
    name: () => msgIn("application", "Studio"),
    needsWorkspace: true,
  },
  {
    id: "workshop",
    Icon: EnvelopeSimple,
    glyph: "correspondence",
    name: () => msgIn("application", "Correspondence"),
    needsWorkspace: true,
  },
  {
    id: "personal",
    Icon: Files,
    glyph: "myDocuments",
    name: () => msg("My documents"),
    needsWorkspace: false,
  },
  {
    id: "administration",
    Icon: SlidersHorizontal,
    glyph: "administration",
    name: () => msgIn("application", "Administration"),
    needsWorkspace: true,
  },
  {
    id: "belvedere",
    Icon: ShieldCheck,
    glyph: "belvedere",
    name: () => "Belvédère",
    needsWorkspace: false,
  },
];

/**
 * Which application the person uses. Studio and Correspondence work in the
 * current workspace; without one they lead to choosing or creating it first.
 */
export function ApplicationSwitcher({
  application,
  hasWorkspace,
  canAdministerWorkspace = false,
  canAccessBelvedere = false,
  preview = false,
}: {
  application: ApplicationSpace | "belvedere";
  hasWorkspace: boolean;
  /** Current-workspace administration or report permission; reads recheck it. */
  canAdministerWorkspace?: boolean;
  /** Server-projected hint only; the protected route checks authority again. */
  canAccessBelvedere?: boolean;
  /** The ordinary public fixture offers read-only Studio and Correspondence. */
  preview?: boolean;
}) {
  const panel = usePanel();
  const localBelvedereHref = useLocalBelvedereHref(canAccessBelvedere);
  const current = applications.find((item) => item.id === application)!;
  const label = (
    <>
      <span className="space-switcher-mark" aria-hidden="true">
        {__VBS_EDITION__ ? (
          <Glyph name={current.glyph} size={18} />
        ) : (
          <current.Icon size={18} />
        )}
      </span>
      <span className="space-switcher-label">
        <strong>{current.name()}</strong>
      </span>
    </>
  );
  return (
    <div
      ref={panel.area}
      className="space-switcher application-switcher"
      onBlur={panel.onBlur}
    >
      <button
        ref={panel.trigger}
        type="button"
        className="space-switcher-trigger"
        aria-expanded={panel.open}
        aria-controls={panel.id}
        aria-label={msg("Application: {0}", current.name())}
        onClick={panel.toggle}
      >
        {label}
        <CaretDown size={16} aria-hidden="true" />
      </button>
      {/* Not a nav element: sidebar navigation styles must not apply here. */}
      <div
        id={panel.id}
        role="navigation"
        className="space-switcher-panel"
        aria-label={msg("Applications")}
        hidden={!panel.open}
      >
        <ul>
          {applications
            .filter(
              (item) =>
                (!preview ||
                  isAdvancedLocalPreview ||
                  ["studio", "workshop"].includes(item.id)) &&
                (item.id !== "belvedere" || canAccessBelvedere) &&
                // Without an active workspace the entry leads to choosing one.
                (item.id !== "administration" || canAdministerWorkspace),
            )
            .map((item) => (
              <li key={item.id}>
                <a
                  href={
                    item.id === "belvedere"
                      ? isAdvancedLocalPreview
                        ? localBelvedereHref
                        : serviceHref("/belvedere")
                      : `${application === "belvedere" ? "/" : ""}#${item.needsWorkspace && !hasWorkspace ? workspaceBridgeRoute(spaceHome[item.id]) : spaceHome[item.id]}`
                  }
                  target={
                    item.id === "belvedere" && isAdvancedLocalPreview
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.id === "belvedere" && isAdvancedLocalPreview
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-current={item.id === application ? "true" : undefined}
                  onClick={panel.close}
                >
                  {__VBS_EDITION__ ? (
                    <Glyph name={item.glyph} size={18} />
                  ) : (
                    <item.Icon size={18} aria-hidden="true" />
                  )}
                  {item.name()}
                  {item.id === application && (
                    <Check size={16} aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * The workspace Studio, Correspondence and Administration work in, and the
 * person's other memberships. Personal documents never depend on it.
 */
export function WorkspaceSwitcher({
  application,
  workspace,
  identity,
  preview = false,
  loadWorkspaces,
  enterWorkspace,
}: {
  application: WorkspaceApplication;
  workspace: SwitcherWorkspace;
  /**
   * Changes with the account, the workspace or its authority. A list read for
   * an earlier identity is never shown, and its late answer is discarded.
   */
  identity: string;
  /** The fictional public preview offers no other workspace. */
  preview?: boolean;
  /** Read when the panel opens for an identity; never on page load. */
  loadWorkspaces: (signal: AbortSignal) => Promise<SwitcherWorkspace[]>;
  enterWorkspace: (id: string, space: WorkspaceApplication) => Promise<void>;
}) {
  const panel = usePanel();
  const [listing, setListing] = useState<{
    identity: string;
    items: SwitcherWorkspace[];
  }>();
  const workspaces = listing?.identity === identity ? listing.items : undefined;
  const reading = useRef<AbortController | null>(null);
  const load = useAction();
  const enter = useAction();
  const groupId = useId();
  // A new identity abandons the read started for the previous one.
  useEffect(
    () => () => {
      reading.current?.abort();
      reading.current = null;
    },
    [identity],
  );
  const read = () => {
    const controller = new AbortController();
    reading.current = controller;
    void load.run(async (view) => {
      try {
        const items = await view.wait(loadWorkspaces(controller.signal));
        if (!controller.signal.aborted) setListing({ identity, items });
      } catch (error) {
        view.checkpoint();
        if (!controller.signal.aborted) throw error;
      } finally {
        if (reading.current === controller) reading.current = null;
      }
    });
  };
  const label = (
    <>
      <span className="space-switcher-mark" aria-hidden="true">
        {initial(workspace.name)}
      </span>
      <span className="space-switcher-label">
        <strong>{workspace.name}</strong>
      </span>
    </>
  );
  if (preview && !isAdvancedLocalPreview)
    return (
      <div className="space-switcher workspace-switcher">
        <div className="space-switcher-trigger space-switcher-static">
          {label}
        </div>
      </div>
    );
  const others = (workspaces ?? []).filter((item) => item.id !== workspace.id);
  return (
    <div
      ref={panel.area}
      className="space-switcher workspace-switcher"
      onBlur={panel.onBlur}
    >
      <button
        ref={panel.trigger}
        type="button"
        className="space-switcher-trigger"
        aria-expanded={panel.open}
        aria-controls={panel.id}
        title={workspace.name}
        onClick={() => {
          if (!panel.open && !workspaces && !reading.current) read();
          panel.toggle();
        }}
      >
        <span className="sr-only">{msg("Workspace: {0}", "")}</span>
        {label}
        <CaretDown size={16} aria-hidden="true" />
      </button>
      <div
        id={panel.id}
        role="navigation"
        className="space-switcher-panel"
        aria-label={msg("Workspaces")}
        hidden={!panel.open}
      >
        <ul>
          <li className="space-switcher-current" aria-current="true">
            <span className="space-switcher-mark" aria-hidden="true">
              {initial(workspace.name)}
            </span>
            {workspace.name}
            <Check size={16} aria-hidden="true" />
          </li>
        </ul>
        {others.length > 0 && (
          <section aria-labelledby={groupId}>
            <p id={groupId} className="space-switcher-group">
              {msg("Other workspaces")}
            </p>
            <ul>
              {others.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={enter.pending}
                    onClick={() =>
                      void enter.run(async (view) => {
                        try {
                          await view.wait(enterWorkspace(item.id, application));
                        } catch (error) {
                          view.checkpoint();
                          // A refused membership is read again before it is offered.
                          setListing(undefined);
                          throw error;
                        }
                      })
                    }
                  >
                    <span className="space-switcher-mark" aria-hidden="true">
                      {initial(item.name)}
                    </span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <ul>
          <li>
            <a href="#/app/services" onClick={panel.close}>
              <Plus size={16} aria-hidden="true" />
              {msg("Create or join a workspace")}
            </a>
          </li>
        </ul>
        <ErrorNotice error={load.error ?? enter.error} focusOnError={false} />
      </div>
    </div>
  );
}
