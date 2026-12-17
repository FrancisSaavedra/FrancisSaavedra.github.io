---
name: Francis R. Saavedra Portfolio
description: A hire-focused IT student portfolio set as a working index.
colors:
  paper: "#f2efe9"
  paper-shade: "#eae6dd"
  ink: "#17120f"
  pencil: "#655d56"
  hairline: "#d3ccc1"
  oxblood: "#7a1c2b"
  oxblood-field: "#6f1524"
  on-oxblood: "#f6f1ea"
  paper-dark: "#141011"
  ink-dark: "#f1ece5"
  pencil-dark: "#b0a49c"
  hairline-dark: "#352c2c"
  oxblood-dark: "#eaa6ad"
  oxblood-field-dark: "#571019"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Segoe UI, sans-serif"
    fontSize: "clamp(2.7rem, 10vw, 7.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Segoe UI, sans-serif"
    fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, Segoe UI, sans-serif"
    fontSize: "clamp(1.35rem, 2.6vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Bricolage Grotesque, Segoe UI, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.09em"
rounded:
  sm: "6px"
  pill: "999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "4rem"
  section: "clamp(3.5rem, 8vw, 6.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.oxblood-field}"
    textColor: "{colors.on-oxblood}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.oxblood}"
  copy-pill:
    backgroundColor: "transparent"
    textColor: "{colors.on-oxblood}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1rem"
---

# Design System: Francis R. Saavedra Portfolio

## Overview

**Creative North Star: "The Working Index"**

The site is a portfolio that behaves like a carefully kept index: a masthead, an annotated project list, a short record of the person, and a clear way to make contact. It rejects the portfolio-template reflex - the loading-screen theatrics, the floating icon chips, the gradient placeholder card, the pill filter bar - because none of those help a recruiter decide to reach out.

Two materials carry it: warm paper and near-black ink, with one maroon accent drawn from PUP's own color and from the horror/game thread in the work. Type does the decorating: Bricolage Grotesque for the voice, Source Serif 4 for reading. There are no shadows and no glass.

**Key Characteristics:**
- Flat ink-on-paper surfaces with hairline rules
- Asymmetric display type; the name is the first image
- A real screenshot preview tied to the project list
- Automatic light and dark from the system preference
- No ornamental chrome; every element is content or wayfinding

## Colors

A warm neutral paper world with a single institutional maroon.

### Primary

