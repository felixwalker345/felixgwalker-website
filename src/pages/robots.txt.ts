import type { APIRoute } from 'astro';

// Search engines and AI crawlers are all welcome: the site exists to be read and cited. User-agent * covers every crawler.
const agents = ['*', 'Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];

export const GET: APIRoute = ({ site }) => {
  const body = agents.map((a) => `User-agent: ${a}\nAllow: /\n`).join('\n');
  return new Response(`${body}\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
