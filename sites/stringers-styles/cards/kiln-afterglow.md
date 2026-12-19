---
version: alpha
name: Kiln Afterglow
description: "A dark, warm, low-light mobile style: a near-black room lit by large out-of-focus fields of ember light, white Regular/Light grotesk type, one widely letterspaced 'drifting' word per screen, hairlines instead of cards, and thin white rings with a soft halo instead of filled buttons. Colour lives in the light behind the interface, never on the controls."
colors:
  coal: "#070403"            # the only ground
  strip-base: "#0C0706"      # ground inside picture strips
  silhouette: "#090504"
  text: "#FFFFFF"
  text-2: "rgba(255,255,255,0.64)"
  text-3: "rgba(255,255,255,0.42)"
  hairline: "rgba(255,255,255,0.16)"
  live-dot: "#F6A860"
  glow: { ember: "#D5632A", amber: "#E88341", salmon: "#E5755F", rose: "#D86E69", maroon: "#431104", low: "#5A1C08" }
  strip-hues:                # glow / light, one hue per strip
    amber: ["#D5632A", "#F6A860"]
    rose: ["#C9545A", "#F0A090"]
    oxide: ["#A8321A", "#E87A4A"]
    indigo: ["#2F4E86", "#8FB0E0"]   # the one cool hue, at most once per screen
  disc: ["#FFF0CF", "#FFC978", "#F08A3C", "#D5632A"]
rounded: { none: 0, strip: 4pt, full: 9999pt }
spacing: { side: 26pt, strip-gap: 10pt, strip-pad: 18pt, row-height: 57pt, section: 24pt }
---

# Design System: Kiln Afterglow (iOS / mobile)

## 1. Visual Theme & Atmosphere

Kiln Afterglow is a dark room with one source of heat in it. The ground is a warm near-black (`#070403`) — never neutral grey, never blue-black — and colour arrives only as **light**: big, soft, out-of-focus fields of ember orange (`#D5632A`), amber (`#E88341`), salmon (`#E5755F`) and rose (`#D86E69`) that glow behind the interface and sink back into black. Nothing in the interface is itself coloured. Type is white; controls are thin white outlines; structure is 1pt hairlines at 16% white. There are no cards, no panels, no filled buttons and no shadows — only glows.

The signature moment is the **drifting word**: one word or one figure per screen, set at 34–68pt in Regular or Light with its letters pushed 24–50% of the font size apart, centred, floating on the light — `R i s i n g`, `1 2 2 2 °`. It is the only loud thing on the screen; everything around it stays small and quiet. Hierarchy comes from size, opacity (100 / 64 / 42% white) and space, never from boldness or colour.

The second signature is the **halo ring**: the style's only button form is a 1.5pt white circle (or a 56pt-tall capsule) with nothing inside but a small solid glyph or a short label, and a soft white bloom behind it. The third is the **glow strip**: where another style would use a card with a thumbnail, this one uses a wide, short, 4pt-cornered strip of darkness with one hue of light on its right side and a black silhouette standing in it, text on the dark left.

The mood is attended, slow, nocturnal: a thing you check on, not a dashboard you operate. It suits sessions, timers, routines, playback, cooking, sleep, journals and focus tools; dense tables and long forms fight it.

**Key Characteristics:**
- Warm black ground `#070403` edge to edge; dark is the native (pinned) appearance
- Colour only as blurred light behind the UI: ember → amber → salmon → rose, sinking to black
- White grotesk type, weights 300 and 400 only, at 100 / 64 / 42%
- One drifting word or figure per screen: 34–68pt, spacing +24% to +50%, centred
- Tiny tracked capitals (10.5pt Medium, +16%) for every label
- No cards, panels or fills: 1pt hairlines (white 16%); the only button is an outlined halo ring / capsule
- Picture strips 142pt tall, 4pt radius, one hue of light each; data drawn as light
- A 7pt amber dot (`#F6A860`) marks the one live item

## 2. Color Palette & Roles

### Ground
- **Coal** (`#070403`): every screen background. The glow fades into exactly this colour.
- **Strip Base** (`#0C0706`): the dark inside a glow strip, a hair lighter than coal so the strip edge is just visible.
- **Silhouette** (`#090504`): subjects standing in the light.

