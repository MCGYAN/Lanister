/**
 * Generate generic template logos, favicons, and OG cards.
 * Run: npm run assets:logo
 */
import sharp from 'sharp';
import { mkdirSync, writeFileSync, copyFileSync } from 'fs';
import { join } from 'path';

const ROOT = process.cwd();
const IMAGES = join(ROOT, 'public', 'images');
const FAVICON = join(ROOT, 'public', 'favicon');
const PUBLIC = join(ROOT, 'public');

const PRIMARY = '#171614';
const ACCENT = '#A66F2C';
const WHITE = '#FFFFFF';

function wordmarkSvg({ width, height, fill, markFill }) {
  const mark = Math.round(height * 0.62);
  const markX = Math.round(height * 0.12);
  const markY = Math.round((height - mark) / 2);
  const textX = markX + mark + Math.round(height * 0.12);
  const fontSize = Math.round(height * 0.38);
  return Buffer.from(`
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect x="${markX}" y="${markY}" width="${mark}" height="${mark}" rx="${Math.round(mark * 0.22)}" fill="${markFill}"/>
  <text x="${markX + mark / 2}" y="${markY + mark * 0.68}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${Math.round(mark * 0.52)}" font-weight="700" fill="${fill === WHITE ? PRIMARY : WHITE}">S</text>
  <text x="${textX}" y="${height * 0.64}" font-family="Segoe UI, Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="${fill}">STORE</text>
</svg>`);
}

function iconSvg(size) {
  const pad = Math.round(size * 0.14);
  const inner = size - pad * 2;
  return Buffer.from(`
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" rx="${Math.round(size * 0.18)}" fill="${PRIMARY}"/>
  <rect x="${pad}" y="${pad}" width="${inner}" height="${inner}" rx="${Math.round(inner * 0.2)}" fill="${ACCENT}"/>
  <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${Math.round(size * 0.42)}" font-weight="700" fill="${PRIMARY}">S</text>
</svg>`);
}

async function writePng(svg, outPath, width, height) {
  await sharp(svg).resize(width, height).png().toFile(outPath);
  console.log(`Wrote ${outPath}`);
}

async function main() {
  mkdirSync(IMAGES, { recursive: true });
  mkdirSync(FAVICON, { recursive: true });

  const dark = wordmarkSvg({ width: 800, height: 240, fill: PRIMARY, markFill: PRIMARY });
  const light = wordmarkSvg({ width: 800, height: 240, fill: WHITE, markFill: ACCENT });

  await writePng(dark, join(IMAGES, 'store-logo.png'), 800, 240);
  await writePng(light, join(IMAGES, 'store-logo-white.png'), 800, 240);
  await writePng(dark, join(IMAGES, 'store-invoice-logo.png'), 800, 240);
  await writePng(dark, join(IMAGES, 'store-logo-header.png'), 400, 120);

  const icon = iconSvg(512);
  await writePng(icon, join(IMAGES, 'store-icon.png'), 512, 512);
  await writePng(icon, join(IMAGES, 'store-watermark.png'), 512, 512);
  await writePng(dark, join(PUBLIC, 'logo.png'), 800, 240);
  await writePng(icon, join(PUBLIC, 'favicon.png'), 512, 512);

  const favSizes = [
    ['favicon-16x16.png', 16],
    ['favicon-32x32.png', 32],
    ['apple-touch-icon.png', 180],
    ['android-chrome-192x192.png', 192],
    ['android-chrome-512x512.png', 512],
  ];
  for (const [name, size] of favSizes) {
    await writePng(iconSvg(size), join(FAVICON, name), size, size);
  }
  copyFileSync(join(FAVICON, 'favicon-32x32.png'), join(FAVICON, 'favicon.ico'));
  copyFileSync(join(FAVICON, 'favicon.ico'), join(PUBLIC, 'favicon.ico'));

  writeFileSync(
    join(PUBLIC, 'logo.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 240">
  <rect x="28" y="46" width="148" height="148" rx="32" fill="${PRIMARY}"/>
  <text x="102" y="148" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="700" fill="#FFFFFF">S</text>
  <text x="204" y="154" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="700" fill="${PRIMARY}">STORE</text>
</svg>
`,
  );
  console.log('Wrote public/logo.svg');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
