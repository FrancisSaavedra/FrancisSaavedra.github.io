---
name: Francis R. Saavedra Portfolio
description: An orbital index for a developer's real project record.
colors:
  ink: "#08090b"
  ink-soft: "#101216"
  ink-raised: "#171a20"
  bone: "#f1eee7"
  bone-soft: "#e6e2d9"
  signal: "#ff4d00"
  signal-deep: "#a82f00"
  chrome: "#d3d6db"
  muted-dark: "#9a9fa8"
  muted-light: "#5b5e64"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(4.2rem, 10vw, 9.4rem)"
    fontWeight: 600
    lineHeight: 0.83
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 4.4rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "DM Mono, Courier New, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.1em"
rounded:
  square: "0px"
  control: "2px"
  pill: "999px"
spacing:
  gutter: "clamp(1.15rem, 4vw, 4.5rem)"
  grid-gap: "clamp(1rem, 2.2vw, 2.5rem)"
  section: "clamp(5.5rem, 11vw, 11rem)"
components:
  button-primary:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.65rem 0.9rem 0.65rem 1.15rem"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.bone}"
    typography: "{typography.label}"
  section-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
  section-light:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
  project-plate:
    backgroundColor: "{colors.bone}"
    rounded: "{rounded.square}"
  web-worlds-index:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "clamp(1.25rem, 3vw, 2.5rem)"
---

# Design System: Francis R. Saavedra Portfolio

## Overview

**Creative North Star: "The Chrome Index"**

A portfolio built as an orbital instrument: a chrome-and-glass index suspended in deep space, then long editorial rooms where the actual work can be read. The dark sections hold spectacle and the bone sections hold attention. The system refuses both the neon developer dashboard and the equal-card portfolio grid.

The page should feel engineered rather than decorated. Orbits, hairlines, and measured metadata come from the instrument; the oversized name and the project plates carry the human record. Glass is a material in the 3D object, never a default surface treatment.

**Key Characteristics:**
- Ink and bone rooms with one solar-orange signal.
- Chrome, smoked glass, and thin orbital geometry.
- Oversized Bricolage display type against quiet mono metadata.
- Asymmetric project plates that change shape with the project.
- Honest records: no percentage bars, invented metrics, or fake client work.

## Colors

A near-black and warm-paper palette interrupted by one hot signal colour. The temperature is warm rather than cyber-blue.