### Text (white at three strengths)
- **Primary** (`#FFFFFF`): titles, drift word, the current row, button labels, glyphs.
- **Secondary** (white 64%): eyebrows above a title, upcoming rows, labels that sit on a picture.
- **Tertiary** (white 42%): capitals labels, meta lines, inactive tabs, finished rows. Only at 10–14pt, never for body copy.
- **Bright label** (white 78%): the one capitals line directly under a drift word.
- **Hairline** (white 16%): every rule and divider, 1pt.

### Light (never on controls, never as text colour)
- **Ember** (`#D5632A`): the body of every glow; the hero field, the bloom at the top of a figure page.
- **Amber** (`#E88341`): the hottest part of a field; chart fill and orbs.
- **Salmon** (`#E5755F`) and **Rose** (`#D86E69`): the pink shoulders of a hero field, left and right.
- **Maroon** (`#431104`, `#5A1C08`): where the light dies into coal.
- **Disc** (`#FFF0CF` → `#FFC978` → `#F08A3C` → `#D5632A`): the single brightest object allowed — a round light source in a detail hero.

### Strip Hues (one per strip: glow / light)
| Hue | Glow | Light | Use |
|-----|------|-------|-----|
| Amber | `#D5632A` | `#F6A860` | default; the first / current item |
| Rose | `#C9545A` | `#F0A090` | second warm variant |
| Oxide | `#A8321A` | `#E87A4A` | deep red variant |
| Indigo | `#2F4E86` | `#8FB0E0` | the one cool contrast; at most one strip per screen |

### Semantic
- **Live Dot** (`#F6A860`): 7pt dot with a 6pt glow of itself, after the label of the current row. The only coloured mark in the UI layer.
- **Error**: Salmon `#E5755F` text at 13pt; no red fills. **Success / done**: a white check glyph and dimmed (42%) text; no green.
- No violet, no cool greys, no saturated colour on any control.

### Light appearance
Pin dark. If light is unavoidable: ground bone `#F3EDE6`, ink `#1A0E08` at 100 / 64 / 42%, glows at 60% strength (derived, not sampled).

## 3. Typography Rules

### Font Family
- **Latin and numerals**: the system grotesk (SF Pro on iOS; any neutral grotesk such as Inter elsewhere). No rounded, serif, mono or condensed faces.
- **Chinese**: PingFang SC, Regular and Light (the system grotesk has no Chinese glyphs). A Chinese drift word is 2–4 characters at the same size with +30–50% spacing; Chinese labels are 11pt Regular with +10% spacing in place of capitals.
- Weights: **300 (Light)** for figures of 32pt and up, **400 (Regular)** for all words, **500 (Medium)** only for capitals labels and the 13pt time column. Nothing at 600 or above, anywhere.

### Hierarchy

| Role | Size | Weight | Letter Spacing | Colour |
| ------ | ------ | -------- | ---------------- | -------- |
| Drift figure | 68pt | 300 | +16pt (0.24em) | white |
| Drift word | 46pt | 400 | +21pt (0.46em) | white |
| Drift word, small | 34pt | 400 | +17pt (0.5em) | white |
| Stat figure | 32pt | 300 | 0 | white |
| Detail title | 30pt | 400 | 0 | white |
| Now title | 27pt | 400 | 0 | white |
| Section title / quote | 24pt | 400 | 0 | white |
| Menu line | 22pt | 400 caps | +0.2pt | white |
| Strip title | 20pt | 400 | 0 | white |
| Row label | 18pt | 400 | 0 | white / 64% / 42% |
| Button label | 17pt | 400 | 0 | white |
| Tab word | 15pt | 400 | 0 | white / 42% |
| Sentence | 13.5pt | 400 | 0 | 42%, keywords white |
| Meta | 13pt | 400 | 0 | 64% above a title, 42% below |
| Time / index | 13pt | 500 tabular | 0 | white / 42% |
| Capitals label | 10.5pt (11pt under a drift word) | 500 caps | +1.7pt (0.16em) | 42% (64% on pictures, 78% under drift) |
| Initial | 10pt | 500 | 0 | white / 50% |

