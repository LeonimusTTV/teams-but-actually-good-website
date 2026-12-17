import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import Seo from "../components/Seo";
import StickerSheet from "../components/StickerSheet";
import SettingsShot from "../components/SettingsShot";
import InstallSteps from "../components/InstallSteps";
import DownloadButton, { ReleaseMeta } from "../components/DownloadButton";
import pluginsData from "../data/plugins.json";
import { countWord } from "../lib/words";

const pluginCount = pluginsData.length;

export default function Home() {
  const [allOn, setAllOn] = useState(false);
  const wasAllOn = useRef(false);

  // Sticking the eleventh plugin on is worth seeing: bring the title into view.
  useEffect(() => {
    if (allOn && !wasAllOn.current) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
    wasAllOn.current = allOn;
  }, [allOn]);

  return (
    <>
      <Seo
        title="Teams but (actually) good: a free, open-source Microsoft Teams mod"
        description={`Teams but (actually) good is a free, open-source mod for Microsoft Teams on Windows, macOS, Linux and in Chrome, Edge, Firefox and Safari. ${countWord(pluginCount, true)} opt-in plugins, your own CSS themes, no account.`}
        path="/"
      />

      <section className={`hero${allOn ? " hero--all-on" : ""}`}>
        <div className="wrap">
          <h1
            className="hero__title"
            aria-label={
              allOn
                ? "Teams is (actually) good. We fixed it."
                : "Teams is bad. We fixed it."
            }
          >
            <span className="hero__print" aria-hidden="true">
              Teams is{" "}
              <span className="hero__slot">
                <span className="hero__bad">bad.</span>
                <span
                  className="hero__good"
                  style={{ translate: "0 calc(-50% - 0.2em)" }}
                >
                  (actually) good.
                </span>
              </span>
            </span>
            <span
              className="hero__vinyl"
              data-drag
              data-loose
              aria-hidden="true"
            >
              We fixed it.
              <span className="hero__dot" data-drag data-loose>
                Free &amp; open source
              </span>
            </span>
          </h1>

          <div className="hero__row">
            <p className="hero__lede">
              A free, open-source mod for Microsoft Teams.{" "}
              <strong>
                {countWord(pluginCount, true)} plugins, all opt-in.
              </strong>{" "}
              Stick on the ones you want, leave the rest on the sheet.
            </p>
            <div className="hero__cta">
              <DownloadButton />
              <div className="hero__meta">
                <ReleaseMeta />
                <Link to="/download">Other platforms</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-sheet" aria-label="Plugins">
        <div className="wrap">
          <StickerSheet
            title="Your Teams, your stickers."
            onAllOnChange={setAllOn}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="proof-title">
        <div className="wrap proof">
          <div>
            <h2 className="h-section" id="proof-title">
              The real panel. Inside the real Teams.
            </h2>
            <p className="prose proof__text">
              Install it, open Teams settings, and there's a new tab. Every
              plugin is a switch. Some have their own options behind the gear.
            </p>
            <p className="prose">
              Uninstall and Teams goes back to exactly how Microsoft intended.
              For better or worse.
            </p>
          </div>
          <SettingsShot />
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

      <section className="section" aria-labelledby="close-title">
        <div className="wrap close">
          <h2 className="h-section" id="close-title">
            Just install it.
          </h2>
          <p className="prose">
            If you hate it, uninstall it. Teams goes back to exactly how
            Microsoft intended. For better or worse.
          </p>
          <div className="close__cta">
            <DownloadButton />
            <Link to="/download" className="close__all">
              All platforms
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
