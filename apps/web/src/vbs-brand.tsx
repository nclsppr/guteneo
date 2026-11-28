import { useDarkImageMedia } from "./theme-media";

/**
 * Victor Buck Services co-branding for the separately built
 * "guteneo by victor buck services" edition (docs/VBS_EDITION.md). The
 * official logo files are served unaltered by that edition's build only;
 * the guteneo portrait and lowercase wordmark keep their own rules.
 */
const logo = {
  blue: "/brand/vbs/victor-buck-services-logo-blue.svg",
  white: "/brand/vbs/victor-buck-services-logo-white.svg",
};

export function VbsLogo({
  tone = "auto",
  className,
}: {
  /** "white" for the navy edition bands, whatever the page theme. */
  tone?: "auto" | "white";
  className?: string;
}) {
  const darkMedia = useDarkImageMedia();
  const image = (
    <img
      className={className ? `vbs-logo ${className}` : "vbs-logo"}
      src={tone === "white" ? logo.white : logo.blue}
      alt="Victor Buck Services"
      width="283"
      height="133"
      decoding="async"
    />
  );
  if (tone === "white") return image;
  return (
    <picture className="vbs-logo-picture">
      <source data-theme-source="dark" media={darkMedia} srcSet={logo.white} />
      {image}
    </picture>
  );
}

/** The edition's name beside the guteneo brand: "by" and the VBS logo. */
export function EditionSignature({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={
        compact ? "edition-signature edition-signature-compact" : "edition-signature"
      }
    >
      <span className="edition-signature-by">by</span>
      <VbsLogo />
    </span>
  );
}
