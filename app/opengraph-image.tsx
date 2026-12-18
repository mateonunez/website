import path from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import personal from '@/lib/config/personal';

export const runtime = 'nodejs';
export const alt = personal.site.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const landscape = await sharp(path.join(process.cwd(), 'public/images/home/summit.webp'))
    .resize(945)
    .png()
    .toBuffer();
  const card = new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: 'white',
        color: '#191a18',
        alignItems: 'center',
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse requires an embedded image. */}
      <img
        alt=""
        src={`data:image/png;base64,${landscape.toString('base64')}`}
        width={945}
        height={630}
        style={{ position: 'absolute', right: -115, bottom: 0 }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          paddingLeft: 62,
          width: 660,
          height: '100%',
          justifyContent: 'center',
          background: 'linear-gradient(to right, white 75%, rgba(255,255,255,0))',
        }}
      >
        <div style={{ display: 'flex', fontSize: 74, letterSpacing: -4, fontWeight: 700 }}>
          {personal.name}
          <span style={{ color: '#ff471c' }}>.</span>
        </div>
        <div style={{ fontSize: 32, width: 450, marginTop: 20 }}>{personal.bio.short}</div>
      </div>
    </div>,
    size,
  );
  const png = await sharp(await card.arrayBuffer())
    .png({ palette: true, colours: 96, dither: 0 })
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': contentType } });
}
