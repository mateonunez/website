'use client';

import { Check, Clipboard } from 'lucide-react';
import { type JSX, memo, useCallback, useState } from 'react';
import { segmentText } from './utils/linkify';

export interface LineProps {
  text?: string;
  noPrompt?: boolean;
  prompt?: string;
}

function renderWithLinks(text: string): JSX.Element[] {
  const segments = segmentText(text);
  return segments.map((seg, idx) => {
    if (seg.type === 'text') return <span key={`t-${idx}`}>{seg.value}</span>;
    return (
      <a
        key={`a-${idx}`}
        href={seg.href}
        target={seg.isExternal ? '_blank' : undefined}
        rel={seg.isExternal ? 'noopener noreferrer' : undefined}
        onClick={(e) => e.stopPropagation()}
        aria-label={seg.href}
        className="underline underline-offset-2 break-all text-[var(--amber-500)] hover:text-amber-300"
      >
        {seg.value}
        {seg.isExternal && <span className="ml-1">↗</span>}
      </a>
    );
  });
}

export const Line = memo(({ text = '', noPrompt = false, prompt = 'MN >' }: LineProps): JSX.Element => {
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      const toCopy = text;
      const write = async () => {
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(toCopy);
          } else {
            const textarea = document.createElement('textarea');
            textarea.value = toCopy;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
          }
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1200);
        } catch {}
      };
      void write();
    },
    [text],
  );

  return (
    <div className="transition-colors group relative">
      <p className="transition-colors pr-8 break-words">
        {!noPrompt && <span className="font-black text-[var(--amber-500)]">{prompt} </span>}
        {renderWithLinks(text)}
      </p>
      {text && (
        <button
          type="button"
          aria-label={copied ? 'Copied' : `Copy line — ${text}`}
          title={copied ? 'Copied' : 'Copy'}
          className="absolute right-0 top-1/2 -translate-y-1/2 grid place-items-center size-7 opacity-0 [@media(hover:none)]:opacity-100 focus-visible:opacity-100 group-hover:opacity-100 transition-opacity text-neutral-400 hover:text-[var(--amber-500)]"
          onClick={handleCopy}
        >
          {copied ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Clipboard className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
});

Line.displayName = 'Line';
