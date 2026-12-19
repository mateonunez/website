'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, Eraser, List, SquareTerminal, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import personal from '@/lib/config/personal';
import { CommandBrowser } from './command-browser';
import { commands } from './commands';
import { useTerminalInput } from './hooks/use-terminal-input';
import { useTerminalState } from './hooks/use-terminal-state';
import { CommandRow, Line } from './line';
import { TerminalInput } from './terminal-input';

const shortcuts = ['whoami', 'projects', 'writing', 'music', 'search'];
const control =
  'inline-flex min-w-11 h-11 items-center justify-center gap-2 rounded-lg text-sm text-stone-300 hover:bg-white/10 hover:text-white';

export function Terminal({ close }: { close: () => void }) {
  const state = useTerminalState(close);
  const { entries, userInput, matches, execute, edit, browsing, setBrowsing, commandHistory } = state;
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleUserInput = useTerminalInput(state);

  function focusPrompt() {
    if (!window.matchMedia('(pointer: coarse)').matches) inputRef.current?.focus({ preventScroll: true });
  }

  function run(input: string) {
    const command = input.trim();
    if (!command) return;
    if (!browsing) focusPrompt();
    void execute(browsing && commands.get(command)?.name === 'help' ? 'help help' : command);
  }

  useEffect(() => {
    if (!browsing) focusPrompt();
  }, [browsing]);

  const latestEntry = entries.at(-1);
  useEffect(() => {
    const log = terminalRef.current;
    const latest = log?.lastElementChild;
    if (!browsing && log && latest instanceof HTMLElement) log.scrollTop = latestEntry ? latest.offsetTop : 0;
  }, [latestEntry, browsing]);

  return (
    <>
      <div className="flex items-center px-2 pl-4 sm:pl-6 gap-1 border-b border-white/10 bg-white/[0.025] shrink-0 py-1">
        <span className="flex items-center gap-2 mr-auto font-medium">
          <SquareTerminal aria-hidden size={19} className="text-[var(--amber-500)]" />
          Terminal
        </span>
        <button type="button" className={`${control} px-2`} onClick={() => setBrowsing(!browsing)}>
          {browsing ? <ArrowLeft aria-hidden size={17} /> : <List aria-hidden size={17} />}
          <span className="max-[345px]:sr-only">{browsing ? 'Back' : 'Commands'}</span>
        </button>
        {entries.length > 0 && (
          <button
            type="button"
            className={control}
            aria-label="Clear terminal"
            title="Clear terminal"
            onClick={() => run('clear')}
          >
            <Eraser size={17} />
          </button>
        )}
        <Dialog.Close className={control} aria-label="Close terminal" title="Close terminal (Esc)">
          <X size={20} />
        </Dialog.Close>
      </div>
      {browsing ? (
        <CommandBrowser history={commandHistory} run={run} />
      ) : (
        <>
          <div
            ref={terminalRef}
            role="log"
            aria-label="Terminal output"
            // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need to scroll previous output without moving the caret.
            tabIndex={0}
            className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--amber-500)]"
          >
            {entries.length ? (
              entries.map((entry) => <Line key={entry.id} entry={entry} run={run} close={close} />)
            ) : (
              <div className="py-4 sm:py-6">
                <div className="flex gap-4 items-center border-b border-white/10 pb-5 mb-3">
                  <Image src="/mark.svg" alt="Neo and Mio" width={52} height={52} unoptimized />
                  <div>
                    <p className="font-display font-bold text-xl tracking-tight">{personal.intro}.</p>
                    <p className="text-stone-300 font-mono text-sm">Try whoami.</p>
                  </div>
                </div>
                <div className="-mx-2">
                  {shortcuts.map((name) => (
                    <CommandRow key={name} name={name} description={commands.get(name)?.description ?? ''} run={run} />
                  ))}
                </div>
                <div className="mt-4 hidden sm:flex items-center gap-5 text-sm text-stone-400">
                  <span>
                    <kbd className="text-stone-200">Tab</kbd> complete
                  </span>
                  <span>
                    <kbd className="text-stone-200">↑ ↓</kbd> history
                  </span>
                  <span>
                    <kbd className="text-stone-200">Esc</kbd> close
                  </span>
                </div>
              </div>
            )}
          </div>
          <TerminalInput
            ref={inputRef}
            value={userInput}
            matches={matches}
            onChange={edit}
            onKeyDown={handleUserInput}
            run={run}
          />
        </>
      )}
    </>
  );
}
