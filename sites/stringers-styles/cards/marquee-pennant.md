# Design System: Marquee Pennant (iOS)

## 1. Visual Theme & Atmosphere

Marquee Pennant is a dark lobby with posters on the wall. The room is cinema charcoal (`#121212`), the header and tab wells are pure black, and nothing in the chrome has a colour of its own — every hue on screen comes from the **covers**: strict 2:3 poster rectangles with 4pt corners, each one a small flat poster with its own palette and its title lettered across the bottom third. The interface is a frame for those posters. It suits any product whose items can carry a cover: things to watch, read, play, cook, hear, learn or visit.

Two signals sit on top of that dark room, and each has one owner. **Yellow (`#F5C518`) is the house's voice**: the swallow-tailed pennant pinned to the top-left corner of every cover, the star before a public score, the 4pt bar standing before every section heading, and one line of the stacked headline. **Blue (`#5799EF`) is the person's voice**: their own stars and numbers, text links, the selected filter, and the one filled button. When the same thing is measured twice — the benchmark and you — yellow comes first and blue second, always in that order. There is no third accent.

Type speaks in two registers. Announcements are **heavy condensed capitals** stacked in two or three tight lines, alternating white and yellow, guarded by a yellow bar that touches the screen's left edge — a marquee. Everything else is a plain system sans at small sizes: bold 20pt section headings, 14–16pt titles, 12–13pt grey meta. Depth is flat steps of grey (`#000000` → `#121212` → `#1F1F1F` → `#2B2B2B`) and nothing else: no shadows, no gradients, no glass, no border heavier than a hairline.

**Key Characteristics:**
- Charcoal ground `#121212`, pure-black header and tab wells, raised rows `#1F1F1F`, chips `#2B2B2B` — dark only, no light appearance
- Covers are 2:3, radius 4pt, and are the only source of colour besides the two signals
- A yellow swallow-tailed pennant pinned flush to the top-left of every cover: solid yellow + charcoal tick when marked, translucent black + white plus when not
- Yellow `#F5C518` = pennant, public-score star, section bar, one headline line. Never a fill behind text blocks, never body text
- Blue `#5799EF` = the person's own stars, links, selected chip, the single filled button; label on blue is charcoal, not white
- Stacked condensed Black capitals (34–70pt, line height ≈ 1.0), white line then yellow line, with a 6pt yellow edge bar

## 2. Color Palette & Roles

### Signals
- **Pennant Yellow** (`#F5C518`): pennant, star before a public/benchmark score, section bar, edge bar, the yellow headline line, eyebrow caps, the benchmark tick in charts, the "current view" glyph in a view switcher. About 3–6% of a screen.
- **Own Blue** (`#5799EF`): the person's stars and values, text links, the primary button fill, the selected chip, the person's bars in a chart.
- **On-signal Ink** (`#121212`): any text or glyph sitting on yellow or blue. Never white on either.

### Canvas & Surfaces
- **Ground** (`#121212`): every screen, edge to edge.
- **Well** (`#000000`): the top bar and the tab bar only.
- **Row** (`#1F1F1F`): cards, list-row cards, fact tables, the search field, chart tracks, header circle buttons.
- **Chip** (`#2B2B2B`): filter chips, secondary buttons, anything tappable sitting on Ground or Row.
- **Hairline** (`#333333`, 0.5pt): tab bar top edge, dividers inside a fact table.
- **Scrim** (`rgba(0,0,0,0.64)`): dims a cover when a figure floats on it. `rgba(0,0,0,0.45)` for circle buttons that sit over art.

### Text
- **Ink** (`#FFFFFF`): titles, figures, values.
- **Ink 2** (`#B3B3B3`): meta lines, statement lines, keys in a fact row, resting icons.
- **Ink 3** (`#7A7A7A`): captions, counts, placeholders, unselected tabs, empty stars.

