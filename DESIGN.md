---
name: Zombobs 3D
description: The retail box of a browser zombie shooter, printed in the itch.io page inks.
colors:
  oxblood: "#6a0020"
  oxblood-deep: "#4a0016"
  oxblood-ink: "#2a000c"
  rose: "#eed8d8"
  rose-2: "#d7c1c1"
  rose-line: "#d1a7a7"
  ultra: "#1900de"
  ultra-deep: "#11009a"
  ultra-soft: "#4a3bb8"
  gold: "#ffd149"
  green: "#4eff54"
  green-hover: "#7dff82"
  green-ink: "#0f3310"
typography:
  display:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 4.3vw, 4.25rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3.4vw, 2.75rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)"
    fontWeight: 900
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 900
    lineHeight: 1.2
  lede:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.1em"
  keycap:
    fontFamily: "Lato, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 900
    lineHeight: 1.5
rounded:
  print: "2px"
  face: "3px"
  board: "4px"
  sticker: "50%"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  section: "clamp(48px, 6vw, 88px)"
  panel-y: "clamp(28px, 5vw, 72px)"
  panel-x: "clamp(20px, 5vw, 72px)"
  stack: "22px"
  row: "11px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.green-ink}"
    rounded: "{rounded.board}"
    padding: "18px 30px"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
    textColor: "{colors.green-ink}"
  button-primary-sm:
    backgroundColor: "{colors.green}"
    textColor: "{colors.green-ink}"
    rounded: "{rounded.board}"
    padding: "8px 14px"
  bar-heading:
    backgroundColor: "{colors.ultra}"
    textColor: "{colors.gold}"
    typography: "{typography.title}"
    padding: "0.45em 0.7em 0.5em"
  back-panel:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.ultra}"
    rounded: "{rounded.board}"
    padding: "clamp(28px, 5vw, 72px) clamp(20px, 5vw, 72px) 0"
  back-head:
    backgroundColor: "{colors.ultra}"
    textColor: "{colors.rose}"
    padding: "clamp(28px, 4.5vw, 64px) clamp(20px, 5vw, 72px)"
  back-spine:
    backgroundColor: "{colors.ultra-deep}"
    width: "64px"
  frame:
    backgroundColor: "{colors.ultra}"
    rounded: "{rounded.print}"
  keycap:
    backgroundColor: "#f8eded"
    textColor: "{colors.ultra}"
    typography: "{typography.keycap}"
    rounded: "{rounded.face}"
    padding: "1px 6px"
  tag-print:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.gold}"
    rounded: "{rounded.print}"
    padding: "2px 6px"
  tag-3d:
    backgroundColor: "{colors.green}"
    textColor: "{colors.green-ink}"
    rounded: "{rounded.print}"
    padding: "1px 6px"
  foot-cta:
    backgroundColor: "{colors.ultra}"
    textColor: "{colors.gold}"
    typography: "{typography.headline-sm}"
    padding: "clamp(28px, 4vw, 48px) clamp(20px, 5vw, 72px)"
  foot-fine:
    backgroundColor: "{colors.rose-2}"
    textColor: "{colors.ultra-deep}"
    typography: "{typography.body-sm}"
    padding: "26px clamp(20px, 5vw, 72px) 30px"
---

# Design System: Zombobs 3D

## Overview

**Creative North Star: "The Box on the Shop Table"**

The site is a physical game box set down on an oxblood counter. Everything is printed matter: inks laid on cardboard stock, with folds, a spine, a barcode and a platform strip. The front cover sells in one look; turning the box shows its back, and the back carries the facts in the grammar every boxed game has used: a screenshot strip, bulleted claims, a roster, a spec table, a controls chart. The palette is the game's itch.io page theme, treated as a fixed set of five print inks rather than a UI color scale.

Density follows the box back: tight, factual, ruled with hairlines and heavy ultramarine bars, never airy. Type is one family, Lato, carried almost entirely at weight 900 for anything that names or claims, and 400 for running copy. Depth is literal: the cover is a real CSS 3D object with perspective and a contact shadow, and the laid-flat back panel sits on the table with the shadow of a board, not a floating card.