- **Oxblood** (#7a1c2b): links, index numbers, meta labels, the hero period, and the contact field (#6f1524).

### Neutral

- **Warm Paper** (#f2efe9): the page ground.
- **Paper Shade** (#eae6dd): image frames and quiet fills.
- **Ink** (#17120f): body copy, rules, headlines.
- **Pencil** (#655d56): secondary copy and metadata.
- **Hairline** (#d3ccc1): dividers and borders.

### Named Rules

**The One Accent Rule.** Maroon marks navigation, sequence and contact; it never fills a card or decorates a heading.

**The System Preference Rule.** Dark mode is automatic, never a toggle: #141011 paper, #f1ece5 ink, #eaa6ad accent text, #571019 contact field.

## Typography

**Display / Body Fonts:** Bricolage Grotesque (variable) and Source Serif 4.

Bricolage carries the name, section heads, project titles and labels; its slightly irregular counters keep the page from feeling corporate. Source Serif 4 carries every paragraph, because this is a page people read, not scan. Instrument Sans from the old page was retired.

### Hierarchy

- **Display** (800, clamp(2.7rem, 10vw, 7.5rem), 0.9, -0.035em): the name, split into two lines and indented on desktop.
- **Headline** (700, clamp(1.8rem, 3.5vw, 2.75rem), 1, -0.03em): section headings.
- **Title** (700, clamp(1.35rem, 2.6vw, 1.75rem), 1.15, -0.02em): project names and the NC II heading.
- **Body** (400, 1.0625rem, 1.6, 65-75ch): biography, project descriptions, facts.
- **Label** (600, 0.7rem, 0.09em, uppercase): indices, metadata, captions.

Incidental UI sizes (.875-1rem) and the fluid lede, certificate and contact steps are one-off applications, not new ramp roles.

## Layout

A 76rem shell with a gutter of clamp(1.25rem, 5vw, 4rem). One rhythm throughout: sections at clamp(3.5rem, 8vw, 6.5rem), tight groups and generous separation, always more space above a heading than below.

The hero is asymmetric: a two-line name, then a lede against a two-row facts table. Work is a list plus a sticky preview column at 60rem and up; below that, each row carries its own 16:9 thumbnail. About is a 16rem portrait column against prose and a facts table. Certification is an image/text pair. Contact is a full-bleed field.

## Elevation & Depth

No shadows. Depth is carried by rules, paper shade and scale.

**Shadow Vocabulary:** none. The only elevation is the sticky masthead, which uses an opaque paper background rather than a blur.

## Shapes

Square by default. Images and the certificate are plain rectangles with a 1px hairline. Buttons use a 6px radius; the only pill is the small copy control in the contact field, because it is a small control.

The identity is a two-size logo system, both cut from the same FRS gear:
- `assets/mark.svg`: the F monogram in the gear, used at 1.8rem in the masthead and as the favicon. It has to survive 24px.
- `assets/logo.svg`: the full FRS seal, used at display size as a tilted paper stamp in the contact field.

The mark is not decoration sprinkled through the page: it appears in the masthead and once, large, at the close.

## Components

- **Masthead:** sticky, opaque paper, 1px bottom rule, 4rem minimum height; the F monogram and name left (FRS. below 40rem), three text links right. The current section gets a 2px maroon underline. A 2px maroon reading-progress line sits on the bottom rule.
- **Masthead mark:** 1.8rem F monogram. On a fine pointer it leans toward the cursor (max 6px, max ~8deg) and springs home; it is motionless on touch and under reduced motion.
- **Work row:** a four-column grid (index, title/description, metadata, arrow) with a bottom hairline; the whole row is the link. Hover and focus move the arrow 3px up-right and underline the title. The static Cathedread row keeps the same anatomy without an arrow. Rows reveal once with a 60ms stagger when the list first enters the viewport.
- **Preview:** sticky at 5.5rem in the right column; 16:9 frame with a hairline, image object-fit cover top-center; the image crossfades on row hover or focus and drifts up to 4px with the pointer; the caption is the project name.
- **Contact seal:** the FRS seal on a paper disc, resting at -8deg like a stamp and straightening on hover. It is the only large use of the mark.
- **Facts table:** label/value rows separated by hairlines; labels are maroon uppercase, values are serif.
- **Certificate:** 1px framed image at its native 4:3, with NC II and one line of context.
- **Contact field:** full-bleed #6f1524 with #f6f1ea text; the email is the display object and the section heading at clamp(1.5rem, 4.6vw, 3.5rem); a pill copy button and two underlined links.
- **Copy button:** transparent with a 45%-opacity on-brand border; inverts to an on-brand fill with brand text on hover; scales to .97 on press; the result is announced through a visually hidden `role="status"`.

## Do's and Don'ts

### Do:

- Do keep the paper/maroon palette and the two-typeface pairing.
- Do let a real project screenshot carry a project; never a gradient placeholder.
- Do keep every link, fact and contact detail recorded in PRODUCT.md.
- Do preserve keyboard focus, reduced motion and automatic dark mode.
- Do use the F monogram at small sizes and the FRS seal at display sizes.
- Do keep the single static HTML file with no build step.

### Don't:

- Don't reintroduce a loading intro, floating chips, QR codes or pill filter rows.
- Don't use the mark as repeated page ornament or spin it continuously.
- Don't add shadows, glass, gradient text or a second accent color.
- Don't animate keyboard-initiated actions or scatter section fades.
- Don't invent projects, metrics, testimonials or claims.
