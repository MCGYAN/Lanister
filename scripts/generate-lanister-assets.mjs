/**
 * Generate Lanister & Co. logos, favicons, and icons from the brand mark.
 * Run: node scripts/generate-lanister-assets.mjs
 */
import sharp from 'sharp';
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const ROOT = process.cwd();
const IMAGES = join(ROOT, 'public', 'images');
const FAVICON = join(ROOT, 'public', 'favicon');
const PUBLIC = join(ROOT, 'public');

const SOURCE_CANDIDATES = [
  join(ROOT, 'public', 'images', 'lanister-source.png'),
  'C:/Users/user/.cursor/projects/c-Users-user-Desktop-demos-Lanister-and-Co/assets/image-e0e3d61e-be07-432b-a4ab-c94e866a7c6d.png',
];

const BLACK = { r: 23, g: 22, b: 20, alpha: 1 };
const GOLD = '#A66F2C';
const IVORY = '#F7F1E7';
const RICH_BLACK = '#171614';

function resolveSource() {
  for (const path of SOURCE_CANDIDATES) {
    if (existsSync(path)) return path;
  }
  throw new Error('Lanister logo source not found.');
}

async function cleanMark(markBuffer) {
  const { data, info } = await sharp(markBuffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    if (a < 20) continue;
    const redSpeck = r > 140 && g < 95 && b < 95 && r > g + 50;
    if (redSpeck) {
      data[i] = 166;
      data[i + 1] = 111;
      data[i + 2] = 44;
      data[i + 3] = Math.max(a, 220);
    }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

async function cropMark(sourcePath) {
  const { data, info } = await sharp(sourcePath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const colCount = new Array(info.width).fill(0);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 20) colCount[x]++;
    }
  }

  let minX = 0;
  let maxX = info.width - 1;
  while (minX < info.width && colCount[minX] === 0) minX++;

  // Drop the thin flyer rule on the right; keep the geometric mark.
  let lastContent = minX;
  let gapStart = -1;
  for (let x = minX; x < info.width; x++) {
    if (colCount[x] === 0) {
      if (gapStart < 0) gapStart = x;
    } else {
      if (gapStart >= 0 && x - gapStart >= 18 && lastContent - minX > 80) {
        // Keep scanning: the mark can contain internal gaps.
      }
      lastContent = x;
      gapStart = -1;
    }
  }

  // The flyer line sits after a clear gap near x=510.
  let markMaxX = lastContent;
  for (let x = minX + 40; x < info.width - 20; x++) {
    const gap = colCount.slice(x, x + 16).every((n) => n === 0);
    const after = colCount.slice(x + 16, Math.min(info.width, x + 80)).some((n) => n > 0 && n < info.height * 0.35);
    if (gap && after && x > minX + 200) {
      markMaxX = x - 1;
      break;
    }
  }

  let minY = 0;
  let maxY = info.height - 1;
  const rowHas = (y) => {
    for (let x = minX; x <= markMaxX; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 20) return true;
    }
    return false;
  };
  while (minY < info.height && !rowHas(minY)) minY++;
  while (maxY > minY && !rowHas(maxY)) maxY--;

  const pad = 8;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const width = Math.min(info.width - left, markMaxX - minX + 1 + pad * 2);
  const height = Math.min(info.height - top, maxY - minY + 1 + pad * 2);

  const mark = await sharp(sourcePath).extract({ left, top, width, height }).png().toBuffer();
  console.log(`Cropped mark ${width}x${height} from ${left},${top}`);
  return mark;
}

async function wordmark({ mark, width, height, textFill }) {
  const markH = Math.round(height * 0.78);
  const resized = await sharp(mark).resize({ height: markH, fit: 'inside' }).png().toBuffer();
  const meta = await sharp(resized).metadata();
  const markW = meta.width ?? Math.round(markH * 1.9);
  const gap = Math.round(height * 0.08);
  const textX = markW + gap;
  const fontSize = Math.round(height * 0.26);
  const svg = Buffer.from(`
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <text x="${textX}" y="${Math.round(height * 0.62)}" font-family="Segoe UI, Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="${textFill}">Lanister &amp; Co.</text>
</svg>`);

  return sharp({
    create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      { input: resized, left: 0, top: Math.round((height - (meta.height ?? markH)) / 2) },
      { input: svg, left: 0, top: 0 },
    ])
    .png()
    .toBuffer();
}

async function squareIcon(mark, size) {
  const pad = Math.round(size * 0.16);
  const inner = size - pad * 2;
  const resized = await sharp(mark)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: BLACK },
  })
    .composite([{ input: resized, left: pad, top: pad }])
    .png()
    .toBuffer();
}

async function main() {
  mkdirSync(IMAGES, { recursive: true });
  mkdirSync(FAVICON, { recursive: true });

  const source = resolveSource();
  copyFileSync(source, join(IMAGES, 'lanister-source.png'));
  const cropped = await cropMark(source);
  const mark = await cleanMark(cropped);
  writeFileSync(join(IMAGES, 'lanister-mark.png'), mark);

  const light = await wordmark({ mark, width: 800, height: 240, textFill: RICH_BLACK });
  const dark = await wordmark({ mark, width: 800, height: 240, textFill: IVORY });
  const header = await wordmark({ mark, width: 480, height: 144, textFill: RICH_BLACK });
  const icon512 = await squareIcon(mark, 512);
  const watermark = await sharp(mark)
    .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  writeFileSync(join(IMAGES, 'lanister-logo.png'), light);
  writeFileSync(join(IMAGES, 'lanister-logo-white.png'), dark);
  writeFileSync(join(IMAGES, 'lanister-invoice-logo.png'), light);
  writeFileSync(join(IMAGES, 'lanister-logo-header.png'), header);
  writeFileSync(join(IMAGES, 'lanister-icon.png'), icon512);
  writeFileSync(join(IMAGES, 'lanister-watermark.png'), watermark);
  writeFileSync(join(IMAGES, 'store-logo.png'), light);
  writeFileSync(join(IMAGES, 'store-logo-white.png'), dark);
  writeFileSync(join(IMAGES, 'store-invoice-logo.png'), light);
  writeFileSync(join(IMAGES, 'store-logo-header.png'), header);
  writeFileSync(join(IMAGES, 'store-icon.png'), icon512);
  writeFileSync(join(IMAGES, 'store-watermark.png'), watermark);
  writeFileSync(join(PUBLIC, 'logo.png'), light);
  writeFileSync(join(PUBLIC, 'favicon.png'), icon512);

  const favSizes = [
    ['favicon-16x16.png', 16],
    ['favicon-32x32.png', 32],
    ['apple-touch-icon.png', 180],
    ['android-chrome-192x192.png', 192],
    ['android-chrome-512x512.png', 512],
  ];
  for (const [name, size] of favSizes) {
    const buf = await squareIcon(mark, size);
    writeFileSync(join(FAVICON, name), buf);
    console.log(`Wrote ${name}`);
  }
  copyFileSync(join(FAVICON, 'favicon-32x32.png'), join(FAVICON, 'favicon.ico'));
  copyFileSync(join(FAVICON, 'favicon.ico'), join(PUBLIC, 'favicon.ico'));

  writeFileSync(
    join(PUBLIC, 'logo.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 240">
  <rect width="800" height="240" fill="none"/>
  <text x="24" y="148" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="700" fill="${RICH_BLACK}">Lanister &amp; Co.</text>
  <rect x="24" y="168" width="120" height="8" rx="4" fill="${GOLD}"/>
</svg>
`,
  );

  console.log('Lanister brand assets written.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