### Primary
- **Solar Signal** (#ff4d00): the only accent. It marks the 3D core, project metadata, the active skill, the scroll progress, and the closing period after "Say hello." It is never a large decorative field.

### Neutral
- **Instrument Ink** (#08090b): the dark room, header ground over dark sections, and footer.
- **Warm Bone** (#f1eee7): the light room, primary button ground on dark, and the main dark-section text colour.
- **Soft Bone** (#e6e2d9): the technical drawing stage and small recessed light surfaces.
- **Chrome** (#d3d6db): the 3D metal and the faintest structural lines.
- **Muted Graphite** (#9a9fa8): secondary text on ink.
- **Muted Slate** (#5b5e64): secondary text on bone.

### Named Rules
**The One Signal Rule.** Solar Signal is for action, state, or the 3D core. If it is decorating a surface, remove it.

**The Alternating Room Rule.** Dark holds the 3D spectacle and project imagery; bone holds long reading and the record. Do not invert that without a reason.

## Typography

**Display / Body / Label-Mono Fonts:** Bricolage Grotesque, Schibsted Grotesk, and DM Mono. Bricolage gives the headings a slightly editorial irregularity without becoming a novelty face; Schibsted keeps paragraphs plain and readable; DM Mono is reserved for measurement, coordinates, and metadata.

### Hierarchy
- **Display** (600, `clamp(4.2rem, 10vw, 9.4rem)`, 0.83, -0.035em): the name in the hero. Two lines, with "R." set small in mono.
- **Headline** (600, `clamp(3rem, 7vw, 6rem)`, 0.94, -0.03em): section openings such as "Selected work" and "Say hello."
- **Title** (600, `clamp(2rem, 4.6vw, 4.4rem)`, 0.92, -0.03em): project names and major record entries.
- **Body** (400, 1rem, 1.6): Schibsted Grotesk, with a 60–70ch measure for reading.
- **Label** (400, 0.6875rem, 1.5, 0.1em): DM Mono uppercase for navigation, metadata, captions, and status.

## Layout

A twelve-column editorial grid inside a `1680px` maximum shell, with a gutter of `clamp(1.15rem, 4vw, 4.5rem)` and a recurring `clamp(1rem, 2.2vw, 2.5rem)` column gap. Sections breathe at `clamp(5.5rem, 11vw, 11rem)` vertically. The hero is a full `100svh` room; the remaining sections are free to run long.

Project layouts are deliberately uneven: the Elden Ring copy holds four columns against a seven-column image; Character Profiles flips to a large plate on the left and copy on the right; The PS5 Vault lets the small screen sit inside a large bone field; CatheDread goes full width. A separate Web Worlds section follows Work with a bone index of two outbound entries. Below `900px` every project becomes one column with copy first. Below `680px` section heads stack and the hero's scroll cue leaves.

The header is fixed and changes tone with the section beneath it. The mobile menu is a full-height ink sheet with the section names set large and the metadata set small. Contact closes with a clipped orbital arc, not a card.

## Elevation & Depth

There are no decorative shadows. Depth comes from three sources: the physically lit 3D chrome and glass in the hero, the alternating tonal fields of ink and bone, and hairline rules that sit exactly on the content grid. The CSS orbital fallback uses the same flat line language.

**The Flat Instrument Rule.** If an element needs a soft shadow to separate, the composition is wrong. Use a tonal field, a hairline, or scale instead.

## Shapes

Square and near-square edges dominate. Controls use a 2px radius; there are no rounded cards. Media plates are hard rectangles, occasionally inset with generous padding to become an object study. The only true circles are orbital paths, the status dot, the cursor label, and the technical glyph stage. Type is the primary shape-maker.

## Components

**Primary Button.** A bone (or ink on light) rectangle with 2px corners, a mono uppercase label, and an arrow that moves up-right on hover. On hover the ground becomes Solar Signal. Minimum height 46px.

**Navigation.** Fixed top bar with the FRS mark, a wordmark, mono links, and an availability note. Links use a one-pixel underline that grows from the left on hover or when current. The header background only appears after scroll.

**Mobile Menu.** A full-height ink sheet. Large display links with right-aligned mono descriptors, a contact footer, and a toggle that becomes an X. Focus is trapped and Escape restores focus to the toggle.

**Section Header.** Display heading on the left, two-line mono metadata on the right, one hairline below. The metadata is never an eyebrow above the heading.

**Project Plate.** A project name, a kind marker, a mono capability line, a short description, and a link, paired with a large image plate. Each project chooses its own proportion and image treatment; they are not a repeated card.

**Skills Index.** Four full-width rows: Front-end, Web, Design, Workflow. Each row is a button that updates a large line-art glyph stage on the right. No proficiency values are shown.

**Record Ledger.** Two columns separated by a hairline: Education and Certification. The NC II cohort photograph lives behind an honest disclosure, captioned as a group record rather than a certificate close-up.

**Web Worlds Index.** A bone index in its own dark section after Work: a display title, a short archive note, an entry count, and two hairline-separated outbound rows with project thumbnails. It replaces the separate Web Worlds landing page and presents WBACT1 and WBACT2 as one FFVII entry.

**Contact Close.** A huge "Say hello." headline, a short invitation, a full-width email link, and a bottom row of social links and location.

**Orbital Index.** The hero's Three.js object: chrome rings, a smoked-glass octahedron, a Solar Signal core, a thin axis, a satellite, and tick marks. It reacts to the pointer and quiets to a single static frame under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep one Solar Signal element per region.
- **Do** let the name, the project titles, and the primary action stay legible over the 3D object.
- **Do** preserve the supplied project media's honest aspect ratio and caption the NC II photo accurately.
- **Do** use the mono face only for short metadata, never for long body passages.
- **Do** let dark and light sections alternate with a clear reading purpose.

### Don't:
- **Don't** add invented dates, clients, testimonials, statistics, or proficiency percentages.
- **Don't** turn the projects into equal rounded cards.
- **Don't** use glass or blur as decoration.
- **Don't** add neon glows, gradient text, or zero-offset halos.
- **Don't** set long captions in uppercase.
- **Don't** animate keyboard-initiated or high-frequency actions.
