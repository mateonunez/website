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
    display: 'Colombian in Milan',
  },

  social: {
    github: 'mateonunez',
    twitter: 'mmateonunez',
    linkedin: 'mateo-nunez',
    instagram: 'mmateonunez',
    spotify: 'ltstcqtg2k6q3a17xzdbmcd8q',
    spotifyMnemonic: 'mateonunez',
  },

  assets: {
    avatar: '/images/profile.jpeg',
    logo: '/logo.png',
    ogImage: '/card.png',
    favicons: {
      ico: '/favicon.ico',
      apple: '/apple-touch-icon.png',
      favicon16: '/favicon-16x16.png',
      favicon32: '/favicon-32x32.png',
      favicon192: '/favicon-192x192.png',
    },
    manifest: '/manifest.json',
  },

  site: {
    name: 'Mateo Nunez — Software Engineer & AI Engineer',
    shortName: 'Mateo Nunez',
    description:
      'Colombian engineer in Milan. I design and ship web & AI systems (TypeScript/Next.js). Currently building AIt, a digital alter ego from my own data. This site is a lab: projects, notes, an interactive terminal, and whatever survives scrutiny.',
    shortDescription: 'Engineer in Milan. I build web & AI systems; shipping AIt, my digital alter ego.',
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
      'whatwapp',
      'colombia',
      'milan',
      'developer',
      'AIt',
      'digital alter ego',
      'ethics and technology',
    ],
  },

  projects: [
    {
      name: 'OpenTimeline',
      art: 'center',
      text: 'Keep agent updates, test results and follow-ups together in a shared timeline.',
    },
    {
      name: 'Pitwall',
      art: 'top',
      text: 'See which coding agent needs you and jump to its tmux pane with a keystroke.',
    },
    {
      name: 'AIt',
      art: 'bottom',
      text: 'What could a machine learn about me from my code, my notes and the songs I play?',
    },
  ],

  bio: {
    full: 'Senior Software Engineer @ Whatwapp. ~11 years shipping. I build systems that behave, contribute to OSS, and I’m currently engineering AIt, a personal, data-driven alter ego. Coffee and good music, always; fluff, never.',
    short: 'I build open-source tools for coding agents. I show you what I check before I trust the result.',
  },

  terminal: {
    prompt: 'mateo >',
    about: [
      "Hey, I'm Mateo.",
      '',
      '🇨🇴 Colombia → Milan',
      '💼 Senior Software Engineer @ Whatwapp',
      '💻 Web & AI systems (TypeScript/Next.js)',
      '🤖 Building OpenTimeline, Pitwall and AIt',
      '🎵 Code needs a soundtrack',
      '📂 Projects and experiments live here. Explore.',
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

  currentWork: [
    'Building AIt (personal AI alter ego)',
    'Rebuilding this site',
    'Keeping critical legacy alive',
    'Caffeine budget: unsustainable',
  ],

  profileBadges: [
    { label: 'Developer', icon: 'Code', description: 'Full-stack when it serves the problem' },
    { label: 'OSS (Open Source Soul)', icon: 'Github', description: 'Open source by default. Coffee helps.' },
    { label: 'AI Engineer', icon: 'Brain', description: 'Applied AI, zero mysticism' },
    { label: 'Music Lover', icon: 'Music', description: 'Code has a soundtrack' },
  ],

  bookshelf: [
    { label: 'AI Engineering', description: 'A pragmatic playbook for production LLMs', author: 'Chip Huyen' },
    { label: 'Siddhartha', description: 'A clean cut toward stillness', author: 'Hermann Hesse' },
    {
      label: 'Ficciones',
      description: 'A labyrinth of infinite possibilities, a mirror of the mind',
      author: 'Jorge Luis Borges',
    },
    { label: 'Infocracy', description: 'Information power and soft control, tightly argued', author: 'Byung-Chul Han' },
  ],
};

export default personal;
