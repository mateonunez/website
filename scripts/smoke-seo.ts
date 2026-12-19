import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import personal, { shareImageVersion } from '@/lib/config/personal';
import { sectionCards } from '@/lib/seo/section-cards';

// Read the built site, including on Preview where the canonical host points to production.
const site = new URL(process.argv[2] ?? 'http://localhost:3000');

async function read(path: string) {
  const url = new URL(path, site);
  assert.equal(url.origin, site.origin);
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, url.href);
  return response;
}

async function main() {
  const sitemap = await (await read('/sitemap.xml')).text();
  const rss = await (await read('/api/rss')).text();
  const pages = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url));
  const articles = new Set(Array.from(rss.matchAll(/<guid isPermaLink="true">([^<]+)<\/guid>/g), ([, url]) => url));
  assert(articles.size > 0);
  assert.deepEqual(
    new Set(pages.map((page) => page.pathname)),
    new Set(['/', ...Object.keys(sectionCards), ...Array.from(articles, (url) => new URL(url).pathname)]),
  );
  const descriptions = new Set<string>();
  const images = new Set<string>();
  for (const page of pages) {
    const html = await (await read(page.pathname)).text();
    // A crawler may only read a prefix. Keep social tags in the first 64 KiB of the document head.
    const head = Buffer.from(html)
      .subarray(0, 64 * 1024)
      .toString()
      .split('</head>')[0];
    const meta = Object.fromEntries(
      Array.from(head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g), ([, name, value]) => [
        name,
        value,
      ]),
    );
    for (const tag of ['og:url', 'og:title', 'og:description', 'og:image', 'twitter:card', 'twitter:image']) {
      assert(meta[tag], `Missing ${tag} in the first 64 KiB of the head on ${page.pathname}`);
    }
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert(canonical, page.pathname);
    assert.equal(new URL(canonical).href, page.href, page.pathname);
    assert.equal(new URL(meta['og:url']).href, page.href);
    assert(meta.description && !descriptions.has(meta.description), page.pathname);
    descriptions.add(meta.description);
    assert.equal(meta['og:image'], meta['twitter:image']);
    assert(meta['og:image:alt'] && meta['twitter:image:alt'], page.pathname);
    const image = new URL(meta['og:image']);
    assert.equal(image.origin, page.origin);
    assert.equal(image.searchParams.get('v'), String(shareImageVersion));
    assert.equal(articles.has(page.href), meta['og:type'] === 'article', page.pathname);
    const schemas = Array.from(html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g), ([, json]) =>
      JSON.parse(json),
    );
    if (page.pathname === '/') {
      const profile = schemas.find((schema) => schema['@type'] === 'ProfilePage');
      const person = schemas.find((schema) => schema['@type'] === 'Person');
      assert.equal(profile?.mainEntity?.['@id'], person['@id']);
      assert.equal(person.name, personal.name);
      assert.equal(person.alternateName, personal.displayName);
      assert.equal(new URL(person.image).pathname, personal.assets.avatar);
      assert.equal(meta['og:title'], personal.site.name);
      assert.equal(meta['twitter:title'], meta['og:title']);
      assert.equal(meta['og:description'], personal.site.description);
      assert.equal(profile.description, meta.description);
      assert.equal(image.pathname + image.search, personal.assets.ogImage);
      await read(personal.assets.avatar);
    }
    if (articles.has(page.href)) {
      const post = schemas.find((schema) => schema['@type'] === 'BlogPosting');
      assert.equal(post?.url, page.href);
      assert.equal(post.image, image.href);
      assert.equal(meta['og:locale'].split('_')[0], post.inLanguage.split('-')[0]);
    }
    assert.equal(meta['og:image:width'], '1200');
    assert.equal(meta['og:image:height'], '630');
    const card = await read(image.pathname + image.search);
    assert.equal(card.headers.get('content-type')?.split(';')[0], meta['og:image:type']);
    const bytes = Buffer.from(await card.arrayBuffer());
    const { width, height } = await sharp(bytes).metadata();
    assert.deepEqual([width, height], [1200, 630], page.pathname);
    assert(bytes.length < 300_000, image.pathname);
    images.add(createHash('sha256').update(bytes).digest('hex'));
    console.log(page.pathname, image.pathname, bytes.length);
  }
  assert.equal(images.size, pages.length, 'Duplicate share cards');
  console.log(`Verified ${pages.length} pages and ${articles.size} RSS items on ${site.origin}`);
}

void main();
