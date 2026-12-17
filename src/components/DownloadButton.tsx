import { Download, ExternalLink } from "lucide-react";
import { detectPlatform, primaryLink, useReleaseVersion } from "../lib/release";

/** The orange pill: one click to the right file (or store) for the visitor's platform. */
export default function DownloadButton() {
  const version = useReleaseVersion();
  const link = primaryLink(detectPlatform(), version);
  return (
    <a
      className="btn-sticker"
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {link.external ? <ExternalLink aria-hidden="true" /> : <Download aria-hidden="true" />}
      {link.label}
    </a>
  );
}

/** Small print under a download button. */
export function ReleaseMeta() {
  const version = useReleaseVersion();
  return (
    <span>
      Free · GPL-3.0 · No account needed
      {version ? (
        <>
          {" · "}
          <span className="mono">v{version}</span>
        </>
      ) : null}
    </span>
  );
}
