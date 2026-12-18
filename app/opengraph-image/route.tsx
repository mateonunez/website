import path from 'node:path';
import sharp from 'sharp';
import personal from '@/lib/config/personal';
import { embedImage, renderPrint } from '@/lib/seo/share-print';

export const runtime = 'nodejs';
export const dynamic = 'force-static';

export async function GET() {
  const landscape = await embedImage(sharp(path.join(process.cwd(), 'public/images/home/summit-day.webp')).resize(945));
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
      <img alt="" src={landscape} width={945} height={630} style={{ position: 'absolute', right: -115, bottom: 0 }} />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          paddingLeft: 62,
          width: 732,
          height: '100%',
          justifyContent: 'center',
          background: 'linear-gradient(to right, white 77%, rgba(255,255,255,0))',
        }}
      >
        <div style={{ display: 'flex', fontFamily: 'Space Grotesk', fontSize: 82, letterSpacing: -4, fontWeight: 700 }}>
          {personal.name}
          <span style={{ color: personal.amber }}>.</span>
        </div>
        <div
          style={{
            fontFamily: 'Geist',
            fontWeight: 500,
            fontSize: 32,
            width: 420,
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
