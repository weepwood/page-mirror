---
version: alpha
name: Daybreak Collage
description: "A cover-led iOS style: warm white page with a faint glow on the top edge, black-white-grey chrome, and all the colour handed to small typographic covers — flat in rows, or on white mats, slightly turned, with soft shadows. One phrase per screen is set in a magenta-to-amber dawn gradient. Black pill actions; tabs in a floating frosted capsule."
colors:
  dawn: ["#B5289B", "#D3273E", "#E8701F", "#F0A62E"]
  dawn-short: ["#B5289B", "#D3273E", "#DD5A1C"]
  glow: ["#FFEBC8", "#FFD9E6", "#E6DAFF"]
  light:
    page: "#FFFEFC"
    control: "#FFFFFF"
    well: "#F3F3F5"
    hairline: "#ECECEF"
    selected: "#E9E9EC"
    bar-rest: "#E3E3E8"
    ink: "#131316"
    secondary: "#6C6C73"
    tertiary: "#8E8E95"
    night: "#161618"
  dark:
    page: "#121214"
    control: "#1F1F23"
    hairline: "#2C2C31"
    ink: "#F5F5F3"
    secondary: "#A5A5AC"
    tertiary: "#77777E"
rounded:
  mark: 4px
  bar: 7px
  thumb: 10px
  chip: 13px
  card: 16px
  cover: "17% of side"
  full: 9999px
spacing:
  page-margin: 24px
  row-gap: 22px
  section-gap: 22px
  thumb-text-gap: 14px
---

# Design System: Daybreak Collage (iOS)

All dimensions are iOS points (front matter `px` = pt), measured on a 440pt-wide phone; they hold on 393pt. This file describes a *style*. The reference screens' subject matter is not part of the style; carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Daybreak Collage is a quiet white room with bright little posters in it. The page is warm white (`#FFFEFC`) from edge to edge, and at the very top a soft glow — cream, blush, lilac — rests behind the status bar and fades out a third of the way down. Every piece of interface chrome is black, white or grey, down to the black pill of the main action.

All the colour belongs to the **covers**. Every item in the product — a task, a place, a list, a person — gets a small square piece of cover art: a flat saturated field, one or two bold geometric shapes, and a short word in heavy capitals, like a miniature gig poster. Covers appear in two states. **Flat**: a 50–66pt rounded-square thumbnail at the left of a list row. **Matted**: the same art on a white mat with a soft low shadow, turned 2–7°. Matted covers overlap, drift, and run off the screen edges; they are the personality of the style, and wherever a screen has spare room, a few of them belong there.

The second signature is the **dawn phrase**. One phrase per screen — two or three words of the headline, the key number in a statement — is filled with a left-to-right gradient from magenta through crimson and orange to amber. It is a text fill and nothing else: never a button, a bar, a background, an icon.

**Key Characteristics:**
- Warm white page (`#FFFEFC`) edge to edge; a cream / blush / lilac glow on the top edge only
- Colour lives inside covers: flat fields, two or three inks each, heavy capitals, simple geometry
- Covers are rounded squares — flat r10 thumbnails in rows; white-matted, shadowed, tilted 2–7° when loose
- Grotesk at Medium for display (55 / 40 / 26pt, tight tracking), Semibold for names, Regular grey for meta
- White capsule controls with a `#ECECEF` keyline and a faint shadow; floating frosted tab capsule

## 2. Color Palette & Roles

### Dawn (the one accent — text fill only)
- **Dawn gradient** (`#B5289B → #D3273E → #E8701F → #F0A62E`, left to right): the one emphasised phrase per screen, at 26pt and larger.
- **Dawn short** (`#B5289B → #D3273E → #DD5A1C`): the same phrase device on small type (10–17pt); it stops before amber to stay legible.

### Canvas & Surfaces (Light)
- **Page** (`#FFFEFC`): every screen.
- **Top glow**: three blurred ellipses — cream `#FFEBC8` (left), blush `#FFD9E6` (centre), lilac `#E6DAFF` (right) — each ~340×280pt, centred on the top edge so half of it is off-screen, blur 70pt, about 40% opacity. It is a faint wash, gone by ~250pt: at its strongest, on the top edge, the page is no deeper than `#FFF4E2` (left), `#FFEDF3` (centre), `#F3EDFF` (right). Skip it on a screen that opens with the Night banner.
- **Control** (`#FFFFFF`): chips, glass buttons, inputs, mats, cards. White at 86% where it floats over content.
- **Well** (`#F3F3F5`): empty slots, placeholder cells, progress tracks.
- **Selected** (`#E9E9EC`): the lozenge behind the active tab or segment.
- **Bar rest** (`#E3E3E8`): resting chart bars.
- **Hairline** (`#ECECEF`): 1pt keylines on controls, rules above and below a figure band, chart gridlines.
- **Night** (`#161618`): primary pill, FAB, the banner.

