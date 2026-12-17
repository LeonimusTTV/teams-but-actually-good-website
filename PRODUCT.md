# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mixed audience: everyone who has to use Microsoft Teams (often for work or school, not by choice) and is fed up with it, plus a developer / power-user minority who already know client mods like Vencord for Discord. The site must work for a non-technical visitor who just wants a less painful Teams, without boring the developer who wants to see what it patches and read the source.

## Product Purpose

Marketing and download site for **Teams but (actually) good**, a free, open-source client mod for Microsoft Teams ("the Vencord for Teams"). The site explains what the mod changes, lists its plugins and themes, and gets the visitor to the right installer or store page for their platform. Success = a visitor finds their platform and installs it, or goes to the docs / GitHub.

## Positioning

A client-side runtime patch for Teams, not a replacement client: a browser extension (Chromium incl. Edge, Firefox, Safari) or an optional Tauri desktop wrapper (Windows, macOS, Linux) that loads the official Teams and layers opt-in plugins and themes on top. The mod itself runs entirely in the client; the only server is the optional settings-sync API (api.teamsbutactuallygood.dev). Uninstalling returns stock Teams.

## Operating Context

- Pages: Home, Download, Plugins, Themes. Docs live at https://docs.teamsbutactuallygood.dev (FAQ at /faq). Source and releases on GitHub: https://github.com/LeonimusTTV/teams-but-actually-good.
- Data-driven: `src/data/plugins.json` (11 plugins, name/description/icon/category/enabled-by-default), `src/data/themes.json` (currently empty: no official presets yet), `src/data/platforms.json`.
- Download page reads the latest release tag from the GitHub API to build asset URLs.
- In-Teams settings panel ("Teams but (actually) good Settings") holds plugin toggles, per-plugin settings, theme picker (Default (Teams), Custom Themes, Example Theme) and an optional Sync section.

## Capabilities and Constraints

- Stack: React 19 + Vite + react-router, served as a static SPA by nginx (Docker). Client-side SEO component per route; `index.html` holds JSON-LD.
- Release assets (v0.6.5): Windows `x64-setup.exe` and `x64_en-US.msi`; macOS `aarch64.dmg` only (Apple Silicon); Linux `.AppImage`, `.deb`, `.rpm`; `extension-chrome.zip` (also used for Edge), `extension-firefox.zip`, `safari-extension-macos.zip`. Stores: Chrome Web Store, Firefox Add-ons, Edge Add-ons.
- No account required. Settings sync is optional: Discord login, upload/download of settings through api.teamsbutactuallygood.dev.
- Only the Settings plugin is on by default (and cannot be turned off); every other plugin is opt-in. Source plugin ids: Settings, NotificationBannerRemover, BetterAppBar, NeverGoIdle, BetterGifs, StartupUser, BetterInputBar, CustomName, CopyMessage, CustomEmojis, PopupChat.
- Themes: theme picker offers Default (Teams), Custom Themes (user CSS written in a built-in CodeMirror editor inside Teams) and an Example Theme. No official preset pack yet. Plugin API is planned, not done.
- Desktop app has a built-in updater (Tauri updater against GitHub releases).
- Mod source: sibling repo `../teams-but-actually-good` (single author, LeonimusT).
- Mod license: GPL-3.0. Website repository license: AGPL-3.0.
- No performance claims: nothing measures speed; do not claim Teams gets faster.

## Brand Commitments

- Name: "Teams but (actually) good", with "(actually)" as the signature beat.
- Voice: sarcastic, blunt, short sentences, at Microsoft's expense ("Teams is bad. We fixed it.", "Microslop", "For the brave. Or the misguided."). Keep it.
- Must say: "Not affiliated with or endorsed by Microsoft." Do not use Microsoft or Teams logos/branding as our own.
- The site has its own original mark: the "(a)" cobalt sticker (see DESIGN.md, Logo). The mod repo still ships the older AI-generated cat logo (`assets/tbag-logo*.png`); it is not used on the site.

## Evidence on Hand

- Real screenshot of the in-Teams settings panel (plugins grid with toggles, themes picker). The current one is French UI; the owner will provide an English capture with the same framing (Plugins + Themes, without Sync/Testing).
- No testimonials, user counts, download counts, or benchmarks. Do not fabricate chat messages, quotes, or stats.
- Discord server: in construction. No public link until it exists.

## Product Principles

1. Show the real thing. Real screenshots and the real plugin list beat illustrations of a fake Teams.
2. Every claim is checkable: it matches a plugin, a release asset, or the source.
3. The joke is in the words, not the effects. Humor in copy; the interface stays out of the way.
4. Get people to the right download in one look: platform first, format second.
5. Respect the escape hatch: opt-in plugins, uninstall restores stock Teams.
