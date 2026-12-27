# AI Usage Record

| Field | Value |
|---|---|
| Tool | Claude (AI coding assistant) |
| Date | 27 December 2026 |
| Project | portfolio-ci-cd |

## Main prompt used

> Create a responsive student portfolio using only HTML, CSS, and vanilla JavaScript. Use these files in the
> project root: index.html, style.css, main.js. I will add Vite and CI/CD later. Keep all portfolio content in
> index.html so build tests can inspect it without executing JavaScript. Include exactly one main heading and
> sections with these exact IDs: about, skills, projects, contact. Add navigation links to those IDs, meaningful
> page title, meta description, lang="en", viewport metadata, semantic HTML, keyboard focus styles and a
> responsive layout. Link style.css from index.html. Load main.js using
> `<script type="module" src="./main.js"></script>`. Use relative paths for assets. Put optional local images
> inside public/images and use ./images/name.ext in HTML. Do not use a backend, API key, CDN library, router or
> login. Use mailto for contact and label demo projects honestly. Do not create a GitHub Actions files yet.

## What the AI produced

* `index.html` — semantic single-page portfolio (header, hero with the single `<h1>`, about, skills,
  projects, contact, footer) with the required section IDs and metadata.
* `style.css` — dark responsive layout with CSS variables, focus-visible outlines, a mobile menu
  breakpoint at 720 px and a `prefers-reduced-motion` block.
* `main.js` — ES module: mobile menu toggle (with `aria-expanded`), scroll-spy active link
  highlighting with `IntersectionObserver`, and the footer year.
* `public/images/favicon.svg` and `public/images/profile.svg` — small hand-written SVG assets.

## Changes I made after reviewing the output

* Personalised every placeholder: name, role, university, skills, three **clearly labelled lab-demo
  projects**, e-mail and GitHub links.
* Removed the AI's scroll-reveal animation for the cards: it added `opacity: 0` in JavaScript, which
  hides content for screenshot tools and for any visitor whose observer never fires. The page now
  renders all content without relying on an animation.
* Replaced the fake "contact form" idea with plain `mailto:` and GitHub links, as the manual requires.
* Added the exact Vite scripts, `vite.config.js` with `base: '/portfolio-ci-cd/'`, the `.gitignore`
  and `tests/site.test.mjs` from the lab manual.

## Problems corrected

* A first `vite build` referenced `/portfolio-ci-cd/assets/...`; confirmed the base path is applied to
  the built CSS/JS while `public/images/*` stays relative (`./images/...`), and that the asset test
  passes.
* `npm test` was initially run before `npm run build`, which fails because the tests read `dist/`.
  The pipeline always runs `build` before `test`.
