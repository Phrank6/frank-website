export type ProjectCategory = 'research' | 'hardware' | 'software' | 'hackathon';

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  links: {
    github?: string;
    demo?: string;
    paper?: string;
    writeup?: string;
  };
  category: ProjectCategory;
  featured: boolean;
  image?: string;
  emoji: string;
}

export const projects: Project[] = [
  {
    id: 'probservatory',
    title: 'Probservatory',
    description:
      'Founded and directed an astronomy club at PRISMS, growing it to 40+ members. Organized weekly observation sessions, invited guest speakers, and ran astrophotography workshops — building a real community around space science.',
    tech: ['Leadership', 'Event Organizing', 'Outreach', 'Community Building', 'Astronomy'],
    links: {},
    category: 'research',
    featured: true,
    emoji: '🔭',
  },
  {
    id: 'radio-telescope',
    title: 'Radio Telescope Build',
    description:
      'Designed and constructed a fully functioning radio telescope from scratch during high school. Combined hardware engineering with astrophysics — from antenna design to signal processing and data analysis.',
    tech: ['Hardware Engineering', 'Signal Processing', 'Antenna Design', 'Electronics', 'Python'],
    links: {},
    category: 'hardware',
    featured: true,
    emoji: '📡',
  },
  {
    id: 'mars-propulsion',
    title: 'Mars Propulsion Study',
    description:
      'Conducted a rigorous thermodynamic analysis comparing three Earth-to-Mars propulsion architectures using NASA Chemical Equilibrium with Applications (CEA) simulations. Visualized results in Python and compiled findings in a formal academic poster.',
    tech: ['NASA CEA', 'Python', 'matplotlib', 'LaTeX', 'Thermodynamics', 'Propulsion'],
    links: {
      github: '#', // TODO: replace with actual GitHub link
    },
    category: 'research',
    featured: true,
    emoji: '🚀',
  },
  {
    id: 'hackathon',
    title: 'Hackathon Projects',
    description:
      'Shipped multiple full-stack applications at LA Hack and other competitions under 24-hour time constraints. Rapid ideation, scoped MVPs, and live demos — learning to build under pressure and embrace creative constraints.',
    tech: ['Next.js', 'Tailwind CSS', 'Supabase', 'TypeScript', 'REST APIs', 'Vercel'],
    links: {
      github: '#', // TODO: replace with actual GitHub link
      demo: '#',   // TODO: replace with actual demo link
    },
    category: 'hackathon',
    featured: false,
    emoji: '⚡',
  },
  {
    id: 'fullstack-apps',
    title: 'Full-Stack Apps',
    description:
      'A growing collection of personal projects built while mastering the modern full-stack React ecosystem. From real-time features with Supabase to server-side rendering with Next.js — learning by shipping.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'TypeScript', 'PostgreSQL'],
    links: {
      github: '#', // TODO: replace with actual GitHub link
      demo: '#',   // TODO: replace with actual demo link
    },
    category: 'software',
    featured: false,
    emoji: '🛠️',
  },
];
