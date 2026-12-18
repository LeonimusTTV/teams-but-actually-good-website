import { Download, ExternalLink } from "lucide-react";
import "./PlatformLabels.css";
import { getIcon } from "../data/iconMap";
import { detectClient, fileUrl, platforms, useReleaseVersion } from "../lib/release";

/**
 * Every platform as a label on the sheet. The visitor's OS and browser are
 * stuck on (solid, lifted); the others are still die-cut on the liner (dashed).
 */
export default function PlatformLabels() {
  const version = useReleaseVersion();
  const { os, browser } = detectClient();
  // Nothing is "yours" on a phone or tablet: os and browser are both null there.
  const mine = new Set([os?.id, browser?.platform.id]);

  return (
    <div className="labels">
      {platforms.map((p) => {
        const Icon = getIcon(p.icon);
        const isMine = mine.has(p.id);
        return (
          <article key={p.id} className={`label${isMine ? " label--mine" : ""}`}>
            <header className="label__head">
              <Icon aria-hidden="true" strokeWidth={1.75} />
              <div>
                <h3>{p.name}</h3>
                <p className="label__req">{p.requirement}</p>
              </div>
              {isMine ? <span className="label__you">You’re here</span> : null}
            </header>
            <div className="label__files">
              {p.store ? (
                <a
                  className="file-btn"
                  href={p.store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink aria-hidden="true" />
                  {p.store.label}
                </a>
              ) : null}
              {p.files.map((f, i) => (
                <a
                  key={f.label}
                  className={`file-btn${p.store || i > 0 ? " file-btn--ghost" : ""}`}
                  href={fileUrl(f, version)}
                  aria-label={`${p.name} ${f.label}`}
                >
                  <Download aria-hidden="true" />
                  {f.label}
                </a>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
