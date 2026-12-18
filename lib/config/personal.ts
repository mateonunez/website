export const personal = {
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
    avatar: '/images/profile.jpeg',
    logo: '/logo.png',
    ogImage: '/opengraph-image',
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
    name: 'Mateo Nunez — Software, writing and music',
    shortName: 'Mateo Nunez',
    description:
      'I build open-source tools for people who work with coding agents. Try a code review, explore OpenTimeline and Pitwall, or read my notes in English and Italian.',
    shortDescription: 'Open-source tools and field notes for people who review the work of coding agents.',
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
      'AIt',
      'digital alter ego',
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
      text: 'I run a few agents in tmux. Pitwall tells me which one is waiting for me.',
    },
    {
      name: 'Skills',
      slug: 'skills',
      art: 'skills',
      text: '“Show me what changed. Which revision did you test?” I turned those questions into skills for coding agents.',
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
      text: 'I wanted to step away from my Mac while a build ran. So I made a curtain for the screen.',
    },
  ] as const,

  bio: {
    full: 'I’m Mateo, a software engineer. I build OpenTimeline and Pitwall, write in English and Italian, and make open-source tools for people who work with coding agents.',
    short: 'I build tools for the moment a coding agent says “done.”',
  },

  terminal: {
    prompt: 'mateo >',
    about: [
      "Hey, I'm Mateo.",
      'I create MIT bugs.',
      '',
      'I build OpenTimeline and Pitwall. I write about what I check before I ship.',
      'I type on Colemak, usually with music on. Try “music” or “site”.',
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