### Canvas & Surfaces (Dark)
- Page `#121214`, Control `#1F1F23`, Hairline `#2C2C31`; top glow at 20% opacity. The primary pill inverts to `#F5F5F3` with dark text.

### Text
- **Ink** (`#131316`): titles, names, figures, button icons.
- **Secondary** (`#6C6C73`): all small supporting text — meta, source lines, labels, descriptions.
- **Tertiary** (`#8E8E95`): only for type 16pt and larger (a grey second line under a section head, the `/ weekday` in a date head, the wordmark) and for section chevrons. Too pale for small text.
- Dark: `#F5F5F3` / `#A5A5AC` / `#77777E`.

### Cover Inks (content colour, not UI colour)
Covers are loud on purpose: one field and one to three inks each. Proven pairings — rotate so neighbours never match:

| Field | Shapes | Lettering |
|---|---|---|
| Navy `#1B2A6B` | red sun `#F0452F`, cream wave lines | cream `#FFF1D6` |
| Yellow `#FFD23F` | black starburst `#131316`, pink `#FF6FA5` + teal `#19B5A5` corner discs | yellow on the burst |
| Forest `#1F6B45` | lime rings `#D7F171` from a corner | lime |
| Tomato `#E8472E` | cream disc, yellow label band `#FFC93C` | dark red `#B8261A` |
| Cobalt `#1F3FFF` | white line drawing | white |
| Pine-black `#1C2620` | two thin gold rules | gold `#E3B866`, serif |
| Pink `#FFC6D3` | amber `#F2B04C` stack | crimson `#D7263D`, script |
| Teal→lime `#0FA89B → #A9DC43` | yellow dot `#FFE45C`, faint diagonal stripes | white |
| Orange `#F26A1B` | concentric half-rings `#C81D25` / `#F7A428` / `#FFE6A7` / `#7A1E48` rising from the bottom | cream |
| Black `#111111` | none | white, stacked three lines |
| Cream `#F6E9CF` | red disc `#E0402B`, yellow disc `#F5B72E` | navy `#1E3A8A` |
| Lilac `#CDBDFF` | green disc `#2FA35B`, ink outline circles, black footer band | white on the band |
| Maroon `#7A1E2C` | amber disc `#F4A340`, lime dot `#C2D94C` | cream |
| Sky `#BFE3F2` | grid of white and coral `#FF7A59` dots | deep teal `#12456B` |

### Category Icon Hues
Line icons inside chips each take a hue — pink `#E0457B`, green `#2FA35B`, orange `#E8701F`, ochre `#C98A12`, blue `#2B6FE8`, red `#D3273E`, violet `#7C4DDB`. The chip stays white and its label Ink.

### Semantic
- Done / success: Ink fill with a white check — not green. Error: crimson `#D3273E` text or 1pt border.

## 3. Typography Rules

### Font Family
- **Interface**: SF Pro (system grotesk). React Native: the system font; web: `-apple-system, "SF Pro Display", "Helvetica Neue", Inter, sans-serif`.
- **Cover lettering**: the same grotesk at Black weight, compressed width, all caps. Where no compressed face exists (React Native, web), use weight 900 with `scaleX(0.8)` or a condensed face (Impact, Arial Narrow Bold), sized up until it meets the width rule in Covers. About one cover in five uses a high-contrast serif (Didot Bold) or a script instead.
- **Banner hand**: Bradley Hand Bold capitals, tracking +7. With no hand face: bold sans capitals at the same tracking, each letter nudged ±2° and ±1.5pt so the line wobbles.
- **Chinese**: SF Pro and the display faces have no Chinese glyphs. Use **PingFang SC** — Medium for headlines, statements and figures; Semibold for names, titles and cover lettering (covers: at most four characters, 0.3 × side); Regular for meta. A Chinese banner uses PingFang SC Medium with tracking +10 and keeps the stagger and tilt.

