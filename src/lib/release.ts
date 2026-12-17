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

/** Best guess at the visitor's platform. Browsers we ship a store extension for win over the OS. */
export function detectPlatform(): Platform {
  const ua = typeof navigator === "undefined" ? "" : navigator.userAgent;
  let id = "windows";
  if (/Edg\//.test(ua)) id = "edge";
  else if (/Firefox\//.test(ua)) id = "firefox";
  else if (/Windows/.test(ua)) id = "windows";
  else if (/Macintosh/.test(ua)) id = "macos";
  else if (/Linux/.test(ua) && !/Android/.test(ua)) id = "linux";
  return platforms.find((p) => p.id === id) ?? platforms[0];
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
export function primaryLink(p: Platform, version: string | null) {
  return {
    label: p.kind === "browser" ? `Add to ${p.name}` : `Download for ${p.name}`,
    href: p.store ? p.store.url : fileUrl(p.files[0], version),
    external: Boolean(p.store),
  };
}
