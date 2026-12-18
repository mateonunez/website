import assert from 'node:assert/strict';
import { createJSONLD } from '@/lib/seo/json-ld';

// Run with pnpm exec tsx scripts/smoke-portfolio.ts. No network or personal tokens needed.
async function main() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Writing about </script> & HTML',
  } as const;
  const serialized = createJSONLD(schema);
  assert(!serialized.includes('<'));
  assert.deepEqual(JSON.parse(serialized), schema);

  const originalFetch = globalThis.fetch;
  const originalToken = process.env.GITHUB_TOKEN;
  process.env.GITHUB_TOKEN = 'fixture';
  globalThis.fetch = async (_, options) => {
    const { query, variables } = JSON.parse(String(options?.body));
    assert.match(query, /isPrivate/);
    const isPrivate = variables.repo !== 'public-example';
    const repository = { isPrivate, readme: { text: isPrivate ? 'hidden' : 'visible' } };
    return Response.json({ data: { repository } });
  };
  try {
    const { getRepository, getReadme } = await import('@/lib/github');
    assert.equal((await getRepository('public-example'))?.readme?.text, 'visible');
    assert.equal(await getRepository('private-example'), null);
    assert.equal(await getReadme(), null);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalToken === undefined) delete process.env.GITHUB_TOKEN;
    else process.env.GITHUB_TOKEN = originalToken;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
