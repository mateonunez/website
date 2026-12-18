import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { commands, findCommands } from './commands';
import { CommandRow } from './line';

export function CommandBrowser({ history, run }: { history: string[]; run: (name: string) => void }) {
  const [filter, setFilter] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const groups = findCommands(filter.trim());
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) search.current?.focus({ preventScroll: true });
  }, []);
  const recent = history.slice(0, 3);
  return (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="flex gap-3 px-4 sm:px-6 py-1 border-b border-white/10 focus-within:border-[var(--amber-500)] items-center">
        <Search size={18} aria-hidden className="text-stone-400" />
        <input
          ref={search}
          type="search"
          maxLength={200}
          aria-label="Filter commands"
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          className="flex-1 h-11 min-w-0 text-base bg-transparent outline-none placeholder:text-stone-400"
          placeholder="Search commands and aliases"
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value);
            if (list.current) list.current.scrollTop = 0;
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
            const exact = commands.get(filter.trim().toLowerCase());
            if (exact) run(exact.name);
            else if (groups.length === 1 && groups[0].commands.length === 1) run(groups[0].commands[0].name);
          }}
        />
      </div>
      <div ref={list} className="min-h-0 overflow-y-auto overscroll-contain px-2 sm:px-4 pb-4">
        {!filter && recent.length > 0 && (
          <section aria-label="Run again" className="px-2 pt-4">
            <h3 className="text-sm font-semibold text-stone-300 mb-1">Run again</h3>
            <div className="flex gap-2 flex-wrap">
              {recent.map((input) => (
                <button
                  key={input}
                  type="button"
                  className="min-h-11 rounded-lg bg-white/5 px-3 font-mono text-sm text-[var(--amber-400)] hover:bg-white/10 truncate max-w-full"
                  onClick={() => run(input)}
                >
                  {input}
                </button>
              ))}
            </div>
          </section>
        )}
        <p role="status" className={groups.length ? 'sr-only' : 'px-3 py-6 text-stone-300'}>
          {groups.length
            ? `${groups.reduce((count, group) => count + group.commands.length, 0)} commands`
            : 'No matches. Try “music” or “writing”.'}
        </p>
        {groups.map((group) => (
          <section key={group.name}>
            <h3 className="mt-4 mx-3 pb-2 border-b border-white/10 font-semibold text-sm text-stone-300">
              {group.name}
            </h3>
            {group.commands.map((command) => (
              <CommandRow key={command.name} name={command.name} description={command.description} run={run} />
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
