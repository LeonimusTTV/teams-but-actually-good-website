---
name: Teams but (actually) good
description: A sticker sheet you peel to fix Microsoft Teams.
colors:
  liner: "#e3e8ec"
  liner-dot: "#ccd4db"
  die-line: "#8b98a4"
  ink: "#141414"
  ink-soft: "#3c434a"
  paper: "#ffffff"
  vinyl-orange: "#ff5a1f"
  vinyl-pink: "#ff2e88"
  vinyl-lime: "#c8f03c"
  vinyl-cobalt: "#2a3cff"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)"
    fontWeight: 850
    lineHeight: 1
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.92em"
rounded:
  sm: "6px"
  sticker: "18px"
  sheet: "28px"
  pill: "999px"
spacing:
  section: "clamp(72px, 10vw, 120px)"
components:
  button-primary:
    backgroundColor: "{colors.vinyl-orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  button-file:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  button-file-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

# Design System: Teams but (actually) good

## Overview

**Creative North Star: "The Sticker Sheet"**

The whole site is one sheet of vinyl stickers on its backing liner. Each fix the mod makes is a sticker. You peel it off, stick it somewhere, and it's on. The world is physical and playful, and it is honest: nothing on the page pretends to be a screenshot or a testimonial. The only product picture is the real settings panel, taped onto the liner.

Density is low and type is loud. Big black Archivo headlines sit straight on the liner. Colour comes only from the vinyl, and every element that looks peelable really can be dragged.

**Key Characteristics:**
- Pale grey-blue liner with a dot grid and dashed die-cut lines.
- Four vinyl colours, each with a job. Ink and white do the rest.
- Stickers lift with soft, real shadows. No glow, no glass, no gradients.
- Whatever looks like a sticker is draggable (on fine pointers).

## Colors

One neutral backing paper, black ink, and four saturated vinyls used like real stickers: small, flat and opaque.

### Primary
- **Peel Orange** (vinyl-orange): the one call to action (download), and the Media category.

### Secondary
- **Cobalt Vinyl** (vinyl-cobalt): the brand "(actually)" pill, the focus ring, the Interface category (with white text), and the "We fixed it." sticker.
- **Highlighter Lime** (vinyl-lime): selection, the "You're here" tag, the Productivity category, and the "(actually) good." reward sticker.
- **Hot Pink** (vinyl-pink): the Personalization category only.

### Neutral
- **Liner** (liner): the page background, always with the liner-dot grid.
- **Die Line** (die-line): dashed outlines of empty slots and secondary platform labels.
- **Ink** (ink): text, the System category, and solid buttons. **Ink Soft** (ink-soft): secondary text.
- **Paper** (paper): sticker edges, the screenshot frame, and code cards.

### Named Rules
**The Vinyl Job Rule.** Every vinyl colour has a role (action, brand, category, reward). Never use one as decoration.

## Typography

**Display and body font:** Archivo variable (self-hosted, 100–900).
**Label/Mono font:** the system monospace stack, for versions and file names only.

**Character:** a heavy grotesque that reads like a print run on vinyl. Weight does the work, never colour gradients.

### Hierarchy
- **Display** (900, clamp 3–6rem, line-height 0.95): page titles and the hero only.
- **Headline** (850, clamp 2.2–3.6rem): section headings, no kicker above them.
- **Body** (400, 1.12rem, 1.5): prose, 60–68ch max.
- **Label** (mono, 0.92em): version numbers and file names.

### Named Rules
**The No-Kicker Rule.** Headings stand alone. No small uppercase labels above them.

## Layout

The content sits in a centred `.wrap` with generous section rhythm (spacing.section). Pages open with a `page-head`: the display title on the left and the action on the right, stacked on mobile. Below 700px, the nav becomes a horizontally scrollable row under the brand, and dragging turns off so touch scrolling stays native. The hero title breaks into three lines, with "bad." on its own line.

## Elevation & Depth

Depth means stickers lifting off the liner. Three soft shadow steps: lift (resting sticker or button), lift-hi (hover, or a placed hero sticker) and lift-drag (while dragging). Shadows are blurred and slightly offset downward, never hard offset blocks. Slots that are empty or off are flat dashed outlines.

### Named Rules
**The Peel Rule.** Only things you could physically peel get a shadow. Text, sections and the liner stay flat.

## Shapes

Pills (999px) for buttons and small stickers, a soft 18px radius for plugin stickers, and 28px for the sheet. Stickers carry a small random tilt (`--tilt`) that grows when hovered or dragged. Die lines are 2px dashed. The screenshot is a slightly rotated white-framed print.

## Components

### Buttons
- **Primary (`btn-sticker`):** an orange pill with ink text, Archivo 1.25rem and a lift shadow. Hover rises 2px with a −1° tilt; active presses back down.
- **File buttons:** a solid ink pill for the main file, and a ghost pill with a 2px inset ink ring for alternative files.
- **Focus:** a cobalt focus ring everywhere.

### Plugin sticker (signature)
- An opaque vinyl in its category colour with a white edge, Lucide icon, name and one-line description.
- **Off:** in its slot, flat. **On:** lifted with lift. **Moved:** dragged off its slot, which leaves a dashed die-cut hole.
- Settings is always on (`aria-disabled`).
- When all eleven are on, the lime "(actually) good." sticker slaps over "bad." in the hero.

### Platform label
- Detected platform: a solid white label with a lime "You're here" tag. Other platforms: dashed outline labels.

### Logo
- **The mark:** the brand "(actually)" pill boiled down to "(a)": a cobalt rounded-square sticker with a white die-cut edge, a −6° tilt, white Archivo 900 glyphs (outlined, no font needed) and the bottom-right corner peeling up to show the white back. Files: `public/logo.svg`, `public/apple-touch-icon.png` (on the liner, with a soft lift).
- **Small sizes:** the favicon drops the peel, tilts only −3° and uses bigger, looser glyphs (`public/favicon.svg`, and `favicon.ico` 32/48). The 16px icon is upright so it stays sharp.
- **Header:** keeps the text wordmark with its draggable pill; the mark would only repeat "(actually)" next to it.
- Never put the mark on gradients, recolour it outside cobalt/white, or pair it with Microsoft or Teams logos.

### Navigation
- Ink text links; the active one is solid. The brand "(actually)" pill is a draggable cobalt sticker. Double-click sends it home.

## Do's and Don'ts

### Do:
- **Do** put new features on the sheet as stickers in their category colour.
- **Do** use Lucide SVG icons, never unicode glyphs.
- **Do** keep every claim checkable against the mod's code and its GitHub release.

### Don't:
- **Don't** add dark mode glows, gradients, particles, custom cursors or 3D tilt cards. They are what the redesign removed.
- **Don't** draw fake UI or fake screenshots in CSS. Use real captures only.
- **Don't** use hard offset (neobrutalist) shadows.
- **Don't** add performance claims.
