import "./Themes.css";
import themesData from "../data/themes.json";
import type { Theme } from "../data/types";
import Seo from "../components/Seo";
import { DOCS_URL } from "../lib/release";

const presets = themesData as Theme[];

// The starter theme the mod itself ships in its CSS editor.
const starterCss = `/**
 * @name My Theme
 * @description Teams, but green.
 */

.fui-FluentProvider,
[class*="fui-FluentProvider"] {
  --backgroundCanvas: #1cbf52 !important;
}`;

export default function Themes() {
  return (
    <>
      <Seo
        title="Themes"
        description="Restyle Microsoft Teams with your own CSS: Teams but (actually) good has a CSS editor built into its settings panel. Changes apply live and are saved."
        path="/themes"
      />

      <header className="page-head">
        <div className="wrap">
          <h1>Themes: bring your own CSS.</h1>
          <p>
            There's a CSS editor built into the settings panel. Write a theme,
            it applies live, and it's still there next time Teams starts.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="picker-title">
        <div className="wrap">
          <h2 className="visually-hidden" id="picker-title">
            Theme options
          </h2>
          <ul className="hollows">
            <li className="hollow hollow--real">
              <b>Default (Teams)</b>
              <span>Stock look. For the purists.</span>
            </li>
            <li className="hollow hollow--real hollow--code">
              <pre aria-hidden="true">{`--backgroundCanvas:\n  #1cbf52;`}</pre>
              <b>Custom Themes</b>
              <span>Your CSS, in a built-in editor.</span>
            </li>
            <li className="hollow hollow--real">
              <b>Example Theme</b>
              <span>A starting point to copy.</span>
            </li>
            {presets.length > 0 ? (
              presets.map((t) => (
                <li key={t.name} className="hollow hollow--real hollow--preset">
                  <span className="hollow__swatches" aria-hidden="true">
                    {[t.colors.secondary, t.colors.primary, t.colors.accent].map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </span>
                  <b>{t.name}</b>
                  <span>{t.description}</span>
                </li>
              ))
            ) : (
              <li className="hollow">
                <span>Official presets: not printed yet</span>
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="write-title">
        <div className="wrap write">
          <div>
            <h2 className="h-section" id="write-title">
              Write one in a minute.
            </h2>
            <ol className="write__steps">
              <li>
                Open Teams settings, then the <b>Teams but (actually) good</b>{" "}
                tab.
              </li>
              <li>
                Under Themes, pick <b>Custom Themes</b>. The editor opens with a
                starter theme.
              </li>
              <li>Change a value. Teams updates as you type.</li>
            </ol>
            <p className="prose">
              Teams is built on Fluent UI, so most colours are CSS variables you
              can override.{" "}
              <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">
                More in the docs
              </a>
              .
            </p>
          </div>
          <figure className="code">
            <figcaption>custom.css</figcaption>
            <pre>
              <code>{starterCss}</code>
            </pre>
          </figure>
        </div>
      </section>
    </>
  );
}