The system rejects the generic dark game-landing hero with a feature-card grid. Information lives on the box stock, under bar headings, in lists and tables.

**Key Characteristics:**
- Five print inks: oxblood table, rose stock, ultramarine type and bars, gold heads, neon green play ink.
- Lato only, weight 900 for heads, claims, labels and keys; weight 400 for prose.
- A drawn, chamfered ZOMBOBS wordmark with one diagonal shear, in SVG, never set in a font.
- Real 3D for the box; flat print with hairlines and 3px ink rules everywhere else.
- One signature motion: a scroll-driven turn of the box from front to back.

## Colors

Five saturated inks on two grounds: oxblood under the box, rose on the box. Every pairing is chosen per ground, not per element.

### Primary
- **Ultramarine Ink** (ultra): the box's dominant print color. The front cover ground, every bar heading, the back-head band, the footer call-to-action band, all body type on rose stock, screenshot frame borders and 3px rules. Its deeper shade, **Spine Ultramarine** (ultra-deep), is reserved for the spine faces and the fine print on the shaded stock. **Faded Ultramarine** (ultra-soft) is the secondary text tone on rose: arena captions, notes, gun-type italics, table column heads.

### Secondary
- **Head Gold** (gold): headings and display lines. Only ever printed on oxblood or ultramarine: the hero headline, the bar headings, the back-head title, the footer title, the front-cover platform strip, the spine publisher line, and the small print tags.

### Tertiary
- **Play Green** (green) on **Bottle Green** (green-ink): the buy-and-play ink. Buttons, the circular FREE sticker, the 3D tags beside the wordmark, square list markers, the wordmark's cut stroke, the skip link, text selection and the focus ring on oxblood. The hover lift lightens it to **Lit Green** (green-hover).

### Neutral
- **Oxblood Table** (oxblood): the page ground, the cover's bottom platform strip, print tags on rose. **Deep Oxblood** (oxblood-deep) carries the scrollbar track; **Oxblood Ink** (oxblood-ink) is the base of every shadow the box and panel cast.
- **Rose Stock** (rose): the box-back board and body text on oxblood and ultramarine.
- **Shaded Stock** (rose-2): secondary text on oxblood, the wordmark's lower half, the footer fine-print block, the scrollbar thumb.
- **Fold Line** (rose-line): 1px hairline rules between roster rows, gun list items and table rows on rose stock.

### Named Rules
**The Gold Ground Rule.** Gold prints only on oxblood or ultramarine. Gold on rose stock measures 1.07:1 and disappears; a gold element on the box back always sits on an ultramarine bar or an oxblood tag.

**The Play Ink Rule.** Green means play, buy, or mark. It appears on buttons, the sticker, the 3D tags, list markers, selection and focus, and nowhere else. Never set green text on a non-green ground, never use green as a section color.

**The Ground Swap Rule.** On oxblood and ultramarine, text is rose (or rose-2 when secondary) and heads are gold. On rose stock, text is ultramarine (or ultra-soft when secondary). Inside the rose panel the focus ring and selection switch from green to ultramarine.

## Typography

**Display Font:** Lato 900 (with system-ui, sans-serif)
**Body Font:** Lato 400, plus 400 italic and 900 italic (with system-ui, sans-serif)

**Character:** One humanist sans at two extremes. The 900 weight reads like box-printing: dense, confident, slightly rounded; the 400 weight keeps long copy calm. Lato is self-hosted as Latin-subset WOFF2 files with `font-display: swap`; the 900 file is preloaded.