### Hierarchy

| Role | Size | Weight | Tracking | Colour | Notes |
|---|---|---|---|---|---|
| Headline | 55pt | 500 | −2 | Ink + dawn | Opening / onboarding / empty-state hero; 2–3 short lines, line height 1.0 |
| Statement | 40pt | 500 | −1.3 | Ink + dawn | The one-sentence summary on a home or stats screen; 2 lines, line height 1.1 |
| Figure | 26pt | 500 | −0.6 | Ink | Numbers in a figure band |
| Wordmark | 27pt | 500 | −0.8 | Tertiary | Lowercase product name above a Headline |
| Screen title | 24pt | 600 | −0.4 | Ink | Left-aligned at the top of a tab screen |
| Detail title | 23pt | 600 | −0.4 | Ink | Under a banner |
| Section head | 19pt | 600 | 0 | Ink | Optional second line 19pt 400 Tertiary; optional 12pt chevron 5pt after |
| Item title | 17pt | 600 | 0 | Ink | Row titles, one line, truncate |
| Date head | 16pt | 600 + 400 | 0 | Ink + Tertiary | "Tomorrow" + " / Friday" |
| Button | 16pt (15 compact) | 600 | 0 | White on Night | |
| Chip label | 15pt | 500 | 0 | Ink | |
| Body / eyebrow | 15pt | 400 | 0 | Secondary | Descriptions (line spacing +3), the line above a Statement |
| Meta | 14pt | 400 | 0 | Secondary | Beside a 12–13pt line icon |
| Source line | 13pt | 400 | 0 | Secondary | Beside a 14pt mark |
| Chart label | 11.5pt | 400 | 0 | Secondary | |
| Tab label | 10pt | 600 | 0 | Ink / Secondary | |

### Principles
- **Medium, not Bold, for big type.** 55, 40 and 26pt are weight 500 with tight negative tracking. Bold display type breaks the style.
- **Semibold names, Regular grey support.** No uppercase labels, no letterspaced eyebrows, no italic.
- **Sentence case in chrome.** Capitals belong to covers and the banner.
- **Icons are line glyphs**, medium stroke, 12–13pt beside meta text, 15–16pt in chips and glass buttons, 19pt in tabs.

## 4. Component Stylings

### Buttons

**Primary Pill**
- Night `#161618` capsule, height 50pt, horizontal padding 22pt; label 16pt 600 white; optional trailing 13pt bold arrow, 8pt gap
- Hugs its label; full-width only at the foot of a form or sheet. One per screen; never coloured
- Compact: height 38pt, padding 20pt, 15pt 600 — beside a detail title

**Glass Round / Glass Pair**
- 40pt circle, or a 40pt-high capsule holding two 16pt icons 18pt apart with 15pt side padding
- White 86% fill, 1pt `#ECECEF` border, shadow `rgba(0,0,0,0.05) 0 3px 8px`; icons Ink, medium stroke
- On the Night banner: fill white 14%, border white 10%, white icons, no shadow

**Secondary / Text**
- Secondary button: white capsule, same heights as the pill, 1pt `#ECECEF` border, Ink label. "See all" is a 12pt Tertiary chevron after a section head, not a word

**Floating Action Button** (not in the reference screens — when the product needs "add")
- 54pt Night circle, white 22pt plus, Float shadow. It sits on the tab capsule's baseline, 10pt to its right, and the pair is centred as one group (beside the FAB, tabs are 76pt wide for three, 60pt for four); with five tabs, put "add" in the top bar's glass pair instead. It replaces the black pill as the screen's primary action. Give the list 96pt of bottom padding so the last row's trailing control scrolls clear of it.

### Covers

