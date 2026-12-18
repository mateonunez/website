import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import type { ReactElement } from 'react';
import sharp, { type Sharp } from 'sharp';
import personal from '@/lib/config/personal';
import { shareImageSize } from './share-metadata';

export async function embedImage(source: Sharp) {
  const png = await source.png().toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

export async function renderPrint(content: ReactElement, format: 'png' | 'jpeg') {
  // ImageResponse needs static fonts. These WOFFs pin the site's local Latin variable fonts at 700 and 500.
  const [display, sans] = await Promise.all([
    readFile(path.join(process.cwd(), 'app/fonts/space-grotesk-700.woff')),
    readFile(path.join(process.cwd(), 'app/fonts/geist-500.woff')),
  ]);
  const card = new ImageResponse(content, {
    width: shareImageSize.width,
    height: shareImageSize.height,
    fonts: [
      { name: 'Space Grotesk', data: display, weight: 700 },
      { name: 'Geist', data: sans, weight: 500 },
    ],
  });
  const image = sharp(await card.arrayBuffer());
  const bytes =
    format === 'png'
      ? await image.png({ palette: true, colours: 96, dither: 0 }).toBuffer()
      : await image.jpeg({ quality: 87, chromaSubsampling: '4:4:4' }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': `image/${format}` } });
}

export function printArt(name: string, row?: number) {
  const image = sharp(path.join(process.cwd(), 'public/images/home', `${name}.webp`));
  if (row !== undefined) image.extract({ left: 0, top: row * 512, width: 1024, height: 512 });
  // Shift the vermilion ink towards the site's amber while keeping the paper and black ink neutral.
  return image.recomb([
    [1, 0, 0],
    [0.53, 0.47, 0],
    [0, 0, 1],
  ]);
}

export async function sharePrint(title: string, art: Sharp, caption: string) {
  const [mark, illustration] = await Promise.all([
    embedImage(sharp(path.join(process.cwd(), 'public/logo.png')).resize(80)),
    embedImage(art.resize(530, 530)),
  ]);
  const fontSize = title.length > 40 ? 56 : title.length > 22 ? 62 : title.length > 11 ? 76 : 90;
  return renderPrint(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        padding: 50,
        color: '#161510',
        background: '#fbfaf6',
        fontFamily: 'Space Grotesk',
        fontWeight: 700,
      }}
    >
      <div
        style={{
          width: 570,
          paddingRight: 34,
          height: 530,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 36, letterSpacing: -1.6 }}>
          {/* biome-ignore lint/performance/noImgElement: ImageResponse requires embedded images. */}
          <img alt="" width={80} height={80} src={mark} style={{ marginRight: 16 }} />
          {personal.name}
          <span style={{ color: personal.amber }}>.</span>
        </div>
        <div style={{ fontSize, letterSpacing: -fontSize * 0.05, lineHeight: 1.03, textWrap: 'balance' }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'Geist', fontWeight: 500, fontSize: 28 }}>
          <div style={{ width: 54, height: 6, background: personal.amber, marginRight: 16 }} />
          {caption}
        </div>
      </div>
      {/* biome-ignore lint/performance/noImgElement: ImageResponse requires embedded images. */}
      <img alt="" width={530} height={530} src={illustration} style={{ borderRadius: 12 }} />
    </div>,
    'jpeg',
  );
}
