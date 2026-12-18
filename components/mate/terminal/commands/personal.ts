import personal from '@/lib/config/personal';
import type { Command } from '../types/commands';

export const personalCommands: Command[] = [
  {
    name: 'profile',
    description: 'Who I am',
    handler: () => personal.terminal.about.join('\n'),
    aliases: ['whoami', 'about', 'bio', 'me', 'info'],
  },
  {
    name: 'setup',
    description: 'Colemak, Vim and my dotfiles',
    aliases: ['keyboard', 'colemak', 'dotfiles'],
    handler: () => ({
      links: [
        {
          name: 'Try Colemak',
          description: 'Type hjkl on a QWERTY keyboard to see my Vim keys, hnei.',
          href: '/about#keyboard',
        },
        {
          name: 'My dotfiles',
          description: 'My keybindings for Vim and tmux',
          href: `https://github.com/${personal.social.github}/dotfiles`,
        },
      ],
    }),
  },
];
