import "./Download.css";
import Seo from "../components/Seo";
import PlatformLabels from "../components/PlatformLabels";
import InstallSteps from "../components/InstallSteps";
import DownloadButton, { ReleaseMeta } from "../components/DownloadButton";
import { RELEASES_URL } from "../lib/release";

const faq = [
  {
    q: "Is it safe?",
    a: "It's open source: read every line. The mod runs in your Teams client. The only server is the optional settings sync.",
  },
  {
    q: "Will Microsoft ban me?",
    a: "It's a client-side mod. Use your judgment in corporate environments.",
  },
  {
    q: "How do updates work?",
    a: "The desktop app has a built-in updater. Store extensions update through their store.",
  },
  {
    q: "Do I need an account?",
    a: "No. Syncing your settings across machines is optional, through a Discord login.",
  },
  {
    q: "Desktop app or extension?",
    a: "The desktop app wraps Teams in its own window. The extension patches the Teams web app in the browser you already use. Same plugins either way.",
  },
  {
    q: "Can I uninstall it?",
    a: "Yes, like any other app or extension. Teams goes back to exactly how Microsoft intended. For better or worse.",
  },
];

export default function Download() {
  return (
    <>
      <Seo
        title="Download"
        description="Download Teams but (actually) good for Windows, macOS (Apple Silicon) and Linux, or add it to Chrome, Edge, Firefox or Safari. Free, open source, no account needed."
        path="/download"
      />

      <header className="page-head">
        <div className="wrap dl-head">
          <div>
            <h1>Every platform it runs on.</h1>
            <p>Desktop app or browser extension. No account, no license key.</p>
          </div>
          <div className="dl-head__cta">
            <DownloadButton />
            <span className="dl-head__meta">
              <ReleaseMeta />
            </span>
          </div>
        </div>
      </header>

      <section className="section" aria-label="Platforms">
        <div className="wrap">
          <PlatformLabels />
          <p className="dl-note">
            Need an older version or checksums? Every file is on the{" "}
            <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
              GitHub release page
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="install-title">
        <div className="wrap">
          <h2 className="h-section" id="install-title">
            Three moves. No account.
          </h2>
          <InstallSteps />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap">
          <h2 className="h-section" id="faq-title">
            Questions you might have.
          </h2>
          <dl className="faq">
            {faq.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
