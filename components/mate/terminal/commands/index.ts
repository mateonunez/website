import { indexCommands, matches, parseInput, usage } from '../command-registry';
import type { Command } from '../types/commands';
import { aitCommand } from './ait';
import { booksCommand, searchCommand, writingCommand } from './library';
import { linksCommand, projectsCommand, siteCommand } from './navigation';
import { personalCommands } from './personal';
import {
  githubActivityCommand,
  githubCommunityCommand,
  nowPlayingCommand,
  recentTracksCommand,
  spotifyTopCommand,
} from './social';
import { systemCommands } from './system';

export const groups: { name: string; commands: Command[] }[] = [
  { name: 'Explore', commands: [searchCommand, projectsCommand, writingCommand, booksCommand, siteCommand] },
  { name: 'About me', commands: [...personalCommands, linksCommand, aitCommand] },
  { name: 'Music', commands: [nowPlayingCommand, recentTracksCommand, spotifyTopCommand] },
  { name: 'GitHub', commands: [githubActivityCommand, githubCommunityCommand] },
  { name: 'Terminal', commands: systemCommands },
];

export const commands = indexCommands(groups.flatMap((group) => group.commands));

export function findCommands(filter: string) {
  return groups
    .map((group) => ({
      ...group,
      commands: group.commands.filter((command) =>
        matches([group.name, command.name, command.description, ...(command.aliases ?? [])].join(' '), filter),
      ),
    }))
    .filter((group) => group.commands.length);
}

export function completions(input: string) {
  const { name, query } = parseInput(input);
  if (!name) return [];
  const command = commands.get(name);
  if (!command) return query ? [] : [...commands.keys()].filter((key) => key.startsWith(name));
  if (!/\s/.test(input.trimStart())) return [];
  const options =
    command.name === 'help'
      ? groups.flatMap((group) => group.commands.map((c) => c.name))
      : (command.queryExamples?.map((example) => parseInput(example.name).query) ?? []);
  return options
    .filter(
      (value) => value.toLowerCase().startsWith(query.toLowerCase()) && value.toLowerCase() !== query.toLowerCase(),
    )
    .map((value) => `${name} ${value}`);
}

export function helpFor(query: string) {
  const command = commands.get(query.toLowerCase());
  if (command) return usage(command);
  const related = findCommands(query).flatMap((group) => group.commands);
  if (!related.length) return 'No matching commands. Try help to browse them all.';
  return { commands: related };
}
