import personal from '@/lib/config/personal';
import { getFooterSocialLinks } from '@/lib/config/social';
import { matches } from '../command-registry';
import type { Command } from '../types/commands';

export const linksCommand: Command = {
  name: 'links',
  description: 'Find me online',
  handler: () => ({ links: getFooterSocialLinks() }),
  aliases: ['link', 'social', 'contacts'],
};

export const siteCommand: Command = {
  name: 'site',
  description: 'Explore the site',
  handler: () => ({
    links: [
      { name: 'Home', href: '/' },
      { name: 'Writing', href: '/blog' },
      { name: 'Open source', href: '/open-source' },
      { name: 'Repositories', href: '/open-source/projects' },
      { name: 'Music', href: '/spotify' },
      { name: 'About', href: '/about' },
      { name: 'Would you ship it?', href: '/blog/opentimeline/story' },
    ],
  }),
  aliases: ['nav', 'menu', 'sections', 'sitemap'],
};

export const projects = personal.projects.map(({ name, slug, text }) => ({
  name,
  href: `https://github.com/${personal.social.github}/${slug}`,
  description: text,
}));

export const projectsCommand: Command = {
  name: 'projects',
  description: 'Browse my open source projects',
  aliases: ['oss', 'work'],
  queryExamples: [
    { name: 'projects pitwall', description: 'Find a project by name' },
    { name: 'projects tmux', description: 'Find a project by topic' },
  ],
  handler: (_, query) => {
    const links = projects.filter((item) => matches(`${item.name} ${item.description}`, query));
    return links.length ? { links } : 'No matching projects. Try projects to see them all.';
  },
};
