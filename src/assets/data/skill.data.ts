export interface ISkillGroup {
  title: string;
  /** Monospace label, styled like a code identifier. */
  key: string;
  skills: string[];
}

const SkillsData: ISkillGroup[] = [
  {
    title: 'Frontend',
    key: 'frontend',
    skills: [
      'Next.js',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'Tailwind CSS',
      'shadcn/ui',
      'Electron',
      'AG Grid',
    ],
  },
  {
    title: 'Backend & APIs',
    key: 'backend',
    skills: [
      'NestJS',
      'Node.js',
      'Express',
      'REST',
      'GraphQL',
      'WebSockets',
      'RabbitMQ',
      'Redis',
      'TypeORM',
      'Swagger / OpenAPI',
    ],
  },
  {
    title: 'Data',
    key: 'data',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Database design',
      'Indexing',
      'Query optimization',
    ],
  },
  {
    title: 'Architecture',
    key: 'architecture',
    skills: [
      'Multi-tenant SaaS',
      'Tenant isolation',
      'Real-time systems',
      'Queue-based processing',
      'Fallback, retries, timeouts',
      'Performance',
    ],
  },
  {
    title: 'AI, infra & observability',
    key: 'infra',
    skills: [
      'OpenAI',
      'Gemini',
      'Grok',
      'Docker',
      'Grafana',
      'Azure',
      'Scripted VM deployments',
    ],
  },
  {
    title: 'Auth, testing & leadership',
    key: 'practice',
    skills: [
      'JWT',
      'OAuth',
      'NextAuth',
      'RBAC',
      'Jest',
      'Supertest',
      'Code review',
      'Mentoring',
      'Work breakdown',
    ],
  },
];

export default SkillsData;
