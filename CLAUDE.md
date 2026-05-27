# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Law firm website — static site built with plain HTML, CSS, and JavaScript. No build step, no framework, no package manager. Open `index.html` directly in a browser or serve with any static file server.

## Development

Run locally with Python's built-in server (no install needed):

```bash
python -m http.server 8080
# then open http://localhost:8080
```

Or with Node (if available):

```bash
npx serve .
```

There are no tests, linters, or build commands.

## Structure

```
index.html          # Main page (hero, about, practice areas, contact form)
css/
  styles.css        # All styles
js/
  main.js           # Form handling, smooth scroll, any interactions
assets/
  images/           # Photos, logo
```

All content lives in `index.html`. Avoid splitting into multiple HTML pages — use anchor links (`#about`, `#contact`) for section navigation instead.

## Contact Form

The form submits to a third-party service (e.g., [Formspree](https://formspree.io)) — no backend needed. The form `action` attribute in `index.html` holds the Formspree endpoint. To change the recipient email, update the endpoint on the Formspree dashboard, not in the code.

## Design Constraints

- Mobile-first: all layouts must work on 375px screens and up.
- Color palette and typography are defined as CSS custom properties at the top of `styles.css` — change them there, not inline.
- Keep the page fast: no JavaScript frameworks, no large images (compress before adding to `assets/images/`).
