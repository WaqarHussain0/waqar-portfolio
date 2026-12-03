'use client';

import { useId, useState } from 'react';
import { LuPlus } from 'react-icons/lu';

import type { IProject } from '@/assets/data/project.data';
import Chip from '@/components/common/Chip';
import TechIcon, { hasTechIcon } from '@/components/common/TechIcon';
import { cn } from '@/lib/utils';

interface IProjectRowProps {
  project: IProject;
  index: number;
}

/**
 * One line of the project index: number, name and a single key result.
 * Clicking opens the full write-up (summary → Role → bullets → Stack).
 */
const ProjectRow: React.FC<IProjectRowProps> = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="group/row border-border relative border-b">
      <span
        aria-hidden
        className={cn(
          'bg-primary absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-hover/row:scale-x-100',
          open && 'scale-x-100',
        )}
      />

      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(v => !v)}
        className="grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-7 text-left md:grid-cols-[4.5rem_1fr_auto] md:gap-6 md:py-9"
      >
        <span
          className={cn(
            'text-muted-foreground group-hover/row:text-primary pt-1 font-mono text-sm transition-colors md:pt-3',
            open && 'text-primary',
          )}
        >
          {String(index).padStart(2, '0')}
        </span>

        <span className="min-w-0">
          <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-display text-3xl font-extrabold transition-transform duration-300 group-hover/row:translate-x-1.5 md:text-5xl">
              {project.name}
            </span>
            <span className="accent text-base font-semibold md:text-lg">
              {project.tagline}
            </span>
          </span>
          <span className="text-muted-foreground mt-2.5 block max-w-2xl text-base leading-relaxed md:text-lg">
            {project.highlight}
          </span>
        </span>

        <span className="flex items-center gap-3 pt-1 md:pt-3">
          <span aria-hidden className="hidden items-center -space-x-2 md:flex">
            {project.stack
              .filter(hasTechIcon)
              .slice(0, 4)
              .map((tech, i) => (
                <span
                  key={tech}
                  className="border-border bg-card flex size-9 items-center justify-center rounded-full border transition-transform duration-300 group-hover/row:translate-x-[calc(var(--i)*4px)]"
                  style={{ '--i': i, zIndex: 4 - i } as React.CSSProperties}
                >
                  <TechIcon name={tech} className="size-4" />
                </span>
              ))}
          </span>
          {project.badge && (
            <span className="bg-accent text-accent-foreground hidden rounded-full px-3 py-1 text-xs font-semibold lg:inline">
              {project.badge}
            </span>
          )}
          <span
            className={cn(
              'border-border group-hover/row:border-primary group-hover/row:bg-primary group-hover/row:text-primary-foreground flex size-10 items-center justify-center rounded-full border transition-all duration-300',
              open && 'border-primary bg-primary text-primary-foreground',
            )}
          >
            <LuPlus
              className={cn(
                'size-4 transition-transform duration-300',
                open && 'rotate-45',
              )}
            />
          </span>
        </span>
      </button>

      <div id={id} className="collapse-grid" data-open={open}>
        <div>
          <div className="grid gap-8 pb-10 md:ml-[6rem] md:grid-cols-2 md:gap-12">
            <div className="space-y-4">
              <p className="text-lg leading-relaxed">{project.summary}</p>
              <p className="leading-relaxed">
                <span className="font-semibold">Role: </span>
                <span className="text-muted-foreground">{project.role}</span>
              </p>
              {project.status && (
                <p className="leading-relaxed">
                  <span className="font-semibold">Status: </span>
                  <span className="text-muted-foreground">
                    {project.status}
                  </span>
                </p>
              )}
            </div>

            <div>
              <ul className="text-muted-foreground space-y-2.5 leading-relaxed">
                {project.bullets.map(item => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="text-primary">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-1.5">
                <span className="text-muted-foreground mr-2 text-xs font-semibold tracking-wider uppercase">
                  Stack
                </span>
                {project.stack.map(tech => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectRow;
