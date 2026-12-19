---
version: alpha
name: Olive Hashmark
description: "A tidy-page mobile style: warm grey paper edge to edge, a light Clarendon-style slab serif for titles and figures, a neutral grotesk for everything else, a grey # hanging in the margin before every section heading, circles and capsules as the only shapes — and one flat olive-chartreuse object per screen that holds whatever is current."
colors:
  primary: "#B3C249"
  on-primary: "#30340F"
  primary-deep: "#454829"
  primary-lift: "#C8D37A"
  light:
    paper: "#EAEBE6"
    lift: "#F7F7F4"
    pressed: "#E2E3DD"
    outline: "#D3D4C8"
    hairline: "#DBDCD4"
    ink: "#2A2B27"
    body: "#585954"
    soft: "#686962"
    muted: "#9A9B94"
  dark:
    paper: "#1C1D19"
    lift: "#262722"
    outline: "#3A3B34"
    hairline: "#30312B"
    ink: "#EFF0E8"
    body: "#C2C3BA"
    soft: "#A3A49B"
    muted: "#6E6F67"
rounded:
  bar: 7px
  thumb: 10px
  block: 30px
  full: 9999px
spacing:
  margin: 28px
  hang: 22px
  content-edge: 50px
  row-two-line: 68px
  row-one-line: 52px
  section-gap: 34px
---

# Design System: Olive Hashmark (mobile)

All dimensions are points (React Native dp; the front matter writes them as `px`). Reference width 393–402pt. This file describes a *style*, not an app: every label and number quoted below is only an example — keep the treatment, replace the content.

## 1. Visual Theme & Atmosphere

Olive Hashmark looks like a neatly kept page of notes. The whole screen is one warm grey paper (`#EAEBE6`) from the status bar to the home indicator, and content is written straight onto it: no cards around lists, no panels, no grouped boxes. Each screen opens with a large title in a **light Clarendon-style slab serif** — thin strokes, ball terminals, a slightly bookish voice — and everything under it is set in a calm neutral grotesk. The slab says the few big things (titles, clocks, counts); the grotesk says the rest.

The structural signature is the **hanging hash**. Every section heading on the paper is a 17.5pt semibold line preceded by a pale grey `#` that hangs in the left margin, like a Markdown marker left visible but dimmed. Everything that belongs to the heading — rows, bullets, charts — starts on the heading's left edge, 22pt in from the page margin, so the hashes stand alone in their own column and each screen reads as a quiet outline.

Colour is spent once. A single flat olive-chartreuse (`#B3C249`) appears as **one object per screen**: a rounded block near the top holding the thing that is current, the bars of one chart, one round button, or — for a single moment in the product — a whole screen flooded edge to edge. Everything on olive is one deep olive ink (`#30340F`). Nothing else has hue.

Shapes are circles and capsules: near-white 48pt round buttons with a thin glyph, 38pt outlined pills for metadata, a small dark capsule for status, floating near-white capsule bars at the bottom. The page is flat — only those near-white pieces carry a barely visible shadow.

**Key Characteristics:**
- One warm grey paper `#EAEBE6` on every screen; lists and notes are written directly on it, never boxed
- Light slab serif for titles and all prominent figures; neutral grotesk for headings, rows, notes and labels
- A grey `#` (`#9A9B94`) hanging in the margin before every section heading; content indents to the heading edge
- Exactly one olive `#B3C249` object per screen, flat, with deep-olive ink `#30340F` on it
- Circles and capsules only: round buttons, outline chips, status capsules, floating capsule bars
- Rows on 1pt hairlines with a slab-serif figure at the trailing edge
- Sentence case, left-aligned, generous leading; no bold slab, no capitals, no gradients

## 2. Color Palette & Roles

### Accent (one object per screen)
- **Olive** (`#B3C249`): the single hue. Fills the one olive object: block, flood, chart series, primary round or capsule button. Always flat. Unchanged in dark mode.
- **Olive Ink** (`#30340F`): all type and glyphs on olive; also the fill of the dark status capsule.
- **Olive Deep** (`#454829`): the one emphasised bar in an olive chart; the five-bar mark when drawn on near-white.
- **Olive Lift** (`#C8D37A`): round buttons that sit *on* olive.

