import type { Command, CommandRowData } from './types/commands';

export function indexCommands(commands: Command[]) {
  const index = new Map<string, Command>();
  for (const command of commands) {
    for (const name of [command.name, ...(command.aliases ?? [])]) {
      if (index.has(name)) throw new Error(`Duplicate command: ${name}`);
      index.set(name, command);
    }
  }
  return index;
}

export function parseInput(input: string) {
  const [name, ...words] = input.trim().split(/\s+/);
  return { name: name.toLowerCase(), query: words.join(' ') };
}

export function matches(text: string, query: string) {
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, '').toLowerCase();
  const haystack = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

export function usage(command: Command) {
  const aliases = command.aliases?.join(', ');
  const commands: CommandRowData[] = [{ name: command.name, description: command.description }];
  if (command.queryExamples) commands.push(...command.queryExamples);
  return { commands, hint: aliases ? `Aliases: ${aliases}` : undefined };
}