**Drawing a cover** (when the product has no artwork — which is the normal case — draw one per item)
- Square. One flat field colour from the Cover Inks table; one or two big simple shapes, partly cropped by the edge; one short word in heavy compressed capitals — the item's keyword, 3–7 letters per line, one to three stacked lines with tight leading (0.85)
- **The lettering is the biggest thing on the cover**: its longest line spans 65–85% of the cover's width (≈ 0.3 × side for five compressed letters; with a plain bold sans at `scaleX(0.8)`, size ≈ min(0.4, 1.3 ÷ letters) × side) and it is as heavy as the face goes (900). It must fit — never clipped by accident. If it is light-on-light, set it on a shape (a burst, a band, a disc) instead of the field
- **Vary the composition** from cover to cover; adjacent covers never share a motif or a field. Motifs: a sun disc behind wave lines; a starburst filling the cover with the word on it, turned −7°; concentric rings from a corner; half-rings rising from the bottom edge; a big centred disc with a tilted label band; a solid band across the bottom carrying the word; a dot grid; diagonal stripes; three stacked lines of type and nothing else. Word position varies too: top-left (9% inset), centred, bottom-left, on the band
- Under 60pt: one word and one shape, nothing else. From 90pt up: may add a tiny second line (7% of side, bold, tracked +1) and a third shape
- Real photos may replace drawn covers; never fake a photo with blurred blobs
- People: the reference shows no avatars. Prefer a person-cover — their short name (up to five letters) in poster capitals on their own field colour, or a lone initial at 0.55 × side, centred. Real profile photos, if the product has them, are rounded squares with the cover radii, not circles

**Flat Thumbnail**
- 58pt in a standard row (50pt in a compact ranked row, 66pt in a detail row), radius 10pt, inner 1pt border `rgba(0,0,0,0.06)`; no shadow, never tilted

**Matted Cover** (the collage unit)
- Cover inset on a white mat: mat width ≈ 4.5% of the outer side (3pt at 45pt, 4pt at 92pt, 6pt at 140pt); outer radius 17% of the side; inner radius slightly smaller
- Shadows: `rgba(0,0,0,0.11) 0 (5% of side) (9% of side)` plus `rgba(0,0,0,0.06) 0 1px 1px`
- Rotation between 2° and 7°, alternating direction between neighbours; 0° only when it straddles a banner
- Good for: collages, strips (days, members), the hero object of a detail page, empty states. Not for: inside list rows (those are flat).

**Drifting Collage**
- 8–13 matted covers, 66–172pt, scattered over the lower 60% of an opening screen; they overlap by up to a third, several are cut by the left, right and bottom edges, larger ones toward the bottom; text never sits on them
- Good for: welcome, onboarding, sign-in, empty states (3–5 covers). A regular tab screen uses a tidy strip instead.

**Cover Strip**
- A row of equal cells across the content width, 9pt gaps; above each a centred 12pt 500 Secondary label, 10pt gap, saying what the cover does not (a day, a status, a count)
- A filled cell is a matted cover (3pt mat) tilted ±3–4°; an empty cell is a flat `#F3F3F5` rounded square, radius 17%, inset 3pt
- Good for: the seven days of a week, members of a group, steps of a streak, a small set of slots. With 3–5 cells, cell = min(64pt, what fits), left-aligned. A slot that cannot be filled yet (today, "invite") may carry a 16pt Secondary plus or a dashed outline to tell it from a missed one.

### Rows

**Source Row** (the standard list row)
- Left: 58pt flat thumbnail. Gap 14pt. Right, three lines 4pt apart:
  - source line — 14pt mark (radius 4pt, solid colour, 8.5pt heavy initial: white, or Ink on a light colour) + 6pt + 13pt Secondary name: who or where the item comes from (owner, list, project, place)
  - title — 17pt 600 Ink, one line
  - meta — 12pt line icon + 5pt + 14pt Secondary text ("Tonight, 25 min"); two meta items sit 14pt apart
- Thumbnail and text block centred on each other; rows 22pt apart, no dividers, no chevron, no background
- Trailing slot (optional): a 15pt Secondary value, or a control (see Check Circle), vertically centred
- Good for: tasks, events, messages, places, files — anything with a name, an owner and a time. Drop the source line if items have no owner; do not drop the thumbnail. Not for: sub-items of one item (use Checklist Rows).

**Ranked Row**
- 50pt thumbnail, 14pt gap, title 17pt 600, trailing 15pt Secondary value ("6 times"); rows 14pt apart
- Good for: top-N lists, name/value rows.

**Date Head + Detail Row**
- Head: day 16pt 600 Ink, then `/ weekday or date` 16pt 400 Tertiary, 6pt gap
- 12pt below: a 66pt thumbnail, title 17pt 600, a line of meta items 6pt under it
- Groups 30pt apart. Good for: schedules, histories, any list grouped by day.

