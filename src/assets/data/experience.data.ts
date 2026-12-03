import type { StaticImageData } from 'next/image';

import exdLogo from '../../../public/exd.png';
import lguLogo from '../../../public/lgu.png';
import piecyferLogo from '../../../public/piecyfer.png';
import techverxLogo from '../../../public/techverx.jpg';

export interface IRole {
  title: string;
  period: string;
  current?: boolean;
  /** Extra context under the title, e.g. a functional role. */
  note?: string;
  /** One line shown before the role is expanded. */
  summary: string;
  bullets: string[];
}

export interface ICompany {
  company: string;
  location: string;
  logo: StaticImageData;
  website: string;
  roles: IRole[];
}

export const ExperienceData: ICompany[] = [
  {
    company: 'Techverx',
    location: 'Lahore, Pakistan',
    logo: techverxLogo,
    website: 'https://www.techverx.com/',
    roles: [
      {
        title: 'Software Engineer',
        summary:
          'Leading Friday V3: an 11-person team, faster order sync and a more stable POS.',
        period: 'Jan 2026 – Present',
        current: true,
        note: 'Functional role since Sep 2026: Technical Lead & Product Manager, Friday',
        bullets: [
          'Lead an 11-person engineering and QA team (9 developers, 2 QA) on Friday V3 and report progress to senior management.',
          'Sped up POS-to-back-office order sync to 22,000 orders in 16 minutes, from over 1 hour for 10,000.',
          'Fixed Electron POS freezes, added multi-provider LLM fallback, and extended Grafana monitoring.',
          'Jan – Aug 2026: Full-Stack Engineer on Friday and Tickato (5-engineer teams). Shipped Tickato to 2 production tenants.',
        ],
      },
      {
        title: 'Associate Software Engineer',
        summary:
          'Built a server-side AG Grid engine and shipped Vanir Volcano as sole developer.',
        period: 'May 2025 – Dec 2025',
        bullets: [
          'Built a server-side AG Grid engine instead of buying an Enterprise license.',
          'Sole developer on the Vanir Volcano construction platform, including client communication, demos and QA guidelines.',
          'Delivered Nutricare, a client management system for 100+ nutritionists.',
        ],
      },
    ],
  },
  {
    company: 'PieCyfer',
    location: 'Lahore, Pakistan',
    logo: piecyferLogo,
    website: 'https://www.piecyfer.com/',
    roles: [
      {
        title: 'Associate MERN Stack Developer',
        summary:
          "Offered the role after the internship. Built Racepark's real-time backend.",
        period: 'Jun 2024 – May 2025',
        bullets: [
          'Offered the Associate role after the internship, based on performance and live-project work.',
          'Built the real-time backend for Racepark on WebSockets and MongoDB.',
          'Architected CSV Management, a GraphQL data transformation and visualization platform.',
          'Also: Rise (Next.js/NestJS) and maintenance of the MMA Healthcare scheduling app.',
        ],
      },
      {
        title: 'MERN Stack Developer Intern',
        summary:
          'Top 3 of 5 interns, and the first in the batch placed on a live project.',
        period: 'Mar 2024 – May 2024',
        bullets: [
          'Ranked top 3 of 5 interns and was the first in the batch placed on a live project.',
          'Built a blog platform with JWT auth, RBAC and Swagger docs, tested with Jest and Supertest.',
        ],
      },
    ],
  },
];

export interface IEducation {
  kind: 'Degree' | 'Certification';
  title: string;
  org: string;
  period: string;
  logo: StaticImageData;
  detail?: string;
}

export const EducationData: IEducation[] = [
  {
    kind: 'Degree',
    title: 'BS in Software Engineering',
    org: 'Lahore Garrison University',
    period: '2018 – 2022',
    logo: lguLogo,
    detail: 'CGPA 3.35 / 4.0',
  },
  {
    kind: 'Certification',
    title: 'MERN Stack Developer Certification',
    org: 'Excellence Delivered (ExD) Pvt Ltd',
    period: 'Mar – May 2023',
    logo: exdLogo,
  },
];
