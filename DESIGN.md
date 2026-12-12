---
name: Poolside
description: Every connection pool that reaches one Postgres database drawn as a theatre box-office seating chart, one seat per connection, blocks coloured by service, house seats held back, and every ticket sold past the last seat printed outside the wall in overbooked red.
colors:
  shell: "#1c2330"
  shell-2: "#2f3846"
  shell-tint: "#e4e8ee"
  on-shell: "#eef1f4"
  on-shell-2: "#b8c0cc"
  red: "#c62f2a"
  red-ink: "#a32520"
  blk-0: "#2f7d7a"
  blk-1: "#7a4a7a"
  blk-2: "#8a6414"
  blk-3: "#44608f"
  blk-4: "#5e6f3a"
  blk-5: "#9a5a44"
  ground: "#e3e6ea"
  sheet: "#fbfbfc"
  sheet-2: "#f0f2f5"
  paper: "#ffffff"
  chart: "#eef1f4"
  rule: "#c4c9d1"
  rule-2: "#e0e3e8"
  seat-rule: "#9aa2ae"
  ink: "#1c2330"
  ink-2: "#444c59"
  ink-3: "#5d6573"
typography:
  sign:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1
  display:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.1rem + 1vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.15
  wordmark:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.5
  headline:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.3
  figure:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.5
    fontFeature: "tnum"
  body:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  body-sm:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1
  label:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  coupon:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  tag:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.5
  data:
    fontFamily: "'Azeret Mono', ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
  data-count:
    fontFamily: "'Azeret Mono', ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
  data-small:
    fontFamily: "'Azeret Mono', ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
  seat-number:
    fontFamily: "'Azeret Mono', ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
rounded:
  none: "0"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
components:
  header-band:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.on-shell}"
    padding: "8px 24px"
    height: "56px"
  button-bar:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.on-shell}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  button-bar-hover:
    backgroundColor: "{colors.shell-2}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  line-button:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.data-small}"
    rounded: "{rounded.none}"
    padding: "0 8px"
    height: "26px"
  menu:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "4px 0"
    width: "380px"
  menu-item-hover:
    backgroundColor: "{colors.shell-tint}"
    textColor: "{colors.ink}"
    padding: "12px 16px"
  input-code:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "12px"
    height: "520px"
  input-text:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "44px"
  panel:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 24px 24px"
  panel-title:
    backgroundColor: "{colors.sheet-2}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "12px 24px"
  tab:
    backgroundColor: "{colors.sheet-2}"
    textColor: "{colors.ink-2}"
    height: "44px"
  tab-selected:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
  verdict-band:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  coupon:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.coupon}"
    rounded: "{rounded.none}"
    padding: "4px 12px"
    height: "44px"
  coupon-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  house-chart:
    backgroundColor: "{colors.chart}"
    rounded: "{rounded.none}"
    padding: "16px"
  seat:
    rounded: "{rounded.none}"
    size: "12px"
  legend-swatch:
    rounded: "{rounded.none}"
    size: "12px"
  grade-over:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    typography: "{typography.tag}"
    rounded: "{rounded.none}"
    padding: "0 8px"
  grade-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.tag}"
    rounded: "{rounded.none}"
    padding: "0 8px"
  grade-outline:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.none}"
    padding: "0 8px"
---

# Design System: Poolside

## Overview

**Creative North Star: "The Box-Office Plan"**

Poolside treats a Postgres database as a theatre with a fixed number of seats and every service as a party that books a block of them for each process on each instance, whether anyone sits in them or not. The page is the box office's seating plan for one night. A dark ink header band runs across the top; below it lies a pale grey ground with white sheet panels in 1px rules. The working instrument is the house: a strict grid of small square seats on pale blue-grey chart paper, one seat per connection Postgres accepts, filled in booking order by coloured service blocks, then the seats kept free, then the superuser's house seats at the back. Every ticket sold past the last seat is printed below a 2px ink wall as an overbooked seat in a red frame, with the count hung in the margin. Three performances (Running now, At autoscale maximum, Deploying at maximum) are coupons torn from one strip above the chart.

The world is chart paper, ink and six muted block colours. Sentences are Hanken Grotesk; everything taken from the setup or counted (service names, settings, seat counts, line numbers, row numbers) is Azeret Mono. The page is dense and operational and recomputes as the engineer types. It refuses the category default for this problem: a progress bar filling toward a limit. Exact length means exact quantity: a seat is one connection, and seats never shrink to make a bigger house fit.

