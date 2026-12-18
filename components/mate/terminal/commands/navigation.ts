import { getFooterSocialLinks } from '@/lib/config/social';
import type { Command } from '../types/commands';

export const linksCommand: Command = {
  name: 'links',
  description: 'Key social links',
  handler: () => {
    const links = getFooterSocialLinks().map((l) => `  - ${l.name}: ${l.href}`);
    return ['Links', ...links].join('\n');
  },
  aliases: ['link', 'social', 'contacts'],
};

export const siteCommand: Command = {
  name: 'site',
  description: 'Main site sections',
  handler: () => {
    const sections = [
      { name: 'Home', path: '/' },
      { name: 'Writing', path: '/blog' },
      { name: 'Open Source', path: '/open-source' },
      { name: 'Repositories', path: '/open-source/projects' },
      { name: 'Music', path: '/spotify' },
      { name: 'About', path: '/about' },
      { name: 'Would you ship it?', path: '/blog/opentimeline/story' },
    ];
    const base = window.location.origin;
    const lines = sections.map((s) => `  - ${s.name}: ${base}${s.path}`);
    return ['Site', ...lines].join('\n');
  },
  aliases: ['nav', 'menu', 'sections', 'sitemap'],
};
