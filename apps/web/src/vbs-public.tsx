import { useEffect } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { BlueprintSketch, type SketchName } from "./blueprint-sketches";
import { msg } from "./messages";
import { VbsLogo } from "./vbs-brand";

/**
 * Public-site pieces of the "guteneo by victor buck services" edition.
 * Callers render them only behind the `__VBS_EDITION__` build constant, so
 * the canonical bundle drops them. See docs/VBS_EDITION.md.
 */

export const VBS_WEBSITE = "https://www.victorbuckservices.com/";

/**
 * Groups below the fold rise once when they come into view; the CSS lives
 * in edition-vbs.css. Content stays visible without JavaScript, for reduced
 * motion, and for anything already on screen when the page opens.
 */
export function useRevealOnce(selector: string) {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const groups = [...document.querySelectorAll<HTMLElement>(selector)].filter(
      (group) => group.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const group of groups) {
      group.dataset.reveal = "pending";
      observer.observe(group);
    }
    return () => {
      observer.disconnect();
      for (const group of groups) delete group.dataset.reveal;
    };
  }, [selector]);
}

/** Renders `*word*` segments of reviewed catalog copy as strong text. */
export function Emphasis({ text }: { text: string }) {
  return text
    .split("*")
    .map((part, index) =>
      index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
    );
}

const pageSketches: Partial<Record<string, SketchName>> = {
  "/how-it-works/": "review",
  "/pricing/": "pricing",
  "/getting-started/": "stairs",
  "/pdf-checks/": "accessibility",
  "/about/": "facade",
  "/legal/": "seal",
  "/privacy/": "seal",
  "/terms/": "seal",
  "/support/": "lifebuoy",
  "/roles/": "org",
  "/developers/": "api",
  "/sign-in": "key",
};

export function sketchForPage(path: string): SketchName | undefined {
  if (path.startsWith("/assistants/")) return "assistant";
  if (path.startsWith("/journal/")) return "press";
  return pageSketches[path];
}

/** The architect sketch drawn in a public page's navy introduction band. */
export function VbsPageSketch({ path }: { path: string }) {
  const name = sketchForPage(path);
  return name ? (
    <div className="vbs-intro-sketch">
      <BlueprintSketch name={name} draw="load" />
    </div>
  ) : null;
}

/** Shown once in the shared footer of every public page of the edition. */
export function VbsEndorsement() {
  return (
    <section
      className="vbs-endorsement"
      aria-labelledby="vbs-endorsement-title"
    >
      <VbsLogo tone="white" className="vbs-endorsement-logo" />
      <div className="vbs-endorsement-copy">
        <h2 id="vbs-endorsement-title">guteneo by victor buck services</h2>
        <p>
          {msg(
            "A Guteneo edition from Victor Buck Services, a 100% subsidiary of the POST Luxembourg group.",
          )}
        </p>
        <p className="vbs-endorsement-audiences">
          {msg("Document dispatch for businesses and individuals")}
          <span aria-hidden="true"> · </span>B2B<span aria-hidden="true"> · </span>
          B2C
        </p>
      </div>
      <a
        className="vbs-endorsement-link"
        href={VBS_WEBSITE}
        target="_blank"
        rel="noreferrer"
      >
        victorbuckservices.com
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
