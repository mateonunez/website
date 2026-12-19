import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import { CatMark } from '../components/mate/cat-mark';

const paper = '#fbfaf6';

// ICO stores a directory of 16-byte entries followed by the individual PNGs.
function favicon(images: Buffer[]) {
  const directory = Buffer.alloc(6 + images.length * 16);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(images.length, 4);
  let offset = directory.length;
  for (const [index, image] of images.entries()) {
    const entry = 6 + index * 16;
    const size = image.readUInt32BE(16);
    assert(size === image.readUInt32BE(20) && size > 0 && size < 256, 'Expected a square favicon under 256px');
    directory[entry] = size;
    directory[entry + 1] = size;
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(image.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  }
  return Buffer.concat([directory, ...images]);
}

async function generateIcons() {
  const mark = Buffer.from(renderToStaticMarkup(createElement(CatMark)));
  await writeFile('public/mark.svg', mark);
  const render = (size: number) => sharp(mark, { density: 1152 }).resize(size);
  const tab = await readFile('public/favicon.svg');
  const small = await Promise.all(
    [16, 32, 48].map((size) =>
      sharp(tab, { density: (72 * size) / 16 })
        .png()
        .toBuffer(),
    ),
  );
  await writeFile('public/favicon.ico', favicon(small));
  await writeFile('public/favicon-16x16.png', small[0]);
  await writeFile('public/favicon-32x32.png', small[1]);
  await render(180).flatten({ background: paper }).png().toFile('public/apple-touch-icon.png');
  for (const size of [192, 256, 384, 512]) {
    const png = await render(size).png().toBuffer();
    await writeFile(`public/icon-${size}x${size}.png`, png);
    if (size === 192 || size === 512) await writeFile(`public/android-chrome-${size}x${size}.png`, png);
    if (size === 512) await writeFile('public/logo.png', png);
  }
  await render(368)
    .flatten({ background: paper })
    .extend({ top: 72, bottom: 72, left: 72, right: 72, background: paper })
    .png()
    .toFile('public/maskable-512x512.png');
}

void generateIcons();
