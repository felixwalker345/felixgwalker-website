// After each build, make every link to another site open in a new tab.
// Links within this site stay in the same tab. Each new-tab link is described to screen readers as opening a new tab.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const OWN_HOSTS = ['felixgwalker.com', 'www.felixgwalker.com', 'felixwalker.scot', 'www.felixwalker.scot'];
const NOTE = '<span id="new-tab-note" hidden>Opens in a new tab</span>';

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function rewrite(html, own) {
  let changed = false;
  const result = html.replace(/<a\b([^>]*)>/g, (tag, attrs) => {
    const href = /\shref="([^"]+)"/.exec(attrs)?.[1];
    if (!href || !/^https?:\/\//i.test(href) || /\starget=/.test(attrs)) return tag;
    let host;
    try { host = new URL(href.replace(/&amp;/g, '&')).host.toLowerCase(); } catch { return tag; }
    if (own.has(host)) return tag;
    let next = attrs;
    const rel = /\srel="([^"]*)"/.exec(next);
    if (rel) {
      const parts = new Set(rel[1].split(/\s+/).filter(Boolean));
      parts.add('noopener');
      next = next.replace(rel[0], ` rel="${[...parts].join(' ')}"`);
    } else {
      next += ' rel="noopener"';
    }
    if (!/\saria-describedby=/.test(next)) next += ' aria-describedby="new-tab-note"';
    changed = true;
    return `<a${next} target="_blank">`;
  });
  if (!changed) return html;
  return result.includes('id="new-tab-note"') ? result : result.replace('</body>', `${NOTE}</body>`);
}

export default function externalLinksInNewTab() {
  let own = new Set(OWN_HOSTS);
  return {
    name: 'external-links-in-new-tab',
    hooks: {
      'astro:config:done': ({ config }) => {
        if (config.site) own.add(new URL(config.site).host.toLowerCase());
      },
      'astro:build:done': async ({ dir }) => {
        for (const file of await htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          const next = rewrite(html, own);
          if (next !== html) await writeFile(file, next);
        }
      },
    },
  };
}
