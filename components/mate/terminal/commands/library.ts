import personal from '@/lib/config/personal';
import { matches } from '../command-registry';
import type { Command, CommandLink } from '../types/commands';
import { read } from '../utils/read';
import { projects } from './navigation';

type Article = { slug: string; title: string; lang: string; minutes: number; tags: string[] };

const books = personal.bookshelf.map(({ label, author, spine, lang }) => ({
  name: label,
  description: author,
  href: `/about#book-${spine}`,
  lang,
}));

function filter(items: CommandLink[], query: string) {
  return items.filter((item) => matches(`${item.name} ${item.description}`, query));
}

async function writing(signal: AbortSignal, query: string) {
  const articles = await read<Article[]>('/api/articles', signal);
  const language = query.match(/^(en|it)(?:\s|$)/i)?.[1].toLowerCase();
  const text = language ? query.slice(2).trim() : query;
  return articles
    .filter(
      (article) =>
        (!language || article.lang === language) && matches([article.title, ...article.tags].join(' '), text),
    )
    .map(({ title, slug, lang, minutes }) => ({
      name: title,
      href: `/blog/${slug}`,
      lang,
      description: `${lang.toUpperCase()} · ${minutes} min read`,
    }));
}

export const booksCommand: Command = {
  name: 'books',
  description: 'Browse my shelf by title or author',
  aliases: ['bookshelf', 'shelf'],
  queryExamples: [
    { name: 'books Borges', description: 'Find books by author' },
    { name: 'books Marquez', description: 'Accents are optional' },
  ],
  handler: (_, query) => {
    const links = filter(books, query);
    return links.length ? { links } : 'No books found. Try books to see the whole shelf.';
  },
};

export const writingCommand: Command = {
  name: 'writing',
  description: 'Read posts in English and Italian',
  aliases: ['blog', 'posts', 'articles'],
  queryExamples: [
    { name: 'writing it', description: 'Posts in Italian' },
    { name: 'writing en', description: 'Posts in English' },
    { name: 'writing node', description: 'Posts about Node.js' },
  ],
  handler: async (signal, query) => {
    const links = await writing(signal, query);
    return links.length ? { links } : 'No posts found. Try writing it or writing en.';
  },
};

const searchExamples = [
  { name: 'search OpenTimeline', description: 'A project and the post behind it' },
  { name: 'search Borges', description: 'Books on my shelf' },
  { name: 'search node', description: 'Posts on testing in Node.js' },
];

export const searchCommand: Command = {
  name: 'search',
  description: 'Find projects, posts and books',
  aliases: ['find'],
  queryExamples: searchExamples,
  handler: async (signal, query) => {
    if (!query) return { commands: searchExamples };
    const local = filter([...projects, ...books], query);
    let posts: CommandLink[];
    try {
      posts = await writing(signal, query);
    } catch (error) {
      if (signal.aborted || !local.length) throw error;
      return { links: local, hint: 'Couldn’t load posts. Showing projects and books only.' };
    }
    const links = [...local, ...posts];
    return links.length ? { links } : 'Nothing matched. Try a project name, topic or author.';
  },
};
