---
version: alpha
name: Citron Kite
description: "A bright, game-like mobile style: a daylight-blue sky block with a citron haze tops every screen, white rounded cards float on it, the page below is white with pale grey-lilac tiles, type is one heavy tight grotesk in near-black, and a single citron yellow-green speaks — as a speech tag with a tail, one filled pill, and the arrow disc on a black capsule key."
colors:
  citron: "#E5F558"
  periwinkle: "#4B5BDB"
  up: "#1FB36B"
  down: "#F0344F"
  trend: "#FF9A1F"
  neutral-bar: "#C3C8D4"
  light:
    sky-top: "#7ABAF7"
    sky-low: "#C6E3FD"
    page: "#FFFFFF"
    card: "#FFFFFF"
    tile: "#EEF0F6"
    hairline: "#E4E8EF"
    ink: "#0B0D12"
    ink-2: "#566070"
    ink-3: "#98A0AE"
rounded:
  bar: 3px
  note: 7px
  picture: 16px
  poster: 17px
  tile: 24px
  card: 28px
  sky-edge: 36px
  tray: 44px
  full: 9999px
---

# Design System: Citron Kite (iOS)

All dimensions are iOS points on a 393–440pt-wide phone (the front matter writes `px`; 1px = 1pt). This file describes a *style*. The reference screens it was measured from happen to show a lesson-and-practice product; their subject, copy and numbers are examples only. Carry the treatment to whatever the product is.

## 1. Visual Theme & Atmosphere

Citron Kite looks like a clear morning. The top of every screen is a block of daylight sky — a vertical gradient from a confident blue (`#7ABAF7`) down to a pale one (`#C6E3FD`) — with one soft cloud of citron light glowing in a corner. On an opening screen the sky fills everything. On a working screen it is a header block holding the screen title and the one number or card that matters most, ending in a generous 36pt rounded bottom edge; underneath, the page is plain white. The feeling is light, optimistic and a little playful: daily progress as a game the user is winning.

Two things sit on that ground. On the sky: **white cards** (28pt radius) with a wide blue-tinted shadow, floating. On the white page: **pale grey-lilac tiles** (`#EEF0F6`, 24pt radius), completely flat — no shadow, no border. That contrast is the whole depth model.

Type is one heavy neo-grotesk set tight, in near-black (`#0B0D12`): 36pt screen titles, a 68pt hero figure, a 63pt two-line display on opening screens; supporting text is small and slate grey.

The voice of the style is **citron** (`#E5F558`), a sharp yellow-green that always carries near-black text and shows up in three shapes: a small **speech tag with a tail** (the "note") pinned to the most important thing on the screen; the **one filled pill** that is the local action; and the **round arrow disc** at the end of the black capsule key. Everything else colourful belongs to content, not chrome: flat one-colour **poster covers**, and data that is strictly two-sided — green up, red down, with an amber trend line.

**Key Characteristics:**
- Sky header block on every screen (gradient + one citron haze, 36pt rounded bottom edge); full-bleed on opening screens
- Below the sky the page is pure white; containers there are flat `#EEF0F6` tiles at 24pt radius
- White 28pt-radius cards float on the sky with a wide blue-tinted shadow — the only large shadow in the system
- One heavy grotesk, Bold, tight tracking, near-black `#0B0D12`; grey is for notes and labels, never for headlines
- Citron `#E5F558` under ink text is the single accent: the tailed note, the one filled pill, the arrow disc of the 62pt black capsule key
- Content covers are flat poster-colour rectangles with one solid flat figure; data is green up / red down / amber trend

## 2. Color Palette & Roles

### Accent
- **Citron** (`#E5F558`): the note, the one filled pill per card or row group, the arrow disc on the key, a "next / new" tag, a highlighted cell or marked passage. Text on citron is always ink `#0B0D12`. Citron is used as *text* only on dark poster fields (indigo, night) — never on white or sky, where it is unreadable.
- **Periwinkle** (`#4B5BDB`): selected tab-bar item, 12pt uppercase overlines, the latest bar of the mini bars inside a tile. Not for buttons, not for fills larger than an icon.

