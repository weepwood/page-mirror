---
version: alpha
name: Coral Clippings
description: "A two-ground iOS style: a saturated coral flood carrying tight black serif display type, and a cool off-white paper holding white clippings of unequal size. Serif for headlines, figures and tags; a plain grotesk for everything read at small size. Coral is the only brand hue; every other colour lives inside content tiles as soft out-of-focus colour fields."
colors:
  primary: "#FF5924"
  on-primary: "#16120F"
  ink: "#16120F"
  ink-2: "#6E6862"
  ink-3: "#A9A39C"
  paper: "#F2F2F4"
  clipping: "#FFFFFF"
  cream: "#F8F0E0"
  sand: "#E9DDC6"
  sand-ink: "#4E3F26"
  hairline: "#E1DFDC"
  bar-rest: "#D8D5D0"
  object-ground: "#E7E5E2"
  night: "#0D0B0A"
  dark:
    paper: "#0D0B0A"
    clipping: "#1C1A18"
    ink: "#F4F1EC"
    ink-2: "#A9A39C"
    hairline: "#2A2724"
typography:
  flood-title: { fontFamily: New York, fontSize: 62px, fontWeight: 500, lineHeight: 0.94, letterSpacing: -2.4px }
  hero-figure: { fontFamily: New York, fontSize: 104px, fontWeight: 500, lineHeight: 0.95, letterSpacing: -5px }
  screen-title: { fontFamily: New York, fontSize: 44px, fontWeight: 500, lineHeight: 1.1, letterSpacing: -1.5px }
  section-title: { fontFamily: New York, fontSize: 22px, fontWeight: 500, lineHeight: 1.2, letterSpacing: -0.4px }
  chip: { fontFamily: New York, fontSize: 13px, fontWeight: 600, lineHeight: 1.2 }
  button: { fontFamily: SF Pro, fontSize: 17px, fontWeight: 600, lineHeight: 1.2 }
  note: { fontFamily: SF Pro, fontSize: 13px, fontWeight: 400, lineHeight: 1.35 }
  caption: { fontFamily: SF Pro, fontSize: 12px, fontWeight: 500, lineHeight: 1.3 }
rounded:
  slip: 3px
  bar: 4px
  tile: 10px
  panel: 18px
  app-tile: 27px
  hero: 28px
  feature: 32px
  sheet: 40px
  full: 9999px
spacing:
  side: 16px
  gutter: 12px
  panel-gap: 12px
  block-gap: 26px
  panel-padding: 18px
---

# Design System: Coral Clippings (iOS)

All dimensions are iOS points (the front matter writes them as `px`; 1px = 1pt), measured on a 393–440pt-wide iPhone. This file describes a *style*. The reference app it was measured from is a personal collection journal; its subject, labels and numbers are only examples — carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Coral Clippings is a poster and a pinboard. The poster is a flat, saturated coral (`#FF5924`) that floods a surface edge to edge and carries black serif type set large and tight — lines almost touching, letters tracked in, like a magazine cover. The pinboard is a cool off-white paper (`#F2F2F4`) on which white and cream "clippings" lie: small rounded tiles of unequal height, each holding exactly one thing — a quote, a short note, a number, a picture, or a soft blur of colour. The two grounds trade places from screen to screen: a browsing or summary screen is paper with at most one coral block on it; a cover or a single-item screen is all coral with paper objects resting on it.

The voice is set by the type pairing. An old-style serif at Medium weight does everything that should feel authored: screen titles, hero numbers, tag words, quotes, section names. A plain system grotesk does everything that is simply read: subtitles, notes, captions, chart labels, the label on the main button. Serif italic appears where something looks jotted down — a quote on a slip of paper, a sign-off line.

Colour discipline is strict in the chrome and loose in the content. The interface uses coral, warm near-black ink (`#16120F`), white and two warm greys — nothing else. Content tiles may hold **colour fields**: out-of-focus blends of honey, jade, rose or sky that stand in for (or sit beside) photographs and give the wall its warmth without becoming UI colour.

The small signature is the **dot chip**: a white capsule holding one coral dot and one serif word. It tags things — the selected filter, the name on a picture, a category pinned at a slight tilt to a headline.

