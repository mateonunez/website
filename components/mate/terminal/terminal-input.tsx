import { forwardRef, type InputHTMLAttributes, memo } from 'react';

interface TerminalInputProps extends InputHTMLAttributes<HTMLInputElement> {
  prompt: string;
}

export const TerminalInput = memo(
  forwardRef<HTMLInputElement, TerminalInputProps>(({ prompt, ...props }, ref) => (
    <div className="flex items-center gap-2 px-5 py-4 shrink-0 border-t border-white/10 bg-black/20 focus-within:border-[var(--amber-500)]">
      <span className="font-black text-[var(--amber-500)]">{prompt} </span>
      <input
        ref={ref}
        type="text"
        name="terminal-command"
        aria-label="Terminal command"
        className="flex-1 bg-transparent border-none outline-none text-white caret-[var(--amber-500)] min-w-0 text-base md:text-sm"
        placeholder="Type a command…"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        inputMode="text"
        enterKeyHint="send"
        {...props}
      />
    </div>
  )),
);