### Cover Palette (content, never chrome)
Covers bring their own colours. When the product has real artwork, use it. When it has none, draw a flat poster (see *Cover* in §4) from pairs like these — deep field + light or hot lettering: teal `#0F4C5C` / cream `#F3E2C0` / coral `#E8603C`; oxblood `#8C1C2B` / cream `#F7E6C4` / orange `#F28C28`; midnight `#12123A` / white / cyan `#5BD1D7`; sand `#E4D4AE` / black `#1A1A1A` / rust `#B4482B`; sky `#A8D4EF` / navy `#1F3A6E` / red `#E0433B`; ember `#16100E` / amber `#FFB35C` / orange `#F26A1B`; forest `#1F4330` / cream `#EFE6CF` / leaf `#8BC06A`. Neighbouring covers should differ in field colour; mix dark fields with two or three light ones.

### Semantic
- Error / destructive: `#F2545B` text or glyph. No success green — a solid pennant or a filled blue star already says "done". Deltas are grey text (`+1.3 above`, `−2.9 below`), not coloured.

## 3. Typography Rules

### Font Family
- **Display (marquee)**: SF Pro Condensed Black — SwiftUI `.system(size:, weight: .black).width(.condensed)`. In React Native on iOS use `HelveticaNeue-CondensedBlack`; on web or when bundling a font use Roboto Condensed 900, Barlow Condensed 800 or Oswald 700. CSS stack: `"SF Pro Condensed", "HelveticaNeue-CondensedBlack", "Roboto Condensed", "Barlow Condensed", "Oswald", "Arial Narrow", sans-serif`. Capitals only.
- **Text**: SF Pro (system sans) for everything else. Figures use tabular digits.
- **Chinese**: the condensed face has no Chinese glyphs. Set Chinese headlines in PingFang SC Semibold at 0.6× the Latin size (70pt → 42pt), line height 1.15, same white/yellow alternation, never squeezed; all other Chinese text in PingFang SC at the sizes below.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Notes |
|------|------|------|--------|-------------|-------|
| Marquee Headline | Condensed | 70pt | 900 | 1.0 | Two lines, white then yellow; ≤ 10 characters per line |
| Marquee Figure | Condensed | 62pt | 900 | 1.0 | The number that leads a stacked stat |
| Marquee Label | Condensed | 34pt | 900 | 1.05 | Lines under the figure; last line yellow |
| Float Numeral | System | 188pt | 200 | 1.0 | One huge thin digit over a dimmed cover |
| Section Heading | System | 20pt | 700 | 28pt | After the 4pt yellow bar |
| Bar Title | System | 17pt | 600 | 22pt | Centred in the top bar; the prompt line on a detail hero is the same size at 500 |
| Row Title | System | 16pt | 600 | 20pt | Title in a cover-left row |
| Card Title | System | 15pt | 600 | 19pt | Under a corridor cover |
| Grid Title | System | 14pt | 500 | 18pt | Under a wall cover; one line |
| Button | System | 16pt | 600 | — | Charcoal on blue |
| Value | System | 14pt | 500 | 18pt | Right side of a fact row; white, or blue if a link |
| Body / Statement | System | 14pt | 400 | 19pt | Ink 2; one sentence under a headline |
| Link | System | 14pt | 500 | 18pt | Blue; 13pt inside rows |
| Score | System | 13–14pt | 400 | — | Tabular; follows an 11–12pt star |
| Meta | System | 12pt | 400 | 16pt | Ink 2 |
| Eyebrow | System | 12pt | 700 | 16pt | Yellow capitals tracked 1.3pt, `A · B · C` |

### Principles
- **Two registers, never blended.** Condensed Black capitals are for the marquee headline, the stacked stat and the figure inside a medal. Section headings, titles and buttons are plain system sans — never condensed, never all-caps (the eyebrow is the one exception).
- **The marquee is short.** One to three words per line, two or three lines. If a line overflows at 70pt, step down (62 → 54 → 44) before wrapping; all lines of one stack share a size unless it is a figure + label stack.
- **Yellow takes exactly one line** of a stack — the last one by default.
- **Every line is single-line.** Titles truncate; statement lines are written to fit.

## 4. Component Stylings

### Core Atoms

