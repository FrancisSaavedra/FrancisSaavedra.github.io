# Francis R. Saavedra — Portfolio

A single-page portfolio for Francis R. Saavedra, an Information Technology student at the Polytechnic University of the Philippines, Sto. Tomas.

## Run it

The 3D scene and local fonts are loaded as ES modules, so open the site through a small local server rather than `file://`.

```powershell
# from this folder
python -m http.server 4173
```

Then open <http://127.0.0.1:4173>.

Any static host works for deployment (GitHub Pages, Netlify, Cloudflare Pages, or a plain web server). There is no build step and no package install required.

## Stack

- Semantic HTML, hand-written CSS, and vanilla JavaScript.
- Three.js r160, vendored locally at `assets/vendor/three.module.min.js`.
- Self-hosted fonts: Bricolage Grotesque, Schibsted Grotesk, and DM Mono.
- No framework, backend, analytics, or runtime service.

## Structure

```text
index.html                 page content and sections
css/tokens.css             type, colour, spacing and motion tokens
css/base.css               reset, header, menu, shared components, footer
css/sections.css           hero, about, work, skills, record, contact
css/motion.css             entrance and scroll-reveal motion
js/main.js                 navigation, reveals, skills, cursor, magnetic buttons
js/scene.js                the Three.js orbital index in the hero
assets/                    supplied project media, logo, fonts, Three.js
PRODUCT.md                 product truth and content constraints
DESIGN.md                  the visual system
```

## Content notes

- Project names, descriptions, links, education, certification, and contact details come from the supplied portfolio material.
- Unknown dates, employers, clients, testimonials, and proficiency scores were deliberately not invented.
- The NC II image is presented as an assessment cohort photograph, not as a close-up certificate.
- CatheDread has no supplied public build link, so none is shown.

## Accessibility and performance

- Keyboard navigation, a trapped mobile menu, visible focus states, and semantic landmarks.
- `prefers-reduced-motion` is respected by both the interface and the 3D scene.
- The hero keeps a CSS orbital fallback when WebGL is unavailable.
- Project images are lazy-loaded with intrinsic dimensions; the 3D renderer pauses off-screen.
