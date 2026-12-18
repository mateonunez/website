import type { KeyboardEvent } from 'react';
import { useCallback, useRef } from 'react';
import type { TerminalState, TerminalStateActions } from './use-terminal-state';

interface TerminalInputOptions {
  state: Pick<TerminalState, 'userInput' | 'commandHistory' | 'historyIndex'>;
  actions: Pick<TerminalStateActions, 'setUserInput' | 'updateHistoryIndex' | 'addCompletedLines'>;
  executeCommand: (input: string) => Promise<void>;
  getMatchingCommands: (input: string) => string[];
}

export function useTerminalInput({ state, actions, executeCommand, getMatchingCommands }: TerminalInputOptions) {
  const suggested = useRef('');
  const handleUserInput = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      const { userInput, commandHistory, historyIndex } = state;

      if (e.nativeEvent.isComposing) return;
      if (e.key !== 'Tab') suggested.current = '';
      switch (e.key) {
        case 'Enter':
          if (userInput.trim()) {
            void executeCommand(userInput);
          } else {
            actions.addCompletedLines([{ text: '', showPrompt: true }]);
          }
          actions.setUserInput('');
          break;

        case 'ArrowUp':
          e.preventDefault();
          if (historyIndex < commandHistory.length - 1) {
            const newIndex = historyIndex + 1;
            actions.updateHistoryIndex(newIndex);
            actions.setUserInput(commandHistory[newIndex]);
          }
          break;

        case 'ArrowDown':
          e.preventDefault();
          if (historyIndex > -1) {
            const newIndex = historyIndex - 1;
            actions.updateHistoryIndex(newIndex);
            actions.setUserInput(newIndex === -1 ? '' : commandHistory[newIndex]);
          }
          break;

        case 'Tab': {
          if (e.shiftKey || !userInput.trim() || suggested.current === userInput) break;
          const matchingCommands = getMatchingCommands(userInput);
          if (!matchingCommands.length || matchingCommands.includes(userInput)) break;
          e.preventDefault();
          if (matchingCommands.length === 1) {
            actions.setUserInput(matchingCommands[0]);
          } else {
            suggested.current = userInput;
            actions.addCompletedLines([
              { text: `Possible completions: ${matchingCommands.join(', ')}`, showPrompt: false },
            ]);
          }
          break;
        }
      }
    },
    [state, actions, executeCommand, getMatchingCommands],
  );

  return handleUserInput;
}
