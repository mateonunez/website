import type { CommandOutput } from './types/commands';

export interface TerminalEntry {
  id: number;
  input: string;
  output: CommandOutput | null;
  error?: 'unknown' | 'unavailable';
}
