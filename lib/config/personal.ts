export const shareImageVersion = 6;
const displayName = 'Mate';
const intro = `I’m ${displayName}`;

export const personal = {
  displayName,
  intro,
  name: 'Mateo Nunez',
  fullName: 'Mateo Nunez',
  shortName: 'Mateo',

  title: 'Senior Software Engineer @ Whatwapp',
  alternativeTitle: 'Software Engineer & AI Engineer',
  jobTitle: 'Senior Software Engineer',
  company: 'Whatwapp',

  email: 'me@mateonunez.co',
  website: 'https://mateonunez.co',

  location: {
    origin: 'Colombia',
    current: 'Milan',
  },

  social: {
    github: 'mateonunez',
    twitter: 'mmateonunez',
    linkedin: 'mateo-nunez',
    instagram: 'mmateonunez',
    spotify: 'ltstcqtg2k6q3a17xzdbmcd8q',
    spotifyMnemonic: 'mateonunez',
  },

  amber: '#F59E0B',

  assets: {
    avatar: '/images/mate-carta.webp',
    logo: '/logo.png',
    ogImage: `/opengraph-image?v=${shareImageVersion}`,
    favicons: {
      ico: '/favicon.ico',
      apple: '/apple-touch-icon.png',
      favicon16: '/favicon-16x16.png',
      favicon32: '/favicon-32x32.png',
      svg: '/favicon.svg',
    },
    manifest: '/manifest.json',
  },

  site: {
    name: `${displayName} — AI agents, mobile games and open source`,
    shortName: displayName,
    description:
      'I’m Mate. I build AI agents and make mobile games. Explore my open source projects, read my writing and see what I’m listening to.',
    shortDescription: 'AI agents, mobile games, open source and writing.',
    keywords: [
      'mateo nunez',
      'mmateonunez',
      'software engineer',
      'open source',
      'javascript',
      'nextjs',
      'typescript',
      'react',
      'node.js',
      'ai development',
      'web development',
      'github',
      'OpenTimeline',
      'Pitwall',
      'coding agents',
      'developer',
      'mobile games',
      'ethics and technology',
    ],
  },

  projects: [
    {
      name: 'OpenTimeline',
      slug: 'opentimeline',
      art: 'opentimeline',
      text: 'A shared timeline for people and AI agents.',
    },
    {
      name: 'Pitwall',
      slug: 'pitwall',
      art: 'pitwall',
      text: 'Follow your coding agents in tmux, even from your phone via Tailscale.',
    },
    {
      name: 'Skills',
      slug: 'skills',
      art: 'skills',
      text: 'Borrow my workflows for Codex and Claude Code.',
    },
    {
      name: 'AIt',
      slug: 'ait',
      art: 'ait',
      text: 'What could a machine learn about me from my code, my notes and the songs I play?',
    },
    {
      name: 'Qwentum',
      slug: 'qwentum',
      art: 'qwentum',
      text: 'Can a model answer sooner and still get the same questions right?',
    },
    {
      name: 'Still',
      slug: 'still',
      art: 'still',
      text: 'Hide your Mac screen while a build runs.',
    },
  ] as const,

  bio: {
    full: 'Born in Colombia, based in Italy. I build AI agents, make mobile games and write.',
    short: 'I build AI agents and make mobile games.',
  },

  terminal: {
    prompt: `${displayName.toLowerCase()} >`,
    about: [
      `${intro}.`,
      'I create MIT bugs.',
      '',
      'I use the Colemak layout. The cats use Enter.',
      'https://github.com/mateonunez',
    ],
  },

  skills: {
    languages: ['JavaScript', 'TypeScript', 'Python', 'Rust', 'Go', 'C++'],
    frameworks: [
      'Next.js',
      'Nuxt.js',
      'Astro',
      'NestJS',
      'Laravel',
      'Fastify',
      'React Native',
      'Flutter',
      'LangChain',
      'LangGraph',
    ],
    cloud: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Vercel', 'Kong', 'RabbitMQ', 'MQTT', 'Nginx'],
    databases: ['PostgreSQL', 'Redis', 'MongoDB', 'Qdrant', 'Pinecone'],
    ai: ['LangChain', 'Ollama', 'RAG', 'Prompt Engineering', 'Fine-Tuning', 'LLMs'],
  },

  languagesSpoken: ['Italian', 'Spanish', 'English'],

  bookshelf: [
    {
      label: 'Lo straniero',
      author: 'Albert Camus',
      lang: 'it',
      spine: 'charcoal',
      art: 'A lone figure casts a long shadow on a beach beneath an enormous red sun.',
    },
    {
      label: 'Finzioni',
      author: 'Jorge Luis Borges',
      lang: 'it',
      spine: 'blue',
      art: 'A tiny red figure climbs a staircase in a library that loops back on itself.',
    },
    {
      label: 'L’Aleph',
      author: 'Jorge Luis Borges',
      lang: 'it',
      spine: 'sand',
      art: 'An eye holds an entire solar system in its iris.',
    },
    {
      label: 'Cien años de soledad',
      author: 'Gabriel García Márquez',
      lang: 'es',
      spine: 'black',
      art: 'Golden butterflies rise from a tangle of tropical leaves.',
    },
    {
      label: 'La società della stanchezza',
      author: 'Byung-Chul Han',
      lang: 'it',
      spine: 'jade',
      art: 'A face dissolves into a series of profiles beneath a clock.',
    },
    {
      label: 'AI Engineering',
      author: 'Chip Huyen',
      lang: 'en',
      spine: 'white',
      art: 'Three layers of a machine float apart, exposing a network of red nodes.',
    },
  ],
};

export default personal;
