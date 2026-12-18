import assert from 'node:assert/strict';
import { commandRegistry } from '@/components/mate/terminal/commands';
import { formatDuration } from '@/components/mate/terminal/utils/formatting';
import { createJSONLD } from '@/lib/seo/json-ld';

async function checkTerminal() {
  const commands = commandRegistry.getCommandMap();
  const controller = new AbortController();
  const run = async (name: string) => {
    const command = commands.get(name);
    assert(command, name);
    return command.handler(controller.signal);
  };
  const help = await run('help');
  assert(help && typeof help !== 'string' && 'commands' in help);
  for (const command of help.commands) {
    for (const name of [command.name, ...(command.aliases ?? [])]) assert.equal(commands.get(name), command, name);
  }
  assert.equal(await run('cls'), null);
  const projects = await run('projects');
  assert(projects && typeof projects !== 'string' && 'links' in projects);
  assert(projects.links.some((item) => item.href === 'https://github.com/mateonunez/pitwall'));
  assert.equal(formatDuration(119900), '1:59');

  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () => Response.json({ unavailable: true });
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
