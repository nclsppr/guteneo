import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { isPublicPreview } from "./api";
import { workspaceEntryHref } from "./auth-navigation";
import {
  HouseSketch,
  OfficeSketch,
  RackSketch,
  SplashScene,
} from "./blueprint-sketches";
import { Glyph, type GlyphName } from "./guteneo-icons";
import { t } from "./locale";
import { msg } from "./messages";
import {
  PublicFooter,
  PublicHeader,
  PublicHomeClosing,
  scrollToPublicSection,
} from "./public-chrome";
import {
  HomepageControl,
  HomepageJournal,
  HomepagePricing,
  usePublicFragment,
} from "./public-homepage";
import { VbsLogo } from "./vbs-brand";
import { Emphasis, VBS_WEBSITE, useRevealOnce } from "./vbs-public";

const revealedGroups =
  ".vbs-home :is(.vbs-audience-grid, .vbs-steps, .vbs-channels, .vbs-credentials, .vbs-group-figures, .public-home-price-links, .public-home-stories)";

/**
 * Homepage of the "guteneo by victor buck services" edition. It keeps the
 * canonical homepage's anchors, pricing, approval, journal, closing
 * invitation and shared footer, and adds the B2B/B2C offer and the Victor
 * Buck Services credentials. Facts about VBS are attributed to VBS: they are
 * not certifications of the Guteneo service.
 */
