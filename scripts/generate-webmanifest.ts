import fs from 'node:fs';
import path from 'node:path';
import personal from '../lib/config/personal';

const webmanifest = {
  theme_color: personal.amber,
  background_color: '#fbfaf6',
  display: 'standalone',
  id: '/',
  scope: '/',
  start_url: '/',
  name: personal.site.name,
  short_name: personal.site.shortName,
  description: personal.site.shortDescription,
  icons: [
    ...[192, 256, 384, 512].map((size) => ({
      src: `/icon-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
      purpose: 'any',
    })),
    { src: '/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};

const outputPath = path.join(process.cwd(), 'app', 'manifest.json');
fs.writeFileSync(outputPath, JSON.stringify(webmanifest, null, 2));

console.log('Generated manifest.json successfully!');
