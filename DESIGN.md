---
name: Joshua Sze
description: A personal site set as one research conference poster, with supplementary material.
colors:
  board: "#dde2ea"
  sheet: "#ffffff"
  ink: "#0b1f3a"
  ink-2: "#3f4f66"
  ink-3: "#5d6b80"
  violet: "#57068c"
  violet-2: "#7a2bb0"
  violet-wash: "#f4edf9"
  rule: "#cdd4de"
  rule-strong: "#0b1f3a"
  band-ink: "#ffffff"
  band-ink-2: "#c3cbe0"
  baseline-fill: "#a9b3c3"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 7.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 116"
  subtitle:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "'wdth' 108"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum' 1"
  lede:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 112"
rounded:
  none: "0px"
spacing:
  gap: "clamp(1.5rem, 2.6vw, 3rem)"
  pad: "clamp(1.25rem, 3.2vw, 3.5rem)"
  section: "clamp(2rem, 3vw, 2.75rem)"
  row: "0.55rem"
components:
  button-primary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.1rem"
  button-primary-hover:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet}"
  button-outline:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.band-ink}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.1rem"
  demo-button:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.9rem"
  demo-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  citation-marker:
    textColor: "{colors.violet}"
  citation-marker-hover:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.violet}"
  section-head:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  nav-link:
    textColor: "{colors.band-ink-2}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.band-ink}"
---

# Design System: Joshua Sze

## Overview

**Creative North Star: "The Conference Poster"**

The site is one research poster pinned to a board. A matte white sheet sits on a pale blue-gray board. A full-width navy title band carries the name as the paper's title. Below it, the work is set as poster columns: ruled section heads, numbered figures and tables with captions, and bracketed citation markers that link to a References list. The supplementary page continues the same document as Supplementary Material S1 to S4. Every device on the page comes from academic print: rules, figure numbers, captions, superscript affiliations, and tabular numerals.

The density is a poster's, not a landing page's. Three columns of real content start right below the band, and nothing is hidden behind cards or reveals. One accent, NYU violet, does the work that ink color does on a printed figure: it marks section rules, list markers, citation markers, the model's bar, and the pipeline's nodes. Navy is the type and the band. Everything else is neutral.

The site refuses the dev-portfolio hero and card grid. Content sits on one continuous sheet, separated by hairline and heavy rules, never by boxed cards.

**Key Characteristics:**
- One white sheet on a blue-gray board, with a navy title band across the full width of the sheet.
- One typeface, Archivo, with width as the hierarchy axis: wide and heavy for titles, normal width for reading.
- Violet as figure and affiliation ink only; navy as type.
- Square corners everywhere; structure comes from horizontal rules.
- Academic apparatus used for real: Fig. n / Table n captions, [n] citations, superscript affiliations, S-numbered supplements.

## Colors

A cool, print-like palette: navy ink on white paper, a single saturated violet, and gray-blue neutrals.

### Primary
- **NYU Violet** (violet): The figure and affiliation ink. Section-head underlines (3px), supplement top rules, list markers, citation markers and reference numbers, the model's bar in Fig. 1, pipeline nodes and connectors, body links, focus outlines, and the demo's start button. Never used as a large fill outside a figure or a control.
- **Violet Wash** (violet-wash): The highlight tint. Background of a cited reference when its marker is hovered or targeted, of a hovered citation marker, and of the primary band button on hover.
- **Light Violet** (violet-2): Declared in the root palette but unused by the shipped build. Treat it as reserved, not as a working color.

### Neutral
- **Title-Band Navy** (ink): All primary text, the full-width title band, table rules, figure frames, and the hover color for links.
- **Slate Ink** (ink-2): Secondary text: captions, pipeline descriptions, table captions.
- **Muted Slate** (ink-3): Tertiary text: meta lines under headings, axis ticks, demo status, footer, placeholders.
- **Poster White** (sheet): The sheet itself and the primary button fill in the band.
- **Pinboard Gray-Blue** (board): The page background around the sheet.
- **Hairline Gray** (rule): Row dividers in tables and references, gridlines inside the bar chart, the footer rule.
- **Heavy Rule Navy** (rule-strong): The 1.5px top and bottom rules that frame every figure, table, and the demo.
- **Band White** (band-ink) and **Band Mist** (band-ink-2): Text on the navy band. Band Mist carries inactive nav links, superscripts, affiliation notes, and outline-button borders.
- **Baseline Gray** (baseline-fill): The comparison bar in a chart. Data that is not the result is gray; the result is violet.

