'use client';

import { useState } from 'react';

const layouts = {
  Colemak: ['qwfpgjluy;', 'arstdhneio', 'zxcvbkm'],
  QWERTY: ['qwertyuiop', 'asdfghjkl;', 'zxcvbnm'],
};
const directions = ['left', 'down', 'up', 'right'];
const arrows = ['←', '↓', '↑', '→'];

export function Keyboard() {
  const [layout, setLayout] = useState<keyof typeof layouts>('Colemak');
  const [typed, setTyped] = useState('');
  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-5">
        {(['Colemak', 'QWERTY'] as const).map((name) => (
          <button
            key={name}
            type="button"
            className="cursor-pointer py-2 aria-pressed:underline decoration-[var(--vermilion)] decoration-2 underline-offset-8"
            aria-pressed={name === layout}
            onClick={() => setLayout(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <fieldset aria-label={`Try the ${layout} letter keys`} className="grid gap-1 min-w-0">
        {layouts[layout].map((row, i) => (
          <div className="flex gap-1 justify-center" key={row}>
            {[...row].map((key, j) => (
              <button
                type="button"
                key={key}
                aria-label={i === 1 && directions[j - 5] ? `${key}, move ${directions[j - 5]}` : undefined}
                onClick={() => setTyped((value) => (value + key).slice(-24))}
                className="min-w-0 flex-1 max-w-[10%] h-12 border rounded-sm border-b-2 font-mono hover:border-primary active:translate-y-px cursor-pointer data-[motion=true]:bg-foreground data-[motion=true]:text-background"
                data-motion={i === 1 && j >= 5 && j <= 8}
              >
                {key}
                {i === 1 && j >= 5 && j <= 8 && (
                  <span className="block leading-3" aria-hidden>
                    {arrows[j - 5]}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </fieldset>
      <div className="mt-4 flex items-center justify-between border-t pt-4 gap-3">
        <output className="font-mono text-sm break-all">{typed || 'Tap a few keys.'}</output>
        <button
          type="button"
          onClick={() => setTyped('')}
          disabled={!typed}
          className="folio-link cursor-pointer disabled:opacity-50"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
