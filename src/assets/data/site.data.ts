export const SITE = {
  name: 'Waqar Hussain',
  url: 'https://waqar-portfolio-azure.vercel.app',
  location: 'Lahore, Pakistan',
  email: 'waqar.mernstackdev@gmail.com',
  whatsapp: '923174945496',
  linkedin: 'https://www.linkedin.com/in/waqar-hussain-9b49101b3',
  github: 'https://github.com/WaqarHussain0',
  resume: '/resume.pdf',
  eyebrow: 'Technical Lead · Full-Stack Engineer',
  tagline: 'Building multi-tenant SaaS that stays fast at scale.',
  oneLiner:
    'I make SaaS platforms faster and more stable, and I lead the teams that build them.',
  title: 'Software Engineer at Techverx',
  currentFocus:
    'Technical Lead & Product Manager on Friday, a multi-tenant SaaS platform for food and retail chains.',
};

// Core stack, in the order used on LinkedIn and the banner.
export const CORE_STACK = [
  'Next.js',
  'NestJS',
  'PostgreSQL',
  'Node.js',
  'React',
  'TypeScript',
];

export interface IStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export const STATS: IStat[] = [
  {
    value: 3,
    suffix: '+',
    label: 'years in production',
    detail: 'Building SaaS products with React, Next.js, Node.js and NestJS',
  },
  {
    value: 11,
    label: 'person team led',
    detail: '9 developers and 2 QA on Friday V3',
  },
  {
    value: 22000,
    label: 'orders synced in 16 min',
    detail: 'Down from over 1 hour for 10,000 orders',
  },
  {
    value: 3,
    label: 'junior engineers mentored',
    detail: 'From internship to owning modules end to end',
  },
];
