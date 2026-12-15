import type { PortfolioSection, ProjectDestination } from '@/types/journey';

export const portfolioSections: readonly PortfolioSection[] = [
  { id: 'home', anchorId: 'home', navigationLabel: 'Home' },
  { id: 'about', anchorId: 'about', navigationLabel: 'About' },
  { id: 'work', anchorId: 'my-work', navigationLabel: 'My Work' },
  { id: 'contact', anchorId: 'contact-me', navigationLabel: 'Contact' },
];

export const projectDestinations: readonly ProjectDestination[] = [
  {
    id: 'playsync',
    name: 'PlaySync',
    category: 'Venue & Court Management',
    focus: 'Full-Stack & UI',
    description:
      'Built to bring scattered venue operations into one place, PlaySync helps sports vendors manage court bookings, time slots, availability, expenses, and finances across mobile and web.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    illustration: '/illustrations/playsync.svg',
    illustrationAlt:
      'Illustrated sports venue with two courts, a pavilion, booking slots, and a venue manager.',
    illustrationWidth: 340,
    illustrationHeight: 200,
  },
  {
    id: 'taskora',
    name: 'Taskora',
    category: 'Intelligent Personal Productivity',
    focus: 'Productivity & AI',
    description:
      'Built to help people understand their productivity, not just track tasks. When deadlines are missed, its chatbot gathers end-of-day reflections and turns them into personalized insights about working habits.',
    stack: ['TypeScript', 'Next.js', 'NLP'],
    illustration: '/illustrations/taskora.svg',
    illustrationAlt:
      'Three-stage productivity flow showing tasks, a reflection prompt, and habit insights.',
    illustrationWidth: 380,
    illustrationHeight: 195,
  },
  {
    id: 'fantastic-adventure-nepal',
    name: 'Fantastic Adventure Nepal',
    category: 'Travel & Route Exploration',
    focus: 'Frontend & Design',
    description:
      'A travel website built to showcase destinations, explore tour packages, and make trip planning easier.',
    stack: ['React', 'Tailwind CSS'],
    illustration: '/illustrations/fantastic-adventure-nepal.svg',
    illustrationAlt:
      'Illustrated Himalayan trail map with layered ridges, route markers, and a trekker.',
    illustrationWidth: 360,
    illustrationHeight: 210,
  },
];