Colour has one owner. Overbooked red belongs to connections Postgres refuses and to the findings that cause it. Block colours only tell services apart and never carry a state. Everything else is ink on paper, sheet and chart, and every state also says its word.

**Key Characteristics:**
- Ink header band; pale grey ground; white sheet panels with 1px rules; square corners everywhere.
- The house: 12px seats on a 15px pitch, rows in multiples of five, the first connection number of each row in the left margin, a 2px ink wall, refused seats outside it.
- State carried by outline and dash, not only hue: dashed outline for seats kept free, solid ink for house seats, a red frame for refused seats.
- One owned colour (red for refused), always beside a word or a count.
- Two faces with fixed roles: Hanken Grotesk for sentences, Azeret Mono for anything from the setup and for counts in the chart, legend and table.
- No shadows, no gradients, no rounded corners, no green.

## Colors

Ink on paper, sheet and chart paper, six muted block colours for telling services apart, and overbooked red owning one meaning.

### Primary
- **Box-Office Ink** (shell): the header band, the browser theme colour and favicon ground, and the global 2px focus outline. Same value as Ink: the band and the page's ink are one material.
- **Ink, Lit** (shell-2): hover fill of the outlined buttons on the band.
- **Band Lettering** (on-shell): the wordmark and its seat glyph, bar-button text, and the focus outline on the band.
- **Band Lettering, Dim** (on-shell-2): the tagline and the 1px outline of bar buttons.
- **Ink Tint** (shell-tint): text selection and the Examples menu item hover and focus.

### Secondary
- **Overbooked Red** (red): refused connections only. The 2px frame of each seat outside the wall, the frame of the Refused legend swatch, and the filled "Postgres refuses" grade tag.
- **Overbooked Red Ink** (red-ink): red as text: the "Overbooked" sign word, the most-taken count when it is past the limit, the count on an over-limit coupon, the "N connections for M seats: K are refused." sentence, the "+N" in the margin outside the wall, each block's "N refused" in the legend, and the Refused legend entry.

### Tertiary (block colours)
Six muted colours assigned to services in listed order (the seventh service takes the first again). They exist only to tell services apart, in the house, the legend and the services table.
- **Box Teal** (blk-0)
- **Box Plum** (blk-1)
- **Box Ochre** (blk-2)
- **Box Slate Blue** (blk-3)
- **Box Moss** (blk-4)
- **Box Clay** (blk-5)

### Neutral
- **Ground** (ground): page background and scrollbar track.
- **Sheet** (sheet): every panel, input, coupon, the Examples menu, line buttons, the sticky first column of the services table, and text on ink buttons.
- **Sheet, Shaded** (sheet-2): panel title strips and the house's head row, unselected tabs, the problems and error boxes, and a finding lit from an Explain citation.
- **Paper** (paper): the face of an empty seat, a seat kept free and a refused seat's frame; text on the selected coupon and on filled grade tags.
- **Chart Paper** (chart): the ground of the house, inside a 1px rule.
- **Rule** (rule): panel borders, title-strip rules, the house's frame, the verdict's inner divider, tab dividers, the Explain answer's top rule, the "Worth knowing" tag outline.
- **Faint Rule** (rule-2): separators between verdict counts, findings and service rows.
- **Seat Rule** (seat-rule): the 1px outline of an empty seat; nowhere else.
- **Ink** (ink): body text, ink buttons, the 2px verdict frame, the coupon strip frame and the selected coupon, seat outlines, house seats, the wall, the menu, problems and error frames, input focus borders, the selected tab's top rule, the services table's head rule, filled "Breaks a feature" and "Requests wait" tags, the checkbox accent.
- **Ink, Second** (ink-2): intros, hints, the footer, verdict count labels, table headings, finding explanations, unselected tab text, the "N taken" note under Kept free.
- **Ink, Third** (ink-3): panel counts, finding numbers (F1), row numbers in the house margin, the dashed outline of seats kept free, the dashed dividers between coupons, context text in the table ("for 8 threads", "of 8"), and the 1px border of inputs and line buttons.

### Named Rules
**The Overbooked Red Rule.** Red means Postgres refuses the connection: the refused seats and their margin count, over-limit coupon counts, the "Overbooked" sign, the refused counts in the legend and the "Postgres refuses" tag. A broken feature, a pool that makes requests wait, a setup problem or an error is never red.

**The Block Colour Rule.** A block colour names a service and nothing else. It never marks a state, a warning, a hover or a selection, and a service keeps the same colour in the house, the legend and the table.

