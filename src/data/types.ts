export type PluginCategory =
  | "System"
  | "Productivity"
  | "Media"
  | "Interface"
  | "Personalization";

export interface Plugin {
  /** Plugin name in the mod's source (stable id). */
  id: string;
  name: string;
  description: string;
  icon: string;
  category: PluginCategory;
  /** On by default. Only Settings is, and it can't be turned off. */
  enabled: boolean;
}

export interface Theme {
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textMuted: string;
    border: string;
  };
  isLight?: boolean;
}

export interface PlatformFile {
  label: string;
  /** Release asset name; `${version}` is replaced by the latest release version. */
  file: string;
}

export interface Platform {
  id: string;
  icon: string;
  name: string;
  kind: "desktop" | "browser";
  requirement: string;
  files: PlatformFile[];
  store?: { label: string; url: string };
}