### Principles
- **Wide is rare.** Only the drift word and the capitals labels are letterspaced; titles, rows and body are set naturally.
- **Balance the drift.** Letterspacing trails the last letter; add equal left padding so the word is optically centred. One line, 4–7 characters ideal; if it will not fit, reduce spacing first (not below 0.24em), then size.
- **Light for numbers, Regular for words.** Small things whisper: do not enlarge or brighten labels — the gap between a 24–30pt title and a 10.5pt label is the hierarchy.
- **Three lines, three strengths**: 13pt 64% eyebrow → 24–30pt white title → 13pt 42% meta, 5pt apart, is the standard text block.
- Body copy longer than two lines (rare): 15–16pt Regular, white 78%, line height 1.5, on coal — never on a glow.

## 4. Component Stylings

Every component sits directly on coal or on a glow. None has a background fill, border box or shadow of its own unless stated.

### Light Fields (the "pictures")

**Glow Field (full-bleed hero light)**
- Fills the whole screen behind the status bar. Coal base, then 4–5 very large blurred ellipses (blur ≈ 17% of screen width): ember across the top (about 190% wide × 70% tall, centred at 14% height), salmon top-left, rose right at 22% height, a small amber hot spot at the very top, a low maroon `#5A1C08` band at 58%.
- Subjects (this is what makes it a room and not a gradient — include them): 2–3 big silhouettes far out of focus (blur ≈ 18pt), each 35–50% of the screen width and about three-quarters of the lit zone tall, standing on one invisible line near the bottom of the lit zone and overlapping the edges of the screen: one lit (`#F09A3E` at 82%) at the left, one maroon (`#3A0F05` at 90%) in the centre directly behind the drift word, one near-black (`#1C0703`) at the right. Soft blobs only; no sharp detail ever.
- A coal gradient ends the light: on a pure cover it is transparent down to 40% of the height → 86% coal at 70% → solid coal from about 87%. All dense text lives on the dark part; only the drift word, its label and the top glyphs sit on the light.
- **Compact form for a content-heavy home:** the lit zone is the top 40% of the screen (≈ 340pt): full light down to 26%, fading smoothly to solid coal at 44%, with the drift word centred at about 24% of the height. Scale the ellipses and subjects of the full cover into this zone. Never smaller than this, and the fade must be a long smooth gradient — no visible horizontal edge or band.
- Good for: the one live state of the product (now playing, in progress, tonight, today). One per app, on its opening screen. Not for lists, forms or settings.

**Low Bloom (figure page light)**
- One ember ellipse, 420×220pt at 42% opacity, blur 90pt, centred horizontally, pulled 40pt above the top edge, so the top third of a black screen glows faintly behind the nav and the hero figure. Use it on any screen that leads with a number, and on a home screen that has no full glow field.

**Glow Stage (detail hero)**
- Edge-to-edge block at the top of a detail screen, behind the status bar, 45–47% of screen height (about 395pt on an 874pt screen). Coal base; a blurred ember haze; a **disc** of light (diameter 60% of screen width, centred at 56% of the block height, radial `#FFF0CF` centre → `#FFC978` → `#F08A3C` → `#D5632A` edge, 5pt blur); a **shelf line** at 80% of the height (1pt, `#F6A860` at 70%, fading to nothing at both ends) with `#120805` → coal below it; one **silhouette** `#0A0503`, half the screen wide, standing on the shelf so it cuts the lower half of the disc; a thin warm rim light on its top edge.
- The small drift word (34pt) sits centred at the foot of the block, 8pt above its bottom edge, on the dark below the shelf. It takes no capitals line of its own here; the eyebrow above the title below does that job.
- On a shorter stage keep the disc no wider than 62% of the stage height and its top edge at least 80pt below the top of the screen, clear of the top bar.
- A low-key, warm photograph may replace the drawn scene (darken it, fade its bottom 35% to coal). Without photos, draw the disc and a silhouette built from 1–3 plain shapes; a disc alone on a shelf line is also on-style.