**The Word Beside It Rule.** No colour tells a state alone. Every coloured block has a name plate and a count in the legend; refused seats have "+N" in the margin and "N refused" in the legend; every finding carries its grade in words; waits and undersized pools in the table say "too many" and "(has N)".

## Typography

**Body Font:** Hanken Grotesk (with system-ui, sans-serif), weights 400 and 700 loaded.
**Label/Mono Font:** Azeret Mono (with ui-monospace, monospace), weights 400 and 700 loaded.

**Character:** A plain, slightly wide grotesk for every sentence Poolside writes and a wide, even mono for everything read off the setup or counted, the way a box-office plan pairs printed headings with ruled figures. Mono sits a step below the text around it. Numerals are tabular throughout.

### Hierarchy
- **Sign** (700, clamp(2.5rem, 4vw, 3.5rem), 1): the verdict's one word, "Overbooked", "Broken", "Strained" or "Seated", above the verdict sentence. Red ink when overbooked, ink otherwise. Hidden from screen readers; the heading carries the meaning.
- **Display** (700, clamp(1.5rem, 1.1rem + 1vw, 2.125rem), 1.15, balanced): the verdict sentence only.
- **Wordmark** (700, 1.375rem): "Poolside" beside its seat glyph; the empty-state heading uses the same size.
- **Headline** (700, 1.1875rem, 1.3): panel titles, with a count after them in third ink at 400.
- **Figure** (700, 1.1875rem, tabular): the three verdict counts, right-aligned in at least 3ch, count first and label after.
- **Body** (400, 1rem, 1.5): running text; intros capped at 75ch, the verdict line at 48ch, footer at 90ch.
- **Body Small** (400, 0.9375rem): hints, the example story, the problems list, citation summaries, footer.
- **Button** (700, 0.9375rem, 1): every button; tabs use 1rem.
- **Label** (400, 0.875rem): Examples menu descriptions, the services table, the legend's "N refused" (700).
- **Coupon** (400, 0.8125rem): the performance name on a coupon; 0.75rem on phones.
- **Tag** (700, 0.8125rem): grade tags.
- **Data** (mono 400, 0.8125rem, 1.6): the setup textarea, inline code in findings, service names, settings named in hints, legend counts.
- **Data Count** (mono 700, 1rem): the connection count on each coupon.
- **Data Small** (mono 400, 0.75rem): line buttons, finding numbers, "via PgBouncer" under a service name.
- **Seat Number** (mono 400, 11px): row numbers in the house margin, set as SVG text; the "+N" outside the wall in 700 red ink.

### Named Rules
**The Off The Setup Rule.** Anything read from the setup (a service name, a setting, a line number) and every count in the house, legend, coupons and table is Azeret Mono; every sentence Poolside writes is Hanken Grotesk. The verdict figures are the one count set in the sans, at headline size.

**The Two Weights Rule.** Only 400 and 700 are loaded for either face. Rank is carried by those two weights and by size, never by an in-between weight.

## Layout

A sticky ink header band (min 56px, 8px by 24px padding, 24px gaps) holds the wordmark, the tagline and three outlined actions on the right: Examples (with a menu), Share and Explain, each with a 16px stroke icon. Below it the work area is a 4 to 8 grid capped at 1600px with 24px gutters and padding. Left: the Setup panel with a 520px mono textarea, its hint and problems by line, then the example story, then the Share and Explain tabs. Right: the verdict band, the house, the services table, then the findings. Panels in a column stack 24px apart.

The verdict band splits 5 to 6: the sign word, sentence and line on the left; on the right three counts in rows split by faint rules. The house panel's head row carries the title on the left and the three coupons on the right, wrapping under it when narrow. The chart sits inside the panel with 0 24px margins and 16px padding, scrolls sideways if it must, and is followed by the legend (8px by 24px gaps) and, behind PgBouncer, a one-line note on client connections.

The house is a calibrated rail: every seat is 12px on a 15px pitch at every width, with a 44px margin on the left for row numbers. The column count is a multiple of five between 10 and 40, chosen to fit the chart's width; a narrower chart gets fewer seats per row, never smaller seats. When max_connections is above 600, one seat stands for several connections and the intro says so. Refused seats start 20px below the last row of the house, under the wall, and run for at most six rows.

At 900px and below the work area becomes one column with the reading first (verdict, house, services, findings), then the setup, the example story and the tabs. At 760px and below the header wraps with the three actions sharing one row, page padding drops to 12px and panel sides to 16px, the verdict stacks its counts under the sentence, the coupons span the panel width as three equal columns, the chart margin drops to 16px with 8px padding, and the textarea is 220px.