export function VbsHomepage() {
  usePublicFragment();
  useRevealOnce(revealedGroups);
  const steps: { glyph: GlyphName; title: string; text: string }[] = [
    {
      glyph: "document",
      title: msg("Prepare"),
      text: msg("Import a PDF or generate it in Studio."),
    },
    {
      glyph: "review",
      title: msg("Check"),
      text: msg("Document, recipient, options and price"),
    },
    {
      glyph: "approval",
      title: msg("Approve"),
      text: msg("Your approval, in Guteneo."),
    },
    {
      glyph: "tracking",
      title: msg("Track"),
      text: msg("Follow each event until delivery."),
    },
  ];
  const channels: { glyph: GlyphName; label: string }[] = [
    { glyph: "email", label: msg("Email") },
    { glyph: "fax", label: msg("Fax") },
    { glyph: "letter", label: t.channels.postal },
  ];
  const credentials: { glyph: GlyphName; title: string; text: string }[] = [
    {
      glyph: "shield",
      title: msg("Support PSF"),
      text: msg("Licensed by the CSSF"),
    },
    {
      glyph: "stamp",
      title: "ISO/IEC 27001:2022",
      text: msg("Information security"),
    },
    {
      glyph: "operations",
      title: "ISO 22301:2019",
      text: msg("Business continuity"),
    },
    {
      glyph: "archive",
      title: "Tier IV",
      text: msg("Private room in a certified data centre"),
    },
  ];
  return (
    <div className="landing public-site public-home vbs-home">
      <a className="skip-link" href="#landing-main">
        {t.skip}
      </a>
      <PublicHeader home />
      <main id="landing-main" tabIndex={-1}>
        <section
          className="vbs-splash"
          id="installation"
          tabIndex={-1}
          aria-labelledby="home-title"
        >
          <div className="vbs-splash-heading">
            <a
              className="vbs-splash-badge"
              href="#victor-buck-services"
              onClick={(event) =>
                scrollToPublicSection(event, "victor-buck-services")
              }
            >
              <span className="vbs-splash-badge-tag">VBS</span>
              {msg("A 100% subsidiary of the POST Luxembourg group")}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <h1 id="home-title">
              <span className="vbs-hero-statement">
                <Emphasis
                  text={msg("Your *documents*: *prepared*, *checked*, *sent*.")}
                />
              </span>
              <em>{msg("Choose how they travel.")}</em>
            </h1>
          </div>
          <div className="vbs-splash-stage" aria-hidden="true">
            <SplashScene className="vbs-splash-scene" draw="load" />
          </div>
          <div className="vbs-splash-details">
            <p className="vbs-splash-lead">
              {msg(
                "The document dispatch SaaS for businesses and individuals: email, fax and post, approved by you.",
              )}
            </p>
            <div className="vbs-splash-actions">
              <a
                className="button primary"
                href={workspaceEntryHref("/app/prepare?entry=direct")}
              >
                {msg("Send from Guteneo")}
                <ArrowRight size={19} aria-hidden="true" />
              </a>
              <a className="button vbs-button-ghost" href="/how-it-works/">
                {msg("See how it works")}
              </a>
            </div>
          </div>
          <ul
            className="vbs-splash-proof"
            aria-label={msg("Credentials of Victor Buck Services")}
          >
            <li className="vbs-splash-proof-brand">
              <VbsLogo tone="white" />
            </li>
            <li>{msg("Support PSF")} · CSSF</li>
            <li>ISO/IEC 27001:2022</li>
            <li>ISO 22301:2019</li>
            <li>Tier IV</li>
            <li>
              <abbr title={msg("Business to business")}>B2B</abbr>
              <span aria-hidden="true"> · </span>
              <abbr title={msg("Business to consumer")}>B2C</abbr>
            </li>
          </ul>
        </section>

        <section
          className="vbs-audiences vbs-section"
          id="audiences"
          tabIndex={-1}
          aria-labelledby="vbs-audiences-title"
        >
          <h2 id="vbs-audiences-title">{msg("One service, two audiences.")}</h2>
          <div className="vbs-audience-grid">
            <article className="vbs-audience">
              <OfficeSketch className="vbs-audience-sketch" />
              <p className="vbs-tag">
                <Glyph name="business" size={20} />
                B2B
              </p>
              <h3>{msg("Businesses")}</h3>
              <p>
                {msg(
                  "Shared workspaces with four roles, templates and data in Studio, campaigns, approvals, administration and exports. Connect your assistants or the API.",
                )}
              </p>
              <a className="text-link" href="/roles/">
                {msg("Roles and permissions")}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </article>
            <article className="vbs-audience">
              <HouseSketch className="vbs-audience-sketch" />
              <p className="vbs-tag">
                <Glyph name="person" size={20} />
                B2C
              </p>
              <h3>{msg("Individuals")}</h3>
              <p>
                {msg(
                  "Send a letter, fax or email from a PDF, check the price before approving, and find the documents you receive in My documents.",
                )}
              </p>
              <a className="text-link" href="/getting-started/">
                {msg("Get started")}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>

        <section
          className="vbs-route vbs-section"
          // Older links to the dispatch steps land on this one telling.
          id="how"
          tabIndex={-1}
          aria-labelledby="vbs-route-title"
        >
          <h2 id="vbs-route-title">
            {msg("From the draft to the letterbox.")}
          </h2>
          <ol className="vbs-steps">
            {steps.map((step, index) => (
              <li key={step.glyph}>
                <span className="vbs-step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Glyph name={step.glyph} size={44} />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <ul className="vbs-channels" aria-label={msg("Channels")}>
            {channels.map((channel) => (
              <li key={channel.glyph}>
                <Glyph name={channel.glyph} size={28} />
                {channel.label}
              </li>
            ))}
          </ul>
        </section>

        <section
          className="vbs-backing"
          id="victor-buck-services"
          tabIndex={-1}
          aria-labelledby="vbs-backing-title"
        >
          <div className="vbs-backing-intro">
            <VbsLogo tone="white" className="vbs-backing-logo" />
            <h2 id="vbs-backing-title">
              {msg("Backed by Victor Buck Services.")}
            </h2>
            <p>
              {msg(
                "Since 2000, Victor Buck Services has created, produced and distributed business documents from Luxembourg for demanding sectors such as funds, banking and insurance. VBS is a 100% subsidiary of the POST Luxembourg group.",
              )}
            </p>
            <a
              className="vbs-external-link"
              href={VBS_WEBSITE}
              target="_blank"
              rel="noreferrer"
            >
              victorbuckservices.com
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <RackSketch className="vbs-backing-sketch" />
          <ul className="vbs-credentials">
            {credentials.map((credential) => (
              <li key={credential.title}>
                <Glyph name={credential.glyph} size={30} />
                <strong>{credential.title}</strong>
                <span>{credential.text}</span>
              </li>
            ))}
          </ul>
          <dl className="vbs-group-figures">
            <div>
              <dt>{msg("POST Luxembourg group turnover, 2025")}</dt>
              <dd>{msg("€985 million")}</dd>
            </div>
            <div>
              <dt>{msg("POST Luxembourg group employees, 2025")}</dt>
              <dd>{msg("4,500+")}</dd>
            </div>
          </dl>
          <p className="vbs-credentials-note">
            {msg(
              "Licences, certifications and figures of Victor Buck Services and the POST Luxembourg group, as published by Victor Buck Services.",
            )}
          </p>
        </section>

        <HomepagePricing />
        <HomepageControl />
        <HomepageJournal />
        {isPublicPreview && (
          <p className="public-home-preview">
            {msg("Interactive preview · No sign-up · No real sends")}
          </p>
        )}
        <PublicHomeClosing />
      </main>
      <PublicFooter />
    </div>
  );
}
