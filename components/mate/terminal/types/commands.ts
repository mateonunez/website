export interface CommandLink {
  name: string;
  href: string;
  description?: string;
  lang?: string;
}

export interface CommandRowData {
  name: string;
  description: string;
}

export type CommandOutput =
  | string
  | { links: CommandLink[]; hint?: string }
  | { commands: CommandRowData[]; hint?: string };

export type Command = CommandRowData & {
  aliases?: string[];
  queryExamples?: CommandRowData[];
} & (
    | { action: 'clear' | 'exit' | 'help' }
    | { handler: (signal: AbortSignal, query: string) => Promise<CommandOutput> | CommandOutput }
  );
