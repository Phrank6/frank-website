export const SITE_METADATA = {
  name: 'Frank Liu',
  title: 'Frank Liu — Astrophysicist & Builder',
  description:
    'UCLA Astrophysics + MechE student. I study the cosmos by day and build software by night. Exploring the universe, engineering the future.',
  url: 'https://frankliu.com', // TODO: update with your actual domain
  ogImage: '/images/og.png',
  email: 'frankwowow@gmail.com',
  github: 'https://github.com/Phrank6', // TODO: update with your GitHub URL
  linkedin: 'https://linkedin.com/in/phrank6/', // TODO: update with your LinkedIn URL
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = {
  github: SITE_METADATA.github,
  linkedin: SITE_METADATA.linkedin,
  email: `mailto:${SITE_METADATA.email}`,
};

export const HERO_TAGLINE = 'Exploring the cosmos. Engineering the future.';

export const PROJECT_CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Research', value: 'research' },
  { label: 'Hardware', value: 'hardware' },
  { label: 'Software', value: 'software' },
  { label: 'Hackathon', value: 'hackathon' },
] as const;
