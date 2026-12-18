import type { Command } from '../types/commands';

export const systemCommands: Command[] = [
  {
    name: 'help',
    description: 'Browse commands or look one up',
    action: 'help',
    aliases: ['h', '?', 'commands'],
    queryExamples: [
      { name: 'help music', description: 'See aliases for now-playing' },
      { name: 'help writing', description: 'Filter posts by language or topic' },
    ],
  },
  {
    name: 'clear',
    description: 'Clear output and history, cancel pending requests',
    action: 'clear',
    aliases: ['c', 'cls', 'clean'],
  },
  { name: 'exit', description: 'Return to the page', action: 'exit', aliases: ['quit', 'close'] },
];