**Peeking Columns** (as the reference feed does)
- Columns of three Source Rows, each (screen − 78pt) wide and 18pt apart, scrolling sideways so the next column's thumbnails peek at the right edge. A plain vertical list is equally correct.

### Chips & Tags

**Chip**
- Height 40pt, radius 13pt (a soft rounded rectangle, not a full capsule), padding 13pt; white, 1pt `#ECECEF` border, shadow `rgba(0,0,0,0.035) 0 2px 5px`
- 15pt line icon in its own hue + 7pt + 15pt 500 Ink label
- One or two horizontally scrolling rows, 10pt gaps, the last chip cut by the right edge
- Good for: categories, filters, quick actions. Selected chip: Night fill, white label and icon.

**Small Tag**
- White capsule, height 17pt, padding 7pt, 1pt hairline, 10.5pt bold text; it overlaps the bottom edge of a thumbnail by half its height, centred
- Text is Ink, or Dawn short when it is the screen's one gradient moment ("Tonight", "Now", "New"). At most one per list. A screen with no headline or statement (most detail pages) may put its dawn phrase here — hung on the straddling cover — or have none.

### Cards & Blocks

**Picture Card**
- 160×204pt, radius 16pt; a two-tone vertical gradient field with one large geometric drawing in pale lines; black scrim rising to 34% at the bottom
- Top-left: 32pt frosted circle (white 22%, 1pt white 35% border) with a 14pt white icon; bottom-left: name 18pt 600 white, 14pt inset
- In a horizontal strip, 12pt gaps, the third card cut by the edge
- Good for: collections, lists, places, categories as destinations. Not for: figures or text content.

**Plain Card** (not in the reference; prefer lists on the bare page)
- When content truly needs a container (a form group, a note): white, radius 16pt, 1pt `#ECECEF` border, chip shadow, 16pt padding. Never tinted.

**Night Block** (derived from the banner)
- For one highlighted block per screen: Night `#161618`, radius 16pt, 18pt padding, white 17pt 600 title, white 60% meta, and optionally a matted cover overlapping its top-right corner by 12pt.

### Data

**Statement**
- Eyebrow 15pt Secondary (a date or scope), 4pt gap, then two lines at 40pt 500 Ink with the number phrase in Dawn ("You finished / *5 of 7* this week"). A sentence, not a bare number.

**Figure Band**
- Three equal columns, left-aligned: figure 26pt 500 Ink (unit in the same style: "31 min"), 3pt gap, label 13pt Secondary
- 18pt padding above and below, closed by a 1pt hairline on top and bottom; no vertical dividers, no tiles, no icons

**Bar Chart**
- Plot 100pt high; bars 24pt wide, radius 7pt, `#E3E3E8`; the current bar is Ink with its value above it in 12pt 600
- Two gridlines only (max and 0), 1pt hairline, each labelled at the left in 11.5pt Secondary; x labels 11.5pt Secondary under first / middle / last bar
- Heading row: section head left, range ("8 weeks") 14pt Secondary right
- Never gradient or coloured bars. Line charts: 2pt Ink stroke, no fill, the last point a 6pt Ink dot.

**Progress Line** (not in the reference)
- 6pt track `#F3F3F5`, radius 3pt, fill Ink; its label ("2 of 4") is 14pt Secondary at the right of the section-head line above it.

### Navigation

**Top Bar**
- No bar background. Screen title 24pt 600 at the left, 24pt margin, 6pt under the safe area; glass round or pair at the right
- Pushed screens: a glass round back button at the left instead of a title

**Floating Tab Capsule**
- Centred, its bottom edge 22–26pt above the bottom of the screen (just clear of the home indicator); 5pt inner padding; each tab 86×52pt: 19pt icon over a 10pt 600 label, 3pt gap
- Active tab: Ink on a `#E9E9EC` capsule lozenge; inactive: Secondary, no background
- Capsule: white 72% over a blur, 1pt `rgba(0,0,0,0.05)` border, shadow `rgba(0,0,0,0.12) 0 8px 20px`
- The reference has three tabs. With four or five, narrow each tab to 68 / 60pt and keep the capsule centred. Content scrolls behind it; leave 80pt of bottom padding.

