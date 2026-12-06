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
- Site name, email, nav, and every outbound link are in `src/data/site.ts`. Set `LINKS.linkedin` there and it appears in the footer, home page, and the schema `sameAs` list.
- Person and WebSite structured data (JSON-LD) is built in `src/layouts/BaseLayout.astro`.
- Colours, type, and spacing are tokens at the top of `src/styles/global.css`. Light and dark modes follow the system setting.
- The CV PDF lives in `public/`. Update `SITE.cv` in `src/data/site.ts` when you replace it.
