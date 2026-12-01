# Changelog

Newest first.

## 0.34.0

- **A Catppuccin palette.** Its exact colours: Latte in a light theme, Mocha in a dark one (Latte's green is
  nudged away from olive).
- **Catppuccin variants in Random palette.** About one draw in eight now takes a run of neighbouring Catppuccin
  accents, four to seven, in the colours of Frappé, Macchiato or Mocha, on its base or mantle, plain or veiled.

## 0.33.9

- **Reduced motion now also stills the input pane.** Its direction-specific animation outranked the reduced-motion
  rule, so it kept unfolding (and rolling up) for people who asked for no motion.

## 0.33.8

- **The toolbar no longer breaks on a small file.** With one or two columns it was squeezed to the table's width:
  the row count wrapped over three lines and Raw drifted away. It now never gets narrower than its buttons.

## 0.33.7

- **Column details no longer jumps away when you open « More details ».** Opened from a menu entry, the panel
  lost its anchor once the menu closed and landed in the window's corner; it now keeps its last known position.

## 0.33.6

- **Menus roll up when they close.** Every dropdown (column menu, pickers, theme picker, input pane) now plays its
  opening animation in reverse instead of vanishing at once.

## 0.33.5

- **The pandas code reads better with a time column.** The conversion of a time of day to a duration is now set
  apart by a blank line and a one-line comment saying why, instead of sticking to the closing parenthesis.

## 0.33.4

- **Icons on the section titles of the Clean panel** (applied steps, similar spellings, rows, columns), like
  the other panels.

## 0.33.3

- **Icons in the Clean panel too.** Its catalogue buttons (remove duplicate or blank rows, trim, clean invisible
  characters, replace, treat as empty, fill down, rename, remove column) and *Merge into…* wear the same
  icons as the column menu.

## 0.33.2

- **An icon on every action of the column menu.** Trim, clean invisible characters, merge similar spellings,
  replace values or text, treat as empty, fill down / up / with a value, remove rows, round: each gesture has a
  small drawn icon, like *Column details* and *Copy column name*. An applied step still shows its check mark.

## 0.33.1

- **Similar spellings say what differs.** The variants of a value often look the same on screen — they differ
  by a trailing space, a non-breaking space, an invisible character — so "Livraison express, Livraison
  express, … → …" told nothing, and was cut off by an ellipsis. Each line now shows the value kept and, in two
  words, the nature of the difference (*spaces*, *non-breaking space*, *hidden character*, *capital letters*,
  *accents*, *spelling*), and the tooltip lists every spelling as written, with spaces and invisible
  characters made visible (`␣`, `⍽`, `‹200B›`), the number of cells of each and what differs.
- The column menu widens (up to 460 px) and a label wraps onto a second line instead of being cut by an
  ellipsis. *Clean* shows the same lines.

## 0.33.0

- **Follow the convention: you decide what is missing.** A placeholder such as `-999` is flagged, with
  *Treat as empty* beside it, but it is no longer set aside anywhere. The row-order curve, the average by
  category and the correlation heatmap count it as the value it is in the file, like the statistics and
  the distribution already did, and like pandas and Power Query do.
- **`pd.read_csv` no longer adds `na_values` of its own** (it used to add `-`, `?`, `unknown`…). Missing is
  what pandas already treats as missing; anything else becomes missing through your *Treat as empty* step,
  which then appears in the code.
- **Non-null counts in *Dataset* are those pandas would give**: empty cells, cells of spaces and the tokens
  pandas discards by itself (`NULL`, `N/A`…). A `-` is a value until you treat it.

## 0.32.4

