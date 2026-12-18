import { CornerDownLeft } from 'lucide-react';
import type { KeyboardEventHandler, Ref } from 'react';
import { DEFAULT_PROMPT } from './constants';

interface TerminalInputProps {
  ref: Ref<HTMLInputElement>;
  value: string;
  matches: string[];
  onChange: (input: string) => void;
  onKeyDown: KeyboardEventHandler<HTMLInputElement>;
  run: (input: string) => void;
}

export function TerminalInput({ ref, value, matches, onChange, onKeyDown, run }: TerminalInputProps) {
  return (
    <form
      className="shrink-0 border-t border-white/15 bg-black/20 focus-within:border-[var(--amber-500)]"
      onSubmit={(event) => {
        event.preventDefault();
        run(value);
      }}
    >
      {matches.length > 0 && (
        <fieldset
          className="min-w-0 flex items-center gap-1 overflow-x-auto px-3 py-1 border-b border-white/10"
          aria-label="Matching commands"
        >
          {matches.map((match) => (
            <button
              type="button"
              key={match}
              onClick={() => run(match)}
              className="shrink-0 min-h-11 px-3 rounded-lg bg-white/5 font-mono text-sm text-[var(--amber-400)] hover:bg-white/10"
            >
              {match}
            </button>
          ))}
        </fieldset>
      )}
      <div className="flex items-center gap-2 pl-4 sm:pl-6 pr-2 py-2 font-mono">
        <label htmlFor="terminal-command" className="font-bold text-[var(--amber-500)]">
          {DEFAULT_PROMPT}
        </label>
        <input
          ref={ref}
          id="terminal-command"
          type="text"
          name="terminal-command"
          maxLength={200}
          aria-label="Terminal command"
          className="flex-1 h-11 bg-transparent border-none outline-none text-white caret-[var(--amber-500)] min-w-0 text-base placeholder:text-stone-400"
          placeholder="Type a command…"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          type="submit"
          title="Run command"
          aria-label="Run command"
          disabled={!value.trim()}
          className="grid size-11 shrink-0 place-items-center rounded-lg bg-[var(--amber-500)] text-black hover:brightness-110 focus-visible:!outline-black focus-visible:!-outline-offset-4 disabled:bg-white/5 disabled:text-stone-400"
        >
          <CornerDownLeft size={19} />
        </button>
      </div>
    </form>
  );
}