**Key Characteristics:**
- Two grounds only: coral flood `#FF5924` and cool paper `#F2F2F4`, each running under the status bar and home indicator
- Type on coral is always ink `#16120F`, never white; white appears on coral only as paper objects (chips, slips, tiles)
- Tight Medium-weight serif for titles, figures, tags and quotes; grotesk 12–19pt for reading text
- Coral is the single brand hue: one flood surface per screen, one small pill button, the dot inside chips, a few phrases on the night card
- Content sits in clippings: 10pt-radius tiles of unequal height with a whisper of shadow, one idea each
- Colour fields (blurred multi-hue blends) stand in for pictures, covers, avatars and swatches
- Radii jump 10pt (tiles) → 18pt (panels) → 28–40pt (hero surfaces); every control is a circle or capsule
- Shadows and tilt only on things meant to look like loose paper

## 2. Color Palette & Roles

### Brand
- **Coral** (`#FF5924`): the flood. Used as (a) the whole ground of a cover or single-item screen, or (b) one hero card on a paper screen, plus (c) the small add pill, (d) the dot inside chips, (e) highlighted phrases and the sign-off on the night card. Same value in dark mode.
- **Ink on Coral** (`#16120F`): all type and glyphs on coral. Secondary type on coral is ink at 72% opacity; dividers on coral are ink at 18%; quiet circle buttons on coral are black at 10%.

### Grounds & Surfaces (Light)
- **Paper** (`#F2F2F4`): the page of every non-flood screen and of the sheet that rises over a flood. Cool, slightly bluish — not cream.
- **Clipping White** (`#FFFFFF`): tiles, panels, chips, round buttons, the dock.
- **Cream** (`#F8F0E0`) and **Sand** (`#E9DDC6`): paper tints for note tiles and lettering tiles, so the wall is not all white. Text on sand is `#4E3F26`.
- **Object Ground** (`#E7E5E2`): the neutral grey behind a drawn or photographed object inside a tile.
- **Night** (`#0D0B0A`): the night card.
- **Hairline** (`#E1DFDC`): 1pt chart baselines and row separators inside white panels.
- **Bar Rest** (`#D8D5D0`): chart bars and tracks that are not the highlighted one.

### Text
- **Ink** (`#16120F`): titles, figures, note text, chip words.
- **Ink 2** (`#6E6862`): subtitles, captions, unselected filter words.
- **Ink 3** (`#A9A39C`): chart axis labels, quotation marks, placeholders.
- **On Night**: white for prose, Coral for the phrases that matter.
- **On Ink** (the main capsule button): white, 17pt Semibold or larger.