**Cover**
- 2:3 portrait (height = 1.5 × width), radius 4pt, clipped; 0.5pt inner border `rgba(255,255,255,0.10)` so dark covers still have an edge
- Sizes: 188pt (hero of a detail screen), 122pt (corridor card), ≈117pt (three-column wall), 70pt (small strip), 56pt (row)
- Poster recipe when there is no artwork: one flat field colour; one simple geometric motif in the upper 60% (a disc, a ring, stacked bars, a triangle, a large single-colour icon at 45–55% of the cover width); the item's name in the bottom third in two centred lines of heavy capitals at ≈0.2–0.26 × cover width, first line light, second line the hot colour. Posters are content, so their lettering may use the condensed face, a serif or a rounded face — vary it from cover to cover. Flat fills only. On 70pt and 56pt covers keep the motif and the lettering — shrink them and keep the motif clear of the pennant.
- Use for: any item with an identity — a film, a book, a course, a session, a recipe, a place. Not for: people (36pt circle avatar), settings, transactions, plain actions.
- Never a grey placeholder, never rounded beyond 4pt, never square or landscape.

**Pennant**
- A swallow-tailed flag pinned flush to the cover's top-left corner (shares the cover's clipped corner). Width = 0.215 × cover width, never under 21pt or over 36pt; height = 1.4 × width; the notch is a centred V cut 0.3 × width deep into the bottom edge. No path API? Build it from a rectangle 1.1w tall plus two right-triangles (each w/2 wide, 0.3w tall) hanging below its left and right halves.
- Marked (saved / done / owned): solid `#F5C518`, a bold `#121212` tick 0.5w tall, centred slightly above the middle
- Unmarked: `rgba(0,0,0,0.62)` fill, a bold white plus, and — where the shape is a single path — a 0.75pt `rgba(255,255,255,0.4)` outline (skip the outline if the flag is assembled from pieces)
- Use for: the one binary state every item has (saved, completed, in library, downloaded). Every cover carries one, on every screen. Not for: categories, badges, prices, "new" labels.

**Score**
- An 11–12pt filled star + a figure in 13pt Ink 2 (14pt Ink inside cards and rows), 3pt apart, tabular digits
- Yellow star = the public / benchmark value (`8.4`). Blue star = the person's own value (`10`). Shown together they sit 8–12pt apart, yellow first. "Not yet rated by you" = a 12pt blue outline star with no figure.
- Use for: any pair of "theirs vs. yours" numbers — rating, difficulty, average minutes vs. your minutes. A lone neutral fact (duration, year) is plain meta text without a star.

**Section Heading**
- A 4×24pt yellow bar (radius 2pt), 10pt gap, title 20pt 700 Ink, optional count 14pt 400 Ink 3 right after the title, optional blue 14pt 500 link at the trailing edge. Row height 28pt; 20pt side margins; 20pt above, 12pt below.
- Use for: every group on every screen, including the title of the item on a detail screen (title + grey `year · kind` in the count slot). Never drop the bar; never colour the title.

**Edge Bar + Marquee Headline**
- A 6pt-wide yellow bar touching the screen's left edge, exactly as tall as the stacked headline; the headline starts 14pt to its right (x = 20pt). Lines: Condensed 900, 70pt, line height 1.0, white then yellow.
- Above it: a 40pt-tall eyebrow row — yellow 12pt 700 capitals tracked 1.3pt (`THURSDAY · TABLE OF FOUR · 7 PM` in the sample; any `context · context · time` works) with a 36pt circle button at the right. Below it, 10pt down: one statement line, 14pt Ink 2.
- Use for: the top of a home or landing screen — what today is about. One per screen. Not for: screens with a top-bar title, or long sentences.

### Buttons

**Primary Button**
- 46pt tall, full width inside 20pt margins, radius 6pt, fill `#5799EF`, label 16pt 600 `#121212`, no icon needed, no shadow
- One per screen. Pressed: opacity 0.85.

**Secondary Button**
- Same shape, fill `#2B2B2B`, label 16pt 600 Ink. Sits beside or under the primary. A pair shares the row with an 8pt gap.

**Circle Button**
- 36pt circle, fill `#1F1F1F` (`rgba(0,0,0,0.45)` over art), a 15pt semibold white glyph. Back, close, share, more, filter. Lives at the two ends of the top bar or at the right of the eyebrow row.