These four are one family and count together as the screen's one olive object; a status capsule or small Olive Deep mark elsewhere does not count.

### Canvas & Surfaces
- **Paper** (`#EAEBE6`, dark `#1C1D19`): the only background.
- **Lift** (`#F7F7F4`, dark `#262722`): round buttons, floating bars, input fields. Small pieces only — never a card behind content.
- **Pressed** (`#E2E3DD`): the selected slot inside a floating bar; pressed state of lifted pieces.
- **Outline** (`#D3D4C8`): 1pt chip and bar outlines, chart baseline, neutral chart bars, progress tracks.
- **Hairline** (`#DBDCD4`): 1pt row separators.

### Text
- **Ink** (`#2A2B27`, dark `#EFF0E8`): slab titles and figures, section headings, row titles, glyphs in round buttons.
- **Body** (`#585954`, dark `#C2C3BA`): note lines, paragraphs, bullets' text.
- **Soft** (`#686962`, dark `#A3A49B`): sublines, chip labels and glyphs, trailing heading labels, chart labels.
- **Muted** (`#9A9B94`): hashes and bullet dots **only**. Never for words.

### Semantic
No red, green or blue. Errors and destructive actions are said in Ink words; done is an Ink-filled circle with a paper check; a warning may use the dark status capsule.

## 3. Typography Rules

### Font Family
- **Slab (titles and figures)**: a *light* Clarendon-style slab serif. On iOS use the built-in `Superclarendon` at weight 300 (`Superclarendon-Light`); for the 19pt clock in a floating strip use Regular. On Android and web bundle a light or regular Clarendon revival (Besley, Zilla Slab Light); fallback stack `Superclarendon, Besley, "Zilla Slab", "Roboto Slab", Rockwell, Georgia, serif`. In React Native pick the family with `Platform.select`. Ask for weight 300; where the available face has no light cut, its regular is acceptable — bold never is.
- **Grotesk (everything else)**: the system sans — `SF Pro` on iOS, Roboto/Inter elsewhere. Weights 400, 500, 600 only.
- **Chinese**: neither face has Chinese glyphs. Set Chinese titles in `PingFang SC` Light (300), notes and rows in Regular, headings in Semibold; drop negative tracking and add ~10% line height. Digits and Latin words inside a Chinese title stay in the slab.

### Hierarchy

| Role | Face | Size | Weight | Colour | Line height | Tracking | Notes |
|------|------|------|--------|--------|-------------|----------|-------|
| Hero Figure | Slab | 108pt | 300 | Ink | 108 | −3 | One per screen; left edge on the page margin |
| Flood Figure | Slab | 78pt | 300 | Olive Ink | 84 | −1.5 | The running number on a flood screen |
| Flood Headline | Slab | 60pt | 300 | Olive Ink | 58 | −1.2 | Three short lines, flood only |
| Block Figure | Slab | 58pt | 300 | Olive Ink | 64 | −1.1 | The figure inside the olive block |
| Screen Title | Slab | 42pt | 300 | Ink | 48 | −0.8 | One or two words, top-level screens |
| Page Title | Slab | 38pt | 300 | Ink | 40 | −0.7 | Detail screens; at most two lines |
| Row Figure | Slab | 23pt | 300 | Ink | 28 | 0 | Trailing value of a list row |
| Hero Caption | Grotesk | 19pt / 15.5pt | 500 / 400 | Ink / Soft | 24 / 20 | 0 | Two lines beside the hero figure |
| Section Heading | Grotesk | 17.5pt | 600 | Ink | 22 | 0 | Always after a hanging `#` (17pt 400 Muted) |
| Row Title | Grotesk | 17.5pt | 400 | Ink | 22 | 0 | First line of a row |
| Note Line | Grotesk | 17.5pt | 400 | Body | 26 | 0 | Bullets and paragraphs |
| Subline | Grotesk | 14.5pt | 400 | Soft | 18 | 0 | Second line of a row, separated by " · " |
| Chip Label | Grotesk | 14.5pt | 500 | Soft | 18 | 0 | Outline chips |
| Chart Label | Grotesk | 13pt | 400 | Soft | 16 | 0 | 600 Ink on the emphasised bar |

