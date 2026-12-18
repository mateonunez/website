'use client';

import { Delete } from 'lucide-react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { keyAt, layouts } from './keyboard-layout';

const directions = ['left', 'down', 'up', 'right'];
const arrows = ['←', '↓', '↑', '→'];
const keyClass =
  'min-w-0 h-12 border rounded-md border-b-2 font-mono hover:border-primary cursor-pointer active:bg-amber-500 active:text-black data-[pressed=true]:bg-amber-500 data-[pressed=true]:text-black';

export function Keyboard() {
  const [layout, setLayout] = useState<keyof typeof layouts>('Colemak');
  const [pressed, setPressed] = useState('');
  const [empty, setEmpty] = useState(true);
  const input = useRef<HTMLInputElement>(null);

  function focusInput() {
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus({ preventScroll: true });
  }

  function edit(text: string) {
    const field = input.current;
    if (!field) return;
    focusInput();

    // Native edits keep undo history. Touch keys can also edit without opening the system keyboard.
    if (document.activeElement === field && document.execCommand?.(text ? 'insertText' : 'delete', false, text)) return;
    let start = field.selectionStart ?? 0;
    const end = field.selectionEnd ?? start;
    if (!text && start === end) start -= [...field.value.slice(0, start)].pop()?.length ?? 0;
    field.setRangeText(text, start, end, 'end');
    setEmpty(!field.value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.nativeEvent.isComposing || event.key === 'Dead') return;
    const key = keyAt(layout, event.code, event.shiftKey, event.getModifierState('CapsLock'));
    setPressed(key === ':' ? ';' : (key?.toLowerCase() ?? event.code));
    if (!key || key === event.key) return;
    event.preventDefault();
    edit(key);
  }

  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        {(['Colemak', 'QWERTY'] as const).map((name) => (
          <button
            key={name}
            type="button"
            className="cursor-pointer py-2 aria-pressed:underline decoration-[var(--amber-500)] decoration-2 underline-offset-8"
            aria-pressed={name === layout}
            onClick={() => {
              setLayout(name);
              focusInput();
            }}
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          className="folio-link ml-auto cursor-pointer disabled:opacity-50"
          disabled={empty}
          onClick={() => {
            if (!input.current) return;
            input.current.value = '';
            setEmpty(true);
            focusInput();
          }}
        >
          Clear
        </button>
      </div>
      <Input
        ref={input}
        aria-label={`Type in ${layout}`}
        aria-describedby="keyboard-hint"
        placeholder="Type here or tap a key"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className="h-12 mb-3 bg-muted/50 font-mono md:text-base caret-primary focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-ring dark:focus-visible:outline-ring"
        onKeyDown={handleKeyDown}
        onKeyUp={() => setPressed('')}
        onBlur={() => setPressed('')}
        onInput={(event) => setEmpty(!event.currentTarget.value)}
      />
      <fieldset aria-label={`Try the ${layout} letter keys`} className="grid gap-1 min-w-0">
        {layouts[layout].map((row, i) => (
          <div className="flex gap-1 justify-center" key={row}>
            {[...row].map((key, j) => {
              const direction = i === 1 ? directions[j - 5] : undefined;
              return (
                <button
                  type="button"
                  key={key}
                  tabIndex={-1}
                  aria-label={direction ? `${key}, move ${direction}` : undefined}
                  onClick={() => edit(key)}
                  className={`${keyClass} flex-1 max-w-[10%] data-[motion=true]:bg-foreground data-[motion=true]:text-background`}
                  data-pressed={pressed === key}
                  data-motion={!!direction && pressed !== key}
                >
                  {key}
                  {direction && (
                    <span className="block leading-3" aria-hidden>
                      {arrows[j - 5]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
        <div className="flex gap-1 justify-center">
          <button
            type="button"
            tabIndex={-1}
            data-pressed={pressed === 'Space'}
            className={`${keyClass} w-2/5 text-sm`}
            onClick={() => edit(' ')}
          >
            Space
          </button>
          <button
            type="button"
            tabIndex={-1}
            data-pressed={pressed === 'Backspace'}
            className={`${keyClass} grid place-items-center w-1/6`}
            aria-label="Backspace"
            onClick={() => edit('')}
          >
            <Delete size={18} />
          </button>
        </div>
      </fieldset>
    </div>
  );
}
