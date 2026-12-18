export interface Command {
  name: string;
  description: string;
  // A null result clears the session output and cancels pending requests.
  handler: (signal: AbortSignal) => Promise<CommandOutput> | CommandOutput | null;
  aliases?: string[];
}

export interface CommandGroup {
  name: string;
  commands: Command[];
}

export type CommandOutput =
  | string
  | { links: { name: string; href: string; description?: string }[] }
  | { commands: Command[] };

export interface CommandRegistry {
  groups: CommandGroup[];
  registerGroup(name: string, commands: Command[]): void;
  getAllCommands(): Command[];
  getCommandMap(): Map<string, Command>;
}