### Ground & Surfaces (Light)
- **Sky Top** (`#7ABAF7`) → **Sky Low** (`#C6E3FD`): vertical gradient of the sky block.
- **Citron Haze**: one soft glow, citron at ~78% opacity, an ellipse about 280pt wide blurred ~70pt, centred *on* an edge or corner of the sky block (top-right or bottom-left) so only half of it shows. It tints that corner green-yellow and fades out within ~200pt; at least two thirds of the block stay clearly blue. In CSS: `radial-gradient(circle 210px at 100% 22%, rgba(229,245,88,0.72), rgba(229,245,88,0))` layered over the linear gradient. If no gradient is available, use flat `#9CCBF9`.
- **Page / Card** (`#FFFFFF`): everything below the sky block, the tab bar; cards and capsule chips on the sky.
- **Tile** (`#EEF0F6`): every container on the white page; unselected chips; locked state discs.
- **Hairline** (`#E4E8EF`): 1pt row dividers, tab-bar top edge, dashed chart grid.

### Text
- **Ink** (`#0B0D12`): all titles, figures, row titles, captions; fill of the key and of "current" state discs.
- **Ink 2** (`#566070`): labels above figures, section-head notes, sub-lines.
- **Ink 3** (`#98A0AE`): trailing metadata, axis labels, locked / disabled text, inactive tab items.
- On the sky, secondary text is ink at 74% opacity rather than grey.

### Data (meaning only, never decoration)
- **Up** (`#1FB36B`): gains, wins, done; delta pills; completed state disc. Progress lines use the lighter `#5FD08A`.
- **Down** (`#F0344F`): losses, misses, overdue.
- **Trend** (`#FF9A1F`): one average / target line and its small tag; a streak flame.
- **Neutral bar** (`#C3C8D4`): the resting bars of small charts; progress track is `#D9DDE8`.

### Poster Colours (content, one per item)
Field → title colour on it: indigo `#433F7D` → citron or white · yellow `#FBE44B` → ink · red `#EF2F4E` → white · royal `#2E6BE0` → white · blush `#FAD8CF` → deep brown `#33262B` · butter `#FCE08A` → ink · mint `#BFEBD0` → deep green `#0F5132` · night `#12141B` → citron.

Assign by item, keep neighbours different; an item keeps its colour everywhere (cover in a rail → hero block of its detail screen).

### Dark Appearance (derived, not measured)
Night sky `#0E1B33 → #16294A` with the haze at 35%; page `#0B0D12`; cards `#161B26`; tiles `#1A1F2B`; text `#F4F6FA` / `#A3ACBA` / `#6B7482`. Citron, data and poster colours stay; the key turns white with an ink label.

## 3. Typography Rules

### Font Family
- **Everything**: the system grotesk (SF Pro; Inter or Helvetica Neue elsewhere). Fallback: `-apple-system, 'SF Pro Display', Inter, 'Helvetica Neue', Arial, sans-serif`.
- **Chinese**: PingFang SC — weight 600 (Semibold) wherever this table says 600–800, Regular / Medium for notes and labels; halve every negative tracking; overlines keep +0.7. Digits and Latin set beside Chinese keep the table's weight. Compressed and serif Latin dresses have no Chinese glyphs: a Chinese poster title is PingFang SC Semibold; vary size, colour and placement instead.
- **Icons**: a rounded outline set at 2pt stroke (SF Symbols, Lucide). Semibold / 2.5pt stroke inside discs.

### Hierarchy

| Role | Size | Weight | Tracking | Notes |
| ------ | ------ | -------- | ---------- | ------- |
| Display | 63pt | 700 | -2.7 | Opening screens; two short lines, line height ≈0.95 |
| Hero figure | 68pt | 700 | -3 | The one number of a summary screen |
| Poster hero title | 62pt | 800 | -2.4 | citron / white. On a detail screen's colour block, two short lines |
| Screen title | 36pt | 700 | -1.5 | On the sky, left aligned |
| Card title | 31pt | 700 | -1.2 | Inside a white feature card, 1–2 lines |
| Tile value | 32–38pt | 700 | -1.2 | Figure inside a tile |
| Section head | 22pt | 700 | -0.6 | With a 13pt regular `#566070` note on the same baseline |
| Key label | 18pt | 600 | -0.3 | On the black key |
| Row title | 17pt | 500 (700 for the current row) | -0.3 | List rows |
| Body | 17pt | 400 | 0 | Reading text, line height 1.5 |
| Pill label | 16pt | 700 | 0 | Citron pill, counter capsule |
| Caption strong | 14pt | 700 | -0.2 | Under tiles, on notes, in chips (600) |
| Label | 13pt | 500 | 0 | `#566070`. Above a figure; small pills (700) |
| Overline | 12pt | 700 | +0.7, uppercase | periwinkle. Kicker above a card title |
| Axis / tab | 11pt | 500 | 0 | `#98A0AE`. Chart ticks, tab labels |

