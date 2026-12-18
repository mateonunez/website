import { useCallback, useState } from 'react';
import { MAX_HISTORY } from '../constants';
import type { TerminalLine } from '../types';

export interface TerminalState {
  completedLines: TerminalLine[];
  userInput: string;
  commandHistory: string[];
  historyIndex: number;
}

export interface TerminalStateActions {
  addCompletedLines: (lines: TerminalLine[]) => void;
  clearCompletedLines: () => void;
  setUserInput: (input: string) => void;
  addToHistory: (command: string) => void;
  updateHistoryIndex: (index: number) => void;
}

export function useTerminalState(): [TerminalState, TerminalStateActions] {
  const [completedLines, setCompletedLines] = useState<TerminalLine[]>([]);
  const [userInput, setUserInput] = useState<string>('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const addCompletedLines = useCallback((lines: TerminalLine[]) => {
    setCompletedLines((prev) => [...prev, ...lines].slice(-100));
  }, []);

  const clearCompletedLines = useCallback(() => {
    setCompletedLines([]);
  }, []);

  const addToHistory = useCallback((command: string) => {
    setCommandHistory((prev) => [command, ...prev].slice(0, MAX_HISTORY));
    setHistoryIndex(-1);
  }, []);

  return [
    {
      completedLines,
      userInput,
      commandHistory,
      historyIndex,
    },
    {
      addCompletedLines,
      clearCompletedLines,
      setUserInput,
      addToHistory,
      updateHistoryIndex: setHistoryIndex,
    },
  ];
}
