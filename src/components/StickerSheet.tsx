import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import "./StickerSheet.css";
import pluginsData from "../data/plugins.json";
import type { Plugin } from "../data/types";
import { getIcon } from "../data/iconMap";
import {
  STICKER_DROP,
  distanceFromHome,
  sendAllLooseHome,
  sendHome,
} from "../lib/drag";

const plugins = pluginsData as Plugin[];
const total = plugins.length;
const byId = (id: string) => plugins.find((p) => p.id === id) ?? plugins[0];
const defaults = (): Record<string, boolean> =>
  Object.fromEntries(plugins.map((p) => [p.id, p.enabled]));

/* Printed layout of the sheet: a hand-placed tilt per sticker, a few pill-cut ones. */
const tilts = [-3, 2, -1.5, 3, -2.5, 1, -3.5, 2.5, -1, 3, -2];
const pillCut = new Set(["BetterGifs", "CopyMessage", "PopupChat", "NotificationBannerRemover"]);

/** How far from its slot a sticker must land to count as "stuck on". */
const STUCK_DISTANCE = 44;

interface StickerSheetProps {
  id?: string;
  title: React.ReactNode;
  /** Called whenever every plugin goes on, or stops being all on. */
  onAllOnChange?: (allOn: boolean) => void;
}

export default function StickerSheet({ id, title, onAllOnChange }: StickerSheetProps) {
  const [on, setOn] = useState(defaults);
  const [moved, setMoved] = useState<Record<string, boolean>>({});
  const [shown, setShown] = useState(plugins[0].id);
  const listRef = useRef<HTMLUListElement>(null);

  const count = Object.values(on).filter(Boolean).length;
  const allOn = count === total;
  const current = byId(shown);

  useEffect(() => {
    onAllOnChange?.(allOn);
  }, [allOn, onAllOnChange]);

  // A sticker dropped far from its slot is stuck on; dropped back on its slot it's off.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const onDrop = (e: Event) => {
      const el = (e.target as Element).closest<HTMLElement>(".sticker");
      if (!el?.dataset.id) return;
      const pid = el.dataset.id;
      const locked = byId(pid).enabled;
      setShown(pid);
      if (distanceFromHome(el) < STUCK_DISTANCE) {
        sendHome(el);
        setMoved((m) => ({ ...m, [pid]: false }));
        if (!locked) setOn((o) => ({ ...o, [pid]: false }));
      } else {
        setMoved((m) => ({ ...m, [pid]: true }));
        setOn((o) => ({ ...o, [pid]: true }));
      }
    };
    list.addEventListener(STICKER_DROP, onDrop);
    return () => list.removeEventListener(STICKER_DROP, onDrop);
  }, []);

  const toggle = (p: Plugin, el: HTMLElement) => {
    setShown(p.id);
    if (p.enabled) return; // Settings is always on
    const next = !on[p.id];
    if (!next && moved[p.id]) {
      sendHome(el); // switching off peels it back onto its slot
      setMoved((m) => ({ ...m, [p.id]: false }));
    }
    setOn((o) => ({ ...o, [p.id]: next }));
  };

  const reset = () => {
    listRef.current?.querySelectorAll<HTMLElement>(".sticker").forEach(sendHome);
    sendAllLooseHome();
    setOn(defaults());
    setMoved({});
    setShown(plugins[0].id);
  };

  return (
    <div className="sheet" id={id}>
      <div className="sheet__head">
        <h2 className="sheet__title">{title}</h2>
        <div className="sheet__tally">
          <span aria-live="polite">
            {allOn ? (
              <>All {count} on. Teams is now (actually) good.</>
            ) : (
              <>
                {count} of {total} on
              </>
            )}
          </span>
          <button className="sheet__reset" type="button" onClick={reset}>
            Back to default
          </button>
        </div>
      </div>

      <ul className="sheet__stickers" ref={listRef}>
        {plugins.map((p, i) => {
          const Icon = getIcon(p.icon);
          return (
            <li
              key={p.id}
              className={`slot${pillCut.has(p.id) ? " slot--pill" : ""}${moved[p.id] ? " slot--empty" : ""}`}
            >
              <button
                type="button"
                className={`sticker c-${p.category}${moved[p.id] ? " is-moved" : ""}`}
                style={{ "--tilt": `${tilts[i % tilts.length]}deg` } as React.CSSProperties}
                aria-pressed={on[p.id]}
                aria-disabled={p.enabled || undefined}
                data-drag
                data-id={p.id}
                onClick={(e) => toggle(p, e.currentTarget)}
                onFocus={() => setShown(p.id)}
                onPointerEnter={() => setShown(p.id)}
              >
                <Icon aria-hidden="true" strokeWidth={2} />
                <span>{p.name}</span>
                <span className="sticker__tick" aria-hidden="true">
                  <Check strokeWidth={3} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="sheet__readout" aria-live="polite">
        <div>
          <b>{current.name}</b>
          <p>
            {current.description}
            {current.enabled ? " Always on." : ""}
          </p>
        </div>
        <span className="sheet__cat">{current.category}</span>
      </div>
      <p className="sheet__legend">
        Only Settings comes on by default. Everything else waits on the sheet
        until you switch it on inside Teams. This sheet is a preview: it
        doesn't change your Teams.
        <span className="drag-only">
          {" "}
          Peel a sticker off and stick it anywhere on the page to switch it on.
        </span>
      </p>
    </div>
  );
}