### Principles
- **The slab is always light and always big.** Never below 19pt, never bold, italic or capitals. If a number matters, set it in the slab; the label that explains it is grotesk.
- **Two faces, strict roles.** Never a grotesk screen title; never slab body text.
- **The paper is the container**: groups are separated by 22–34pt of paper and a hash heading, never by boxes.
- **Emphasis by the hash and by weight**, not colour or size: a heading is semibold Ink behind a grey `#`, no larger than the notes under it.
- **Sentence case, left-aligned.** Only trailing figures and heading trailers are right-aligned; nothing on paper is centred.

## 4. Component Stylings

### Round Button
- 48pt circle, Lift `#F7F7F4`, shadow `rgba(0,0,0,0.05) 0 2px 5px`, no border. Glyph 19–20pt, thin stroke (1.5), Ink.
- Sits in the title row: one at the trailing edge of a top-level screen; back at the leading edge and one or two actions at the trailing edge of a detail screen.
- On olive: fill Olive Lift `#C8D37A`, glyph Olive Ink, no shadow; sizes 48 (navigation), 50 (inside the block), 64 (primary control of a flood).
- **Holds** one glyph: back, close, search, share, calendar, add, play/pause. **Not for** text labels or badges; never more than two side by side.

### Hash Heading
- A row with baselines aligned: `#` in grotesk 17pt 400 Muted `#9A9B94` in a 22pt-wide column starting at the page margin (x = 28); then the heading 17.5pt 600 Ink starting at x = 50; optionally a trailer at the right margin, 14pt 400 Soft, naming the unit of the figures below ("pages", "of 9 sessions").
- Space above: 34pt after a block or chart, 22–30pt between sections. Space below: 2–4pt before rows, 13pt before bullets, checks, paragraphs or a pull line, 20pt before a chart.
- **Holds** two to four plain words. **Every** group on paper gets one — it is the style's only divider. Not for the screen title (that is slab, no hash), and not inside the olive block.

### List Row
- Starts at the heading edge (x = 50), ends at the right margin. Two-line row 68pt: title 17.5pt 400 Ink; 4pt below, subline 14.5pt 400 Soft ("Sat 21 · 7:05"). One-line row 52pt: title only.
- Trailing: a **Row Figure** — slab 23pt Light Ink — right-aligned, vertically centred. One figure per row, the same kind down the whole list, with its unit named once in the heading trailer.
- 1pt Hairline `#DBDCD4` under each row from x = 50 to the right margin; none under the last row of a group. No chevrons, no row backgrounds, no leading icons.
- **Holds** any dated or named item with one countable fact: an entry and its count, a book and its pages, an expense and its amount, a task and its minutes. When there is no number, the trailing edge may carry a short Soft word (14.5pt) or stay empty. **Not for** long excerpts or multi-line descriptions — those are note lines on a detail page.
- A leading picture is not part of the sample. If the product truly needs one (a cover, an avatar), use a small flat thumbnail before the title — 40×54pt with 10pt radius for covers, 40pt circle for people, 1pt Outline, 12pt gap — and keep everything else unchanged.

### Bullet Line
- A `•` in 15pt Muted in a 17pt column starting at x = 53; text at x = 70, 17.5pt 400 Body, line height 26, wraps under itself. 13pt between bullets.
- **Holds** one observation, quote, step or fact per line — the body of any detail page. Plain paragraphs use the same type starting at x = 50. A single line worth quoting may be set as a **pull line**: slab Light 22pt on 30, Ink, at x = 50, 13pt above and below, once per screen at most.

