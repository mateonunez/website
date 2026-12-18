import path from 'node:path';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import personal from '@/lib/config/personal';
import { sectionCards } from '@/lib/seo/section-cards';

export const dynamicParams = false;
export const dynamic = 'force-static';
const cards = Object.values(sectionCards);

export function generateStaticParams() {
  return cards.map(({ id }) => ({ section: id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const card = cards.find(({ id }) => id === section);
  if (!card) notFound();

  const source = sharp(path.join(process.cwd(), 'public/images/home', `${card.art}.webp`));
  if (card.art === 'projects') {
    source.extract({ left: 0, top: section === 'repositories' ? 0 : 512, width: 1024, height: 512 });
  }
  const art = await source
    .resize(604, 490)
    .recomb([
      [1, 0, 0],
      [0.53, 0.47, 0],
      [0, 0, 1],
    ])
    .png()
    .toBuffer();
  const mark = await sharp(path.join(process.cwd(), 'public/logo.png')).resize(80).png().toBuffer();
  const rendered = new ImageResponse(
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        background: '#fbfaf6',
        color: '#191a18',
        padding: 48,
      }}
    >
      <div
        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 490, width: 500 }}
      >
        {/* biome-ignore lint/performance/noImgElement: ImageResponse requires embedded images. */}
        <img
          alt=""
          width={80}
          height={80}
          src={`data:image/png;base64,${mark.toString('base64')}`}
          style={{ borderRadius: 14 }}
        />
        <div
          style={{ display: 'flex', maxWidth: 450, fontSize: 75, fontWeight: 700, lineHeight: 1.04, letterSpacing: -4 }}
        >
          {card.title}
        </div>
        <div style={{ display: 'flex', fontSize: 32 }}>{personal.name}</div>
      </div>
      {/* biome-ignore lint/performance/noImgElement: ImageResponse requires embedded images. */}
      <img
        alt=""
        src={`data:image/png;base64,${art.toString('base64')}`}
        width={604}
        height={490}
        style={{ borderRadius: 12, objectFit: 'cover' }}
      />
    </div>,
    { width: 1200, height: 630 },
  );
  const image = await sharp(await rendered.arrayBuffer())
    .jpeg({ quality: 86 })
    .toBuffer();
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
}
