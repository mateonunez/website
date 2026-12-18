import { ArrowRight, ArrowUpRight, Check, Copy, CornerDownLeft } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_PROMPT } from './constants';
import type { TerminalEntry } from './types';
import type { CommandOutput } from './types/commands';
import { segmentText } from './utils/linkify';

type RunCommand = (input: string) => void;

export function CommandRow({ name, description, run }: { name: string; description: string; run: RunCommand }) {
  return (
    <button
      type="button"
      onClick={() => run(name)}
      className="group flex items-center justify-between gap-2 rounded-lg w-full px-3 py-2 min-h-12 text-left hover:bg-white/[0.065] focus-visible:bg-white/5"
    >
      <span className="flex flex-col min-[540px]:flex-row min-[540px]:items-baseline min-[540px]:gap-4">
        <span className="font-mono font-semibold text-[var(--amber-500)] min-[540px]:w-44">{name}</span>
        <span className="text-sm text-stone-300">{description}</span>
      </span>
      <CornerDownLeft
        aria-hidden
        size={16}
        className="shrink-0 text-stone-500 group-hover:text-white group-focus-visible:text-white"
      />
    </button>
  );
}

function plainText(output: CommandOutput) {
  if (typeof output === 'string') return output;
  const lines =
    'commands' in output
      ? output.commands.map((c) => `${c.name}  ${c.description}`)
      : output.links.map((link) =>
          [link.name, link.description, link.href && new URL(link.href, window.location.origin).href]
            .filter(Boolean)
            .join('  '),
        );
  if (output.hint) lines.unshift(output.hint);
  return lines.join('\n');
}

function CopyOutput({ output }: { output: CommandOutput }) {
  const [label, setLabel] = useState('Copy output');
  async function copy() {
    try {
      await navigator.clipboard.writeText(plainText(output));
      setLabel('Copied');
    } catch {
      setLabel('Copy failed');
    }
    window.setTimeout(() => setLabel('Copy output'), 1800);
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      title={label}
      className="min-w-11 h-11 inline-flex shrink-0 gap-2 items-center justify-center rounded-lg text-sm text-stone-300 hover:bg-white/10"
    >
      <span role="status">{label === 'Copy output' ? '' : label}</span>
      {label === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}

function Output({ output, run, close }: { output: CommandOutput; run: RunCommand; close: () => void }) {
  if (typeof output === 'string')
    return (
      <p className="whitespace-pre-wrap [overflow-wrap:anywhere] font-mono text-sm leading-6">
        {segmentText(output).map((part, i) =>
          part.type === 'text' ? (
            part.value
          ) : (
            <a
              key={i}
              href={part.href}
              target={part.isExternal ? '_blank' : undefined}
              rel={part.isExternal ? 'noopener noreferrer' : undefined}
              className="underline underline-offset-4 text-[var(--amber-400)] hover:text-white"
            >
              {part.value}
              <span aria-hidden>{part.isExternal ? ' ↗' : ''}</span>
            </a>
          ),
        )}
      </p>
    );
  if ('commands' in output)
    return (
      <div className="-mx-2">
        {output.commands.map((c) => (
          <CommandRow key={c.name} name={c.name} description={c.description} run={run} />
        ))}
      </div>
    );
  return (
    <div className="-mx-2">
      {output.links.map(({ name, href, description, lang }, index) => {
        const external = href?.startsWith('https://');
        if (!external && !/^\/(?![/\\])/.test(href))
          return (
            <p key={index} className="p-2 [overflow-wrap:anywhere]">
              {name} {description}
            </p>
          );
        return (
          <a
            key={index}
            href={href}
            onClick={(event) => {
              if (!external && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) close();
            }}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="flex [overflow-wrap:anywhere] items-center justify-between gap-4 rounded-lg min-h-11 px-2 py-2 hover:bg-white/5"
          >
            <span>
              <span lang={lang} className="font-medium text-[var(--amber-400)]">
                {name}
              </span>
              {description && <span className="block text-stone-300 text-sm">{description}</span>}
            </span>
            {external ? (
              <ArrowUpRight size={17} aria-hidden className="shrink-0" />
            ) : (
              <ArrowRight size={17} aria-hidden className="shrink-0" />
            )}
          </a>
        );
      })}
    </div>
  );
}

export function Line({ entry, run, close }: { entry: TerminalEntry; run: RunCommand; close: () => void }) {
  return (
    <div className="border-b border-white/10 last:border-b-0 pt-2 pb-5">
      <div className="flex items-start gap-3 justify-between">
        <p className="font-mono [overflow-wrap:anywhere] py-2.5">
          <span className="font-bold text-[var(--amber-500)]">{DEFAULT_PROMPT} </span>
          {entry.input}
        </p>
        {entry.output !== null && <CopyOutput output={entry.output} />}
      </div>
      <div className={entry.error ? 'text-orange-300' : 'text-stone-200'}>
        {entry.output && typeof entry.output !== 'string' && entry.output.hint && (
          <p className="py-2 font-mono text-sm text-stone-300">{entry.output.hint}</p>
        )}
        {entry.output === null ? 'Loading…' : <Output output={entry.output} run={run} close={close} />}
        {entry.error && (
          <button
            type="button"
            className="min-h-11 underline underline-offset-4 text-stone-100"
            onClick={() => run(entry.error === 'unknown' ? 'help' : entry.input)}
          >
            {entry.error === 'unknown' ? 'Show commands' : 'Retry'}
          </button>
        )}
      </div>
    </div>
  );
}
