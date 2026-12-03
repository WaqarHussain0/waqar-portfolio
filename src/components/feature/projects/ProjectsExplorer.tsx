'use client';

import { useState } from 'react';

import ProjectsData from '@/assets/data/project.data';
import { cn } from '@/lib/utils';

import ProjectRow from './ProjectRow';

const FILTERS = [
  'All',
  'Next.js',
  'NestJS',
  'PostgreSQL',
  'React',
  'Electron',
  'Node.js',
];

const ProjectsExplorer = () => {
  const [filter, setFilter] = useState('All');

  const projects =
    filter === 'All'
      ? ProjectsData
      : ProjectsData.filter(p => p.stack.includes(filter));

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div
        role="toolbar"
        aria-label="Filter projects by technology"
        className="mb-6 flex flex-wrap gap-2"
      >
        {FILTERS.map(item => {
          const active = item === filter;
          const count =
            item === 'All'
              ? ProjectsData.length
              : ProjectsData.filter(p => p.stack.includes(item)).length;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground',
              )}
            >
              {item}
              <sup className="ml-1 font-mono text-[10px] opacity-70">
                {count}
              </sup>
            </button>
          );
        })}
      </div>

      {/* Keyed on the filter so the rows replay their entrance on change. */}
      <ol key={filter} className="border-border border-t">
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className="rise"
            style={{ '--d': `${Math.min(i, 8) * 60}ms` } as React.CSSProperties}
          >
            <ProjectRow
              project={project}
              index={ProjectsData.indexOf(project) + 1}
            />
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ProjectsExplorer;