### Colour Fields (content colour, not UI colour)
A colour field is a base fill with three to five large soft blobs of neighbouring hues, blurred until no edge remains (blur radius ≈ 13% of the tile's longer side). Use them wherever a picture would go and you have none, and for round swatches.

| Field | Base | Blobs |
|-------|------|-------|
| Honey | `#F2B45A` | `#FBDD96` · `#F08A2C` · `#D9601E` · `#F6C36B` |
| Jade | `#C9D68A` | `#F1F2BC` · `#9CC27A` · `#6FA86B` · `#DDE28F` |
| Rose | `#F0A08C` | `#FAD6BC` · `#E8647A` · `#C9423E` · `#F6B08A` |
| Smoke | `#7A3B22` | `#B85C2C` · `#34160F` · `#D98444` |
| Dawn | `#F2A766` | sky `#86A9D8` · `#B3C2E4` on top → `#F7C98A` → `#F2662A` · `#F58A4A` at the bottom |

Implementation: SwiftUI `Canvas` with a blur filter; on the web, blurred circles or layered radial gradients in a clipped box; in plain React Native a diagonal gradient from the lightest blob to the darkest will do. Never hard-edged shapes or a flat single colour.

### Dark Mode
Paper `#0D0B0A`, clippings and panels `#1C1A18`, ink `#F4F1EC`, hairline `#2A2724`. The flood stays coral with ink type. The night card becomes `#1C1A18`.

### Semantic
No green or red states. Done/selected is filled ink; an error is an ink sentence, with Coral allowed for the one word that matters.

## 3. Typography Rules

### Font Family
- **Serif**: `New York` (iOS system serif — SwiftUI `.system(design: .serif)`), Medium by default. React Native: `fontFamily: "ui-serif"` on iOS; web stack `ui-serif, "New York", "Iowan Old Style", Georgia, "Times New Roman", serif`.
- **Sans**: `SF Pro` (system default).
- **Chinese**: New York has no Chinese glyphs. Set Chinese in `PingFang SC` — Semibold where the Latin would be serif Medium (titles, figures' labels, chips), Regular for notes and prose. Drop negative tracking on Chinese and use line height 1.25 for titles, 1.6 for prose. Figures and Latin words keep the serif.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Tracking | Notes |
|------|------|------|--------|-------------|----------|-------|
| Flood Title | Serif | 62pt | 500 | 0.94 | −2.4pt | Name of the one item on a flood screen; 1–2 short centred lines; 48–54pt for long names |
| Flood Statement | Serif | 47pt | 500 | 1.0 | −1.6pt | Cover / onboarding sentence, 2–3 centred lines |
| Hero Figure | Serif | 104pt | 500 | 0.95 | −5pt | The one number in a coral hero card; 72–88pt with 3+ digits |
| Hero Label | Serif | 24pt | 500 | 1.2 | −0.4pt | Tucked under the hero figure |
| Screen Title | Serif | 44pt | 500 | 1.1 | −1.5pt | Left-aligned title of a paper screen |
| Tile Figure | Serif | 46pt | 500 | 1.0 | −1.5pt | A number inside a clipping |
| Fact Figure | Serif | 31pt | 500 | 1.1 | −0.8pt | Values in a fact strip |
| Slip Quote | Serif italic | 25pt | 400 | 1.25 | 0 | Text on a paper slip |
| Section Title | Serif | 22pt | 500 | 1.2 | −0.4pt | Heads a group on paper |
| Panel Title | Serif | 19pt | 500 | 1.2 | 0 | Top-left inside a white panel; quote tiles use the same size, centred |
| Row Title | Serif | 17pt | 500 | 1.25 | −0.2pt | First line of a list row |
| Serif Label | Serif | 15pt | 500 | 1.2 | 0 | Unselected filter words, text actions (Ink 2) |
| Chip Word | Serif | 12–15pt | 600 | 1.2 | 0 | Inside dot chips |
| Night Prose | Sans | 19pt | 400 | 1.4 | 0 | White sentence on the night card |
| Button | Sans | 17pt | 600 | 1.2 | 0 | Label on the ink capsule |
| Subtitle | Sans | 15pt | 400 | 1.3 | 0 | Under a screen title, Ink 2 |
| Note | Sans | 12.5–14pt | 400 | 1.35 | 0 | Text in a note tile, Ink |
| Caption | Sans | 11.5–13pt | 500 | 1.3 | 0 | Units, labels under figures, row meta, chart labels — Ink 2 / Ink 3 |

### Principles
- **Serif says what it is, sans explains it.** A name, a number, a tag, a quote → serif. A sentence of help, a unit, a date → sans. Never a sans screen title; never serif for body copy below 17pt.
- **Tight and stacked.** Display serif is tracked about −3% of its size; multi-line titles use line height 0.94–1.0 so lines nearly touch. Break titles by hand into short stacks, and let them end with a full stop.
- **Medium, not bold.** Serif stays at 500 (600 only in chips); sans is 400 or 500, with 600 only on the button. Sentence case; no ALL-CAPS or letter-spaced labels.
- **Centred on coral, left on paper.** Flood titles are centred; paper screens align left on the 16pt margin.
- **A figure and its label touch.** Number in serif, label right beneath it in a much smaller size, with zero or negative gap.

## 4. Component Stylings

### Buttons

**Ink Capsule (main action)**
- Full content width, 56pt tall, capsule; fill Ink `#16120F`; label Sans 17pt 600 white, centred; no shadow, no icon needed
- Pinned 8pt above the bottom safe area on a detail screen, or placed inline at the end of a form
- One per screen. Use it for the single committing action ("Save", "Start", "Do it again"). On paper it is still ink — the main action is never a coral-filled bar.

**Add Pill (create / compose)**
- 60×40pt capsule, fill Coral, white `plus` glyph 17pt bold; top-trailing in the top bar
- The only coral-filled control. For one "new item" action per screen; it never carries a text label.
- On a flood screen coral-on-coral disappears: use the Round Button there instead.

**Round Button (navigation and utility)**
- 40pt circle; on paper: fill white, glyph 15pt semibold Ink, no shadow, no border; on coral: fill black at 10%, glyph Ink
- For back, search, more, close, share. One at the leading edge, one or two at the trailing edge. Pressed: opacity 0.6.

**Large Round Control (extended — a single primary transport/timer control)**
- 68pt ink circle with a white 26pt glyph — the circular form of the ink capsule, for play/pause, record, start/stop
- Flanking secondary controls: 48pt circles, black at 10% on coral (white on paper), glyph 19pt semibold Ink, 28pt apart
- A screen has either the Large Round Control or the Ink Capsule as its hero action, not both competing; if both are needed, the capsule becomes a quiet text action (Serif 15pt 500 Ink)

**Text Action**
- Serif 15pt 500, Ink 2 on paper (Ink at 72% on coral); no underline, no chevron. For "See all", a period switcher, a context word at the trailing end of the top bar.

### Core Atoms

**Dot Chip**
- White capsule; inside, a Coral dot (diameter = 0.62 × font size) + 6pt gap + one or two words in Serif 600 Ink at 12–15pt; horizontal padding 0.78 × font size, vertical 0.42 ×; shadow `rgba(0,0,0,0.14)` blur 5 y 2
- Three jobs: the **selected** item in a filter row; a **name tag** in the bottom-left corner of a picture tile (10pt inset); a **category tag** tilted −6° and overlapping the top-right corner of a flood title
- Lowercase or sentence case, always one line (it never wraps — in a tile narrower than 150pt shorten the word or leave the chip off), never a sentence, never an icon instead of the dot. Don't use chips for counts or status badges, and don't turn every filter into a chip — only the selected one is.

**Filter Row**
- One line, 18pt above and below; the selected item is a 14pt dot chip, the others are bare Serif 15pt 500 words in Ink 2, 20pt apart, baseline-centred with the chip
- For 3–6 short categories. A segmented control or a row of outlined pills is not this style.

**Mark**
- Optional 34pt line-drawn emblem (1.4pt Ink stroke) centred above a flood statement on a cover or empty state.

**Progress Line (extended)**
- 4pt-high capsule track; on coral: track Ink at 18%, fill Ink; on paper: track `#D8D5D0`, fill Ink; optional 14pt Ink knob for a scrubber
- Values at its ends in Sans 12pt 500 (Ink at 72% on coral, Ink 2 on paper). Never a coral fill on paper, never a gradient.

### Clippings (the tiles on the wall)

Every clipping is a rectangle with 10pt continuous corners, shadow `rgba(0,0,0,0.05)` blur 3 y 1, holding one idea with no caption outside it. Heights vary from 104 to 214pt. Six kinds:

- **Colour Field Tile** — a colour field filling the tile; optionally a 12pt dot chip bottom-left naming it. *For*: an item whose identity is visual — a cover, a mood, a photo (real photographs go here too, cropped to fill). *Not for*: anything that needs more than a name.
- **Quote Tile** — white; 2–3 short centred lines in Serif 18–19pt 500, with a small `“` above and `”` below in Ink 3. *For*: a line of user text or a pulled sentence worth showing off. *Not for*: paragraphs — past three lines use a Note Tile.
- **Note Tile** — cream `#F8F0E0` (or white), 13pt padding, text top-left in Sans 12.5–14pt Ink with +2pt leading, then an optional foot line 8pt below in Sans 11–12pt 500 Ink 2 ("Category · 12 Apr"). When the clipping is a named item (an article, an episode, a task), the text may instead be its title in Serif 17pt 500, 2–3 lines, with the foot line pinned to the bottom. *For*: descriptions, reminders, excerpts, titled items with a source and date.
- **Lettering Tile** — sand `#E9DDC6`; two stacked words in Serif italic 27–36pt, colour `#4E3F26`, centred, with a thin hand-drawn underline curve. *For*: a label used as decoration — a collection name, a season, a mood word. At most one or two on a wall.
- **Figure Tile** — white, 14pt horizontal padding, vertically centred, left-aligned: a Serif 46pt figure, and a Sans 12pt 500 Ink 2 caption directly beneath. *For*: one measurement or count with its context ("85°" / "Name · 2 min"). *Not for*: a table of numbers.
- **Object Tile** — neutral ground `#E7E5E2`, one object centred with a soft contact shadow (a product shot, a drawn object, an icon-scale illustration). *For*: a physical thing. Keep the object's own colours quiet: black, white, cream, with one coral dot if it needs a brand touch.

**Lifted clipping** — one tile per wall may be pulled forward: shadow `rgba(0,0,0,0.16)` blur 14 y 8, nudged 6pt sideways and 16pt down off the grid. Use it for the newest or pinned item. Never lift more than one.

**The Wall (masonry)**
- Two columns, 12pt gutter (10pt on a sheet), 16pt side margins; each column is its own stack, so tiles never line up across columns. Alternate kinds so that two colour fields or two white tiles are not vertically adjacent; roughly one tile in three is a colour field.
- An optional opening row of three small tiles (104pt tall) may sit above the two columns.
- The wall runs off the bottom of the screen — the last tiles are cut by the edge.
- *For*: browsing a collection where items differ in kind and none outranks another. *Not for*: uniform records (transactions, messages, settings) — use the List Panel.

**Clipping Strip (a small piece of the wall for screens that are not a wall)**
- One row of two or three clippings of *different kinds and different heights* (e.g. a 150pt colour-field tile with a name chip beside a 124pt note or quote tile, tops aligned; or three 104pt tiles), 12pt gutter
- *For*: featured or newest items, shortcuts, a "pick up where you left off" pair on a home or summary screen. It is what keeps a panel-based screen from reading as a generic dashboard — see the rule under Composing a Typical Home Screen.

### Panels (white blocks on paper)

**Flood Hero Card**
- Full content width, 218pt tall (180pt when the screen is busy), 28pt continuous corners, fill Coral, no shadow
- Left: Hero Figure (Serif 104pt, Ink) 24pt from the top and 22pt from the left; Hero Label (Serif 24pt 500 Ink) tucked right under it
- Right: a **fan of three small clippings** — 86×112pt tiles with 9pt corners, rotated −13°, +11° and −2°, overlapping, the front one white or an object tile, shadow `rgba(0,0,0,0.18)` blur 10 y 6 — centred about 100pt from the trailing edge
- *For*: the single headline number or statement of a summary/home screen. The right side may instead hold a title continuation or a compact ink-on-coral element (a Progress Line, a small bar set in Ink 18% with the peak in Ink, a Large Round Control). *Not for*: lists, multiple stats, body text. At most one coral block per paper screen.
- When the hero is a sentence or a title rather than a number, set it in Serif 30–34pt 500, tracking −1pt, 2–3 lines, with a Sans 13pt 500 caption in Ink 72% above or below.

**Chart Panel**
- White, 18pt continuous corners, 18pt padding, no shadow, no border; Panel Title (Serif 19pt) top-left, 14pt above the chart
- **Bars**: 7–13 bars, 7pt gaps, top corners 4pt, bottoms square on a 1pt Hairline baseline; chart height about 156pt (96pt for a small one). Resting bars `#D8D5D0`; the one highlighted bar Ink. Minimum bar height 6pt.
- Below the baseline (6pt): first label left, last label right in Sans 11.5pt 500 Ink 3, and the highlighted bar's label centred in Ink ("13 Apr · 6").
- **Compact variant** (when the panel shares a busy screen): title and a Fact Figure with its caption at the left, 7 bars 56–64pt tall at the right, same labels beneath them.
- No gridlines, no y-axis, no legend, no value on every bar. Coral is never used for a bar on white.
- Other chart types follow the same grammar — a line chart is a 2pt Ink line with round joins and an 8pt Ink dot at the current point over the same baseline and labels; a ring is a 6pt Ink arc on a `#D8D5D0` track with a Serif figure in the middle.

**Swatch Stat Row**
- Directly on paper (no panel), 26pt above and below: 3–5 equal columns, each a 46pt colour-field circle, then a Serif 24pt number 6pt below, then a Sans 12pt 500 Ink 2 label tight under the number
- *For*: a breakdown by category where each category has a colour or picture. Also the pattern for **quick actions**: replace the colour field with a 52pt white circle holding a 20pt Ink glyph, and the number with a Sans 12pt 500 Ink 2 label — four across.

**Night Card**
- Fill Night `#0D0B0A`, 18pt corners, 20pt padding, full content width
- One sentence in Sans 19pt 400 white with +4pt leading; the two or three phrases that carry the meaning are Coral. 12pt below, a short sign-off in Serif italic 18pt 500 Coral.
- *For*: an insight, a summary in words, a tip — usually the last block of a summary screen. *Not for*: buttons, lists, numbers in a grid. One per screen.

**List Panel (extended — for uniform rows)**
- White, 18pt corners, no shadow; rows 64pt tall with 14pt horizontal padding, separated by 1pt Hairline inset 14pt on both sides (none after the last row)
- Row: a 40pt thumbnail (10pt-radius colour field/picture, or a colour-field circle) → 12pt → Row Title (Serif 17pt 500 Ink, one line) over meta (Sans 12.5pt 500 Ink 2) → trailing: a Serif 17pt figure, a Sans 12pt Ink 3 time, or a 32pt round control in `#F2F2F4` with a 13pt Ink glyph
- 3–6 rows per panel, headed by a Section Title on the paper above it (Serif 22pt, 10pt gap) with an optional Text Action at the trailing end. *For*: recent items, queues, settings, anything where every row has the same shape.

**Fact Strip**
- 3 equal columns with 1×40pt dividers between them (Ink at 18% on coral, Hairline on paper); each column a Fact Figure (Serif 31pt) with a Sans 13pt 500 caption directly beneath (Ink 72% on coral, Ink 2 on paper), centred
- 24pt above, 26pt below. *For*: two to four parameters of one item (duration, amount, temperature, date).

### Flood Screen Parts

**Feature Tile**
- The picture of a single-item screen: full content width, fills the height left between title and fact strip (at least 280pt), 32pt continuous corners, a colour field or photograph
- A 12pt dot chip may sit in the bottom-right corner (14pt inset) with a state or step

**Paper Slip**
- Lies on the feature tile, 24pt from its sides, slightly below centre, rotated −1.6°: a near-square-cornered (3pt) sheet filled with a faint white → `#F3F0EA` diagonal gradient, 24pt padding, shadow `rgba(0,0,0,0.22)` blur 12 y 8, holding 2–3 lines of Slip Quote (Serif italic 25pt Ink, left-aligned)
- *For*: the one sentence that describes the item — a note, a tagline, a lyric, a review. If the item has no sentence, leave the tile clean.

**Sheet over Flood (cover pattern)**
- The top ~280pt is coral with an optional Mark and a centred Flood Statement; a Paper sheet with 40pt top corners rises from there to the bottom and holds a top bar and the Wall
- An **app tile** — 104pt square, 27pt corners, a colour field, shadow `rgba(0,0,0,0.22)` blur 14 y 8 — straddles the seam, 58pt of it above the sheet's edge
- *For*: a landing/home cover, onboarding, an empty state, a profile header.

### Navigation

**Top Bar**
- 40pt row at the top of the content, 4pt below the safe area, 16pt side margins, transparent: a Round Button at the leading edge; at the trailing edge the Add Pill, a second Round Button, or a Serif 15pt context word. No centred title, no bar background, no hairline.
- The screen title sits 18pt below as a 44pt serif line, with a 15pt subtitle 2pt under it.

**Dock (tab bar — extended).** The reference screens have no tab bar: the wall runs to the bottom edge and navigation is the round buttons. Prefer that for products with one main surface. When the product needs persistent tabs, draw them as one more paper object:
- A white capsule floating 8pt above the bottom safe area, 16pt from the sides, 62pt tall, shadow `rgba(0,0,0,0.14)` blur 16 y 6; content scrolls underneath it
- 3–5 equal slots, each a 22pt glyph (stroke 2) with a Sans 10.5pt 500 label 3pt below
- Selected: glyph and label Ink, plus a 5pt Coral dot centred 4pt under the label (the dot chip's dot); others Ink 3. No pill behind the selected tab, no coral glyphs.
- On a flood screen the dock stays white.

**Floating add (extended).** The Add Pill in the top bar is the style's own "new" button; keep it there when you can. If the product insists on a bottom floating button: the same coral capsule at 72×52pt with a 20pt white plus, bottom-trailing, 16pt from the edge and 12pt above the dock, shadow `rgba(0,0,0,0.18)` blur 12 y 6. On a flood screen fill it Ink.

### Input Fields (extended)
- **Search / text field**: white capsule, 48pt tall, 16pt horizontal padding, no border or shadow; leading 15pt semibold magnifier in Ink; placeholder Sans 16pt Ink 3; text Sans 16pt Ink. On coral: fill black at 10%, placeholder Ink at 60%.
- **Long text**: a cream Note Tile at any height — typing on a clipping.
- **Selection**: a 24pt circle — unselected 1.5pt `#D8D5D0` ring, selected filled Ink with a white 12pt check. Switches are tinted Ink.

## 5. Layout Principles

### Spacing System
- Base unit 2pt; common steps 2, 6, 10, 12, 14, 16, 18, 20, 24, 26
- Side margin 16pt everywhere; wall gutter 12pt; panel-to-panel 12pt; between unlike blocks (panel → swatch row → night card) 26pt
- Panel padding 18pt (night card 20pt, hero card 22–24pt, note tile 13pt)
- Top bar → title 18pt; title → subtitle 2pt; title block → first content 16–18pt

### Screen Archetypes
1. **Wall** (paper) — top bar → screen title + subtitle → filter row → two-column wall running off the bottom. Libraries, feeds, galleries, search results.
2. **Summary** (paper) — top bar → screen title → Flood Hero Card → Chart Panel → Swatch Stat Row → Night Card. Stats, reviews, profiles, dashboards.
3. **Single item** (flood) — round buttons (black 10%) → centred Flood Title with a tilted dot chip → Feature Tile with a Paper Slip → Fact Strip → Ink Capsule. Detail, player, timer, confirmation. A player or timer puts a Progress Line and the Large Round Control row after the fact strip, in place of the capsule.
4. **Cover** (flood + sheet) — Mark → Flood Statement → sheet with app tile on the seam → top bar → wall.

### Composing a Typical Home Screen
A home that needs "a summary number, a small chart, quick actions, a recent list and tabs" is a Summary screen with clippings and a list, top to bottom on Paper:
1. Top bar: Round Button (search or profile) left, Add Pill right
2. Screen Title (Serif 44pt) + one Sans 15pt subtitle with the date or a count
3. **Flood Hero Card** with the summary number (or the one current item) and its label; keep the fan of clippings on its right whenever a control does not need that corner
4. Quick actions as a four-across row of 52pt white circles with captions (Swatch Stat Row pattern), 22pt above and below
5. **Chart Panel**, compact variant
6. A **Clipping Strip** for the two or three newest or featured items
7. Section Title + **List Panel** with 3–5 recent rows — or, when recent items are visual, let the strip grow into a two-column wall and drop the panel
8. Optionally a Night Card with one sentence of insight
9. The Dock floating over the bottom; give the scroll content 90pt of bottom padding

Use the pieces the product needs; keep the order. One coral block, one night card, one ink capsule at most.

**Every paper screen shows some loose paper.** Before the first screenful ends there should be at least two clippings of different kinds and three colour fields or pictures (tiles, the fan, swatches, thumbnails all count). A screen made only of the hero card and white panels is recognisably off-style: swap a panel for a strip of clippings rather than adding borders, tinted icon squares or extra accent colours.

### Whitespace Philosophy
- **Paper screens are full**: tiles and panels sit 12pt apart and the wall is cut by the bottom edge; each object is calm inside — one idea, generous padding.
- **Flood screens are sparse**: a title, one big tile, three figures, one control. Coral is the whitespace.

### Border Radius Scale
3pt paper slips · 4pt chart bar tops · 10pt clippings and thumbnails · 18pt panels and the night card · 27pt app tile · 28pt hero card · 32pt feature tile · 40pt sheet top corners · capsule/circle for all buttons, chips, the dock and swatches. Always continuous corners. Don't settle on a 12–16pt "card" radius for everything — the jump from 10 to 18 to 28+ is the system.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow | Grounds, hero card, panels, night card, round buttons, add pill, ink capsule, feature tile |
| Resting paper | `rgba(0,0,0,0.05)` blur 3 y 1 | Every clipping on the wall |
| Tag | `rgba(0,0,0,0.14)` blur 5 y 2 | Dot chips; the dock (blur 16 y 6) |
| Loose paper | `rgba(0,0,0,0.16–0.22)` blur 10–14 y 6–8 | The one lifted clipping, the hero fan, the app tile, the paper slip |

**Shadow philosophy**: a shadow means "this is a piece of paper lying on something". Small flat things on the wall get a whisper; things that overlap an edge or sit at an angle get a real, soft, downward shadow. Controls and panels get none. No coloured glows, no inner shadows, no borders as elevation, no glass or blur materials.

**Tilt** is the second depth cue: a tag at −6°, a slip at −1.6°, fan cards at ±11–13°. Only loose paper tilts — never buttons, panels, text blocks or wall tiles.

### Motion
Quiet, 200–300ms ease-out. The sheet rises over the flood with a soft spring; a tapped clipping lifts (its shadow deepens) before the push; chart bars grow once from the baseline; figures do not count up.

## 7. Do's and Don'ts

### Do
- Choose the ground first: Paper for browsing and summaries, Coral for a cover or a single item
- Set titles, figures, tags and quotes in Medium serif, tracked tight; set reading text in the grotesk
- Keep type on coral in Ink; put white on coral only as objects
- Give a paper screen one coral block at most, plus the add pill and chip dots
- Put content in clippings of different heights and kinds; use colour fields or photos for warmth
- Make controls round: 40pt circles, the coral add pill, the 56pt ink capsule
- Reuse the components for new content — a hero card for any headline number, a night card for any insight, a fact strip for any three parameters

### Don't
- Don't use a second accent hue in chrome — no blue links, green success, purple badges
- Don't set coral text on paper or white, or white text directly on coral
- Don't use sans or bold headlines
- Don't give tiles equal heights or line them up across columns
- Don't add borders or strokes around tiles, panels or buttons, or strong shadows on every card
- Don't fill chart bars, tab icons or progress with coral on paper
- Don't use rounded-rectangle buttons, outlined pills, segmented controls or tinted icon squares
- Don't stack two coral blocks, two night cards or two ink capsules on one screen

## 8. Responsive Behavior

- **375pt phones**: screen title 40pt, flood title 54pt, hero figure 88pt, hero card 180pt, wall gutter 10pt. **iPad**: the wall goes to 3–4 columns; summary blocks stay in a 560pt centred column.
- **Touch and safe areas**: round buttons 40pt drawn / 44pt hit; grounds run under the status bar (dark content) and the home indicator; the ink capsule and the dock sit 8pt above the bottom safe area. Display serif, figures and chips do not scale with Dynamic Type; notes and prose do.

## 9. Agent Prompt Guide

### Iteration Guide
1. Ground is Paper `#F2F2F4` or Coral `#FF5924` — never white, cream or grey as the page
2. Titles, figures, tags and quotes are Medium serif, tracked about −3%, lines stacked tight; everything else is the grotesk
3. On coral, type is ink — if you see white text on coral, change it or put it on an ink capsule
4. One coral block per paper screen; coral otherwise only in the add pill, chip dots and night-card phrases
5. Radii jump 10 → 18 → 28/32/40; controls are circles and capsules
6. Paper screens show loose paper: clippings of different heights and kinds, colour fields inside tiles and circles
7. Charts: `#D8D5D0` bars, one ink bar, hairline baseline, three labels
8. Shadows only on loose paper: whisper on tiles, real on the lifted tile, slip, fan and app tile
9. The reference has no tab bar and no list rows; when the product needs them, use the Dock and the List Panel exactly as specified rather than inventing new chrome
