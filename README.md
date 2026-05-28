# felixgwalker-website

Personal portfolio website for Felix Walker — Biochemist and Bioinformatician.

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Dark Mode:** next-themes
- **Hosting:** Cloudflare Pages

## Development

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages

```bash
npm run deploy
```

Requires `wrangler login` on first run. Builds to `./out` and deploys to Cloudflare Pages.

Alternatively, connect the GitHub repo to Cloudflare Pages with:
- **Build command:** `npm run build`
- **Build output directory:** `out`
