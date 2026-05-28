# felixgwalker.com

Personal academic and research site for Felix Walker. Built in Astro, deployed to Cloudflare Pages.

---

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:4321`.

## Building for production

```bash
npm run build
```

Output goes to `dist/`. Preview with `npm run preview`.

## Deploying to Cloudflare Pages

Connect the GitHub repository to Cloudflare Pages with:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** 18 or later (set in environment variables: `NODE_VERSION = 18`)

No server runtime is required — the output is fully static.

## Dropping your CV

Place your CV file at `public/cv.pdf`. The contact section links to `/cv.pdf` with the `download` attribute.
Any file placed in `public/` is served at its root path.

## Updating content

All content lives in `src/pages/index.astro`. Each section is commented with its strand letter (F E L I X G W A L K E R).
Edit the prose inside the `section-body` div for the relevant section, then rebuild.

Colour tokens, type scale, and spacing are all in `src/styles/global.css` under the `:root {}` block at the top.

## Stack

- [Astro](https://astro.build) — static site generation
- [GSAP + ScrollTrigger](https://gsap.com) — strand reveal and section entrance animations
- [Lenis](https://lenis.darkroom.engineering) — smooth scroll (desktop only; mobile uses native)
- Newsreader Variable and JetBrains Mono Variable via [@fontsource-variable](https://fontsource.org) — self-hosted, no Google CDN
- Vanilla CSS with custom properties — no Tailwind, no CSS-in-JS