Spacing steps are 4, 8, 12, 16, 24 and 32px (s-1 to s-6). Panel bodies use 16px top and 24px sides and bottom; title strips 12px by 24px; findings 12px rows; table cells 8px by 12px; the empty state 32px.

### Named Rules
**The One Seat Rule.** A seat is one connection (or one fixed unit of connections, stated in the intro). Seats keep their 12px size at every width; the house never scales down to fit.

**The Booking Order Rule.** Seats fill in the order the services are listed, then the seats kept free, then the superuser's house seats at the back. Whatever arrives last is what Postgres refuses, so the refused seats outside the wall carry the colours of the services listed last.

## Elevation & Depth

Flat. Depth is told by material and rule: pale ground, white sheet, chart paper inside the house's 1px rule, and the 2px ink frame of the verdict band. The single box-shadow in the system is an inset 3px ink rule on top of the selected tab, a rule rather than elevation. The Examples menu is a sheet with a 1px ink border and no shadow. No surface carries a gradient.

### Named Rules
**The Seams Not Shadows Rule.** Sections are separated by 1px rules and tone (sheet against sheet-2 against chart), never by shadow or lift.

## Shapes

Square everywhere: panels, inputs, buttons, tabs, coupons, grade tags, the menu, seats and swatches. Borders are 1px rules on panels, inputs and the chart; 1px ink on the coupon strip, the menu and the problems and error boxes; 2px ink around the verdict band; a 2px ink line for the wall. Coupons are divided from each other by a 1px dashed third-ink line, like a perforation.

The seat is the system's one silhouette: a square with a 1px ink outline, its state given by fill, outline and dash. Booked: the block colour. Booked inside the seats kept free: the block colour with a 1.5px dashed outline (2 on, 2 off). Empty: paper with a seat-rule outline. Kept free: paper with a dashed third-ink outline. House seat: solid ink. Refused: paper inside a 2px red frame, holding a 6px square in the booking service's colour so the refused party is still named. Legend swatches repeat the seat at 12px with a 1px ink border; the Refused swatch is a 2px red frame round a 4px third-ink centre. The wordmark glyph and favicon draw a corner of the house: two rows of seats, one empty, over a rule.

### Named Rules
**The Seat State Rule.** A seat's state is told by its outline and dash as well as its fill: solid outline for booked and empty, dashed for kept free, a red frame for refused. A screen with the colours removed still reads.

## Components

### Buttons
Square, bold, plain.
- **Shape:** square (0), 44px min height, 0 16px padding, 1px border, 8px gap to a 16px stroke icon.
- **Bar:** on the ink band, transparent with a dim-lettering outline; hover fills with lit ink; focus outline switches to band lettering. On phones the three share one row equally.
- **Ink:** the primary action in a panel (Make a link, Copy link, Explain these pools, Open the shop example). Ink fill, sheet text.
- **Line:** "line 5" in a finding or a problem: a 26px sheet button in small mono with a third-ink border that turns ink on hover, its hit area extended 9px above and below; it selects that line in the setup.
- **Link:** "choose one" in a hint is an underlined inline text button (3px offset). Citations (F1) in an Explain answer are bold mono underlined buttons; a citation to a finding that does not exist is struck through in second ink.
- **Disabled:** 55% opacity, not-allowed cursor.
- **Motion:** background and border colour change over 160ms on the shared ease; nothing moves.

### Tabs
Share and Explain sit as two full-width 44px tabs split by a 1px rule. Unselected tabs are shaded sheet in second ink; the selected tab is sheet with ink text and a 3px inset ink rule on its top edge.

### Cards / Containers (panels)
- **Corner Style:** square.
- **Background:** sheet on the ground.
- **Border:** 1px rule; 2px ink on the verdict band.
- **Title strip:** headline type on sheet-2 with a 1px rule beneath; a count follows in third ink at regular weight. The house's title strip also holds the coupons.
- **Internal Padding:** 16px top, 24px sides and bottom (16px sides on phones).

### Inputs / Fields
- **Setup textarea:** sheet, 1px third-ink border, 12px padding, data type, vertical resize, no wrap, 520px tall (220px on phones); a file can be dropped on the whole panel.
- **Text and mono inputs:** 44px tall, 1px third-ink border, 0 12px padding; the shared link is a read-only mono input that selects on focus.
- **Checkbox:** 18px, ink accent.
- **Focus:** border turns ink, no outline ring.
- **Problems / errors:** a list or line in a 1px ink box on sheet-2, each problem led by its line button. Errors are ink and bold, never red.

