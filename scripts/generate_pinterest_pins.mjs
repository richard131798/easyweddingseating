import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
// Locate sharp inside pnpm store (shared with astro)
const pnpmDir = path.resolve('node_modules/.pnpm');
const sharpEntry = fs.readdirSync(pnpmDir).find((d) => d.startsWith('sharp@'));
if (!sharpEntry) throw new Error('sharp not found in node_modules/.pnpm');
const sharp = require(path.join(pnpmDir, sharpEntry, 'node_modules/sharp'));

const templatesSrc = fs.readFileSync(path.resolve('src/data/templates.ts'), 'utf8');
// Parse minimal fields via regex from TEMPLATES array
const blocks = templatesSrc.split(/\n  \{\n    slug: '/).slice(1);
const items = blocks.map((b) => {
  const get = (k) => {
    const m = b.match(new RegExp(`${k}:\\s*(?:\\n\\s*)?'([^']+)'`));
    return m ? m[1] : '';
  };
  const slug = b.split("'")[0];
  return {
    slug,
    name: get('name'),
    tagline: get('tagline'),
    category: get('category'),
    recommendedSize: get('recommendedSize'),
    bg: get('bg'),
    primary: get('primary'),
    accent: get('accent'),
    text: get('text'),
    muted: get('muted'),
    pinTitle: get('pinTitle'),
    pinDescription: get('pinDescription'),
  };
});

const esc = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const outPublic = path.resolve('public/pins');
const outMkt = path.resolve('marketing/pinterest');
fs.mkdirSync(outPublic, { recursive: true });
fs.mkdirSync(outMkt, { recursive: true });

const csvRows = [['Title', 'Description', 'Link', 'ImageFile', 'Board']];

for (const t of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500">
  <rect width="1000" height="1500" fill="${t.bg}" />
  <rect x="48" y="48" width="904" height="1404" fill="none" stroke="${t.accent}" stroke-width="3" />
  <rect x="64" y="64" width="872" height="1372" fill="none" stroke="${t.accent}" stroke-width="1" opacity="0.55" />

  <rect x="270" y="106" width="460" height="48" rx="24" fill="${t.primary}" />
  <text x="500" y="137" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="3" fill="${t.bg}">PRINTABLE WEDDING SEATING CHART</text>

  <text x="500" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="56" font-weight="700" fill="${t.primary}">FIND YOUR SEAT</text>
  <text x="500" y="280" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="5" fill="${t.muted}">CLARA &amp; BENJAMIN · OCT 18, 2026</text>
  <line x1="390" y1="312" x2="610" y2="312" stroke="${t.accent}" stroke-width="2" />

  <!-- Preview Card Frame -->
  <rect x="115" y="355" width="770" height="760" rx="18" fill="${t.bg}" stroke="${t.accent}" stroke-width="2" opacity="0.95" />
  <g font-family="Georgia, serif" text-anchor="middle">
    <text x="275" y="435" font-size="26" font-weight="700" fill="${t.primary}">TABLE 1</text>
    <text x="500" y="435" font-size="26" font-weight="700" fill="${t.primary}">TABLE 2</text>
    <text x="725" y="435" font-size="26" font-weight="700" fill="${t.primary}">TABLE 3</text>
    <g font-family="Helvetica, Arial, sans-serif" font-size="20" fill="${t.text}">
      <text x="275" y="485">Evelyn Carter</text>
      <text x="275" y="522">Daniel Carter</text>
      <text x="275" y="559">Margaret Hayes</text>
      <text x="275" y="596">Robert Hayes</text>
      <text x="275" y="633">Sophia Bennett</text>
      <text x="275" y="670">Liam Bennett</text>

      <text x="500" y="485">Hannah Alvarez</text>
      <text x="500" y="522">Lucas Alvarez</text>
      <text x="500" y="559">Maya Patel</text>
      <text x="500" y="596">Rohan Patel</text>
      <text x="500" y="633">Olivia Brooks</text>
      <text x="500" y="670">Ethan Brooks</text>

      <text x="725" y="485">Grace Kim</text>
      <text x="725" y="522">Minjun Kim</text>
      <text x="725" y="559">Isabella Rossi</text>
      <text x="725" y="596">Matteo Rossi</text>
      <text x="725" y="633">Amelia Foster</text>
      <text x="725" y="670">Jack Foster</text>
    </g>

    <text x="275" y="765" font-size="26" font-weight="700" fill="${t.primary}">TABLE 4</text>
    <text x="500" y="765" font-size="26" font-weight="700" fill="${t.primary}">TABLE 5</text>
    <text x="725" y="765" font-size="26" font-weight="700" fill="${t.primary}">TABLE 6</text>
    <g font-family="Helvetica, Arial, sans-serif" font-size="20" fill="${t.text}">
      <text x="275" y="815">Charlotte Price</text>
      <text x="275" y="852">Benjamin Price</text>
      <text x="275" y="889">Ava Jenkins</text>
      <text x="275" y="926">Noah Jenkins</text>
      <text x="275" y="963">Harper Powell</text>
      <text x="275" y="1000">Henry Powell</text>

      <text x="500" y="815">Victoria Hughes</text>
      <text x="500" y="852">Alexander Hughes</text>
      <text x="500" y="889">Scarlett Ward</text>
      <text x="500" y="926">Julian Ward</text>
      <text x="500" y="963">Aria Flores</text>
      <text x="500" y="1000">Mateo Flores</text>

      <text x="725" y="815">Audrey Simmons</text>
      <text x="725" y="852">Samuel Simmons</text>
      <text x="725" y="889">Nora Bryant</text>
      <text x="725" y="926">Leo Bryant</text>
      <text x="725" y="963">Hazel Russell</text>
      <text x="725" y="1000">Isaac Russell</text>
    </g>
  </g>

  <text x="500" y="1210" text-anchor="middle" font-family="Georgia, serif" font-size="40" font-weight="700" fill="${t.primary}">${esc(t.name)}</text>
  <text x="500" y="1262" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="${t.muted}">18×24 · 24×36 · A1 · A2 · By-Table &amp; A–Z Alphabetical</text>
  <text x="500" y="1312" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="${t.accent}">Edit Free Online · 300 DPI PDF + Matching Table Cards</text>
  <text x="500" y="1390" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="2" fill="${t.primary}">EASYWEDDINGSEATING.COM</text>
</svg>`;

  const pngBuf = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  const fname = `pin-${t.slug}.png`;
  fs.writeFileSync(path.join(outPublic, fname), pngBuf);
  fs.writeFileSync(path.join(outMkt, fname), pngBuf);

  const q = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
  csvRows.push([
    q(t.pinTitle),
    q(t.pinDescription),
    q(`https://easyweddingseating.com/templates/${t.slug}/`),
    q(fname),
    q('Wedding Seating Chart Templates & Reception Ideas'),
  ]);
}

fs.writeFileSync(path.join(outMkt, 'pinterest_pins.csv'), csvRows.map((r) => r.join(',')).join('\n') + '\n');
console.log(`Generated ${items.length} Pinterest 1000x1500 Pin PNGs + CSV.`);