### Named Rules
**The Figure Ink Rule.** Violet marks apparatus and evidence: rules, markers, citations, the result's bar. It never becomes a background panel or a decorative fill.

**The Result Versus Baseline Rule.** In a chart, the subject's value is violet and any baseline or comparison is Baseline Gray, with the value printed inside the bar end.

## Typography

**Display Font:** Archivo variable (wght 100–900, wdth 62–125), self-hosted, with Helvetica Neue and Arial as fallbacks
**Body Font:** Archivo at normal width (100%)

**Character:** A single grotesque that changes width instead of family. Titles widen to 116–125% and go heavy; body text stays at 100% so long lines read plainly. Tabular numerals are on site-wide, so figures, tables, and dates line up.

### Hierarchy
- **Display** (800, clamp(3rem, 7.2vw, 6rem), 0.92, width 125%): The paper title in the navy band. On the supplementary page it steps down to clamp(2.5rem, 5.6vw, 4.75rem), and on phones to clamp(2.125rem, 9.5vw, 3.5rem) at width 112%. A superscript affiliation can follow the name (0.28em, weight 600, Band Mist).
- **Headline** (800, clamp(2rem, 3vw, 2.5rem), 1.02, width 118%): Supplement item titles (S1–S4).
- **Title** (800, 1.625rem, 1.1, width 116%): Poster section heads, always with a 3px violet rule beneath.
- **Subtitle** (700, 1.25rem, 1.25, width 108%): Entries within a section (an institution, a role).
- **Lede** (400, 1.25rem, 1.5): The opening paragraph of the Abstract and the affiliation line in the band.
- **Body** (400, 1.0625rem, 1.55): Reading text, capped at 68ch.
- **Label** (600, 0.875rem, width 112%, +0.02em): Band navigation. The same 0.875rem size carries captions, meta lines, tables, and references at weight 400–500.
- Footer and demo status run at 0.8125rem; chart axis ticks at 0.75rem.

### Named Rules
**The Width Is Hierarchy Rule.** Rank a heading by width and weight together, from 125% at the title down to 100% for body. Don't add a second display family.

**The Caption Lead Rule.** Every figure and table caption opens with a bold label in navy ("Fig. 1.", "Table S1.") followed by plain Slate Ink text.

## Layout

The sheet is centered at min(1680px, 100% − 2 × inset), with an inset of clamp(0px, 3vw, 3rem) on the board. Below 820px the inset drops to zero and the sheet fills the viewport.

The title band is a two-column grid: navigation across the top, then the title on the left and a stacked action block (min 15rem) on the right, aligned to the bottom. Horizontal padding is the shared pad, clamp(1.25rem, 3.2vw, 3.5rem).

The poster body is three columns at 1 : 1.55 : 1, with a gap of clamp(1.5rem, 2.6vw, 3rem). Sections within a column stack with a gap of clamp(2rem, 3vw, 2.75rem). At 1180px or less it becomes two columns (1 : 1.4), and the right column spans the full width as a two-up row. At 820px or less it is one column, and the sections are reordered by priority: Abstract, Education, Result, Demo, Experience, Robotics, References. The band's actions become a three-across row, then stack at 480px or less.

Supplement items use a three-column grid (15rem head, fluid body, 22rem side table), which collapses to two columns (head spanning) at 1180px and one column at 820px. Items are separated by clamp(3rem, 5vw, 4.5rem).

## Elevation & Depth

The system is flat paper with one exception: the sheet itself is lifted off the board by a soft, two-layer navy-tinted shadow, the way a poster sits on a pinboard. Nothing inside the sheet casts a shadow. Depth inside the sheet comes from rules (1px hairlines, 1.5px heavy frames, 3px violet section rules) and from the navy band. In print, the shadow is removed.

