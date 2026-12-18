'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useGithub } from '@/hooks/use-github';
import { useSpotify } from '@/hooks/use-spotify';
import { useSpotifyTop } from '@/hooks/use-spotify-top';
import { trackTerminal } from '@/lib/analytics';
import type { DataSources } from './command-context';
import { DEFAULT_PROMPT } from './constants';
import { useCommandExecutor } from './hooks/use-command-executor';
import { useTerminalInput } from './hooks/use-terminal-input';
import { useTerminalState } from './hooks/use-terminal-state';
import { Line } from './line';
import { TerminalInput } from './terminal-input';
export function Terminal() {
  const { data: spotifyData } = useSpotify();
  const { data: githubData } = useGithub();
  const { data: spotifyTopData } = useSpotifyTop();

  const sessionStartTime = useRef<number>(Date.now());
  const commandCount = useRef<number>(0);

  const [state, actions] = useTerminalState();
  const { completedLines, userInput } = state;
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const dataSources: DataSources = {
    spotify: {
      data: {
        currentlyPlaying: spotifyData.currentlyPlaying ?? null,
        recentlyPlayed: spotifyData.recentlyPlayed,
        topTracks: spotifyTopData?.tracks ?? [],
        topArtists: spotifyTopData?.artists ?? [],
      },
    },
    github: { data: githubData },
  };

  const { executeCommand: baseExecuteCommand, getMatchingCommands } = useCommandExecutor({
    dataSources,
    tools: { clearLines: actions.clearCompletedLines },
    actions: { addCompletedLines: actions.addCompletedLines, addToHistory: actions.addToHistory },
  });

  const executeCommand = useCallback(
    async (input: string) => {
      commandCount.current += 1;
      try {
        await baseExecuteCommand(input);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'An unexpected error occurred';
        actions.addCompletedLines([{ text: `Error: ${message}`, showPrompt: false }]);
      }
    },
    [baseExecuteCommand, actions],
  );

  const handleUserInput = useTerminalInput({ state, actions, executeCommand, getMatchingCommands });

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
    trackTerminal.sessionStarted();
    return () => trackTerminal.sessionEnded(commandCount.current, Date.now() - sessionStartTime.current);
  }, []);

  useEffect(() => {
    const log = terminalRef.current;
    if (!log || !completedLines.length) return;
    const lastCommand = log.children[completedLines.findLastIndex((line) => line.showPrompt)];
    log.scrollTop = lastCommand instanceof HTMLElement ? lastCommand.offsetTop - 12 : log.scrollHeight;
  }, [completedLines]);

  return (
    <>
      <div
        ref={terminalRef}
        role="log"
        aria-label="Terminal output"
        className="relative min-h-0 overflow-y-auto overscroll-contain px-5 py-5 leading-7 whitespace-pre-wrap"
      >
        {completedLines.length ? (
          completedLines.map((line, index) => (
            <Line key={index} text={line.text} noPrompt={!line.showPrompt} prompt={DEFAULT_PROMPT} />
          ))
        ) : (
          <div>
            <p>Hey, I’m Mateo. I create MIT bugs.</p>
            <p className="text-stone-400">Type a command or try one of these.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['whoami', 'site', 'music', 'help'].map((command) => (
                <button
                  type="button"
                  key={command}
                  className="cursor-pointer rounded-md border border-white/20 px-3 py-1 text-[var(--amber-500)] hover:bg-white/10"
                  onClick={() => {
                    inputRef.current?.focus({ preventScroll: true });
                    actions.setUserInput('');
                    void executeCommand(command);
                  }}
                >
                  {command}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <TerminalInput
        ref={inputRef}
        value={userInput}
        onChange={(e) => actions.setUserInput(e.target.value)}
        onKeyDown={handleUserInput}
        prompt={DEFAULT_PROMPT}
      />
    </>
  );
}