**Text Link**
- Blue, 14pt 500 (13pt inside a row), no underline; may end with an 11pt chevron-right. `See all 9`, `Open shelf`, `Where to play` in the sample.

**Floating Action Button** *(not in the sample — draw it like this when the product needs one)*
- 56pt circle, fill `#5799EF`, a 24pt bold `#121212` plus; 16pt from the right edge, 16pt above the tab bar. No shadow: give it a 4pt ring in `#121212` so it separates from covers behind it. It then counts as the screen's one blue fill — do not also show a Primary Button.

### Chips & Filters

**Round Chip**: 34pt circle, `#2B2B2B`, 14pt 700 white, for one- or two-character options (`2 3 4 5 6+`, sizes, days). Selected: fill `#5799EF`, text `#121212`.

**Capsule Chip**: 34pt tall, 13pt side padding, fully round, `#2B2B2B`, 13pt 500 white, optional 7pt solid down-triangle for a menu or a 14pt leading glyph for a quick action. Selected: blue fill, charcoal text. Chips sit in one row, 8pt apart, starting at 16pt, 10–16pt below whatever is above them, and may run off the right edge.

**Count Row**: left, two lines — `43 of 69 titles` 14pt 600 Ink over `filter · sort` 12pt Ink 3; right, three 16pt glyphs 20pt apart (add, list view, grid view), white, the current view in yellow.

### Navigation

**Top Bar** — 52pt, `#000000` extending under the status bar, centred 17pt 600 title, a Circle Button at each end, 16pt side margins. No large title, no hairline. On a screen led by the Marquee Headline or by art (detail), drop the black bar and float the circle buttons on the ground.

**Tab Bar** — 54pt + home-indicator inset, `#000000`, 0.5pt `#333333` top hairline, 3–5 equal items: a 20pt glyph in a 24pt box, 4pt gap, 10pt 500 label; items start 8pt below the top. Selected: white, glyph filled where the icon set has a filled form. Unselected: `#7A7A7A`. No yellow, no blue, no pill behind the selected item. Content scrolls behind it and is cut by it.

### Input Fields

**Search Field** — 40pt, radius 6pt, `#1F1F1F`, 12pt padding, a 15pt Ink 2 magnifier, placeholder 15pt Ink 3; 16pt side margins, 8pt under the top bar. Form fields use the same box, focus = a 1pt `#5799EF` border. Toggles: track `#2B2B2B`, on = `#5799EF`.

### Cards & Rows

**Corridor Card** (cover on top, text plate below)
- 122pt wide, `#1F1F1F`, radius 4pt, clipped. Cover fills the top (122×183pt, pennant on it). Text plate: padding 10pt sides, 9pt top, 11pt bottom, 4pt between lines — a Score line (yellow star + figure, then the blue star or outline star, 10pt apart), title 15pt 600 Ink, meta 12pt Ink 2 (`2023 · 90 min`).
- Laid in a horizontal corridor: 10pt gaps, first card at 20pt, and **the third card is cut by the right screen edge** at 393pt — two and two-thirds cards visible.
- Use for: the lead group of a home screen — today's picks, recommended, continue. Three to ten items. Not for: stats, actions or anything without a cover.

**Cover Strip** — bare 70pt covers with pennants, 8pt apart, starting at 20pt, bleeding off the right. No text under them (the cover carries its title). Use for a second, quieter shelf (a queue, recently opened).

**Cover Wall** — three columns, 16pt side margins, 10pt column gap, 16pt row gap. Under each cover: 7pt, a Score line (13pt), 5pt, the title 14pt 500 Ink on one line. The last visible row is cut by the tab bar. Use for a whole collection; fewer than six items go in a corridor.