### Shadow Vocabulary
- **Pinned sheet** (`box-shadow: 0 1px 2px rgba(11, 31, 58, 0.08), 0 18px 48px -18px rgba(11, 31, 58, 0.28)`): The single poster sheet on the board. Use it only there.

### Named Rules
**The One Lift Rule.** Only the sheet has elevation. Figures, tables, demos, and buttons are flat and use rules instead.

## Shapes

Every corner is square (0px): buttons, the demo frame, bars, and pipeline nodes. The only round forms are the 2px radius on focus outlines and the status dot in the demo button. Form language is the printed rule: horizontal 1.5px navy rules above and below every figure and table, 1px hairlines between rows, a 3px violet rule under section heads and above supplement items. Pipeline nodes are small violet squares (0.55rem) joined by a 1.5px violet line.

## Components

### Buttons
Square, bordered, and bold, like the action block on a printed handout.
- **Shape:** Square corners (0px), 1.5px border.
- **Primary (band):** Poster White fill, navy text, weight 700 at width 110%, padding 0.85rem 1.1rem, label left and a stroked SVG icon right (1.15rem). Hover moves to Violet Wash fill with violet text.
- **Outline (band):** Transparent on navy, Band Mist border, white text. Hover adds a 10% white fill and a white border.
- **Demo button (sheet):** Violet fill, white text, label size at width 108%, padding 0.6rem 0.9rem, with a leading round status dot. Hover and the listening state switch to navy; while listening, the dot pulses. Disabled is gray (#b5bdca) with slate text.
- **Transitions:** 180ms on background, color, and border, eased with cubic-bezier(0.16, 1, 0.3, 1).

### Navigation
Text links in the band, label style (0.875rem, weight 600, width 112%), 1.75rem apart. Inactive links are Band Mist; hover turns white with a Band Mist 2px underline; the current page is white with a white 2px underline. Focus outlines turn white inside the band. Navigation is hidden in print.

### Citation Markers and References (signature)
Inline [n] markers are violet, weight 700, at 0.82em, and not underlined. Hovering or focusing a marker lights its reference row in Violet Wash. The References list is a numbered list with bracketed violet counters in a 2.1rem column, with hairline dividers; a targeted row also takes Violet Wash.

### Figures
A figure is framed by 1.5px navy rules above and below, with the caption beneath (0.875rem, Slate Ink, max 70ch, bold navy "Fig. n." lead). The bar chart uses a 9.5rem label column, a track with 25% hairline gridlines and a heavy left axis, and fills that draw once from zero (1100ms, eased) when the figure scrolls into view. The pipeline figure is a vertical list of stages: violet square nodes, a bold stage name in an 8.5rem column, and a description in Slate Ink.

### Tables
Full width, 0.875rem, heavy navy rules at top and bottom, a navy rule under the header row, and hairlines between rows. Numeric columns are right-aligned and bold. The caption sits below, left-aligned, with a bold "Table n." lead.

### Live Demo Frame
A 1.5px navy-ruled box with a control bar (button and status), a scrolling transcript area (8.5–16rem tall), and a footer with a word count and a Clear text button in violet. It is hidden in print.

## Do's and Don'ts

### Do:
- **Do** present new content as poster apparatus: a ruled section head, a numbered figure or table with a captioned lead, and [n] citations into References.
- **Do** keep violet for rules, markers, citations, and the result's data. Use navy for text and Baseline Gray for comparison data.
- **Do** set titles wide and heavy (width 116–125%, weight 800) and body text at normal width, with tabular numerals.
- **Do** separate content with rules (1px hairline, 1.5px heavy navy, 3px violet) on the one continuous sheet.
- **Do** keep motion to state changes (180ms) and one-time data drawing, and turn it off under prefers-reduced-motion.

### Don't:
- **Don't** break the sheet into rounded cards or card grids; the build has none.
- **Don't** add shadows inside the sheet; the sheet's pinned shadow is the only elevation.
- **Don't** round corners on buttons, frames, or bars.
- **Don't** introduce a second accent hue, or use violet as a background panel outside a control.
