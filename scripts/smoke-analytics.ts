import assert from 'node:assert/strict';
import {
  analytics,
  parameters,
  preference,
  preferenceKey,
  startAnalytics,
  stopAnalytics,
} from '@/lib/analytics/tracker';

const values = new Map<string, string>();
const scripts: HTMLScriptElement[] = [];
const command = {
  category: 'terminal',
  action: 'command_executed',
  label: 'private label',
  command: 'private input',
} as const;
Object.assign(globalThis, {
  window: {},
  location: { origin: 'https://mateonunez.co', search: '', reload() {} },
  document: {
    head: {
      append(script: HTMLScriptElement) {
        scripts.push(script);
      },
    },
    createElement: () => ({}),
    cookie: '',
  },
  localStorage: { getItem: (key: string) => values.get(key) },
});
const save = (allow: boolean, until = Date.now() + 10000) =>
  values.set(preferenceKey, JSON.stringify({ allow, until }));
for (const value of ['broken', null, false]) {
  if (value === false) save(false);
  else if (typeof value === 'string') values.set(preferenceKey, value);
  else save(true, 1);
  assert.notEqual(preference(), true);
  startAnalytics();
  analytics.track(command);
  assert.equal(window.dataLayer, undefined);
}
assert.equal(scripts.length, 0);
save(true);
startAnalytics();
startAnalytics();
assert.equal(scripts.length, 1);
assert.ok(scripts[0].src.endsWith('id=G-NZ858439Q2'));
analytics.track(command);
assert.ok(!JSON.stringify(window.dataLayer).includes('private'));
assert.equal(window.dataLayer?.at(-1)?.[1], 'command_executed');
const count = window.dataLayer?.length;
save(false);
analytics.track(command);
stopAnalytics();
assert.equal(window.dataLayer?.length, count);
assert.deepEqual(
  parameters({
    category: 'external_link',
    action: 'link_clicked',
    destination: 'private',
    label: 'private',
    link_type: 'github',
  }),
  { event_category: 'external_link', link_type: 'github' },
);
console.log('Consent, identity, single initialization, withdrawal and payload checks passed.');