**Row Card** (cover-left row)
- `#1F1F1F`, radius 4pt, padding 10pt; 16pt side margins; 8pt between rows. Left: a 56×84pt cover with pennant. 12pt gap. Text column, 4pt between lines: title 16pt 600 Ink; meta 12pt Ink 2 (`2024 · 1–5 players · 120 min`); a Score line (14pt Ink figures, 12pt apart) optionally followed by a short grey 12pt 600 note; a blue 13pt 500 link. Trailing: one 18pt Ink 2 outline glyph (info, more, play), vertically centred.
- Use for: recent items, search results, rankings, "continue" lists — items that need two or three facts each. Not for: settings rows (use a Fact Table).

**Fact Table**
- One `#1F1F1F` card, radius 4pt, 16pt side margins. Rows 44pt tall, 14pt side padding: key at left 14pt 400 Ink 2, value at right 14pt 500 Ink — or a Score, or a blue link with an 11pt chevron. Rows are separated by a 0.5pt `#333333` hairline inset 14pt from the left; none after the last row.
- Use for: the attributes of one item, settings, account details, an order summary. Four to seven rows. Not for: lists of items with covers.

### Data

**Star Medal + Stacked Stat** (the big-number area)
- A solid five-point star with slightly rounded tips (inner radius 0.44 of the outer; add a same-colour round-join stroke 7% of its size). Inside, centred a little below the middle: the figure in Condensed 900 at 0.27 × the star's size, and under it a tiny capital label, 700, at 0.068 × the size — both `#121212`.
- Lone medal: yellow, 112–158pt. Pair: a 158pt yellow star (the benchmark, label e.g. `CROWD`, `AVG`, `GOAL`) with a 112pt blue star (the person, `YOU`) overlapping its lower right (offset ≈ 120pt right, 66pt down), the blue star outlined by a 7pt ring of `#121212` so the two never touch.
- To the right, 16pt away, a left-aligned stack: figure 62pt white, then one or two 34pt labels, the last one yellow (`126 / GAMES / RATED`). Under the whole block, 10pt down, one statement line in 14pt Ink 2 that says the comparison in words.
- Use for: the one headline number of a summary screen — a total, a streak, an average vs. the person's own. One block per screen; the stack also works without a medal. Not for: a grid of KPIs — there are no stat tiles; secondary numbers go into a Fact Table.

**Distribution Bars** (the chart)
- Equal columns, 6pt apart, inside 20pt margins. Each column top to bottom: a count 11pt Ink 3 (the peak in 700 white), 5pt, a 108pt-tall square-cornered track in `#1F1F1F` with a blue fill rising from the bottom (minimum 2pt), 5pt, the category label 13pt 600 Ink.
- The benchmark is not a second bar: it is a 3pt yellow tick across each column at its value, 2pt wider than the track on both sides.
- Legend above, 8pt under the Section Heading: a 10pt blue square + `Yours` and a 14×3pt yellow dash + `Benchmark`, labels 12pt Ink 2, 14pt apart.
- Use for: 5–12 categories — a score distribution, the days of a week, months. Compact version for a home screen: 7 columns, 64pt tracks, no legend. The style has no line, pie or ring charts — draw a trend as these bars.

**Progress Line** *(not in the sample)* — a 4pt-tall square-ended track in `#2B2B2B` with a blue fill; an optional 3pt-wide yellow tick marks the target. Label above: 12pt Ink 2 at left, 12pt 500 Ink value at right. Use inside a Row Card or under a cover for "your progress through this".

### Distinctive Components

**Rating / Entry Sheet** (the hero of a detail screen)
- The background is the item's own cover colours blurred to a dim haze at the top of the screen, fading to plain `#121212` by 60–80% of the height (a vertical gradient from a darkened cover colour to the ground is an acceptable stand-in). Two floating circle buttons (close, share).
- Centred: a 188×282pt cover with its pennant (36pt wide). When the person is giving a value, the cover is dimmed with the 64% scrim and one Float Numeral (188pt, weight 200, white) sits centred on it.
- 20pt below: a prompt line, 17pt 500 Ink, centred. 16pt below: a row of ten 24pt stars, 7pt apart — filled blue up to the value, outline `#7A7A7A` after. 20pt below: the Primary Button.
- Then a Section Heading carrying the item's name, and a Fact Table.
- Use for: any detail screen where the person does one thing with the item — rate, log, start, book. If nothing is being entered, show the cover undimmed with no numeral, keep the centred 17pt line as a one-line description, replace the star row with a Score pair + meta line (13pt Ink 2), and keep the button (`Start`, `Resume`, `Add`). Vertical positions: circle buttons in a 48pt row under the status bar, the cover 2pt below that row.

