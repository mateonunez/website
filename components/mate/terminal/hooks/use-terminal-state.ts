import { useEffect, useRef, useState } from 'react';
import { trackTerminal } from '@/lib/analytics';
import { parseInput, usage } from '../command-registry';
import { commands, completions, helpFor } from '../commands';
import { MAX_HISTORY } from '../constants';
import type { TerminalEntry } from '../types';

export function useTerminalState(close: () => void) {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [userInput, setUserInput] = useState('');
  const [commandHistory, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [browsing, setBrowsing] = useState(false);
  const count = useRef(0);
  const session = useRef<AbortController | null>(null);

  useEffect(() => {
    const start = Date.now();
    trackTerminal.sessionStarted();
    return () => {
      session.current?.abort();
      trackTerminal.sessionEnded(count.current, Date.now() - start);
    };
  }, []);

  function edit(value: string) {
    setUserInput(value);
    setHistoryIndex(-1);
  }

  async function execute(input: string) {
    const { name, query } = parseInput(input);
    const command = commands.get(name);
    edit('');
    if (command && 'action' in command && !query) {
      trackTerminal.commandExecuted(command.name);
      count.current++;
      if (command.action === 'exit') return close();
      if (command.action === 'help') return setBrowsing(true);
      session.current?.abort();
      session.current = null;
      setEntries([]);
      setHistory([]);
      setBrowsing(false);
      return;
    }
    setBrowsing(false);
    if (command) setHistory((previous) => [input, ...previous.filter((item) => item !== input)].slice(0, MAX_HISTORY));
    session.current ??= new AbortController();
    const signal = session.current.signal;
    const id = ++count.current;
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
    if ('action' in command) {
      resolve(command.action === 'help' ? helpFor(query) : usage(command));
      return;
    }
    if (query && !command.queryExamples) {
      resolve(usage(command));
      return;
    }
    try {
      resolve(await command.handler(signal, query));
    } catch {
      resolve('Couldn’t load this right now.', 'unavailable');
    }
  }

  return {
    entries,
    userInput,
    commandHistory,
    historyIndex,
    matches: completions(userInput),
    setUserInput,
    setHistoryIndex,
    edit,
    execute,
    browsing,
    setBrowsing,
  };
}