**Night Banner** (detail header)
- Night `#161618`, full width, from the very top of the screen (under the status bar, which turns white) down to 284pt on screens 900pt or taller, 240pt on shorter ones; square corners
- Inside, vertically centred between the glass buttons and the straddling cover: a theme line in hand capitals — the parent list, category or occasion, not a repeat of the title below — 31pt, tracking +7, white, on two staggered lines (second line indented 28pt), the block turned −2°; it never touches the cover
- Dark glass back button top-left, dark glass pair top-right, 18pt margins
- A 92pt matted cover (4pt mat, 0°) straddles the lower edge, half on the banner, left-aligned to the page margin; at the right, on the page just below the banner, bottom-aligned with the cover: compact Primary Pill + a bare 17pt share icon
- Then: detail title 23pt 600 (16pt gap), description 15pt Secondary (6pt gap), meta items (12pt gap), then section heads with their rows
- Good for: any detail page. To keep a page light, use the top glow and a 120pt matted cover instead.

### Inputs & Controls (not in the reference — drawn in the same language)

**Check Circle**
- 26pt circle; open: 1.5pt `#C9C9CF` border on white; done: Ink fill, white 14pt check. A done row keeps its cover; its title turns Secondary. No green.

**Checklist Row** (steps inside one item)
- Check Circle at the left, 12pt gap, label 16pt 500 Ink (Secondary when done), optional trailing 13pt Secondary note; row height 44pt, no dividers, no covers — covers belong to items, not to their steps.

**Text Field / Search**
- Height 48pt, radius 13pt, white, 1pt `#ECECEF` border; 16pt text; placeholder Secondary; focus border Ink 1.5pt. Search: 44pt capsule, leading 16pt magnifier.

**Segmented Control / Toggle / Sheet**
- Segments: a white 40pt capsule with hairline; the selected segment is a `#E9E9EC` lozenge, 15pt 500 Ink. Toggle: Ink track when on, `#E3E3E8` off. Sheet: page-white, 28pt top corners, a 36×5pt `#E3E3E8` grabber, full-width primary pill at the foot.

## 5. Layout Principles

### Spacing System
- Base unit 2pt; common steps 4, 6, 10, 12, 14, 18, 22, 24, 30
- Page margin 24pt (opening headline screens: 38pt)
- Thumbnail → text 14pt; rows 22pt apart (compact 14pt); section head → content 8–14pt; content → next section head 22–24pt
- Horizontal strips start at the page margin and bleed off the right edge

### Composing a Typical Home Screen
For a dashboard-like home (summary + small chart + quick actions + recent items + tabs), top to bottom on the 24pt margin, over the top glow:
1. **Top Bar** — screen title + a glass pair
2. **Statement** (26pt below) — grey eyebrow, then the 40pt sentence with its number phrase in Dawn. This replaces a "hero number card".
3. **Cover Strip** (22pt below) — the week, or the members, as matted covers and grey wells. This is where the collage enters an everyday screen; do not skip it.
4. **Figure Band** (24pt below) — three figures between hairlines
5. **Small Bar Chart** *or* a row of **Chips** as quick actions (24pt below, section head first) — whichever the product needs; both if there is room
6. **Section head + Source Rows** — the recent / today list, 58pt thumbnails, each with its own drawn cover
7. **Floating Tab Capsule**, plus the FAB if adding is the main job

Use the pieces the product needs, in this order. A screen should show at least four covers — if it shows none, it is not this style. On an 852pt-tall screen, steps 1–4 plus three rows fill the first view; that is fine — step 5 and the rest scroll behind the tab capsule.

### Other Screen Shapes
- **Opening / empty**: wordmark → 55pt Headline with its last line in Dawn → Primary Pill → Drifting Collage below.
- **Browse**: Top Bar → section head with grey second line → Source Rows (or Peeking Columns) → Chips in two rows → Picture Card strip.
- **Detail**: Night Banner → straddling cover + pill → title, description, meta → Checklist Rows, Date Head groups or Source Rows. Pushed pages keep or hide the tab capsule as the product's navigation requires.

### Border Radius Scale
- 4pt: source marks · 7pt: chart bars · 10pt: flat thumbnails · 13pt: chips, inputs · 16pt: picture cards, plain cards, night blocks · 17% of side: matted covers and empty cells · capsule: pills, glass controls, tabs, tags

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow | Page, rows, thumbnails, figures, charts, banner |
| Keyline | 1pt `#ECECEF` + `rgba(0,0,0,0.035) 0 2px 5px` | Chips, plain cards, inputs |
| Glass | `rgba(0,0,0,0.05) 0 3px 8px` | Glass round / pair |
| Mat | `rgba(0,0,0,0.11) 0 5% 9%` + `rgba(0,0,0,0.06) 0 1px 1px` | Matted covers |
| Float | `rgba(0,0,0,0.12) 0 8px 20px` | Tab capsule, FAB, sheets |