### Navigation
The header band is the only navigation: the wordmark home link with its seat glyph, the tagline (hidden on phones), and the three bar buttons. Examples opens a menu up to 380px wide, a sheet with a 1px ink border; each item is a bold title over a second-ink one-line story, ink-tinted on hover and focus.

### Verdict Band
A 2px ink frame around one big word ("Overbooked" in red ink, otherwise "Broken", "Strained" or "Seated" in ink), the verdict sentence in display type, and a one-line consequence in second ink. On the right, three counts: seats Postgres accepts, most taken at once, findings. The most-taken count turns red ink when any performance is past the limit.

### Performance Coupons
A three-way radio group in a 1px ink frame, the coupons split by dashed perforations. Each coupon is at least 44px tall: the performance name in coupon type over its connection count in bold mono, red ink when that performance is over the limit. The selected coupon is solid ink with paper text; its over-limit count turns a pale red so it still reads on ink. Arrow keys move between performances.

### The House (signature)
A panel titled "The house", the coupons in its title strip, and an intro that states the rule ("One seat per connection Postgres accepts") and the night's result, either "N of M seats taken, K free." or, in bold red ink, "N connections for M seats: K are refused." Below it the chart on chart paper: row numbers in the left margin (the number of the first connection in each row, third-ink mono, right-aligned 8px off the grid), the seats in booking order, and, when overbooked, the 2px ink wall, the "+N" in bold red ink in the margin and the refused seats in their red frames. The chart is one SVG image with a text alternative giving the booked, accepted and overbooked counts.

Under the chart the legend: one name plate per block (12px swatch, the name in bold, its count in mono, and "N refused" in bold red ink when any of it is outside the wall), then Kept free with its count, Superuser only with its count, and Refused with the total, whole entry in bold red ink. A PgBouncer sitting in front adds a block for its server pool and a note giving its client connections against its seats.

### Services Table
Connections per service and pool load, at label size. The head row is second ink in bold over a 2px ink rule; body rows are split by faint rules. The first column is sticky: the service's block swatch and its mono name, with "via PgBouncer" in small mono beneath when it connects through the pooler. Numbers are right-aligned mono; context ("for 8 threads", "of 8") is third ink. A pool smaller than it needs and a pool that makes requests wait are set bold and say so in words ("(has 4)", "too many").

### Findings
A panel titled "Findings" with its count. Each finding is a row split by faint rules: a mono number (F1), a grade tag, a line button, then the title in bold, the reason in second ink, and "Fix." with the change. Grade tags are 0 8px, tag type, square: "Postgres refuses" filled red with paper text; "Breaks a feature" and "Requests wait" filled ink with paper text; "Idle connections" outlined in third ink; "Worth knowing" outlined in rule with second ink. A finding cited from the Explain answer is lit with sheet-2. With no findings the panel says every pool fits in every situation.

## Do's and Don'ts

### Do:
- **Do** draw connections as seats: one 12px square per connection on a 15px pitch, rows in multiples of five, the first connection number of each row in the margin.
- **Do** fill seats in booking order (services as listed, then kept free, then house seats) and put every refused ticket outside a 2px ink wall with its count beside it.
- **Do** keep a refused seat's service colour inside its red frame, so the reader sees whose connections are turned away.
- **Do** keep red for connections Postgres refuses and the findings that cause them, and put a word or count beside every use.
- **Do** give each service one block colour in listed order and use it identically in the house, the legend and the table.
- **Do** set anything from the setup and every count in the chart, coupons, legend and table in Azeret Mono, a step below the surrounding text.
- **Do** keep every corner square, every rule 1px (2px for the verdict frame and the wall) and controls at a 44px minimum height (or a 44px hit area).

### Don't:
- **Don't** draw the budget as a progress bar or gauge filling toward a limit.
- **Don't** shrink seats to fit a bigger house; fewer per row, or one seat per stated unit.
- **Don't** use a block colour to mark a state, a warning or a selection.
- **Don't** use red for setup problems, errors, waits or broken features; those are ink, told by their words.
- **Don't** use green, or any colour, for a house that fits: "Seated" is ink.
- **Don't** add shadows, gradients or rounded corners; the one inset 3px rule on the selected tab is a rule.
- **Don't** set any text at a weight other than 400 or 700.