**Glow Strip (the list picture; this style's "card")**
- Full content width (screen − 52pt), **142pt tall, 4pt radius**, clipped, 10pt between strips. Fill Strip Base `#0C0706`.
- Light: a blurred ellipse of the hue's *glow* colour over the right half (x 46–102%, y −10–90%, blur ≈ 43pt) and a smaller, brighter spot of its *light* colour in the top-right corner. A left-to-right overlay of `#0C0706` from 92% to 0 across the first 56% of the width keeps the left side dark for text.
- Shelf: at 82% of the height, a 1pt line of the *light* colour at 50% from x 40% to 100%, fading at both ends; below it `#080504` at 62%.
- Subject: one flat silhouette `#090504`, 60% of the strip height, centred at x = 74%, standing on the shelf, with a 3pt soft sliver of the *light* colour along its upper-right edge only. No outline, no inner detail.
- Text (left 18pt, top and bottom 18pt): capitals label at the top in white 64% (`TODAY · CATEGORY`); at the bottom the 20pt title and 4pt below it a 13pt meta line at 42% (`14 items · 22 h`). One line each.
- Optional: a 40pt halo ring pinned bottom-right (14pt inset) on the *first* strip only, marking the one you can start now; on that strip move the silhouette left to x = 62% so the ring sits beside it in the light.
- Good for: 2–5 featured or upcoming items that each deserve a picture — recommendations, sessions, collections, playlists. Give each strip a different hue; amber first. Not for long homogeneous lists (use rows) and never in a grid or carousel of small tiles.

### Type Devices

**Drift Word** — see Typography. Centred, one line, one per screen. Directly under it (16pt gap) one capitals label at 11pt, white 78%, stating the fact behind the word (`677° · PEAK AT 14:30`). Good for a state (`Rising`, `Tonight`), a short name or the hero number. Not for sentences or section headings; never twice on a screen.

**Capitals Label** — 10.5pt Medium, uppercase, +0.16em, white 42%, one line. Items joined with ` · `. Use for eyebrows above titles, section labels, axis labels, credits, units under figures. This is also the style's tag / badge: a category is a capitals label, never a pill.

**Stacked Menu** — 3–5 lines of 22pt Regular capitals, left-aligned at the 26pt margin, 3pt apart, all white (the current one 100%, others 92%); a hairline 24pt below. Good as the header of a browse screen in place of a title + segmented control.

**Section Opener** — capitals label → 14pt → 24pt title → 5pt → one 13.5pt sentence at 42% whose one or two key words are white. Starts a section after a hairline.

**Now Block** — left: 13pt white-64% eyebrow, 27pt white title, 13pt white-42% meta, 5pt apart. Right, vertically centred: a 54pt halo ring. Good for the single current item with its one action.

**Quote / Statement** — one 24pt Regular line in white (curly quotes if it is a quote), 10pt below it a capitals credit. Sits under a hairline, 24pt above and below. Good for a tip, a daily line, an empty-state message.

### Buttons

**Halo Ring (primary action, icon)**
- Circle, 50pt (54pt beside a Now Block, 40pt inside a strip). Stroke 1.5pt white 95%. **No fill.**
- Halo: behind it, a white 22% circle 1.1× the ring size, blurred by 0.3× the ring size.
- Glyph: solid (filled) white, 26% of the diameter — play, pause, plus, check.
- Without the halo (secondary action): stroke white 50%, no bloom.
- Pressed: opacity 0.6.

**Halo Capsule (primary action, labelled)**
- 56pt tall, full content width, fully rounded. Stroke 1.5pt white 95%, no fill. Behind it a white 9% capsule inset 40pt each side, blurred 18pt. Label 17pt Regular white, centred, sentence case.
- Normally pinned to the bottom safe area with 26pt side margins and 8pt below. One per screen.
- Secondary labelled action: bare 15pt word in white 64%, no outline.

**Icon Button (top bar)** — bare line glyph, 18–19pt, light stroke (≈1.25pt), white, 44pt hit area. No circle behind it.

One element per screen carries the halo. Rings and capsules are never filled with white or colour, and labels are never bold.

### Navigation

**Top Bar** — 14pt below the safe area, on the page margin. Leading back chevron (18pt, light), optional centred capitals label in white 64% as the title (`LAST SESSION · 21 NOV`), trailing bare glyph. No bar background, no large title; over a glow it is transparent.

**Day Strip** — seven 10pt Medium initials, 13pt apart, white 50%; the current one white with a 9×1.2pt white underline 4pt below. Sits top-left in place of a title. Good for any product with a daily rhythm.

**Word Tabs (in-page)** — bare 15pt words in a left-aligned row, 30pt apart; inactive white 42%, active white resting on a "smudge": a 56×30pt white ellipse at 34%, blurred 12pt, centred behind the word. No underline, no pills, no container. Also use this for filters / category chips (scroll horizontally if many).

**Bottom Tab Bar (when the product needs one)** — the samples navigate with word tabs and back chevrons, and that is the first choice for 2–4 destinations. When the product has three or more top-level destinations (or the brief asks for a tab bar), draw it in the same language: no bar fill and no blur panel — the page fades into coal behind it (a 40pt transparent → coal gradient above), with a 1pt hairline on its top edge; 3–5 items, each a light-stroke line glyph 22pt with a 10pt Medium capitals label 6pt below (or labels only, as 15pt words); inactive white 42%; the active item white with the same blurred smudge behind its glyph. Height 56pt plus the bottom safe area.

**Floating Action** — a 54pt halo ring with a solid plus, 26pt from the trailing edge and 16pt above the tab bar (or bottom safe area), with a coal 70% disc inside the ring so content scrolling under it does not tangle with the glyph. It is then the screen's one halo.

### Rows & Lists

**Schedule Row (the standard list row)**
- 57pt tall, a hairline above every row and below the last; no chevrons, no fills, no icons in tiles.
- Leading slot 64pt wide: a time, a step number (`01`), a date or a short quantity in 13pt Medium tabular.
- Label: 18pt Regular. Trailing: 13pt Regular value.
- States: **plain** (a list with no progress — ingredients, settings, recent items) — label white, slot and trailing 42%; **done** — everything white 42%; **current** — everything white, plus the live dot 10pt after the label; **upcoming** — slot and trailing 42%, label 64%. The live dot appears only where something is actually in progress; a screen without one is fine.
- Good for steps, schedules, ingredients with quantities, settings, history, recent items. For a two-line row (label + 13pt 42% note), grow to 72pt. For a long list keep the rows and drop the trailing value before shrinking type.

**Check Row** — a Schedule Row whose leading slot holds a 20pt ring (1.5pt, white 50%). Checked: a solid white check inside, label goes to 42%. No coloured fill.

### Data

**Figure Trio** — 2–3 equal columns separated by 1×44pt hairlines; each a 32pt Light figure with a capitals label 7pt below, centred. 40pt above and below. Good for the secondary totals under a hero figure. Not boxed, not tinted.

**Heat Curve (line chart)** — one series only. 1.6pt white line, round joins; behind it the same path at 5pt in `#F6A860` 90% blurred 9pt (the bloom); below it an area fill from `#E88341` 55% at the top through `#D5632A` 16% to transparent at the baseline. Baseline is a hairline; reference verticals are 1pt white-14% dashes (2 on, 4 off). The key point is an 8pt white dot with a 22pt white halo, its value in a white capitals label 18pt above. Axis text is capitals labels under the baseline (`0 H` … `22 H`). 316pt tall as the centrepiece of a figure page; 120–160pt when it is a small chart on a home screen. No grid, no legend, no second colour.

**Orb Row (counts as light)** — 7–12 equal columns; each a 15pt orb (radial `#FFE1B4` centre → `#E88341` edge) inside a 30pt blurred amber halo; **opacity of both rises with the value** (about 30% for the lowest to 100% for the highest); a zero is an empty 15pt ring, 1pt white 24%. 10pt below each: a 10pt Medium initial at 42%, the highest one white. Header row above: capitals label left, the highlighted value right in white capitals (`OCT · 5`). Good for a week, a month strip, a streak, a year — and it is the easiest small chart for a home screen.

**Progress** — a 1.6pt line: track white 16%, filled part white with the amber bloom, ending in the 8pt haloed dot. No thick bars, no rings filled with colour.

### Input Fields
No boxes. A field is an 18pt line of text over a hairline, 57pt tall, with its capitals label above; placeholder white 42%; focused, the hairline brightens to white 64% and the caret is amber. Search is a bare light glyph + placeholder on the same hairline. A toggle is a 44×26pt outlined capsule (1.5pt white 50%) with an 18pt knob; on = ring 95% and a white knob with a small halo.

## 5. Layout Principles

### Spacing System
- Side margin **26pt** on every screen; strips, rows and hairlines all span margin to margin. Light fields are full-bleed.
- Scale: 3, 5, 10, 14, 18, 24, 30, 40, 60.
- Text block: 5pt between its three lines. Label → title: 8–14pt. Hairline: 24pt above, 14–24pt below.
- Rows 57pt; strips 142pt with 10pt gaps; section title → first strip 20pt.
- Figure page: top bar → 60pt → drift figure → 12pt → label → 30pt → chart → 40pt → trio → 40pt → hairline → 20pt → orb header → 18pt → orbs.

### Screen Archetypes
The four sample screens are four page shapes; map a product screen onto the nearest.
1. **Glow cover** — glow field; day strip and one glyph at the top; drift word + label in the light; below, a Now Block, word tabs, a hairline, a statement. The opening screen of anything with a live state.
2. **Black index** — coal; stacked menu → hairline → section opener → 3–4 glow strips. Browse, library, queue.
3. **Figure page** — low bloom; top bar; drift figure + label; heat curve; figure trio; hairline; orb row. Statistics, history, review.
4. **Stage detail** — glow stage with the small drift word; eyebrow + 30pt title; schedule rows; pinned halo capsule. Any detail with steps or parts.

### Composing a common home screen
A typical app home — summary number, small chart, quick actions, recent list, bottom tabs — is built top to bottom, on the 26pt margin, like this:
1. **Light**: the glow field in its compact form (top 40% of the screen, with its out-of-focus subjects) when the home leads with a state or a word; the low bloom when it leads with a number.
2. **Top**: a capitals date label or the day strip on the left, one bare glyph on the right.
3. **Summary**: the drift figure (56–68pt Light, centred) with its 11pt capitals label — this is the screen's one drift element. If the summary is a state rather than a number, a drift word instead.
4. **Small chart**: an orb row for "the last 7 days / 12 months", or a 120–160pt heat curve. One chart, not two.
5. **Secondary numbers**: a figure trio.
6. **Quick actions**: a row of 2–4 rings, 50pt, evenly spaced, each with a capitals label 8pt below; only the primary one carries the halo, the others are plain rings at white 50%. Or a single halo capsule.
7. **Recent / recommended**: a hairline, a capitals section label with a trailing capitals `SEE ALL` in white 64%, then 3–4 schedule rows — or 2–3 glow strips when the items deserve pictures.
8. **Bottom tab bar** as specified above, if the product needs one.

Use only the pieces the product needs, in this order. When the first viewport cannot hold everything, keep the light and the drift element at full size, show one strip instead of several, and let rows continue under the tab bar — do not shrink the hero or the type. Do not wrap any of them in panels, and do not leave a screen as type on plain black: every screen has at least one source of light (a field, a bloom, a stage, strips or orbs), and normally fills its height — if a screen ends with more than a quarter of it empty, add the next real section (a statement, a trio, another strip) rather than stretching gaps.

### What defines the style vs. what the samples happened to do
- **Defines the style (keep always):** coal ground; light only as blurred fields; white 300/400 type; one drift element per screen; capitals labels; hairlines not boxes; outlined halo controls; 4pt strips; the amber live dot.
- **Sample choices (follow by default, adapt when the product needs otherwise):** no bottom tab bar; one action per screen; four strips with only the first carrying a ring; a weekday strip in place of a title; a quote under the tabs; a browse screen with no drift word; vessels as the silhouettes (the silhouette is whatever the product is about — a cup, a leaf, a book, a pan, a moon; or none). When a product needs a tab bar, a floating action, filters, inputs or checklists, draw them as specified in section 4 rather than leaving them out.

### Border Radius Scale
- 0pt: light fields, hairlines, stage
- 4pt: glow strips — the only rounded rectangle in the style
- Full: rings, capsules, orbs, dots
- Nothing at 8–24pt; no "soft card" corners.

## 6. Depth & Elevation

There is no elevation. Depth is light and focus: far things are blurred and bright, near things are sharp and dark.

- **Light**: blurred colour fields (43–90pt blur) — field, bloom, stage, strip light.
- **Subject**: flat near-black silhouettes with rim light on one edge.
- **Halo**: a white 9–34% shape blurred 12–18pt behind the primary ring / capsule and the active tab.
- **Bloom**: an amber twin blurred 6–9pt behind a white chart line, dot or orb.

No drop shadows, no glass panels, no borders around groups. Sheets and menus, when unavoidable: coal `#0C0706` at 96%, a top hairline, no radius above 4pt, content as rows.

### Motion
Light breathes slowly (glow fields drift 2–3% over 8–12s); the drift word fades in as its spacing settles; halos pulse once on press. No bounces, no parallax.

## 7. Do's and Don'ts

### Do
- Use coal `#070403` for every ground and let ember-family light be the only colour
- Put one drift word or figure on a screen that has a hero, centred, one capitals line under it
- Keep type white at 100 / 64 / 42%, weights 300 and 400 (500 for capitals labels only)
- Separate content with 1pt white-16% hairlines and space
- Draw every action as an outlined ring or capsule; one halo per screen
- Give each glow strip one hue, a dark left side for text and a silhouette on a shelf at the right
- Draw data as light; mark the current item with the amber dot; dim finished items to 42%
- Keep the 26pt margin; run light fields full-bleed behind the status bar
- Set Chinese in PingFang SC Regular / Light

### Don't
- Don't fill buttons, tabs, chips or rows with white or colour
- Don't build cards, tiles, rounded panels or bordered boxes; no radius above 4pt except full circles
- Don't use Semibold or Bold, or more than one drift element on a screen
- Don't letterspace titles or body
- Don't put glow directly behind small text; dense text sits on coal or the dark side of a strip
- Don't use neutral or cool greys, violet, green fills or coloured icons
- Don't sharpen the light: no crisp photos or detailed illustration in glows; no drop shadows or glass bars
- Don't shrink the hero light to a thin banner, and don't leave half a screen as empty black

## 8. Responsive Behavior

| Device | Size | Key Changes |
|--------|------|-------------|
| Compact | 375×812pt | margin 22pt; drift word 40pt; strips 128pt; stage 44% of height |
| Standard | 390–402×844–874pt | values in this document; stage ≈ 395pt |
| Large | 430–440×932–956pt | stage 446pt; curve 316pt; type does not grow |

- On short screens the stage gives way first (min 330pt) so rows clear the pinned capsule; then drop a row's trailing value; never shrink labels below 10pt.
- Dynamic Type: titles, rows and meta scale; drift word, capitals labels, tab words and initials are fixed.
- Touch: rings 40–54pt (44pt hit minimum), capsule 56pt, rows 57pt full-width, tab words and top glyphs 44pt hit areas.
- Safe areas: light fields and the stage run under the status bar (always light-content); the capsule sits 8pt above the bottom safe area and scrolling content fades into coal behind it.

## 9. Agent Prompt Guide

### Quick Color Reference
- Ground `#070403` · strip base `#0C0706` · silhouette `#090504`
- Text `#FFFFFF` at 100 / 64 / 42% · hairline white 16% · live dot `#F6A860`
- Glow: ember `#D5632A` · amber `#E88341` · salmon `#E5755F` · rose `#D86E69` · maroon `#431104`
- Strip hues and the disc ramp: see section 2

### Drawing the light in code (no image assets needed)
- **Blurred field**: an absolutely positioned ellipse (fully rounded view) of the glow colour with a large blur — a blur filter where available, otherwise a same-colour shadow with 60–120pt radius and spread, otherwise 6–8 stacked concentric ellipses of falling opacity. Clip to the screen or strip.
- **Fade to coal**: a linear gradient overlay; without gradients, 10–12 stacked bands of coal with rising opacity.
- **Halo / smudge**: the same trick in white at 9–34%.
- **Silhouettes**: 1–3 plain shapes in `#090504` (a half-disc bowl, a rounded-rect jar with a narrow neck, a circle) — never an outline icon enlarged.
- **Drift word**: `letterSpacing` = size × 0.46 with equal left padding; `fontWeight: '400'` (`'300'` for figures).
- **Icons**: line glyphs with a light stroke (1.25–1.5) for bare buttons; filled glyphs inside rings.

### Iteration Guide
1. Ground is warm black `#070403`; if it reads grey or blue, it is wrong
2. Is there light on this screen — a field with its blurred subjects, a bloom, a stage, strips or orbs? Never bare type on black
3. Count the drift elements: one (or none on an index of strips), centred, left padding equal to its spacing
4. Nothing is filled and nothing is boxed: outlines, words, labels, hairlines; a picture gets a 4pt glow strip
5. Weights 300 / 400 only; capitals labels 10.5pt Medium +16% at white 42%
6. Text sits on dark; the glow stays behind the hero word and the top of the screen
7. One halo per screen; one live dot per list; at most one indigo strip
8. Fill the height with real sections in the documented order; 26pt margins, 57pt rows, 142pt strips
