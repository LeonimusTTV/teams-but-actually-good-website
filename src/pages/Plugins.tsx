import "./Plugins.css";
import pluginsData from "../data/plugins.json";
import type { Plugin, PluginCategory } from "../data/types";
import { getIcon } from "../data/iconMap";
import Seo from "../components/Seo";
import StickerSheet from "../components/StickerSheet";
import { countWord } from "../lib/words";

const plugins = pluginsData as Plugin[];
const order: PluginCategory[] = ["System", "Interface", "Productivity", "Personalization", "Media"];
const groups = order
  .map((category) => ({ category, items: plugins.filter((p) => p.category === category) }))
  .filter((g) => g.items.length > 0);

export default function Plugins() {
  const n = plugins.length;
  return (
    <>
      <Seo
        title="Plugins"
        description={`All ${n} plugins in Teams but (actually) good: what each one does, and which one is on by default. Every other plugin is opt-in.`}
        path="/plugins"
      />

      <header className="page-head">
        <div className="wrap">
          <h1>{countWord(n, true)} things we fixed.</h1>
          <p>
            All pre-installed, all opt-in. Flip each one from a new tab in Teams
            settings. Some have their own options behind the gear.
          </p>
        </div>
      </header>

      <section className="section" aria-label="Plugin sheet">
        <div className="wrap">
          <StickerSheet title="Try them on." />
        </div>
      </section>

      <section className="section" aria-labelledby="list-title">
        <div className="wrap">
          <h2 className="h-section" id="list-title">
            The full list.
          </h2>
          <div className="catalog">
            {groups.map((g) => (
              <div key={g.category} className="catalog__group">
                <h3 className={`catalog__cat c-${g.category}`} data-drag data-loose>
                  {g.category}
                </h3>
                <ul>
                  {g.items.map((p) => {
                    const Icon = getIcon(p.icon);
                    return (
                      <li key={p.id}>
                        <Icon aria-hidden="true" strokeWidth={1.75} />
                        <div>
                          <b>{p.name}</b>
                          <p>{p.description}</p>
                        </div>
                        <span className={`catalog__state${p.enabled ? " is-on" : ""}`}>
                          {p.enabled ? "Always on" : "Opt-in"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap how">
          <h2 className="h-section" id="how-title">
            How plugins work.
          </h2>
          <div className="how__cols">
            <p className="prose">
              <b>One switch each.</b> Open Teams settings, find the Teams but
              (actually) good tab, flip what you want.
            </p>
            <p className="prose">
              <b>Nothing is coupled.</b> Turn one off and the rest keep working
              exactly as before.
            </p>
            <p className="prose">
              <b>More are coming.</b> A plugin API is in the works so you can
              write your own. Not ready yet.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