## 5. Layout Principles

### Spacing System
- Base unit 4pt; scale 4, 8, 10, 12, 16, 20
- Two side margins: **20pt** for type that sits on the ground (eyebrow, headline, statement, section headings, legends, chart, primary button) and **16pt** for boxes (top bar, search field, chips, wall, row cards, fact tables)
- Section rhythm: 20pt above a Section Heading, 12pt between it and its content
- Inside boxes: 10pt card padding, 14pt fact-row padding, 8pt between sibling cards

### Composing a Home Screen
A typical home (summary numbers + a small chart + quick actions + a recent list + tabs) is assembled top to bottom from the pieces above, on one scrolling page:
1. **Eyebrow row** — yellow tracked capitals naming the context (day, place, plan), a circle button at the right.
2. **Marquee Headline** with the edge bar — two lines, white then yellow, saying what today is. The summary number can live here (`DAY 12 / KEEP GOING`), or follow as step 3.
3. **Statement line**, then, if the product has a headline number, the **Star Medal + Stacked Stat** (a lone 112pt yellow medal is enough on a home screen). Skip the medal if the headline already carries the number.
4. **Quick actions** — one row of Capsule Chips with leading glyphs (16pt margin, bleeding right), or a Primary + Secondary Button pair. Not a grid of icon tiles.
5. **Section Heading + Corridor** of cards: the recommended / today's items. This is the colour of the page — do not skip it when items can have covers.
6. **Section Heading + two or three Row Cards** for recent items, or a Cover Strip.
7. **Section Heading + compact Distribution Bars** (7 columns, 64pt) for "this week". In a product that is mostly about the person's own numbers (a tracker), move this up to sit right after step 3.
8. **Tab Bar**, black.

Take only the steps the product needs and let the page be full: a cover row must be visible above the fold, and the page scrolls on behind the tab bar rather than ending in empty charcoal. The tab bar may cut a corridor, a wall or a row card; it must never cut through a chart or a stat block — place those fully above it or leave them for the scroll.

### Other Screen Shapes
- **Collection**: Top Bar → Search Field → chips → Count Row → Cover Wall → Tab Bar.
- **Summary**: Top Bar → Star Medal + Stacked Stat → statement → Section Heading + Distribution Bars → Section Heading + Row Cards.
- **Detail**: haze → floating circle buttons → centred cover → prompt / stars or meta → Primary Button → Section Heading (item name) → Fact Table. Add further Section Headings (a corridor of related items, Row Cards for episodes or steps) below as needed.
- **Settings / forms**: Top Bar → Section Headings → Fact Tables.

### Border Radius Scale
- 2pt: the section bar
- 4pt: covers, cards, row cards, fact tables
- 6pt: buttons, search and text fields
- Full: chips, circle buttons, the FAB, avatars
- 0pt: chart tracks, progress lines, the edge bar, the tab bar. Nothing uses 8–24pt.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Well | `#000000`, no shadow | Top bar, tab bar |
| Ground | `#121212` | The page |
| Row | `#1F1F1F` | Cards, rows, tables, fields, tracks |

**Shadow philosophy**: none. Things separate by stepping one grey up, by a 0.5pt hairline, or — when two solid shapes overlap — by a ring in the ground colour. The only blur or gradient is the cover haze behind a detail hero.

### Motion
Quiet and quick: the pennant cross-fades in 150ms with a light haptic, stars fill left to right, bars grow from the baseline in 250ms ease-out, navigation uses standard iOS pushes and sheets. Nothing bounces or glows.

## 7. Do's and Don'ts

### Do (these define the style)
- Put covers on every browsing screen and a pennant on every cover
- Give yellow and blue their fixed owners: house marks vs. the person's marks and actions
- Stack the marquee in condensed Black capitals, one line yellow, with the 6pt edge bar
- Let corridors and strips run off the right edge and walls run under the tab bar

