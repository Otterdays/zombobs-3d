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

<!-- impeccable:design-map -->
Name: Zombobs 3D
Colors: primary: ultra #1900de; secondary: gold #ffd149; tertiary: green #4eff54; neutral: oxblood #6a0020; primary: ultra-deep #11009a; primary: ultra-soft #4a3bb8; tertiary: green-hover #7dff82 (+6 more in the sidecar)
Fonts: Lato (display, headline, headline-sm, title, title-sm, lede, body, body-sm, label, keycap)
Spacing: gutter clamp(16px, 4vw, 56px), section clamp(48px, 6vw, 88px), panel-y clamp(28px, 5vw, 72px), panel-x clamp(20px, 5vw, 72px), stack 22px, row 11px
Radius: print 2px, face 3px, board 4px, sticker 50%
North Star: "The Box on the Shop Table"
Rules:
- The Gold Ground Rule. Gold prints only on oxblood or ultramarine.
- The Play Ink Rule. Green means play, buy, or mark.
- The Ground Swap Rule. On oxblood and ultramarine, text is rose (or rose-2 when secondary) and heads are gold.
- The Two Weights Rule. Use 900 or 400.
- The Drawn Wordmark Rule. ZOMBOBS is SVG geometry ported from the game: chamfered letterforms split by one diagonal shear into an upper face, an offset lower face and a thin green cut.
- (+2 more)
Elevation:
- Board on table: 0 30px 60px -20px rgba(42, 0, 12, .8), 0 2px 0 rgba(42, 0, 12, .4)
- Contact shadow: radial-gradient(closest-side, rgba(42, 0, 12, .75), transparent)
- Pressed ink button: inset 0 -3px 0 rgba(15, 51, 16, .35), 0 10px 22px -10px rgba(20, 0, 6, .7)
- Frame lift: 0 14px 26px -12px rgba(17, 0, 154, .55)
- Sticker: 0 6px 16px rgba(10, 0, 4, .5)
- Keycap travel: 0 2px 0 var(--ultra)
Don't:
- Don't set gold on rose stock (1.07:1) or green text on any non-green ground.
- Don't set the ZOMBOBS name in a font as a logo or redraw its shear.
- Don't build a dark hero with a grid of feature cards; facts belong on the box back in bars, lists and tables.
- Don't introduce new hues, gradients across inks, or tints outside the five inks and their listed shades.
- Don't round corners past 4px, except the circular sticker.
- Don't use a solid offset block as a decorative shadow; solid edges are physical thickness only, at 2 to 3px.
- Don't add entrance, parallax or looping animations; only the box turn, button press and frame zoom move.
- Don't use dot bullets or icon glyphs as list markers; markers are green squares.
Full: .impeccable/design-full.md (read a section when you need its detail)
