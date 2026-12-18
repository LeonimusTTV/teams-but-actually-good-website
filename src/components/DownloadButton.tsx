import { Download, ExternalLink, MonitorSmartphone } from "lucide-react";
import { detectClient, primaryLink, useReleaseVersion } from "../lib/release";

type Link = ReturnType<typeof primaryLink>;

function StickerLink({ link, variant }: { link: Link; variant?: "paper" }) {
  return (
    <a
      className={`btn-sticker${variant ? ` btn-sticker--${variant}` : ""}`}
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {link.external ? <ExternalLink aria-hidden="true" /> : <Download aria-hidden="true" />}
      {link.label}
    </a>
  );
}

/**
 * The orange pill: one click to the desktop app for the visitor's OS. When
 * their browser has an extension, a white pill next to it adds that too.
 * On a phone or tablet there is nothing to install, so it says so instead.
 */
export default function DownloadButton() {
  const version = useReleaseVersion();
  const { os, browser } = detectClient();
  if (!os) {
    return (
      <span className="dl-buttons">
        <span className="btn-sticker btn-sticker--paper btn-sticker--note">
          <MonitorSmartphone aria-hidden="true" />
          Desktop only. Not on phones.
        </span>
      </span>
    );
  }
  return (
    <span className="dl-buttons">
      <StickerLink link={primaryLink(os, version)} />
      {browser ? (
        <StickerLink
          link={primaryLink(browser.platform, version, browser.name)}
          variant="paper"
        />
      ) : null}
    </span>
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