Unless noted, text is ink `#0B0D12`.

### Principles
- **Big and bold, or small and grey.** A screen uses three or four sizes far apart (36 / 22 / 14 / 13), not a smooth ramp. Headlines are never grey and never lighter than Bold.
- **Tight tracking scales with size**: about −4% of the point size from 22pt up, none at 16pt and below.
- **Short lines.** Display and card titles break into two short, tight lines; never three.
- **A head carries a note.** The grey 13pt note beside a section head states a count or a pace ("6 of 14", "8 min each"); write one whenever the data exists.
- **Only posters dress up.** A poster title may switch to compressed capitals, a text serif or a slab — one dress per cover. UI text never does.

## 4. Component Stylings

### Ground

**Sky header block**
- Full width, starts behind the status bar, ends in 36pt bottom-left / bottom-right radii. Fill: sky gradient + citron haze (top-right on one screen, bottom-left on another — vary it).
- Content inside at 24pt side margins: the top of the title text sits 68pt below the top of the screen; then the hero content; 24–26pt padding above the rounded edge.
- As tall as its content needs, usually 40–55% of the screen, holding *one* idea: a hero figure plus its chart card, or one feature card. Doesn't suit: long lists, forms, stacked cards.
- Screens with no hero (settings, long forms, search results) keep a short sky block — title row only, ~130pt tall, same rounded edge.

**Colour hero block (detail screens)**
- On a detail screen the block takes the item's poster colour instead of sky (e.g. indigo `#433F7D`), ~436pt tall, same 36pt bottom edge, with a soft lighter glow of the same hue in place of the citron haze.
- Holds: a 42pt white back disc top-left (ink chevron) and a 42pt translucent disc top-right (white 16%, white glyph); one large flat illustration or figure on the right; a citron note; and the title bottom-left in 62pt ExtraBold citron (white on red / royal), 26pt from the left, about 24pt above the edge.
- A 14pt Medium line (white 74%) may sit just above the title for an author, date or category. A short title stays on one line.
- On a light field (yellow, butter, blush, mint) the title and sub-line take that field's title colour and the translucent disc is ink 10% with an ink glyph.
- For a text-heavy or utility detail, shrink it to ~260pt with a 40–48pt title; keep the discs, the note and a smaller figure.

### Buttons

**Arrow key (primary action)**
- 62pt tall capsule, fill ink `#0B0D12`, 28pt side margins from the screen. Label left, 26pt in, 18pt Semibold white. Right end: a 46pt citron disc, 8pt from the edge, holding an 18pt bold ink arrow-right.
- One per screen, pinned 12–14pt above the home-indicator area (or above the tab bar when there is one). Suits: the single forward action ("Continue", "Start"). Doesn't suit: destructive actions, pairs of equal choices.

