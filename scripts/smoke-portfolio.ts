import assert from 'node:assert/strict';
import { indexCommands, parseInput } from '@/components/mate/terminal/command-registry';
import { commands, completions, findCommands, groups, helpFor } from '@/components/mate/terminal/commands';
import { formatDuration } from '@/components/mate/terminal/utils/formatting';
import { createJSONLD } from '@/lib/seo/json-ld';

async function checkTerminal() {
  const controller = new AbortController();
  const run = async (input: string) => {
    const { name, query } = parseInput(input);
    const command = commands.get(name);
    assert(command && 'handler' in command, name);
    return command.handler(controller.signal, query);
  };
  const links = async (input: string) => {
    const result = await run(input);
    assert(typeof result !== 'string' && 'links' in result, input);
    return result.links;
  };
  for (const command of groups.flatMap((group) => group.commands)) {
    for (const name of [command.name, ...(command.aliases ?? [])]) assert.equal(commands.get(name), command, name);
  }
  assert.throws(() => indexCommands([...groups[0].commands, ...groups[0].commands]), /Duplicate/);
  assert.equal(commands.get('cls'), commands.get('clear'));
  assert.equal(commands.get('quit'), commands.get('exit'));
  assert.equal(findCommands('whoami')[0].commands[0].name, 'profile');
  assert.deepEqual(completions('PROJ'), ['projects']);
  assert.deepEqual(completions('help wr'), ['help writing']);
  assert.deepEqual(completions('writing i'), ['writing it']);
  const help = helpFor('music');
  assert(typeof help !== 'string' && help.commands[0].name === 'now-playing');
  assert.equal((await links('  OSS    Pitwall  '))[0].href, 'https://github.com/mateonunez/pitwall');
  assert.equal((await links('books Borges')).length, 2);
  assert.equal((await links('books garcia marquez'))[0].name, 'Cien años de soledad');
  assert.equal((await links('books laleph'))[0].name, 'L’Aleph');
  assert.equal((await links('colemak'))[0].href, '/about#keyboard');
  assert.equal(formatDuration(119900), '1:59');

  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (url) => {
      assert.equal(url, '/api/articles');
      return Response.json([
        { slug: 'test', title: 'Testing', lang: 'en', minutes: 4, tags: ['node'] },
        { slug: 'soglia', title: 'La Soglia', lang: 'it', minutes: 5, tags: ['racconto'] },
      ]);
    };
    assert.deepEqual(
      (await links('blog IT')).map((link) => link.href),
      ['/blog/soglia'],
    );
    assert.equal((await links('search node'))[0].href, '/blog/test');
    assert.equal((await links('search Borges')).length, 2);
    assert.match(String(await run('writing unknown')), /No posts/);
    globalThis.fetch = async () => Response.json({ unavailable: true });
    assert.equal((await links('search Borges')).length, 2);
    await assert.rejects(run('search unmatched'), /Unavailable/);
    await assert.rejects(run('music'), /Unavailable/);
    globalThis.fetch = async () => Response.json({ isPlaying: false });
    assert.match(String(await run('music')), /Nothing playing/);
    globalThis.fetch = async () => Response.json({ isPlaying: true, title: 'One', artist: 'Test' });
    assert.equal(await run('music'), 'One — Test');
    globalThis.fetch = async (_, options) => {
      assert(options?.signal);
      options.signal.throwIfAborted();
      return Response.json([]);
    };
    controller.abort();
    await assert.rejects(run('recent-tracks'), { name: 'AbortError' });
  } finally {
    globalThis.fetch = originalFetch;
  }
}

// Run with pnpm exec tsx scripts/smoke-portfolio.ts. No network or personal tokens needed.
async function main() {
  await checkTerminal();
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
