import type { Robots } from 'next/dist/lib/metadata/types/metadata-types';
import config from './index';
import personal from './personal';

const author = {
  name: personal.name,
  twitter: `@${personal.social.twitter}`,
  github: `@${personal.social.github}`,
  email: personal.email,
  website: personal.website,
};

const siteName = personal.site.name;
const defaultTitle = siteName;
const defaultDescription = personal.site.description;

const assets = {
  ogImage: personal.assets.ogImage,
  favicons: personal.assets.favicons,
  manifest: personal.assets.manifest,
};

const keywords = personal.site.keywords;

const robotSettings: Robots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
};

const socialImage = {
  url: assets.ogImage,
  width: 1200,
  height: 630,
  alt: personal.site.name,
  type: 'image/png',
};

const metadata = {
  title: {
    template: `%s | ${personal.name}`,
    default: defaultTitle,
  },
  description: defaultDescription,
  keywords,

  author,
  authors: [author],
  creator: author.name,
  publisher: author.name,

  metadataBase: new URL(config.baseUrl),

  robots: ['localhost', '127.0.0.1', '[::1]'].includes(new URL(config.baseUrl).hostname)
    ? { index: false, follow: false }
    : robotSettings,

  openGraph: {
    type: 'website',
    url: config.baseUrl,
    title: defaultTitle,
    description: defaultDescription,
    siteName,
    images: [socialImage],
    locale: 'en_US',
  },

  icons: {
    icon: [
      { url: assets.favicons.favicon16, sizes: '16x16', type: 'image/png' },
      { url: assets.favicons.favicon32, sizes: '32x32', type: 'image/png' },
      { url: '/mark.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    shortcut: assets.favicons.ico,
    apple: { url: assets.favicons.apple, sizes: '180x180', type: 'image/png' },
    other: [
      {
        rel: 'icon',
        url: assets.favicons.favicon192,
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  },
  manifest: assets.manifest,

  twitter: {
    card: 'summary_large_image',
    site: author.twitter,
    creator: author.twitter,
    title: defaultTitle,
    description: defaultDescription,
    images: {
      url: assets.ogImage,
      alt: personal.site.name,
    },
  },
};

export default metadata;