**Citron pill (local action)**
- 42pt tall capsule, citron fill, 22pt horizontal padding, 16pt Bold ink label. No icon needed.
- Lives inside a card, a tile or at the end of a row. One per screen (a progress tile's 36pt pill is that one); an action beside a section head is a quiet pill. Small variant: 26pt tall, 12pt padding, 13pt Bold — a "Next / New" tag at the trailing end of a list row.

**Quiet pill (secondary)**
- Same sizes, fill `#EEF0F6` on white or white on sky, ink label. For "See all", "Edit", cancel.

**Disc button**
- 42pt circle. On sky or a colour block: white with a 16pt bold ink glyph, or white 16% with a white glyph. On the page: tile fill with ink glyph.

**Floating action disc (when the product needs a FAB)**
- Not in the reference screens; draw it as the key's end-cap grown up: a 60pt ink circle holding a 44pt citron disc with a 20pt bold ink plus, bottom-right, 24pt from the edge and 16pt above the tab bar, shadow `rgba(16,48,90,0.22) 0 6px 14px`. Use either a FAB or an arrow key on a screen, not both.

When a key or FAB floats over scrolling content, put a 32pt white-to-transparent fade behind it.

### Tags, Chips & Switches

**The citron note (signature)**
- A small citron speech tag: 7pt radius body, a tail hanging from the bottom edge — a right-triangle 16pt wide and 11pt tall whose vertical side sits 22pt in from the left (mirror it to the right when the note points at something on its right). Shadow `rgba(16,48,90,0.22) 0 2px 3px`.
- Text: one bold line (14–17pt Bold ink), optionally a second regular line of the same size. Padding ≈ 0.8 × font size horizontal, 0.5 × vertical.
- Placement: pinned to the thing it comments on, overlapping its edge — sticking 20pt out of the top of a card, sitting on the peak of a chart, floating over an illustration. The tail points at its subject: on a chart card, set the note directly above the bar or point it is about. Keep 8pt clear of other text. It may tilt −4°.
- Suits: the single most encouraging or urgent fact on the screen ("12-day streak", "Peak 1,492", "2 left today"). Doesn't suit: navigation, long sentences, errors. The reference screens use one per screen; keep it to one in normal cases — a second is only acceptable if it lives inside a chart as a data callout.
- Without path drawing: the tail is a zero-size view with `borderTopWidth: 11, borderTopColor: citron, borderRightWidth: 16, borderRightColor: transparent` directly under the body (mirrored: `borderLeftWidth: 16` transparent instead).
- Citron budget: per screen, one note, one 42pt citron pill, the key's disc, and at most one small "next" tag. Poster artwork (a citron title or outline on a dark field) and one marked phrase in a passage don't count; no other chrome may turn citron.

**Hero figure**
- The 68pt Bold number alone on the sky, 10pt under the title row. Its unit is a 17pt Bold ink word on the same baseline, 6pt after the number; the delta pill follows. If the number needs naming, say it in the delta pill ("▲ 38 this week") or in the chart card's first line — don't stack labels beside the figure. Nothing else shares its line.

**Delta pill**
- 28pt capsule, fill up-green (or down-red), white 14pt Bold text preceded by a 9pt solid triangle (▲ / ▼), 11pt padding. Sits right of a big figure, 10–12pt gap, its bottom near the baseline; beside a tile value use a 24pt / 13pt version. Suits: change over a period. Not a generic badge.

**Counter capsule**
- 38pt white capsule on the sky, trailing the screen title: small coloured glyph (amber flame, 14pt) + 16pt Bold ink number.

**Segmented switch**
- White capsule on the sky, 4pt inner padding; segments 44×30pt, 13pt Bold; the selected segment is an ink capsule with white text, others ink text on nothing. On the white page the track is tile grey. Suits: 2–4 short ranges or modes.

**Tag chips**
- 34pt capsule, tile fill, 14pt horizontal padding, 14pt Semibold ink, 8pt gaps, left aligned in a row. Selected filter chip: ink fill, white text.

### Cards & Tiles

**Feature card (white, on sky)**
- White, 28pt radius, 14pt padding, shadow `rgba(21,74,140,0.16) 0 10px 18px`, ~182pt tall. Left: a square picture 154pt with 16pt radius. Right, 18pt gap: periwinkle overline, 31pt Bold two-line title, and at the bottom a citron pill plus a row of 7pt progress dots (ink = done, `#D3D8E2` = to do; 5pt gaps).
- Suits: today's one thing — the featured item, the next task, a daily challenge. One per sky block. A note pinned to its top edge is the classic pairing.

**Chart card (white, on sky)**
- The same white card, 16pt padding, holding one chart ~238pt tall (140–160pt when the screen also needs a list). See Data.

**Object tile**
- 148×152pt tile (24pt radius, `#EEF0F6`), no shadow. Top: one small flat illustrated object or large glyph, ~100pt zone, centred. Bottom, 14pt from the edge: either a 26pt white mini chip (11pt bold glyph + 12pt Semibold text — a countdown, a count) or a 96×6pt progress line (track `#D9DDE8`, fill `#5FD08A`). Caption *outside*, 10pt below the tile, centred, 14pt Bold ink.
- Arranged as a horizontal rail with 12pt gaps that runs off the right edge (the third tile is cut, signalling scroll). Suits: modes, categories, collections, shortcuts with a state. Doesn't suit: text-heavy items.
- **Shortcut tiles (derived):** four across for quick actions — tile ≈ (width − 48 − 36) / 4 square, 20–24pt radius, a 24pt ink glyph centred, 13–14pt Bold caption outside below. No citron on them.

**Poster cover**
- Portrait rectangle (150×184pt in a rail; 132×178pt in a wall; on a crowded screen no smaller than 120×148pt), radius ≈ 11.5% of width (17pt), a flat poster-colour field, no shadow, no border, no gradient, no photograph.
- Holds a title at the top (centred or top-left, 14–16pt inset, 23–34pt, heavy — 20–24pt for Chinese; dress may vary per cover) and **one** flat figure filling the lower 55–65%, anchored to the bottom, allowed to bleed off an edge. The figure starts below the title's last line and never covers it; a two-line title means a shorter figure.
- The figure is a **solid silhouette, not a line icon**: a filled shape in white, ink or a darker shade of the field, optionally two-tone (one darker band on its right third) or with a 2.6pt citron outline. Without illustrations, compose it from 2–5 filled circles and rounded rectangles (a sun = a disc on a half-disc; a house = a block and a tilted square; a row of bars; stacked discs), or use an icon with its fill set and stroke ≥ 3pt at 80–100pt. A thin outline glyph in a corner reads as a placeholder — avoid it.
- Suits: any content item that deserves a face — a lesson, a book, a playlist, a recipe. Six or more make a wall. Doesn't suit: user photos, dense metadata (put that outside, below).

**Stat tile**
- Tile grey, 24pt radius, 16pt padding, 118pt tall, two side by side with a 12pt gap. Label 13pt Medium `#566070`; value 32pt Bold ink with an optional 14pt grey unit; at the bottom a tiny chart: a split bar or mini bars.
- Suits: two to four secondary figures — not the screen's main number.

**Stat band**
- A full-width tile, 100pt tall, 18pt padding: left, label + 38pt Bold value with a small delta pill; right, one small chart within 168×64pt (sparkline or mini bars — one, not both); a progress value may instead run a 6pt progress line under the figure. Suits: one supporting metric on a detail screen.

**Progress tile (derived)**
- For one in-progress item on the white page: a full-width tile, 80pt tall, 14pt padding: a 52pt mini poster (12pt radius), then periwinkle overline, 17pt Bold title and a 6pt progress line; a 36pt citron pill (14pt Bold) trailing. One per screen.

**Medal tile**
- A tile in a row of three: a 96pt laurel wreath (two mirrored arcs of small leaves) around a 48pt disc with a glyph; 13pt Bold title below. Earned: ink wreath, citron or pale-sky `#9CCBF9` disc, ink glyph. Locked: wreath and glyph `#B6BCC8`, white disc with a lock, title `#98A0AE`. If a wreath cannot be drawn, use a 64pt disc inside a 2pt ink ring.
- The laurel also stands free on the sky (140pt, ink) around a 12pt label over a 21pt Bold value. Suits: achievements, records, ratings.

**Reading block (derived)**
- Long text on the white page: 17pt Regular ink, line height 1.5, 24pt margins. A single featured passage is a tile (24pt radius, 16–18pt padding) with 17pt Medium ink text and a 13pt `#566070` source line; its key phrase may be marked with a citron background (4pt radius). No left rules, no italics, no outlined boxes.

### Lists

**State row**
- 58pt tall, 24pt margins. Leading 32pt disc, 14pt gap, title 17pt Medium ink, trailing element. 1pt hairline at the bottom starting at the title's left edge (not under the disc); none after the last row.
- Disc states: done = green fill with a white 13pt heavy check; current = ink fill with a white 14pt Bold number; upcoming / locked = tile fill with `#98A0AE` number.
- Trailing states: done = 14pt regular `#98A0AE` metadata; current = small citron pill, and the title becomes Bold; locked = 13pt grey lock, title `#98A0AE`.
- Suits: steps, chapters, tasks, a recent-activity list. For non-sequential items put a glyph or an initial in the disc (tile fill, ink glyph) and a trailing value in 17pt Semibold ink or a grey chevron. Rows sit directly on white — never wrapped in a card. A two-line variant is 60–68pt tall (17pt Semibold title, 13pt `#566070` sub-line) and may lead with a 44pt mini poster (10pt radius, poster colour, one white glyph) instead of a disc. A list of several passages or comments uses rows too, not tiles: disc, then 2–3 lines of 17pt Medium ink (line height 1.35) over a 13pt `#566070` meta line, 14pt vertical padding, height by content.

### Data

- **Candles / bars**: 13pt wide bodies with 3pt radius, 2pt wicks; green rising, red falling. Dashed hairline grid (3 on, 4 off, `#E4E8EF`), 3 lines, 11pt `#98A0AE` value labels at the right, 3 date labels below. Plain bars: for 5–10 bars make them 22–26pt wide with 7pt top radius so the chart looks full, resting ones `#C3C8D4`, the current one ink; value labels optional.
- **Trend line**: 2.4pt amber, round joins, with a small amber tag (5pt radius, 11pt Bold white text) just under its right end.
- **Peak callout**: a 14pt citron note with its tail on the highest point.
- **Sparkline**: 3.2pt round-capped segments, each green or red by direction; the last point is an 8pt ink dot with a 2pt white ring.
- **Split bar**: three 6pt capsules in one line, 3pt gaps: green, neutral `#C3C8D4`, red, widths by share.
- **Mini bars**: 7 bars 10pt wide, 5pt gaps, 2.5pt radius, neutral grey with the latest in periwinkle.
- **Progress line**: 6pt capsule, track `#D9DDE8`, fill `#5FD08A`. **Progress dots**: 7pt, ink vs `#D3D8E2`.
- Without a drawing library, build all of these from plain rounded rectangles; a line chart becomes a bar or dot chart rather than a faked curve.

### Navigation

**Tab bar**
- White, 58pt + bottom safe area, 1pt hairline on top, no blur, no floating pill. Five (or 3–5) items: 22pt outline glyph in a 26pt box, 5pt gap, 11pt label. Inactive `#98A0AE` Medium; active periwinkle `#4B5BDB` Semibold, glyph filled (or 2.5pt stroke if the set has no filled form). No indicator dot, no citron here.

**Title row**
- Screen title 36pt Bold left; one trailing control right (counter capsule, segmented switch, or disc button). No centred small titles, no separate nav bar background — the sky is the bar.

### Input Fields (derived)
- 54pt tall, tile fill, 16pt radius, 17pt ink text, placeholder `#98A0AE`; focus = 2pt ink outline. Search is the same field as a capsule with a leading grey magnifier (white when on the sky). Toggles: ink track when on, `#D9DDE8` when off.

## 5. Layout Principles

### Spacing System
- Screen side margin 24pt (28pt for the key and the opening-screen text). Gaps between tiles 12pt. Section head → its content 14pt. Content → next section head 24pt. Sky edge → first content on white 20–26pt.
- Title row → hero content 10pt (figure) or 26pt (a card with a note pinned on top).

### Screen Archetypes
1. **Opening / onboarding** — sky fills the screen: a note, the 63pt two-line display right under it, a 19pt sub-line (ink 74%), a tilted white tray of poster covers (44pt radius, 18pt padding, rotated −10°) running off the bottom-right corner, a laurel record bottom-left, the arrow key at the bottom.
2. **Home / discover** — sky block with title row + feature card; on white, two sections, each a head + a rail (object tiles, then poster covers); tab bar.
3. **Summary / progress** — sky block with title row + segmented switch, hero figure + delta pill, chart card; on white, two stat tiles, a head, a row of medal tiles; tab bar.
4. **Detail** — colour hero block; tag chips; a stat band; state rows; arrow key pinned at the bottom.

Map any other screen to the nearest archetype.

### Assembling a Typical Home Screen
For the common brief "summary number + small chart + quick actions + recent list + bottom tabs", top to bottom on an 852pt screen:
1. **Sky block (~380–400pt).** Title row (36pt title, counter capsule or period switch trailing). Hero figure with unit and delta pill. Then a white chart card, 16pt padding: a 13pt `#566070` caption line, then a chart only 96–120pt tall (7 wide bars), with the citron note pinned to the card's top-right edge, tail down, stating the one fact that matters ("12 days left"). 24pt padding, rounded 36pt edge.
2. **Quick actions.** 20pt below the sky: four shortcut tiles across with captions underneath. No section head needed.
3. **Recent list.** Section head + note ("Recent", "5 this week"), then three or four state rows or two-line rows with trailing 17pt Semibold values; the list scrolls under the tab bar, so one visible row is enough.
4. **Tab bar** as specified. A dominant "Add" action is the floating action disc above the tab bar. A forward step ("Continue today's session") is a progress tile placed between the sky and the quick actions — not a key.

Tight screens compress in this order: chart height, sky padding (to 18pt), row height (to 54pt), then drop a section — two roomy sections beat three cramped ones. Never shrink the title, the hero figure, the radii, or posters below their minimum.

### Whitespace Philosophy
- **The sky is the breathing room** — don't fill the blue around the hero with secondary controls. The white page is dense but tidy: even rows of tiles, 12pt gaps.
- **Rails bleed** off the right edge; **things overlap on purpose** — a note over a card edge, a figure off a poster's edge. One overlap per screen keeps it lively.

### Border Radius Scale
3pt candle bodies and small bars · 7pt the note · 16pt pictures inside cards, input fields · 17pt poster covers · 24pt tiles · 28pt white cards · 36pt bottom edge of sky / hero blocks · 44pt the tray · full: pills, keys, chips, discs. Nested radii step down (card 28 → picture 16). Nothing is square.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | none | Page, tiles, posters, rows, chips, tab bar |
| Note | `rgba(16,48,90,0.22) 0 2px 3px` | The citron note only |
| Float | `rgba(21,74,140,0.16) 0 10px 18px` | White cards on sky |
| Tray | `rgba(21,74,140,0.30) 0 20px 32px` | The tilted tray on opening screens; sheets |

Shadows are blue-tinted because they fall through sky; never neutral black, never on tiles or posters. Illustrations are flat two-tone (a fill plus one darker shade on the right third), optionally with a 2–2.6pt outline in ink or citron; ground shadows under objects are a flat ink 10% ellipse.

## 7. Do's and Don'ts

### Do
- Open every screen with the sky block (or a poster-colour hero on detail screens) ending in a 36pt rounded edge, then continue on white
- Put white cards only on sky and grey `#EEF0F6` tiles only on white
- Spend citron on the note, one filled pill, and the key's disc — always with ink text
- Give content a flat poster colour and one simple figure; let the title dress change per cover

### Don't
- Don't make the page background grey, cream or tinted — below the sky it is white
- Don't use citron as text or icon colour on white or sky, as a large background, or on the tab bar
- Don't use grey, thin or light weights for titles and figures
- Don't put shadows or borders on tiles, posters or list rows, and don't wrap a list in a card
- Don't use photographs, gradients or glass inside poster covers
- Don't use green or red as decoration, periwinkle for buttons, or outlined buttons and chips
- Don't add a third accent; poster colours belong to content covers and their hero blocks
- Don't scatter notes, and don't use thin outline icons as poster figures

### Reference habits (prefer them; they are not prohibitions)
- The reference opening and detail screens have **no tab bar** and end in the arrow key. If a detail screen needs a tab bar, keep the bar as specified and float the key 12pt above it.
- The reference tabbed screens have **no key or FAB**; their action is the citron pill in the feature card. If a global add action is required, use the floating action disc.
- They show **no search, form, body text or empty state**: draw those from Input Fields and Reading block; an empty state is a tile with one flat object, a 22pt Bold line and a citron pill.
- Their charts are candles (two-sided data) and their lists are numbered steps; ordinary amounts use plain bars, ordinary lists a glyph disc and a trailing value.

## 8. Responsive Behavior

- **375pt wide**: side margin 20pt, display 54pt, hero figure 60pt, object tiles 136pt.
- **Safe areas**: the sky runs behind the status bar; the key sits 12–14pt above the home-indicator inset; the tab bar's white includes the inset.
- **Long or Chinese copy**: reduce display to 48–52pt and card titles to 26–28pt rather than wrapping to three lines.

## 9. Agent Prompt Guide

### Iteration Guide
1. The top of the screen is sky (or a poster-colour hero) with a 36pt rounded bottom edge; below it the page is pure white — an all-white or all-grey screen is wrong
2. White cards float on sky; grey `#EEF0F6` tiles lie flat on white; titles are Bold, tight, ink and large (36 / 68 / 22), notes 13–14pt slate
4. Citron: the tailed note overlapping an edge, one pill, the key's disc — always under ink text
5. Primary action = black capsule key with citron arrow disc; local action = citron pill; the rest are quiet tile-grey pills
6. Content gets poster colours and one solid flat figure; chrome stays white, grey, ink; green / red / amber only carry data
7. Section head 22pt Bold + 13pt grey note on one baseline; rails bleed off the right edge
8. Sample-specific absences (no tab bar on detail, no FAB) are habits, not bans; fewer, larger elements beat many small ones