### Olive Block (the current thing)
- Full content width (28pt margins), radius 30pt continuous, flat Olive `#B3C249`, no border, no shadow. Padding 24pt sides, 22pt top, 20pt bottom. Its height follows its content (about 200pt, 230pt with a progress bar); do not stretch it.
- Top row: a **status capsule** at the left; at the right the five-bar mark, or one 22pt stroke-1.5 glyph, in Olive Ink.
- 16pt below: the **Block Figure**, slab 58pt Light Olive Ink — bare digits and their own punctuation only ("0:47:26", "142", "68%", "1,280"). Units and prefixes ("p.", "min", a currency word) go in the label, not in the figure.
- 2pt below, one row: Block Label 17pt 500 Olive Ink at the left (bottom-aligned, one line, truncated; it names the thing the figure belongs to — a session, a book, an account), and a 50pt Olive Lift round button with a solid 20pt Olive Ink glyph at the right.
- Optional progress: a 6pt capsule bar (track Olive Ink 18%, fill Olive Ink) 12pt below the figure's line box and 14pt above the label row, ending 62pt short of the right padding so it never runs under the button's column. A second line may sit 2pt under the label, 14.5pt Olive Ink at 72%, spelling out the figure ("page 142 of 320"). Use either or both.
- **Holds** the one thing that is current and its one action: a running timer + pause; today's total + add; the book being read, its page number + continue; this month's balance; the next appointment + start. A figure longer than 7 characters drops to 44pt. **Not for** promotions, lists, more than one figure, or more than one button. One per screen, directly under the title row.

### Olive Flood (the block as a whole screen)
- The entire screen is Olive, status bar to home indicator. 28pt margins, everything left-aligned in Olive Ink.
- Top: a 48pt Olive Lift round button (dismiss). 30pt below: a three-line Flood Headline, slab 60pt on 58. 20pt below: one 20pt sentence at 86% opacity.
- Bottom group: a **trace** → 30pt → status capsule → 8pt → Flood Figure 78pt → 2pt → 18pt 500 label → 26pt → a 64pt Olive Lift round button at the left with the five-bar mark (×1.5) at the right edge.
- **Holds** a single focused state: a session in progress, a welcome or onboarding statement, a completion summary. One flood per product moment; do not flood lists, settings or forms.

### Status Capsule
- 28pt tall capsule, fill Olive Ink `#30340F`, 12pt horizontal padding; an 11pt solid glyph in Olive `#B3C249`, 6pt gap, label 13pt 600 `#F3F4E6`.
- **Holds** one word of state: "Listening", "Reading", "Today", "Paused", "Due". On paper it may stand beside a title as a quiet badge. Not a button.

### Five-Bar Mark and Trace
- **Five-bar mark**: five vertical capsules 4.5pt wide, 3.5pt apart, heights 9 / 21 / 30 / 17 / 8pt, centred on one axis. Olive Ink on olive, Olive Deep `#454829` on near-white. Scales ×0.8 (strip), ×0.95 (block), ×1.5 (flood). It means "this is live"; for a product with nothing live, leave it out or use one small glyph in the same spot.
- **Trace**: a row of 30–50 capsule bars 3pt wide spread across the content width, heights 5–44pt, vertically centred; Olive Ink at 34% opacity, the latest five at 90%. Under it, two 13pt 500 labels at the ends ("8:54" … "now") at 72% opacity. **Holds** any fine-grained history: minutes of a session, days of a month, pages per sitting. Only on olive.

### Hero Figure
- Slab 108pt Light Ink, tracking −3, left edge on the page margin, 14pt below the title row. To its right (14pt gap), sharing the figure's baseline with their last line: a two-line caption — 19pt 500 Ink ("books finished") over 15.5pt 400 Soft ("across 9 months").
- **Holds** the one number a summary screen is about, 1–3 digits (4–5 characters: 84pt). No ring, tile or tint around it. Not on a screen that already has the olive block's figure.

