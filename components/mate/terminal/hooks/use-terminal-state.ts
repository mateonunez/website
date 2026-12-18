import { useEffect, useRef, useState } from 'react';
import { trackTerminal } from '@/lib/analytics';
import { commandRegistry } from '../commands';
import { MAX_HISTORY } from '../constants';
import type { TerminalEntry } from '../types';

export const commands = commandRegistry.getCommandMap();

export function useTerminalState() {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [userInput, setUserInput] = useState('');
  const [commandHistory, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const count = useRef(0);
  const session = useRef(new AbortController());

  useEffect(() => {
    const start = Date.now();
    session.current = new AbortController();
    trackTerminal.sessionStarted();
    return () => {
      session.current.abort();
      trackTerminal.sessionEnded(count.current, Date.now() - start);
    };
  }, []);

  function edit(value: string) {
    setUserInput(value);
    setHistoryIndex(-1);
  }

  async function execute(input: string) {
    const id = ++count.current;
    const command = commands.get(input.toLowerCase());
    edit('');
    setHistory((previous) => [input, ...previous].slice(0, MAX_HISTORY));
    const signal = session.current.signal;
    const entry: TerminalEntry = { id, input, output: null };
    setEntries((previous) => [...previous, entry].slice(-MAX_HISTORY));

    // Reserve the position before fetching so replies stay in command order.
    function resolve(output: NonNullable<TerminalEntry['output']>, error?: TerminalEntry['error']) {
      if (signal.aborted) return;
      setEntries((previous) => previous.map((item) => (item.id === id ? { ...item, output, error } : item)));
      trackTerminal.commandExecuted(command?.name ?? 'unknown', !error);
    }

    if (!command) {
      resolve('Unknown command.', 'unknown');
      return;
    }
    try {
      const result = command.handler(signal);
      if (result === null) {
        session.current.abort();
        session.current = new AbortController();
        setEntries([]);
        trackTerminal.commandExecuted(command.name);
        return;
      }
      resolve(await result);
    } catch {
      resolve('Couldn’t load this right now.', 'unavailable');
    }
  }

  const prefix = userInput.trim().toLowerCase();
  const matches =
    prefix && !commands.has(prefix) ? Array.from(commands.keys()).filter((name) => name.startsWith(prefix)) : [];
  return { entries, userInput, commandHistory, historyIndex, matches, setUserInput, setHistoryIndex, edit, execute };
}
