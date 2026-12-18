import { forwardRef, type InputHTMLAttributes, memo } from 'react';

interface TerminalInputProps extends InputHTMLAttributes<HTMLInputElement> {
  prompt: string;
}

export const TerminalInput = memo(
  forwardRef<HTMLInputElement, TerminalInputProps>(({ prompt, ...props }, ref) => (
    <div className="flex items-center gap-1">
      <span className="font-black text-[#c1f38b]">{prompt} </span>
      <input
        ref={ref}
        type="text"
        name="terminal-command"
        aria-label="Terminal command"
        className="flex-1 bg-transparent border-none outline-none text-white caret-[#c1f38b] min-w-0 text-base md:text-sm"
        placeholder="Type a command..."
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        inputMode="search"
        enterKeyHint="send"
        {...props}
      />
    </div>
  )),
);