### Bar Chart
- Under a hash heading, indented to x = 50. 5–12 bars, each 26pt wide (16pt for 13+), radius 7pt, each centred in an equal-width column across the content width (labels centred under it, nothing touching the right margin), bottoms aligned; tallest bar 150pt (96pt in a compact home section).
- Above each bar (7pt gap) its value, 13pt Soft; below the bars a 1pt Outline `#D3D4C8` baseline (6pt gap), then labels 13pt Soft (8pt gap).
- Fill: Olive for every bar; the **one bar that matters** (best, selected) Olive Deep `#454829` with its value and label in 600 Ink; an **unfinished** bar (today, in progress) Olive at 30% with a 1.5pt dashed Olive outline and its bottom label in 600 Ink.
- If the screen already has an olive block, the chart goes neutral: bars Outline `#D3D4C8`, the one that matters (or today's) Ink `#2A2B27`.
- **Holds** one series over time or across a few categories. No gridlines, y-axis, legend or tooltips. Not for part-of-whole — say shares as rows with trailing figures.

### Outline Chips
- **Pill**: 38pt tall capsule, 1pt Outline `#D3D4C8`, transparent, 13pt horizontal padding; a 14pt thin glyph + 7pt gap + label 14.5pt 500, all Soft `#686962`.
- **Icon chip**: 38pt circle, same outline, one 14.5pt Soft glyph.
- One row, 8pt apart, 20pt under a page title: pills first, icon chips after.
- **Holds** facts about the page (date, count, author, place) and small secondary actions (move, attach, tag). As a filter row, the selected pill fills Ink `#2A2B27` with label `#F7F7F4`. Keep the row inside the content column: at most three pills with short labels; drop icon chips first. Never olive-filled, never two rows. 34pt of paper before the next hash heading.

### Floating Strip
- Pinned 20pt from the sides, its bottom edge 38pt above the bottom of the screen (4pt above the home-indicator zone): 56pt capsule, Lift fill, 1pt Outline, shadow `rgba(0,0,0,0.06) 0 4px 10px`.
- Inside, 22pt leading / 8pt trailing padding: five-bar mark (×0.8, Olive Deep; or one 18pt Olive Deep glyph) → 12pt → Strip Figure slab 19pt Regular Ink → 12pt → a 15pt Soft word → spacer → a 40pt Olive round button with a solid 16pt Olive Ink glyph (the screen's one olive object).
- **Holds** the current thing, folded small, on a detail screen: a running clock + pause, "142 of 320 pages" + continue, a draft + save. It replaces the tab bar on that screen.

### Floating Tab Bar
- A centred capsule hugging its content, its bottom edge 21pt above the bottom of the screen: 60pt tall, Lift fill, no outline, shadow `rgba(0,0,0,0.08) 0 6px 16px`, 4pt inner padding.
- 3–5 slots, each 84pt wide (72pt for four, 64pt for five): a 22pt Ink glyph (stroke 2, or the solid variant) with a 10.5pt 600 Ink label 3pt below. The current slot sits on a 52pt-tall capsule in Pressed `#E2E3DD`; other slots have no background. All glyphs and labels stay Ink — no olive, no grey-out.
- **A primary "new" action** may sit in a detached 60pt circle on the same baseline, 10pt right of the capsule (centre the pair; use 72pt slots): Lift fill, 24pt stroke-2 Ink glyph, same shadow — a larger sibling of the round button, not a dark or coloured blob.
- **Fade**: behind either floating bar the paper returns — a band from the bar's top −24pt down to the screen bottom going from transparent Paper to solid Paper at the bar's top edge (a gradient, or a stack of thin Paper strips of rising opacity). Scrolling rows dissolve before they reach the bar; nothing shows through or beside it. End scroll content with 110pt of bottom padding.

### Buttons with Labels (not in the sample — drawn in the same language)
- **Primary**: 54pt capsule, full content width, label 17pt 600. Olive fill with Olive Ink label when it is the screen's one olive object; otherwise Ink fill `#2A2B27` with `#F7F7F4` label.
- **Secondary**: 54pt capsule, transparent, 1pt Outline, label 17pt 500 Ink. **Quiet**: 15.5pt 500 Soft text, no shape.
- At most one primary per screen, at the bottom of a form or sheet. Prefer the block's round button or a floating bar when the action belongs to the current thing.

### Input, Check, Progress (not in the sample)
- **Search / text field**: 48pt capsule, Lift fill, 1pt Outline; 18pt Soft glyph; placeholder 17pt Soft; text 17pt Ink. Multi-line notes are typed straight onto the paper as note lines.
- **Check line**: a bullet line whose dot is replaced by an 18pt circle centred in the dot's column (centre x = 59, vertically centred on the first text line); text moves to x = 78 for the whole group. Open: 1.5pt `#9A9B94` ring. Done: Ink fill with a 11pt paper check. Text stays Body; 13pt between lines.
- **Progress on paper**: 6pt capsule, track Hairline, fill Ink; its value is a Row Figure beside it.

## 5. Layout Principles

### Spacing System
- Page margin 28pt on every screen. Hash column 22pt → **content edge at x = 50**. Bullets: dot at x = 53, text at x = 70.
- Three left edges, nothing else: 28 (title, hero figure, hash, block, chips), 50 (headings, rows, charts, paragraphs), 70 (bullet text).
- Title row: 10pt under the top safe area (59pt on a notched phone), 48pt tall.
- Vertical steps: 2, 4, 8, 13, 20, 22, 26, 30, 34.

### Screen Shapes in the Sample
1. **List screen** — title row (slab 42pt + one round button) → 20pt → olive block → 34pt → hash heading with trailer → rows → 22pt → next hash heading → rows → floating tab bar.
2. **Summary screen** — title row → 14pt → hero figure with caption → 22pt → hash heading → 20pt → bar chart → 34pt → hash heading with trailer → one-line rows → floating tab bar.
3. **Detail page** — two round buttons (back / share) → 26pt → two-line page title 38pt → 20pt → chip row → 34pt → hash heading → 13pt → bullets, repeated every 30pt → floating strip.

### A Typical Home Screen in This Style
For a product that wants "summary number + small chart + quick actions + recent list + tabs", top to bottom:
1. **Title row**: the screen's name in slab 42pt; one round button at the right (search or calendar).
2. **Olive block**, 20pt below: the status capsule names the state or period ("Reading", "Today"); the Block Figure is the number the user came to see (elapsed time, today's total, current page, balance); the Block Label names what it belongs to; the round button is the main quick action (add, start, continue).
3. **Small chart**: a progress bar or a trace *inside* the block counts as the chart. If the product needs a real series as well, add a compact neutral bar chart (max bar 96pt) under its own hash heading ("# This week") after the block.
4. **More quick actions** (optional): one row of 2–3 outline pills with glyph + word, 20pt under the block. Skip it when the block's button is enough — the sample has none.
5. **Recent list**, 34pt below: hash heading with a trailer naming the unit ("# Recent … pages"), then 3–5 two-line rows with slab figures; a second headed group may follow 22pt below.
6. **Floating tab bar** with 3–4 slots over the fade; a detached round "new" button beside it if creating things is the main job.

Keep at least three list rows visible above the tab bar: when everything does not fit, drop the pills first, then move the chart inside the block. Do not repeat the block's action in the detached button.

If the product has no single current thing, drop the block: open with the hero figure instead and let the chart be olive. Either way the screen has one olive object, one slab title, and hash headings over everything else.

### Border Radius Scale
- 7pt: chart bars. 10pt: optional thumbnails. 30pt: the olive block, sheet tops.
- Capsule: chips, status capsule, floating bars, labelled buttons, fields, trace and mark bars.
- Circle: round buttons, icon chips, checks.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Paper | `#EAEBE6`, flat | Everything written: titles, headings, rows, bullets, charts |
| Olive | flat `#B3C249`, no shadow, no border | The one olive object |
| Lifted circle | `#F7F7F4` + `rgba(0,0,0,0.05) 0 2px 5px` | Round buttons on paper |
| Floating bar | `#F7F7F4` + `rgba(0,0,0,0.06–0.08) 0 4–6px 10–16px`; the strip adds 1pt `#D3D4C8` | Strip, tab bar, detached round button |

No gradients (the only fade is paper dissolving behind a floating bar), no glass, no glow, no tinted shadows.

## 7. Do's and Don'ts

### Do (these define the style)
- Paint every screen Paper `#EAEBE6` and write content directly on it
- Set titles and prominent figures in the light slab; set everything else in the grotesk
- Put a grey hanging `#` before every section heading and start that section's content at x = 50
- Keep exactly one olive object per screen, flat, with `#30340F` on it
- Draw controls as circles and capsules: 48pt near-white round buttons, 38pt outline chips, floating capsule bars

### Don't
- Don't add a second hue — no red, green or blue states, no coloured tags or category dots
- Don't put olive in two places on one screen, on text, on hashes, or under a gradient
- Don't wrap lists, notes or charts in cards, tiles or bordered boxes; don't use white panels
- Don't set the slab bold, italic, in capitals, or below 19pt; don't set screen titles in the grotesk
- Don't use rounded rectangles with 12–20pt corners for buttons or chips — capsule or circle
- Don't colour the hash or the bullets, enlarge headings, or drop the hash on some sections
- Don't put heavy shadows, glows or blur on anything
- Don't centre titles or headings

### Sample habits, not laws
The sample screens happen to do the following. Prefer them — but when the product needs otherwise, use the stated alternative rather than leaving a hole.
- *The olive object is a live clock.* In another product it holds whatever is current (see Olive Block). A product with nothing current may spend the olive on the chart or on the primary button.
- *Three tabs in a floating capsule.* Four or five slots are fine (72pt or 64pt slots). A detail page swaps the tab bar for the floating strip or for nothing.
- *No labelled buttons.* Actions are round glyph buttons. Forms and confirmations may use the capsule buttons above.
- *No pictures.* Rows are type only. Covers and avatars may be added as small thumbnails; never turn the list into a picture grid.
- *Lists show four or five rows, no search field, no filters.* Add a capsule search field under the title row, or a filter row of outline pills, when the list is long.
- *Detail pages are headings and bullets.* Paragraphs, checks, a pull line and a progress bar are all allowed at the same edges.
- *The chip row has two pills and two icon chips.* Any mix that fits one line works.

## 8. Responsive Behavior

| Device | Width | Key changes |
|--------|-------|-------------|
| Small phone | 375pt | Margin 24pt; screen title 38pt; hero figure 96pt; flood headline 54pt; chart max bar 120pt |

- **Safe areas**: paper (or olive) runs under the status bar and home indicator; the title row starts 10pt under the top inset; the tab bar sits 21pt and the strip 38pt above the bottom edge.

## 9. Agent Prompt Guide

### Quick Color Reference
- Paper `#EAEBE6` · Lift `#F7F7F4` · Pressed `#E2E3DD` · Outline `#D3D4C8` · Hairline `#DBDCD4`
- Ink `#2A2B27` · Body `#585954` · Soft `#686962` · Muted (hash, bullet only) `#9A9B94`
- Olive `#B3C249` · Olive Ink `#30340F` · Olive Deep `#454829` · Olive Lift `#C8D37A` · capsule text `#F3F4E6`

### Example Component Prompt
- "Build an Olive Hashmark list screen in React Native on `#EAEBE6` with 28pt side padding. Title row: the screen name in the light slab (42pt, weight 300, `#2A2B27`) and a 48pt `#F7F7F4` round button. 20pt below, the olive block: `#B3C249`, radius 30, holding a 28pt `#30340F` status capsule, a 58pt light-slab figure in `#30340F`, a 17pt medium label and a 50pt `#C8D37A` round button. 34pt below, a hash heading: `#` in `#9A9B94` in a 22pt column, then 17.5pt semibold `#2A2B27`. Then 68pt rows indented 22pt — title 17.5pt, subline 14.5pt `#686962`, trailing 23pt slab figure — on 1pt `#DBDCD4` hairlines. A centred 60pt `#F7F7F4` capsule tab bar floats over a paper fade."

### Iteration Guide
1. Paper `#EAEBE6` everywhere; if you see a card behind a list or a white panel, remove it
2. Titles and big numbers are the *light* slab; if a title looks bold or sans, fix the family and weight
3. Every section heading has its grey hanging `#`; rows, bullets and charts start at x = 50
4. Count the olive: one object per screen, flat, deep-olive ink on it
5. Shapes are circles and capsules; the only large radius is the 30pt olive block; shadows stay faint
6. Sample habits (three tabs, a live clock, no labelled buttons, no pictures) bend to the product — the paper, the two faces, the hash and the single olive do not