### Hierarchy
- **Display** (900, clamp(2.4rem, 6vw, 5.25rem), 0.98, -0.03em): the back-of-box title in the back-head band. Gold on ultramarine.
- **Headline** (900, clamp(2.3rem, 4.3vw, 4.25rem), 1.02, -0.02em): the hero headline beside the box. Gold on oxblood, max 34rem column. On phones it drops to clamp(1.75rem, 7vw, 2.6rem).
- **Headline Small** (900, clamp(1.6rem, 3.4vw, 2.75rem), 1.05): the footer call-to-action line.
- **Title** (900, clamp(1.25rem, 2.2vw, 1.75rem), 1.15, -0.01em): bar headings for every section on the box back.
- **Title Small** (900, 1.25rem, 1.2): arena names under screenshots; the featured arena steps up to 1.75rem.
- **Lede** (400, clamp(1.125rem, 1.6vw, 1.375rem), 1.5): the paragraph under the back-of-box title, max 46ch.
- **Body** (400, 1.0625rem, 1.6): running copy, roster entries, table cells. Measures held at 34 to 52ch.
- **Body Small** (400, 0.875rem to 0.9375rem, 1.5): fine print and the download note.
- **Label** (400, 0.8125rem, 0.1em to 0.14em, uppercase): column heads in the controls table and the scroll cue.
- **Print caps** (900, uppercase, 0.02em to 0.14em): roster names, spec-table row heads, the cover strip and spine. Uppercase is reserved for these printed-label roles.

### Named Rules
**The Two Weights Rule.** Use 900 or 400. Do not introduce mid weights for emphasis. Emphasis inside copy is 900 (the claim numbers) or 400 italic (gun types).

**The Drawn Wordmark Rule.** ZOMBOBS is SVG geometry ported from the game: chamfered letterforms split by one diagonal shear into an upper face, an offset lower face and a thin green cut. It is placed with the shared symbol and recolored through its three custom properties (upper, lower, cut). Never set the name in Lato as a logo, never redraw or restyle the shear.

## Layout

A sticky stage, then one long board.

- **The stage** is 200vh tall (180vh at 900px and below) with a 100svh sticky pin. Desktop splits it into two columns, the box at 1.1fr and the pitch at 1fr, within 1440px, gap clamp(24px, 4vw, 64px). At 900px and below it stacks: the box on top at min(50svh, 118vw), the pitch and button beneath, the button above the fold.
- **The box** is sized from its height: height min(68svh, 98vw), width 0.72 of height, depth 0.13 of width. Every cover measurement (type, sticker, strip, tags) is expressed as a fraction of the box width so the cover scales as one object.
- **The back panel** is a single board, max 1240px, inset by the page gutter (clamp(16px, 4vw, 56px)), with a 64px spine column on the left. Panel padding is clamp(28px, 5vw, 72px) vertical and clamp(20px, 5vw, 72px) horizontal; the head band and footer bleed to the panel edges with matching negative margins. Below 600px the spine column is dropped.
- **Section rhythm:** sections are separated by clamp(48px, 6vw, 88px); a bar heading sits 22px above its content; list and table rows carry 7 to 11px of vertical padding over a 1px fold line.
- **Grids:** arenas run in three columns (two at 900px, one at 600px) with one featured arena spanning 2x2 and one full-width row; hostiles and arsenal split 1.15fr / 1fr; the claims strip auto-fits columns of at least 180px. All columns use `minmax(0, 1fr)` so nothing forces horizontal scroll; the controls table scrolls inside its own focusable region.
- A fixed top bar (10px vertical padding, translucent oxblood at 88% with a 6px blur) carries the small wordmark and a small play button; the back panel uses a 72px scroll margin to clear it.

## Elevation & Depth

Depth is physical. The cover is a true CSS 3D object (perspective 1800px, origin 50% 40%) with front, spine, back, right edge and top edge faces, and a blurred oxblood contact shadow under it. Off the box, the system is flat print: tonal grounds, hairlines and ink rules, with shadows only where an object has real thickness or lifts under the hand.

