export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  impact: string;
  tags: string[];
  emoji: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 'probservatory',
    role: 'Founder & Director',
    organization: 'Probservatory Astronomy Club',
    period: '2022 – 2024',
    impact:
      'Built an astronomy club from zero. Organized star-gazing events, secured equipment, brought in speakers, and grew membership to 40+ students who genuinely cared about space science.',
    tags: ['Founding', 'Community', 'Event Planning', 'Leadership'],
    emoji: '🔭',
  },
  {
    id: 'gaming-tournament',
    role: 'Lead Organizer',
    organization: 'UCLA Gaming Tournament',
    period: '2024 – Present',
    impact:
      'Planned and executed large-scale gaming competitions at UCLA from the ground up — coordinating 100+ participants, managing brackets, handling logistics, and making sure the event actually ran smoothly.',
    tags: ['Event Management', 'Logistics', 'Scale', 'UCLA'],
    emoji: '🎮',
  },
  {
    id: 'technical-director',
    role: 'Technical Director',
    organization: 'Student Tech Organization',
    period: '2024 – Present',
    impact:
      'Driving technical strategy and architecture decisions, mentoring fellow engineers, and shipping production-ready projects that serve real users. Ownership from design through deployment.',
    tags: ['Technical Leadership', 'Mentorship', 'Architecture', 'Engineering'],
    emoji: '⚙️',
  },
];