### Don't (these break it)
- Don't use yellow as a card or button fill, a background wash or body text
- Don't add a third accent, or tint icons and chips with cover colours
- Don't add shadows, glows, glass, gradients on chrome, or card outlines
- Don't round covers or cards beyond 4pt, and don't make covers square or landscape
- Don't set section headings, titles or buttons in the condensed face, or the marquee in lowercase
- Don't build a dashboard of stat tiles or a grid of icon shortcuts

### Sample habits — follow them first, adapt when the product needs
These are how the reference screens happen to be built. Prefer them, but they are not bans:
- The sample home has no top-bar title and no big number — the headline does the talking. If the home needs a number, add the Stacked Stat.
- The sample's summary and detail screens show no tab bar because they are pushed screens; a root screen keeps it.
- The sample has one filled button, on the detail screen. Any screen with a main action may have one; keep it to one blue fill per screen.
- The sample has no FAB, progress line, text field or toggle; draw them as defined in §4.
- The sample's scores run 1–10 with ten stars. A five-step scale uses five 28pt stars; a product without ratings keeps the Score slot for its own "benchmark vs. yours" pair or drops it and shows meta only.

## 8. Responsive Behavior

- **Widths**: values are for a 393–402pt phone. At 375pt: headline 64pt, corridor cards 114pt, wall columns recomputed from the margins. At 430pt+: same sizes, more of the cut card shows; the wall stays three columns.
- **Dynamic Type**: system-sans roles scale; condensed capitals, medal figures, chips and tab labels stay fixed.
- **Touch targets**: 44pt hit areas around the 36pt circle buttons, 34pt chips, 24pt stars and the top-left corner of a cover (the pennant).
- **Safe areas**: the top bar's black runs under the status bar and the tab bar's black under the home indicator; on bar-less screens the eyebrow row or floating buttons start right under the status bar.

## 9. Agent Prompt Guide

### Quick Color Reference
- Ground `#121212` · Well `#000000` · Row `#1F1F1F` · Chip `#2B2B2B` · Hairline `#333333`
- Ink `#FFFFFF` · Ink 2 `#B3B3B3` · Ink 3 `#7A7A7A`
- Pennant Yellow `#F5C518` (house marks) · Own Blue `#5799EF` (person's marks, links, button)
- Text on yellow / blue: `#121212`

### Example Component Prompts
- "Build a home screen on `#121212`. A 40pt eyebrow row: yellow `#F5C518` 12pt 700 capitals tracked 1.3pt at x 20, a 36pt `#1F1F1F` circle button at the right. Then a 6pt yellow bar flush to the left screen edge beside two lines of condensed Black 70pt capitals, line height 1.0, first white, second yellow, text at x 20. A 14pt `#B3B3B3` statement line 10pt below. Then a section heading (4×24pt yellow bar, 20pt 700 white title, blue 14pt link at the right) and a corridor of 122pt cards 10pt apart whose third card is cut by the screen edge. Black 54pt tab bar, selected tab white."

### Iteration Guide
1. Ground is `#121212`, wells are `#000000`, raised surfaces `#1F1F1F` then `#2B2B2B` — flat, no shadows, dark only
2. Colour comes from covers: 2:3, radius 4pt, flat posters with their title on them — never grey boxes
3. Every cover carries a pennant at its top-left: solid yellow + charcoal tick, or translucent black + white plus
4. Yellow `#F5C518` is the house's marks (pennant, public star, section bar, one headline line); never a fill behind content
5. Blue `#5799EF` is the person's (own stars, links, selected chip, the one button); text on it is `#121212`
6. The marquee is condensed Black capitals, 34–70pt, line height 1.0, white line + yellow line, with the 6pt edge bar
7. Every group starts with the 4pt yellow bar + Bold 20pt heading; 20pt above, 12pt below
8. Type sits at 20pt margins, boxes at 16pt; corridors bleed off the right, walls run under the black tab bar
9. Numbers are told by one Star Medal + Stacked Stat and the square Distribution Bars with yellow benchmark ticks — no tiles, rings or line charts