### Shadow Vocabulary
- **Board on table** (`box-shadow: 0 30px 60px -20px rgba(42, 0, 12, .8), 0 2px 0 rgba(42, 0, 12, .4)`): the laid-flat back panel. A long soft drop plus a 2px board edge.
- **Contact shadow** (`radial-gradient(closest-side, rgba(42, 0, 12, .75), transparent)` with `blur(6px)`): the ellipse under the 3D box.
- **Pressed ink button** (`inset 0 -3px 0 rgba(15, 51, 16, .35), 0 10px 22px -10px rgba(20, 0, 6, .7)`): a printed bottom ledge plus a soft drop; the drop deepens on hover and the ledge flips to the top on press.
- **Frame lift** (`0 14px 26px -12px rgba(17, 0, 154, .55)`): screenshot frames on hover only, an ultramarine-tinted drop.
- **Sticker** (`0 6px 16px rgba(10, 0, 4, .5)`): the cover sticker lifting off the art.
- **Keycap travel** (`0 2px 0 var(--ultra)`): the 2px bottom edge of a keycap.

### Named Rules
**The Thickness Rule.** A solid, unblurred edge is allowed only as an object's physical thickness at 2 to 3px: the board edge, the keycap, the button ledge. Never use a displaced solid block as a decorative shadow.

**The Flat Stock Rule.** Content on the rose panel is flat at rest. Frames lift only on hover; lists, tables and claims never take shadows.

## Shapes

Nearly square, like die-cut cardboard. Corners are 2px for print elements (frames, tags), 3px for box faces and keycaps, and 4px for the board and buttons. The only round shape is the cover sticker (50%), with an inset dashed ring. Structure is drawn with rules rather than containers: 3px ultramarine rules frame the claims strip and the controls table head, 3px gold rules mark the cover's top band and bottom strip and the back-head band, and 1px rose-line hairlines separate rows. List markers are filled green squares with a 2px bottle-green border, never dots or glyphs. Fold creases on the box are 2px dark-ultramarine score lines at the cover and back edges.

## Components

### Buttons
Heavy, inky, and the only green on the page besides the sticker and markers.
- **Shape:** gently squared (4px).
- **Primary:** Play Green fill, Bottle Green text, Lato 900, 0.01em tracking. Large (18px 30px, 1.25rem; 15px 22px, 1.125rem on phones) for the hero and footer; small (8px 14px, 0.9375rem) in the top bar.
- **Hover / Focus:** lightens to Lit Green and lifts 2px over 0.18s on the shared ease-out; press drops it 1px and moves the ledge inside the top. Focus is a 3px outline offset 3px, green on oxblood and ultramarine, ultramarine on rose.
- **Close button** in the screenshot viewer uses the same fill at the small size.

### Bar Headings
The box-back section head: a full-width ultramarine band with gold Title type, padded 0.45em 0.7em 0.5em, 22px above its content. Every section on the box back opens with one; nothing else heads a section.

### Back Panel (signature)
The back of the box laid flat. Rose stock board with a 64px Spine Ultramarine column on the left carrying the wordmark turned 90 degrees and held sticky at 96px. It opens with an ultramarine head band (display title in gold, lede in rose, 3px gold rule beneath), runs the claims strip and sections, and closes with a bled footer: an ultramarine call-to-action band (gold Headline Small and a large button) and a Shaded Stock fine-print block with the barcode.

### The Box (signature)
The cover object in the stage. Front: ultramarine ground, an upper band with the wordmark and a rotated green 3D tag over a 3px gold rule, real game art filling the middle, a 900 italic tagline in rose with a legibility shadow, the rotated green FREE sticker, and an oxblood platform strip in gold caps over a 3px gold rule. Spine: Spine Ultramarine with the vertical wordmark, a 3D tag and the publisher name in gold vertical caps. Back face: a miniature of the back panel. Edges are shaded rose tones.

### Screenshot Frames
Buttons that open the full-size image. 3px ultramarine border on an ultramarine ground, 2px corners, 16:9 crop, zoom-in cursor. Hover lifts 3px with the Frame lift shadow and scales the image to 1.03 over 0.5s. Full-size images open in a native dialog over a 90% oxblood backdrop with a 3px rose border.

