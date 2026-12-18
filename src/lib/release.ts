import { useEffect, useState } from "react";
import platformsData from "../data/platforms.json";
import type { Platform, PlatformFile } from "../data/types";

export const REPO_URL = "https://github.com/LeonimusTTV/teams-but-actually-good";
export const DOCS_URL = "https://docs.teamsbutactuallygood.dev";
export const RELEASES_URL = `${REPO_URL}/releases/latest`;
const DOWNLOAD_BASE = `${REPO_URL}/releases/latest/download/`;
const API_URL =
  "https://api.github.com/repos/LeonimusTTV/teams-but-actually-good/releases/latest";

export const platforms = platformsData as Platform[];

const byId = (id: string) => platforms.find((p) => p.id === id);

/** The browser extension that fits the visitor's browser, and what to call that browser. */
export interface BrowserMatch {
  platform: Platform;
  /** The browser's own name: "Brave" still installs from the Chrome Web Store. */
  name: string;
}

export interface Client {
  /** Phone or tablet: nothing here installs there. */
  mobile: boolean;
  /** Desktop app for the visitor's OS (Windows when unknown), or null on phones and tablets. */
  os: Platform | null;
  /** Extension for the visitor's browser, or null when none fits (phones, tablets, unknown). */
  browser: BrowserMatch | null;
}

// Client hints (Chromium only, not in TypeScript's DOM lib yet).
type NavigatorExtras = Navigator & {
  userAgentData?: { brands?: { brand: string }[]; mobile?: boolean };
  brave?: unknown;
};

/** Chromium forks that name themselves, in client hints or the user agent. */
const CHROMIUM_FORKS: { name: string; brand?: string; ua?: RegExp }[] = [
  { name: "Brave", brand: "Brave" },
  { name: "Opera GX", brand: "Opera GX" },
  { name: "Opera", brand: "Opera", ua: /OPR\// },
  { name: "Vivaldi", brand: "Vivaldi", ua: /Vivaldi\// },
  { name: "Yandex", brand: "YaBrowser", ua: /YaBrowser\// },
];

/** Phones and tablets. iPadOS Safari reports itself as a Mac, touch gives it away. */
function isMobile(nav: NavigatorExtras): boolean {
  const ua = nav.userAgent;
  const iPad = /Macintosh/.test(ua) && nav.maxTouchPoints > 1;
  return Boolean(nav.userAgentData?.mobile) || /Android|iPhone|iPad|iPod|Mobile/.test(ua) || iPad;
}

function detectBrowser(nav: NavigatorExtras): BrowserMatch | null {
  const ua = nav.userAgent;
  const brands = (nav.userAgentData?.brands ?? []).map((b) => b.brand);

  const match = (id: string, name: string) => {
    const platform = byId(id);
    return platform ? { platform, name } : null;
  };

  if (brands.includes("Microsoft Edge") || /Edg\//.test(ua)) return match("edge", "Edge");
  // Firefox and its forks (LibreWolf, Zen, Waterfox…) all keep "Firefox/" in the user agent.
  if (/Firefox\//.test(ua)) return match("firefox", "Firefox");

  const isChromium = brands.includes("Chromium") || /Chrome\/|Chromium\//.test(ua);
  if (isChromium) {
    // Brave hides from the user agent but exposes navigator.brave.
    if (nav.brave) return match("chrome", "Brave");
    const fork = CHROMIUM_FORKS.find(
      (f) => (f.brand && brands.includes(f.brand)) || (f.ua && f.ua.test(ua)),
    );
    return match("chrome", fork?.name ?? "Chrome");
  }

  if (/Safari\//.test(ua) && /Macintosh/.test(ua)) return match("safari", "Safari");
  return null;
}

function detectOs(ua: string): Platform {
  let id = "windows";
  if (/Windows/.test(ua)) id = "windows";
  else if (/Macintosh/.test(ua)) id = "macos";
  else if (/Linux/.test(ua) && !/Android/.test(ua)) id = "linux";
  return byId(id) ?? platforms[0];
}

/** Best guess at the visitor's OS and browser. */
export function detectClient(): Client {
  if (typeof navigator === "undefined") return { mobile: false, os: detectOs(""), browser: null };
  const nav = navigator as NavigatorExtras;
  // The desktop app and the extensions are desktop only: offer nothing on a phone or tablet.
  if (isMobile(nav)) return { mobile: true, os: null, browser: null };
  return { mobile: false, os: detectOs(nav.userAgent), browser: detectBrowser(nav) };
}

let versionPromise: Promise<string | null> | null = null;

function fetchVersion(): Promise<string | null> {
  versionPromise ??= fetch(API_URL)
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { tag_name?: string } | null) =>
      d?.tag_name ? d.tag_name.replace(/^v/, "") : null,
    )
    .catch(() => null);
  return versionPromise;
}

/** Latest release version, or null while loading / if GitHub can't be reached. */
export function useReleaseVersion(): string | null {
  const [version, setVersion] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    void fetchVersion().then((v) => {
      if (alive) setVersion(v);
    });
    return () => {
      alive = false;
    };
  }, []);
  return version;
}

/** Direct asset URL once the version is known; the release page otherwise. */
export function fileUrl(file: PlatformFile, version: string | null): string {
  if (!file.file.includes("${version}")) return DOWNLOAD_BASE + file.file;
  return version ? DOWNLOAD_BASE + file.file.replace("${version}", version) : RELEASES_URL;
}

/** The one link a "Download" button should use for a platform. */
export function primaryLink(p: Platform, version: string | null, name = p.name) {
  return {
    label: p.kind === "browser" ? `Add to ${name}` : `Download for ${name}`,
    href: p.store ? p.store.url : fileUrl(p.files[0], version),
    external: Boolean(p.store),
  };
}