- **Simpler row-order curve.** The two explanatory lines under it ("each bar: the outliers among about 188
  rows…" and "-999 ignored here…") are gone: the placeholder already has its own section with its fix, and
  a bar's tooltip gives its outliers. Only the outlier and empty-cell counts remain under the chart.

## 0.32.3

- **The row-order curve explains what it leaves out.** Under the chart, `-999 left out` said neither why
  nor how many. It now reads "-999 ignored here (594 rows) — looks like a missing-value code", and clicking
  it shows those rows in the table.

## 0.32.2

- **The row-order curve shows how many outliers, not only whether there are any.** Each stretch of rows
  now has a small bar above the curve, as tall as its number of outliers. On a long skewed column, where
  every stretch holds a few, the old row of dots merged into one solid band and said nothing; it now reads
  as an even comb, while a cluster of outliers stands out as a spike. A single outlier stays a visible tick
  without ever reaching full height (the scale never goes below 5 per stretch), and a line under the chart
  says what a bar stands for.

## 0.32.1

- **Fixed:** in the distribution chart of *Column details*, the quartile labels (`Q1`, `Median`, `Q3`)
  could be written on top of each other when a column's quartiles sit close together, and the limit
  and min/max labels under the axis could touch. One rule now places every label of the chart: each
  takes the first line where it touches none of the others, using the text's real width in the
  panel's font rather than an estimate, and the chart grows by as many lines as it needs.
  The rule is the same whatever the file. Tests check it on three datasets, in a narrow and in a very
  wide font.

## 0.32.0

- **Column details is a quick look again.** The two charts come first — the distribution and the
  column in row order — then the statistics, laid out in pairs (min and max, mean and median…) on
  four lines instead of eight, then what is worth checking (placeholder values, outliers, formats,
  garbled characters, gaps) each with its fix beside it. Completeness, the average by category, the
  breakdown over time and the pandas advice move into *More details*, folded until you click it;
  once opened, it stays open for the next column.
- It opens at once: the details of each column are shared with *Dataset*, which prepares them
  in the background.

## 0.31.2

- **Fixed:** *Column details* listed dozens of "Looks like missing values" on a long float column
  (`73.43 ×6`, `72.39 ×5`…): on 50,000 measures with two decimals, values in the tail repeat by
  chance. A candidate that is not a known filler (`-999`, `9999`…) now has to weigh at least 0.1 %
  of the rows and stand at least three times above its neighbouring values, so a `7` in a column of
  small quantities (it tapers off from `6`) is no longer taken for one, while an isolated `-999`
  still is.
- The list shows the three most frequent candidates and says how many more there are, so the chart
  is never pushed off the screen.

## 0.31.1

- **Dataset opens at once.** On 50,000 rows it took about 0.7 s on every click, because the panel
  recomputed every column's details, the findings and the related pairs each time. They are now
  kept for as long as the rows, the filters and the types stay the same, and prepared in the
  background, one column at a time, a moment after a file loads or a filter changes: about
  25 ms to open. Past 200,000 rows nothing is prepared ahead, so filtering never stalls.
- **Test files:** `node scripts/make-test-csv.mjs` writes large dirty CSVs (comma, Excel-style
  Windows-1252, tab) to `test-data/`.

## 0.31.0

- **Correlation heatmap.** A *Heatmap* button beside *Related columns* in *Dataset* draws the
  Pearson correlation of every pair of numeric columns (up to 40): red when they rise together,
  blue when one falls as the other rises, the coefficient on each cell when it fits, a tooltip
  with both names and three decimals. Click a column name to open it, *Copy pandas code* gives
  the matching seaborn call, *Dataset* goes back. Rows are the ones the filters keep; placeholder
  values are set aside; a pair with fewer than 20 rows in common stays empty. It shows up as soon
  as a file has two numeric columns, even when no pair reaches the |r| ≥ 0.5 of the list.
- **Section titles like the column menu.** In *Dataset*, *Column details* and *Clean*, titles
  line up on the left, in bold, with a small icon (code, columns, related columns, findings);
  they were pushed 14 px to the right of the content. *Copy* gets its icon too.

## 0.30.5

- The toolbar button reads *Dataset*, not *Dataset…*: like *Clean*, it opens a panel, and neither needs the ellipsis.

## 0.30.4

- **Docs:** the README no longer points to the animated GIF of random palettes (it showed as a
  broken image on the extension's page).

## 0.30.3

- **Fixed:** a Windows-1252 file (what Excel writes) showed `€`, curly quotes and the long dash
  as invisible control characters on Node versions that decode it as ISO-8859-1 (Node 20, the one
  the CI uses). Those 32 signs are now read from a table, whatever the Node version.

## 0.30.2

- **Docs:** the first screenshot is the Prism duo palette again, redone with the current
  version. The package no longer carries `scripts/` and `.claude/`.

## 0.30.1

- **Fixed:** the `pd.read_csv` in *Dataset…* now carries `encoding="cp1252"` (or `"utf-16"`)
  when the file was not UTF-8; without it pandas misread the accents of a file the plug-in
  had read correctly.
- **Docs:** the README, the guide and the extension's description now cover the cleaning steps
  and the files that open (tab, `|`, Windows-1252, UTF-16); the description puts cleaning
  ahead of palettes.

## 0.30.0

- **Replace text inside cells.** *Replace text…* finds a piece of text in each cell (`€`, `kg`)
  or a regular expression written `/like this/` (`$1` for a group). *Replace values…* still
  needs the whole cell.
- **Fill up, and fill empty cells with a value.** Beside *Fill down*, in the column menu.
- **Remove the rows shown.** With a filter on, *Remove these N rows* takes them out of the
  cleaned table (outliers, one value, a spelling…) as a step, removable like the others, with
  its pandas line.
- **More files open as they should.** Tab and `|` separators; Windows-1252 and UTF-16 files
  are decoded instead of showing `�`. The copy you save stays UTF-8.
- **The field you type in unfolds beside the menu** you clicked, instead of VS Code's box at
  the top of the window. Enter confirms, Escape cancels, a bad regular expression or a bad
  number of decimals is refused in place, and clicking the same entry again closes it.
- **Menus and panels unroll** in 130 ms (not with reduced motion).
- **Instant tooltips everywhere.** The plug-in's own tooltip replaces VS Code's slow one on
  every button, row and cell.
- **Headers in colour.** *Dusk* and *Woodland* draw each column name in its column's colour,
  adjusted to a 4.5:1 contrast against the header; about half of the *Random palette* draws
  do too.
- **Docs:** new screenshots. `npm run screenshots` makes them again.

## 0.29.4

- **A placeholder that dominates is caught.** With 25 of 30 values at `-999` the quartiles
  were the placeholder's own and nothing stood out; the known placeholders are now judged
  against what is left once they are set aside.
- **Placeholders written with spaces** (`-999 `) are found by *Show the rows* too.
- **The same count everywhere.** The column menu and *Clean* count similar spellings over
  the whole file; *Clean* used to count only the rows left by an active filter.
- **Light theme, shipped palettes.** The gold and orange inks of *Dusk*, *Fjord* and
  *Bordeaux & gold* turned brown or olive on a light background. Their light versions are
  now built like the draws: a tone-on-tone gradient moves as a block into the readable
  range, and distinct colours fold their orange, yellow and yellow-green to coral and green.
- **Average by category** ignores a non-finite value instead of letting it spoil the
  whole table.
- **Tests:** nine integration tests cover the column menu, *Clean*, the placeholders, the
  row-order curve, the average by category, the gaps, the garbled characters and the
  palettes without grid lines, on a small file that holds each defect once
  (`tests/fixtures/dirty.csv`). `npm run lint` now covers the tests and the scripts.
- **Removed:** `applySort`, the unused broom icon, and five unused CSS classes.

## 0.29.3

- **Fixed:** the pandas code generated by *Fix characters* assigned through a chained
  index (`df[col][mask] = …`), which does nothing with pandas 3; it now uses `df.loc`.
- **Fixed:** the line numbers on the row-order curve are those of the file, as in the
  table's margin, not the position among the rows displayed.
- **Docs:** the README and the guide describe what 0.26 to 0.29 added.

## 0.29.2

- **More colours in *Random palette*.** Nearly half the colours drawn used to fall between
  cyan and violet, and oranges, yellows and greens almost never came out: the rules that
  keep inks readable on a light background folded those hues and rejected any path that
  stayed in them. The light-background version of a gradient is now built apart — the same
  gradient with its hues moved as a block into the readable range, no folding, no jump — so
  the draws are free to wander over the whole wheel: roughly 7 to 9 % of the colours in
  every 30° of hue, instead of 2.5 to 14 %.

## 0.29.1

- **Rounded corners on the toolbar buttons** (*Insights*, *Theme*, *Dataset…*, *Clean*,
  *Raw*), 6 px — a little, as the rest of the panels.

## 0.29.0

- ***Random palette* draws coloured backgrounds again — veiled ones.** About one draw in
  five. Each cell keeps the table's own background, tinted with the colour of its column
  (a 6 to 15 % veil), and the text keeps that colour: a coloured background that does
  not flatten the table, unlike the pastel slabs removed in 0.28.3. The veil's strength,
  the tint of the background itself (random hue, random lightness), the shape of the
  path, with or without grid lines — hundreds of distinct combinations. Reds, oranges
  and yellows tint the background only very slightly, so it never turns brown.

## 0.28.5

- ***Random palette* mixes the two looks.** About half of the draws have no grid lines
  between cells and columns, the other half keep them.

## 0.28.4

- **Removed:** Tol Bright, Okabe-Ito and Sage; 20 palettes remain. The guide's
  *Random palette* section now describes what a draw really is.

## 0.28.3

- ***Random palette* no longer draws coloured backgrounds.** Every draw is now coloured
  text on a plain background, tone on tone, with no grid lines between cells and columns.
  The pastel-background draws — their algorithm, and the sun and citrus paths made for
  them — are gone. A palette of that kind you had already kept still displays.
- **Tone-on-tone draws are built as they are**, without the ink treatment that folded
  yellow-greens into orange and broke the gradient; a path with a jump is redrawn.

## 0.28.2

- **No grid lines in the tone-on-tone palettes.** *Blue to violet*, *Dusk*, *Woodland*
  and *Deep sea* draw no rule between cells, columns or under the header: the colours
  alone tell the columns apart, as in the first sketches. The other palettes keep their
  lines.

## 0.28.1

- **The header wears its column's colour.** A 2 px rule in the column's colour along
  the top of each header cell, and a light veil of that colour on its background —
  instead of VS Code's grey, identical for every palette.

## 0.28.0

- **Six palettes.** Four *tone on tone* — **Blue to violet**, **Dusk** (gold → rose →
  violet), **Woodland** (green → teal) and **Deep sea** — where one family of colour
  glides from column to column and, past the last colour, comes back rather than
  jumping; and two with distinct colours, **Fjord** and **Bordeaux & gold**. Each has
  a light-mode version, derived to stay readable. 23 palettes in all.
- **Tone on tone in *Random palette*.** A new kind of draw: a family gliding over
  100–170°, slightly darker at each step, in both families.

## 0.27.14

- **Removed:** Rainbow, Console, Midnight, Solar and Mint duo; 17 palettes remain.
  The default palette is now Ocean; a saved palette that is gone opens as Ocean.
- **Fixed:** a first file opened with no saved palette now uses the default palette,
  not simply the first of the list.

## 0.27.10

- **22 palettes, in one list.** Neon, Meadow, Candy, Dawn, Ember and Vineyard duo
  are gone; Forest gives way to Forest duo, in its place (a saved *Forest* opens as
  *Forest duo*). The picker drops its family headings and its instructions: one
  list, titled *Palette*.

## 0.27.9

- **A quiet colour for the file-wide panels.** *Clean*, *Dataset…* and the palette
  picker no longer use the header gradient for their top rule, titles and main
  button: they use a soft colour drawn from the chosen palette — the hue of its
  least saturated accent, toned down. Column menus and panels keep their column's
  colour.

## 0.27.8

- **Every panel looks like the column menu.** Titles and section titles wear the
  colour of what they are about — the column, or the header gradient for the whole
  file (*Clean*, *Dataset…*, the palette). Buttons are outlined pills, as in the
  column menu; the main button (*Apply*, *Save cleaned copy…*) is filled with that
  same colour instead of the VS Code theme's purple. *Copy* no longer stretches
  across the panel.

## 0.27.7

- **Short words are grouped too.** `Feu`, `FEU` and `feu` are one value; only a
  one-letter difference still needs a word of 4 letters or more (`Mali` and `Mal`
  stay apart).

## 0.27.6

- **One look for every menu and panel.** The column menu, *Column details*, *Clean*,
  *Dataset…* and the palette picker now share one hierarchy: a 15 px bold title with
  its context line, section titles in bold with a rule above, the same spacing. A
  column's title and sections wear its colour; a file-wide panel's title wears the
  header gradient. The palette picker gains a title (*Palette · Hover to preview,
  click to keep*).

## 0.27.5

- **The top rule of menus and panels follows the header gradient.** *Dataset…*,
  *Clean* and the file-wide panels no longer wear the colour of the first column
  alone: the rule is the palette's gradient. A column's own menu or panel keeps
  its column colour.
- *Clean* no longer mentions a broom that is gone: *Right-click a column header,
  or use the catalogue below.*

## 0.27.3

- **The column's broom menu, in the style of *Column details*.** The column name in
  its colour on top, section titles in that colour with a rule above, the count of
  what each action touches aligned on the right, and similar spellings shortened
  to *LILLE, Lilles → Lille*.

## 0.27.2

- **Similar spellings in a column's broom menu.** One line per group — *Merge LILLE,
  Lilles into Lille · 10 cells* — up to three, then *More…* opens *Clean* for that
  column. One click, the step appears in *Clean* where it can be removed.

## 0.27.1

- **Similar spellings now live in *Clean*,** across all text columns, each with its
  *Merge into…* button — a cleaning step belongs with the cleaning.
- **Fixed:** the *Dataset…* and *Clean* panels no longer squash their content
  (the pandas code, the findings) when they are taller than the window; they scroll.
- **Fixed:** right-click on a cell uses the colour of its own column, not the one
  of the last menu opened.

## 0.27.0

**Column details finds what needs correcting, and what a measure depends on.**
- **Similar spellings.** `Lyon`, `Lyons`, `lyon ` — the rare variants are grouped
  under the established spelling, with *Merge into Lyon* (one *Merge* step, undoable).
  Two values equally frequent (`Chine`, `Chili`) and codes with digits are never
  grouped.
- **Garbled characters.** `CafÃ©` → `Café`: UTF-8 read as Windows-1252. One click
  fixes them; it also appears among the findings of *Dataset…*.
- **Gaps in the series.** Identifiers 1, 2, 3, 5… or days with one missing: the
  panel lists where, and how many values are missing.
- **By category.** For a measure, the average per category — *weight by colour* —
  with the share of the variation the category explains. The column that explains
  most is proposed; a menu offers the others, and a click on a bar filters the table.

## 0.26.0

**Column details, rebuilt around what to do next.**
- **Placeholders are caught.** A value that stands in for a missing one — `-999`,
  `9999`, `1900-01-01` — is flagged at the top of the panel, with *Treat -999 as
  empty* one click away. The statistics are shown again without it, and it also
  appears among the findings of *Dataset…*.
- **The column in row order.** A curve of the values from the first row to the
  last, with outliers as yellow dots, empty cells as red marks on the axis and a
  dashed line where the level changes (a sensor that shifts, a batch that
  differs). Hover a stretch for its rows.
- **A bigger histogram, and a legend for the limits.** The tallest bar reaches the
  quartile labels, the black plates behind them are gone, the limits are drawn in
  yellow with a tinted band, and a short legend says what they are (1.5 × IQR).
- **Repeated values** in an almost-unique column (an identifier): *Keep the first
  of each* removes the rows that repeat it — *Remove duplicates* on chosen columns,
  `drop_duplicates(subset=…)` in the generated code.
- **Advice for pandas**, never applied for you: `Int64` for integers with empty
  cells, a narrower integer or `float32`, `category` — only when it matters.
- **Related columns** in *Dataset…*: the pairs of numeric columns that move
  together, placeholders left out.
- The panel is wider (480 px), and the column name wears its colour.

**Fixed:** integers with an empty cell are read as `float64` by pandas, and are now
labelled so.

## 0.25.8

**The histogram in *Column details*, simplified.**
- **The counts are off the bars.** They told little, and *real count* was not
  obvious. Hovering a bar now shows its range, its count and its share
  (*5.399 – 5.606 · 46 values (7.6%)*); the outlier bars say *Outliers above 7.051*.
- **A scale on the left**, with round graduations (0, 50, 100) and faint guide
  lines: the order of magnitude of the bars reads without a number on them.
- **The fences are legible.** *2.921* and *7.051* are drawn larger and brighter,
  tied to the axis by a tick at the foot of the normal range; the minimum and the
  maximum sit under their own hatched bar, labelled *min* and *max*.

**Fixed:** a tooltip opened from a panel appeared underneath it.

## 0.25.7

**The histogram in *Column details* reads at a glance.**
- **Q1, Median and Q3 are written at the top, with their value**, centred on
  their line; a name that would touch its neighbour drops to a second row.
- **The count is written on every bar** that is wide enough to hold it.
- **Outliers get their own hatched bar at each end**, with their real count,
  instead of being folded into the first and last bars of the normal range. The
  axis says *min 2.2* and *max 38* in the corners and marks, under the junctions,
  the fences where the outliers begin (2.68 and 7.22) — the scale no longer
  starts at a fence that looked like the minimum.

**Fixed:** with one or two columns, the toolbar was squeezed to their width; it
now keeps a minimum width.

## 0.25.6

**The toolbar keeps its rounded corners.** 0.25.5 aligned it with the columns but
hid the rounded corner it used to show; the bar now has its own, at the left edge
of the first column and the right edge of the last.

## 0.25.5

**The top bars cover exactly the columns.** The toolbar and the filter bar ran
the full width of the window, showing the webview's rounded corner above a dark
line-number gutter like something foreign next to the table. They now start at
the left edge of the first column and end at the right edge of the last — or at
the window's edge when the columns run past it — and their text lines up with
the bands'.

## 0.25.4

**The filter and *Column details* panels keep their column's colour.** Their top
edge took the first column's accent, whatever column they were about; it now
takes the column's own, like its menu. *Dataset…* and *Clean*, which belong to
no single column, keep the first column's.

## 0.25.3

**One style for everything that floats.** The palette picker, the panels
(filter, *Column details*, *Dataset…*, *Clean*) and the menus now share the column
menu's look: rounded corners, a coloured edge on top, sentence-case section
titles, airier rows, pill buttons.

**The column menu gains the cleaning most files need.**
- **Remove rows where empty** — the common one, and until now the only way to
  drop rows rather than change cells. It says how many rows it would remove.
- **Round…** for number columns, keeping the file's decimal separator
  (`df[c].round(n)` in the generated pandas).

**One click closes.** A second click on the button that opened *Column details*,
*Clean* or *Dataset…* closes it, like the filter, the broom and the palette
already did.

## 0.25.2

**Histograms no longer crushed by an outlier.** The 20 bins spanned the whole
range, minimum to maximum: one weight of 38 among values from 2 to 7 packed
everything into three or four bars. They now cover the normal range — the
whiskers, from Q1 − 1.5 IQR to Q3 + 1.5 IQR — and the outliers join the edge
bars, whose bounds (tooltip and click filter) reach the minimum and maximum. A
column without outliers draws as before. In *Column details*, the scale moves
below the chart on its own line and says where the outliers went, so it no
longer runs into the Q1 / Median / Q3 labels.

## 0.25.1

**Column details leads to the rows, and to the fix.**
- **Outliers are clickable**: *13 values below -4.2 or above 9.4* keeps those
  rows — one condition, `(df[c] < low) | (df[c] > high)` in pandas.
- **What stops a column from having its type** is listed, value by value and
  clickable — also for a text column that is *almost* numbers or dates (80 % or
  more), with *Treat these as empty* and *Change type* next to it.
- **Formats**: the shapes of the values, `A-9999` against `A-999`,
  `99/99/9999` against `9999-99-99`, each one click away from its rows. Not for
  numbers, where `9.9` against `99.9` is a magnitude, not a typo.
- **Dates over time**: by year, month, day of the week and hour.
- **Shortcuts to the cleaning steps** beside what they fix, in Column details
  (*Treat NULL, - as empty*, *Trim 20 padded values*) and in Dataset (*Remove
  duplicates*, *Trim*, *Treat as empty*).

**The column menu, redesigned** after the validated mockup: sentence-case
sections, what each action would touch beside it (*Trim spaces · 20 cells*,
greyed when there is nothing to do), a tick on what is already applied, case and
type as one row of chips, the current type in the column's accent.

**Header and toolbar.** The cleaning button is the mockup's sparkles, placed
left of filter and sort; the band's details button is the mockup's bar chart.
Column buttons show their tooltip at once instead of after a second. The
toolbar text lines up with the first column, and **Raw** sits at the right end.

**Fixed:** Q1, Median and Q3 no longer overlap under the histogram — each is
centred under its line and steps down a row when it would touch its neighbour.

## 0.25.0

**Cleaning, with the original kept intact.** What changes the data is now a
*step*, replayed on the file as it was read — which is never modified:

- **A broom on every column header**, next to filter and sort (right-clicking
  the header opens the same menu): trim spaces, clean invisible characters,
  lowercase / UPPERCASE / Capitalize Each Word, replace values, treat tokens as
  empty, fill down, change type, rename, remove the column. Entries that make no
  sense for the column (trim on numbers) are not shown.
- **The Clean button** in the toolbar: the applied steps in order, each with
  what it touched (*20 cells*, *−3 rows*) and a cross to remove it — the list
  then replays without it; the full catalogue, including duplicate and blank
  rows; and **Save cleaned copy…**, which writes `name.clean.csv` next to the
  file, then `name.clean-2.csv`, never over the original or an earlier copy.
- **Changed cells are underlined** in their column's accent; hovering one tells
  what it was. A column with steps lights its broom.
- **pandas:** *Dataset…* replays the steps (`str.strip()`, `drop_duplicates()`,
  `to_numeric(errors="coerce")`…) and writes the copy with `to_csv`, before the
  filters and sort, which are only for looking.

Rename, remove and *read this column as* were view settings; they are steps now,
listed and undoable like the others. Changing the type empties the values that
do not read in it, as Power Query does, and says how many.

**Column details** moves to a chart button at the top right of each band, where
the `⋯` was. **Fixed:** a panel opened from a header button no longer covers that
button — it went up to fit on screen and swallowed the click meant to close it —
and a long menu now scrolls instead of running off screen.

## 0.24.4

**Duplicated rows, side by side.** Clicking *N rows are exact duplicates of
another* now keeps every occurrence, the original included — like Power Query's
*Keep duplicates* and the `duplicated(keep=False)` the generated pandas already
used, where the table showed only the extra copies. Identical rows sit one under
the other, groups in order of first appearance (a sort chosen in a header still
wins), and every other group takes a slightly shifted shade of each column's own
colour, so the grouping follows the palette. Hovering a row number says where
the others are: *Same as lines 242, 243*. The chip reads *5 duplicated rows (3
extra copies)*.

**Findings stand out.** In *Dataset…*, each finding wears the colours of the
column it is about — background, ink and accent — in bold with a thicker edge,
so you see at once where to clean. The duplicated-rows finding takes the
toolbar's gradient.

## 0.24.3

(0.24.0 to 0.24.2 were trial builds of a cleaning panel, since withdrawn; this
version follows 0.23.11.)

**Unique values.** Each band gains a *Unique* line under *Distinct*: the values
that occur exactly once, what Power Query calls unique. In a list of categories
they are often typos the ranking hides under *Other*. Clicking the line keeps
only those rows, and the generated pandas reads
`df[df[col].notna() & ~df[col].duplicated(keep=False)]`. It replaces the note
*every value occurs once*, which is now simply *Unique* equal to *Distinct*.

**Dates and times.** A column whose every value reads as a date or a time gets
its own type — `date` or `time` — with a timeline instead of a ranking, *Min /
Max*, mean and median written as dates in the file's own convention, a
chronological sort, a *before / after / between* filter, and `parse_dates` (with
`dayfirst=True` when needed) in the generated `pd.read_csv`. Times alone become
durations with `pd.to_timedelta`. Recognised: `2015-01-31` and `2015/01/31`, with
or without a time; `31/01/2015`, `31.01.2015` and `31-01-2015` only when a day
above 12 settles the order; `12:52` and `12:52:01`. The American `01/31/2015` is
not read. *Read this column as* offers Date and Time too.

**Fixes.**
- A column no longer changes type under a filter. Keeping only the empty cells
  of a numeric column turned it into text, and its filter into a value list.
- *Read this column as* is recomputed on the filtered rows, like every other
  band, and is no longer lost at the next filter change or undone by a rename.
- Reopening a numeric filter shows *Only empty cells* or *Hide them* when one is
  active, instead of *Follow the condition*.

**Listing.** The description is shorter — what it does, the screenshots, what's
new — and the detailed explanations moved to `docs/guide.md` on GitHub.

## 0.23.11

Copying a marked row now also answers the browser's own `copy` event, not just
the Ctrl+C key, so the editor's Copy path writes the same full row (every
column, tab-separated) instead of whatever text was left selected.

## 0.23.10

Clicking a row number in the gutter marks the whole row; dragging over several
numbers marks the range, and Ctrl/Cmd-click adds or removes one. Ctrl+C (with no
text selected) or right-click → **Copy row(s)** copies the marked rows the way a
spreadsheet expects: columns separated by a tab, rows by a line break, a field
that contains a tab, quote or line break quoted. Clicking a cell marks its row
too, so Ctrl+C there copies that row.

## 0.23.9

Right-click → Copy now really copies. VS Code's own Copy entry copied nothing in
this view, so a right-click on a value opens a small menu of ours instead: its
**Copy** sends the text (the cell, statistic line or title, or your own
selection if you right-clicked inside one) to the extension, which writes it to
the clipboard. Ctrl+C is unchanged.

## 0.23.8

Right-click → Copy now works on a value. A right-click on a cell, a statistic
line or a column title selects that value when nothing there is selected, so the
editor's Copy entry has something to copy; right-clicking inside a selection you
just made leaves it alone.

## 0.23.7

Dragging the mouse over text in a statistics band (the "Distinct" and "Missing"
lines, the top values) now selects it instead of applying that line's filter:
the drag ended in a `click` on the line. A click that ends a text selection is
ignored there; a plain click still filters.

## 0.23.6

Scrolling by a few pixels (or the auto-scroll of a text drag) no longer
rebuilds the rows when the visible window has not changed, so a text selection
survives it. The table only repaints when new rows actually come into view.

## 0.23.5

Text can be selected and copied again. Clicking a cell (or a column header)
repainted every row on mouse-down, replacing the very element under the cursor,
so a drag, a double-click or Ctrl+C had nothing left to act on. Cells and
headers now react on `click`, and a click that ends a text selection no longer
marks the row or column.

## 0.23.4

The table now has a line-number gutter on the left, like the Raw view. The
numbers are the file's own lines (header = line 1), so they do not change when
you sort or filter, and they stay correct when a field spans several lines or
a blank line was skipped.

## 0.23.3

Clicking a column header now marks the whole column, the way clicking a cell
marks its row: every cell gets the grey veil and the header is outlined. Click
again to unmark; clicking a cell swaps the column for a row. The ⇅ and ▾ buttons
keep their own gesture.

## 0.23.2

The column "⋯" menu no longer repeats the Sort and Filter entries: the ⇅ and ▾
buttons in the column header already do both.

## 0.23.1

Clicking **Distinct** in a column band now filters the table to one row per
distinct value (the first one), like clicking **Missing** keeps the empty
cells. Click again to undo. It applies after the other filters, and the pandas
code is `drop_duplicates(subset=[…])`. (0.23.0 opened the value list instead.)

## 0.23.0

One filter panel per column, whatever its type — same place, tabs that fit the
column.

- **Numbers**: one operator menu (`=`, `≠`, `>`, `≥`, `<`, `≤`, `between`) and
  one value (two for `between`), replacing From / To / Exactly.
- **Text**: *Values* (the checklist) and *Text* (contains, does not contain,
  starts with, ends with, is, is not; case-insensitive). The panel opens on
  *Text* when a column has more than 200 distinct values — ticking one value
  out of two thousand is no use. The pandas code uses literal matching
  (`regex=False`) and the `string` dtype, so NaN is never read as "nan".
- **All except**: tick values, then "Keep all except the checked values".
- **Empty cells**: one choice instead of a checkbox and a button — follow the
  condition, hide them, keep them too, or only them.
- "Select all" now covers every value the search matches, not just the 400
  drawn rows.
- Phone numbers, postal codes and similar identifiers (a leading zero, or a
  column named tel/phone/zip/postal…) are read as text, not as numbers. The
  "Read this column as" menu still overrides it.
- The column menu has a single "Filter…" entry.

## 0.22.2

"Distinct … (… of filled)" could be cut short where the interface font is
wider. Column widths made room for it by measuring the line in the regular
weight and adding a fixed margin for bold: enough on one machine, not on the
CI runner, whose fonts are wider — six lines cut on `wines.csv`. The line is
now measured exactly as it is drawn, in a hidden band cell. Reproduced and
checked locally with Verdana: the former code fails the same three tests as the
CI, this one passes them.

## 0.22.1

The same as 0.22.0 as released on GitHub. The Marketplace already held an
earlier build numbered 0.22.0 — rebuilt several times under that number before
release — and refuses to replace a version, so this one carries a new number.

## 0.22.0

**Column widths by hand.** Every width used to be fixed by the automatic
calculation. Drag the right edge of a header to resize a column, up to 1,600
pixels; double-click the edge to widen it until nothing is cut, past the
automatic width's own ceiling, and again to shrink it back.

With the insights band open, the default width is a floor: a column can be
widened but not squeezed below what its histogram and bounds need — shrinking
to the title alone crushed them. With the band folded, a column narrows freely
and the double-click shrinks it to its title, read in full beside its two
buttons; reopening the band brings it back to its default width.

**Percentages now read against every row, blanks included.** The value ranking
in the band and in Column details divided by filled values only. Column details
listed blanks on that same base, and so showed "(blank) 149.3 %"; the band
showed a column that is 93 % empty and otherwise "True" as "True 100 %" — right
about the filled values, misleading about the file. Shares are now taken over
all rows, as pandas' `value_counts(dropna=False, normalize=True)` does: blanks
take their rank as "(blank)", and the list adds up to 100 %. Checked against an
independent computation on a 3,042-row, 35-column file: no difference.

Clicking "(blank)" now keeps every cell the statistics count as missing,
whitespace-only ones included, and the pandas snippet finds them with `isna()`
— pandas reads an empty field as NaN, and the former `== ""` matched no row.

**Updates always take effect.** The view's script and style were addressed by
the same URL from one install to the next whenever the version number stayed
the same, and VS Code could keep serving an old cached copy even after
reloading the window — a feature installed and tested did nothing. Their URL
now carries the file's modification time.

**Empty cells can be filtered in every column.** Only text columns offered
"(blank)", in their value list; a numeric column — a phone number read as a
number, say — offered a range and no way to keep its empty cells. An empty cell
is a state, not a value of the column's type, and every spreadsheet filters it
the same way whatever the type. Click "Missing" in any band to keep the rows
where that column is empty; clicks on several columns add up, which answers
"how many listings have no contact at all". The numeric filter gains "Empty
cells only" and "Include empty cells", to keep a range *or* the empty cells —
translated for pandas, where NaN satisfies no comparison, as `between(...) |
isna()`.

**The band says which base each share uses.** "Missing" is a share of every
row, "Distinct" a share of filled values — the convention of pandas (`nunique()`
over `count`) and of ydata-profiling, checked in its source. Side by side, a
latitude 49 % empty and 99.7 % distinct looked contradictory; the line now reads
"Distinct 1,547 (99.7% of filled)", and column widths make room for it in bold.
"Missing 0" is greyed out: identical to a clickable "Missing", it invited clicks
that did nothing.

**Column index in the band.** Each band shows the column's position next to its
type — "TEXT · #3" — counted from 0 as pandas does. Dropping a column renumbers
the ones after it, as `df.drop` does, so the number is the one `df.iloc[:, 3]`
expects on the dataframe the Dataset snippet builds.

**All values right-aligned.** Only numbers were, after Excel, so a row
switched between left and right from one column to the next.

Checked with real mouse gestures in a real browser, which caught three bugs
before release: the double-click never registered, because the header is
rebuilt on every repaint and the edge under the cursor was replaced between
the two clicks; Chromium's pointer events carry no click count, so the gesture
moved to mouse events; and a gesture made while the fold animation ran was
overwritten by its next frame.

## 0.21.1

**Neighbouring columns never share a text colour.** On coloured backgrounds the
text took each column's hue in a deep shade, and when a gradient stayed within
one family those shades all looked alike: 49 % of neighbouring pairs had
identical text. The text now keeps its column's hue but alternates depth from
one column to the next — measured as perceived difference (OKLab), the median
gap between neighbouring texts goes from 0.006 to 0.142, and no pair is
identical any more. Draws whose coloured text cannot be told apart are
redrawn; the sunshine and citrus gradients no longer colour text, since their
yellows and limes, lightened or shifted to avoid mustard and olive, ended up
alike.

**More rainbows, after Prism and Prism duo.** About a third of the draws are
now full rainbows — six to eight hues at even steps around the wheel, random
start and direction, the last hue meeting the first at an ordinary step. As
coloured text they borrow Prism's or Syntax's style; as coloured backgrounds,
Prism duo's or Rainbow duo's — dark tinted cells with vivid text in dark mode.
A rainbow always has a yellow and an orange, whose dark cells would be brown:
they are desaturated to a dark neutral instead of lightened, so no column
jumps out, and the text carries the colour.

**The header band stays legible.** Histogram bars and ranking percentages are
drawn on the band, not the cell, and nothing checked them there: in palettes
blending a list style with a gradient, 74 % fell below the contrast threshold,
down to pale yellow on pale yellow. An accent too close to its band is now
redrawn in the same hue, dark or light enough to read, and the text written on
the band (Missing, Distinct, the ranking) is held to the same threshold.

## 0.21.0

**Random palette** only — the shipped palettes render byte for byte as before.

Draws were garish, brownish, and all alike: every column held the same
lightness while the hue jumped from one to the next. A draw now traces a
gradient — lightness and hue moving together, step by step — in one of six
shapes — including citrus and sunshine, for yellows, oranges and greens — and
the table walks it back and forth rather than jumping when the colours start
over. Background colours are drawn towards a muted mid-light tone, with text
in each column's own hue; coloured text spans a wider range so its gradient shows.
Brown, ochre, tan, taupe, terracotta, khaki, mustard, olive and burgundy are
kept out by a minimum lightness per hue rather than by rejection.

Half the draws blend a palette from the list with a random gradient: the list
palette keeps its style and takes the gradient's hues. Every palette in the
list takes part, except Okabe-Ito and Tol Bright, whose inks are given one by
one.

Measured over 200 draws (38,400 colours shown), 0.20.0 against 0.21.0:

| | 0.20.0 | 0.21.0 |
|---|---|---|
| Brown or olive colours | 2,452 | 0 |
| Lowest text/background contrast (threshold 60) | 66 | 71 |
| Path shapes, in both families | 1 | 6 |

## 0.20.0

Le code de la vue, jusqu'ici un seul fichier de 2152 lignes qu'aucun test ne
pouvait atteindre, est découpé en vingt modules dont aucun ne dépasse 353
lignes. Aucun changement de comportement : 98 tests unitaires et 13 tests
d'intégration (Playwright, sur le bundle réel dans un vrai navigateur) le
vérifient, avec ESLint et une CI GitHub Actions qui les exécutent à chaque
poussée.

- **Filtre numérique** : un troisième champ pour filtrer sur une valeur unique,
  des champs de même largeur, et les flèches qui restent visibles.
- **Palettes tirées au sort** et liste personnelle persistée (voir ci-dessous).
- **Okabe-Ito** et **Tol Bright**, conçues pour que des catégories restent
  distinguables y compris par un œil daltonien. Leurs couleurs sont données une
  à une plutôt que dérivées d'une teinte : Okabe-Ito distingue son bleu ciel de
  son bleu par la clarté, pas par la teinte. Assombries en mode clair et
  éclaircies en mode sombre juste ce qu'il faut pour rester lisibles comme
  *texte* — les valeurs publiées sont calibrées pour des marques dans un
  graphique. Sources : [Okabe & Ito](https://jfly.uni-koeln.de/color/),
  [Paul Tol](https://personal.sron.nl/~pault/).
- **Vingt-neuf palettes** au lieu de quarante-cinq, et un **tirage au sort** qui
  en crée de nouvelles à la demande, avec une liste personnelle persistée.

## 0.16.x

- **Folding the bands narrows the columns.** Column widths account for the
  `Min … Max …` the band must hold, which is far more than the values need;
  with the band gone that requirement goes too. No column narrows past its own title, buttons
  included. Measured on six columns: 1302 to 826 pixels, four columns on screen
  becoming six. Both movements share one
  90 ms duration so neither waits for the other.

## 0.15.x

- Clicking a column title no longer sorts. Only its arrow button does —
  reordering a table is too large a consequence for a click that announces
  nothing.

- Every dropdown closes on a second click of the button that opened it. The
  panel did not: the outside-click handler closed it *before* the click reached
  the button, which reopened it at once.
- **Other** is a plain line again. The header's filter button opens the full
  value list, so a clickable **Other** only doubled that gesture.

- **Group by removed.** Counting rows per value is what the value picker
  already does, and what the band already shows: the panel moved information
  around without producing any. A real group by aggregates the *other* columns
  — mean delay per company — and that is a different feature.

## 0.14.x

- **Two permanent buttons in every column header**, sort and filter — both
  actions existed, but one was an unannounced click on the title and the other
  slept in the `⋯` menu.
- The band's ranking fills **seven lines** instead of three, and the histogram
  takes the height left over instead of a fixed 84 pixels.
- **Filtering no longer shifts the table sideways.** Column widths took the
  `Min … Max …` text into account, and those figures changed with the filter.
- `Dataset` became a toggle, and `Insights` folds in a short slide.

## 0.13.x

- **Live palette preview**: hovering a palette in the picker recolours the sheet
  at once — table, bands, filter bar and raw view — while only a click commits
  it. Leaving the picker any way at all restores the chosen palette.

## 0.12.x

- **Five palettes** after the editor colour schemes most people already read
  code in — Mocha, Midnight, Frost, Solar, Ember — bringing the picker to
  forty-five. Their hues are ordered so neighbouring columns fall as far apart
  as possible.
- The picker now derives each palette's family from the palette itself rather
  than from its position in the list, where a hardcoded cut would have filed a
  new palette under the wrong heading in silence.
- The raw view no longer renders a short page when it is painted before the
  layout settles.

## 0.11.x

- **Raw view**: a toolbar button shows the file exactly as written on disk,
  each field carrying the colour its column wears in the table and the
  delimiters faded back. Quoted fields are honoured, so a value containing the
  delimiter does not shift every colour after it. The text is fetched only on
  the first click and rendered by windowing — a hundred thousand lines in a few
  dozen DOM nodes, no line cap.
- The **Dataset** snippet now replays everything done through the table —
  renames, dropped columns, filters, sort — in the order it was applied.
  Previously it only ever reproduced reading the file, contradicting the very
  figures shown beside it.
- Toolbar and filter bar carry a gradient woven from the active palette, and
  the row count leads the toolbar with the palette picker beside it.

## 0.10.x

- **Column details panel redesigned** (`⋯` → Column details), oriented toward
  people who will load the file into pandas: which tokens count as missing and
  which pandas already discards, the chart that fits the column (a histogram
  with Q1/median/Q3 marked for a measure, ranked values for a nomenclature,
  length distribution for free text), and what pandas would make of the column
  (`int64`, `float64`, `object`) with what stands in the way.
- **Dataset panel** in the toolbar: the matching `pd.read_csv` call first,
  a `df.info()`-style table for every column, and clickable findings —
  duplicate rows, values differing only by case, values padded with spaces —
  that filter the table down to the offending rows.
- `Values seen once` replaces a misleading `Duplicated rows` count that had
  flagged a perfectly regular column as 96% duplicated.
- Marketplace description, keywords and screenshots updated to match.

## 0.9.x

- Descriptive statistics: mean, median, quartiles, standard deviation, an
  outlier count.
- Sorting gained a third state — ascending, descending, back to the file's own
  order — instead of losing the original order on the first click.
- `Clear all` became visible without dominating the toolbar.

## 0.7 – 0.8

- **Cross-filtering**: click a histogram bar or a ranked value to filter the
  table, with every other band recomputed on the kept subset.
- **Value picker**, opened from `Other`: every distinct value with its count,
  a search box, checkboxes — reaching values a top-3 ranking could never show.
- An active-filters bar with removable chips and a running row count.

## 0.4 – 0.6

- Back to two column types, `numeric` and `text` — a CSV carries none, and the
  richer typology tried in 0.3 mostly repeated what was already on screen.
- Row selection, with a two-level mark: a translucent veil on the row and a
  framed, darker active cell.
- The stats band can be folded from the toolbar, and stopped rationing space
  once it could be: wider columns, taller histograms, a real grid between rows
  and columns.

## 0.3.0

- Column-type detection (superseded in 0.4 by the two-type model above).
- The `Hide column insights` toggle moved out of the band it hid — inside it,
  hiding the band removed the only button able to bring it back.
- 40 colour palettes, in three families: tinted background, tinted text on a
  plain background, or both at once.

## 0.2.4 and earlier

See the [GitHub releases](https://github.com/gcapellib/vscode-csv-stats/releases)
for the initial feature set: the stats band itself, the column menu, and the
first 20-palette picker.