### Claims Strip
Numbered facts between two 3px ultramarine rules: a green square marker, the number in 900, the claim in 400. Auto-fit columns of at least 180px.

### Lists and Tables
- **Roster:** a definition list; 900 uppercase names in a 10.5rem column, 400 descriptions, 1px rose-line between rows. Stacks to one column below 600px.
- **Gun list:** two text columns, 900 names, 400 italic type notes in Faded Ultramarine, hairline between items.
- **Spec table:** 900 uppercase row heads at 11rem (7rem on phones), tabular numerals, hairline rows.
- **Controls table:** uppercase Label column heads in Faded Ultramarine over a 3px ultramarine rule; 900 row heads; scrolls horizontally inside its own focusable region.

### Keycaps
Keyboard keys in the controls table: near-white stock (#f8eded), ultramarine 900 text at 0.8125rem, 1px ultramarine border, 3px corners, a 2px ultramarine bottom edge for travel, minimum width 1.7em.

### Tags
- **3D tag:** Play Green on Bottle Green, 900, 2px corners, set beside every wordmark; rotated -4 degrees on the cover.
- **Print tag:** gold caps on oxblood at 0.7rem with 0.08em tracking, 2px corners, for mode labels beside arena names.

### Navigation
A fixed top bar: translucent oxblood with a 6px backdrop blur and a rose hairline at 12% opacity, the small wordmark with its 3D tag linking to the top, and the small play button. No menu.

### Motion
- **The box turn:** scroll progress through the stage drives one custom property on the box. The cover holds for the first 10% of travel, then turns over the next 66% on a cubic in-out curve, from rotateY 26 degrees to 180 degrees, with a -5 degree tilt. From 78% to 92% of travel a second property grows the finished back face toward the reader (desktop: scale +14%, lift 4%, tilt to 0; phones: scale +11% from the top edge while the pitch steps down 44px), so the back panel below reads as that face laid flat. The scroll cue fades out after 4% of travel.
- **State transitions:** buttons 0.18s, frames 0.25s, frame image zoom 0.5s, all on the shared ease-out `cubic-bezier(.16, 1, .3, 1)`.
- **Reduced motion:** the stage collapses to a normal-height section, the box is fixed at its 26 degree cover angle, the scroll cue is hidden, and button and frame transitions are removed. Nothing else on the page animates.

## Do's and Don'ts

### Do:
- **Do** print gold only on oxblood or ultramarine; on the rose panel, put gold inside a bar or tag.
- **Do** keep green to buttons, the sticker, 3D tags, list markers, selection and focus.
- **Do** open every box-back section with an ultramarine bar heading in gold Lato 900.
- **Do** set heads, claims, labels and keys in Lato 900 and prose in Lato 400; keep measures between 34 and 52ch.
- **Do** place the wordmark from the shared SVG symbol and recolor it only through its upper, lower and cut properties.
- **Do** express cover measurements as fractions of the box width so the box scales as one object.
- **Do** separate rows with 1px rose-line hairlines and frame strips with 3px ultramarine rules.
- **Do** use real frames from the game for every screenshot and cover image.
- **Do** keep the box turn as the only scroll-driven motion and honor reduced motion with the static cover angle.

### Don't:
- **Don't** set gold on rose stock (1.07:1) or green text on any non-green ground.
- **Don't** set the ZOMBOBS name in a font as a logo or redraw its shear.
- **Don't** build a dark hero with a grid of feature cards; facts belong on the box back in bars, lists and tables.
- **Don't** introduce new hues, gradients across inks, or tints outside the five inks and their listed shades.
- **Don't** round corners past 4px, except the circular sticker.
- **Don't** use a solid offset block as a decorative shadow; solid edges are physical thickness only, at 2 to 3px.
- **Don't** add entrance, parallax or looping animations; only the box turn, button press and frame zoom move.
- **Don't** use dot bullets or icon glyphs as list markers; markers are green squares.
