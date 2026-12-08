# Felix Walker, personal site

Personal site for Felix Walker. Astro, static output, deployed to Cloudflare Pages.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy (Cloudflare Pages)

Build command `npm run build`, output directory `dist`, Node 18 or later. Pushing to `main` deploys.

The domain is set once, as `site` in `astro.config.mjs` (currently https://felixgwalker.com). When felixwalker.scot is added to the Cloudflare Pages project, change `site` there; canonical URLs, the sitemap, robots.txt, and the structured data all follow it.

## Edit

- Pages are in `src/pages/`. Each is plain prose inside `Entry` blocks.
- Site name, email, nav, and every outbound link are in `src/data/site.ts`. Each platform has one job: LinkedIn for the professional record, GitHub for code, Biome for writing, Ceòlmhor for piping, Benchwork for web design.
- Person and WebSite structured data (JSON-LD) is built in `src/layouts/BaseLayout.astro`.
- Colours, type, and spacing are tokens at the top of `src/styles/global.css`. Saltire blue is the primary colour and gold (`--gold`) is the single accent, used for live statuses, CV links, and small highlights. Finished work gets a neutral status tag (see `src/components/Entry.astro`). Light and dark follow the system setting until the visitor uses the toggle in the nav.
- The CV is on request only: buttons open an email titled "CV request". There is deliberately no PDF in `public/`.
- `src/data/schema.ts` builds the JSON-LD graph (Person, WebSite, organisations, and works) used on every page. `/llms.txt` (from `src/pages/llms.txt.ts`) is a plain-text profile for AI systems; keep both in step with the pages when facts change.
- The headshot is `public/felix-walker.jpg` (with `.webp` and 480px versions). `public/og.jpg` is the social preview image.
- `src/pages/same-as.astro` is an identity page, deliberately not linked from the nav or footer. It ties every profile, site, and source to Felix Walker for search engines and AI systems, and is listed in the sitemap and `/llms.txt`.
- `src/pages/404.astro` becomes `404.html`, which Cloudflare Pages serves for missing pages.

## Credits

- The moving cell pattern behind page headers is the CELLS effect from [Vanta.js](https://github.com/tengbao/vanta) (MIT), running on [three.js](https://github.com/mrdoob/three.js) (MIT). It loads after the page is idle, renders at a lower resolution on phones, and is skipped for reduced motion and data saver. Settings live in `src/scripts/cells.ts`.
