import path from 'node:path';
import sharp from 'sharp';
import personal from '@/lib/config/personal';
import { embedImage, renderPrint } from '@/lib/seo/share-print';

export const runtime = 'nodejs';
export const dynamic = 'force-static';

export async function GET() {
  const keyboard = await embedImage(
    sharp(path.join(process.cwd(), 'public/images/home/invio-day.webp'))
      .extract({ left: 560, top: 90, width: 960, height: 240 })
      .linear(1.06)
      .resize(600),
  );
  return renderPrint(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: 'white',
        color: '#161510',
        alignItems: 'center',
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: ImageResponse requires an embedded image. */}
      <img alt="" src={keyboard} width={600} height={150} style={{ position: 'absolute', right: 40 }} />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          paddingLeft: 62,
          width: 732,
          height: '100%',
          justifyContent: 'center',
        }}
      >
        <div style={{ display: 'flex', fontFamily: 'Space Grotesk', fontSize: 82, letterSpacing: -4, fontWeight: 700 }}>
          {personal.intro}
          <span style={{ color: personal.amber }}>.</span>
        </div>
        <div
          style={{
            fontFamily: 'Geist',
            fontWeight: 500,
            fontSize: 32,
            width: 480,
            whiteSpace: 'pre-wrap',
            marginTop: 20,
          }}
        >
          {personal.bio.short}
        </div>
      </div>
    </div>,
    'png',
  );
}