Shadows are soft, neutral and low; they say "this is a paper print" or "this floats".

## 7. Do's and Don'ts

### Do
- Give every item a drawn cover: its own field colour, a short word in heavy capitals
- Put matted, tilted covers somewhere on every screen that has room — a strip, a straddling hero, a collage
- Fill one phrase per screen with the dawn gradient, as text
- Set big type at Medium (500) with tight tracking; names at Semibold

### Don't
- Don't use the dawn gradient on buttons, bars, icons, backgrounds, or on a second phrase
- Don't colour the chrome: no tinted panels behind lists, no coloured buttons, no coloured chart bars
- Don't tilt or shadow thumbnails inside list rows; tilt belongs to matted covers
- Don't use grey placeholders, icon-in-tinted-tile or circular initials in place of covers
- Don't set headlines in Bold or Heavy, or use uppercase labels in chrome
- Don't draw every cover as "small word + one disc": lettering is big and heavy, compositions differ

## 8. Responsive Behavior

- **393–402pt wide**: component sizes hold; the Headline drops to 49pt and Cover Strip cells shrink (≈42pt for seven). On screens under 900pt tall, lower the Night Banner to 240pt and the chart plot to 84pt before touching type sizes.
- **Dynamic Type** scales titles, body and meta; tab labels, chart labels, tags and cover lettering stay fixed. Glass controls and Check Circles keep a 44pt hit area.

## 9. Agent Prompt Guide

### Quick Color Reference
- Page `#FFFEFC` · Control `#FFFFFF` · Well `#F3F3F5` · Hairline `#ECECEF` · Selected `#E9E9EC` · Bar rest `#E3E3E8`
- Ink `#131316` · Secondary `#6C6C73` · Tertiary `#8E8E95` (≥16pt only) · Night `#161618`
- Dawn `#B5289B → #D3273E → #E8701F → #F0A62E` (text only; small type stops at `#DD5A1C`)

### Implementation Notes
- **Gradient text** without a gradient-text primitive (React Native): render the phrase one character per `<Text>` and colour each character by interpolating along the four dawn stops. On web, `background-clip: text` also works.
- **Top glow**: three ellipses with `filter: blur(70px)` on web (or a very large soft `boxShadow` of each colour), centred on y = 0. If a corner reads as colour rather than light, lower the opacity.
- **Covers** are plain views: a square with `overflow: hidden`, absolutely positioned circles (borderRadius = half), rings (transparent fill + thick border), bands, and one text block. Matted cover = white outer view with padding and radius, rotated with `transform`.

### Example Component Prompts
- "Build a Source Row: a 58pt square cover, radius 10, navy `#1B2A6B` field, a 27pt red `#F0452F` disc right of centre, the item's keyword in cream `#FFF1D6` weight-900 condensed capitals spanning 80% of the width, top-left. 14pt to the right: a 14pt radius-4 mark with a white initial + the owner's name 13pt `#6C6C73`; title 17pt 600 `#131316`; a 12pt clock icon + time 14pt `#6C6C73`. No divider, no chevron; next row 22pt below."

### Iteration Guide
1. Page is warm white `#FFFEFC` with a barely-there top glow; chrome is only black, white, grey
2. Every item has a drawn cover — flat field, big simple shapes, heavy capitals filling most of the width; neighbours differ in colour and motif
3. Rows use flat r10 thumbnails; loose covers get a white mat, a soft shadow and a 2–7° turn, and every screen shows some
4. At most one dawn-gradient phrase per screen, text only
5. Big type is weight 500, tracking −1.3 to −2; names 17pt 600; meta 14pt `#6C6C73` with a small line icon
6. Lists sit on the bare page, 22pt apart, no dividers
7. One black pill (or the black FAB) for the main action; white keylined capsules for the rest; tabs in a centred frosted capsule
8. Data is a sentence, three plain figures, and grey bars with one black bar — not stat tiles or coloured charts
