import { type KeyboardEvent, useRef } from 'react';
import type { useTerminalState } from './use-terminal-state';

export function useTerminalInput({
  userInput,
  commandHistory,
  historyIndex,
  matches,
  setHistoryIndex,
  setUserInput,
}: ReturnType<typeof useTerminalState>) {
  const draft = useRef('');
  return (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

    if (e.key === 'Tab' && matches.length === 1 && matches[0] !== userInput) {
      e.preventDefault();
      setUserInput(matches[0]);
    }
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const next = historyIndex + (e.key === 'ArrowUp' ? 1 : -1);
    if (next < -1 || next >= commandHistory.length) return;
    if (historyIndex === -1) draft.current = userInput;
    setHistoryIndex(next);
    setUserInput(next === -1 ? draft.current : commandHistory[next]);
  };
}
