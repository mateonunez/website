import { registry } from '../command-registry';
import type { Command } from '../types/commands';

export const helpCommand: Command = {
  name: 'help',
  description: 'List commands',
  handler: () => ({ commands: registry.getAllCommands() }),
  aliases: ['h', '?', 'commands'],
};

export const clearCommand: Command = {
  name: 'clear',
  description: 'Clear screen',
  handler: () => null,
  aliases: ['c', 'cls', 'clean'],
};

export const systemCommands: Command[] = [clearCommand, helpCommand];
