// Regenerates sitemap.xml from the public pages below.
// Run from the repo root after adding/changing pages:  node scripts/generate-sitemap.mjs
// lastmod comes from each source file's last git commit date.
import { execFileSync } from 'node:child_process';
import { writeFileSync, statSync } from 'node:fs';

const ORIGIN = 'https://www.islaystudiosllc.com';

// [public path, source file] — paths match the canonical URLs / vercel.json rewrites.
const PAGES = [
  ['/', 'index.html'],
  ['/members', 'membership-hero-tiers.html'],
  ['/reviews', 'reviews.html'],
  ['/merch', 'merch.html'],
  ['/beard', 'beard-oil.html'],
  ['/recruitment', 'recruitment.html'],
  ['/apply', 'apply.html'],
  ['/privacy', 'privacy.html'],
  ['/sms-terms', 'sms-terms.html'],
];

function lastmod(file) {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8' }).trim();
    if (d) return d;
  } catch {}
  return statSync(file).mtime.toISOString().slice(0, 10);
}

const urls = PAGES.map(([path, file]) =>
  `  <url>\n    <loc>${ORIGIN}${path}</loc>\n    <lastmod>${lastmod(file)}</lastmod>\n  </url>`
).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync('sitemap.xml', xml);
console.log(`Wrote sitemap.xml with ${PAGES.length} URLs`);
