import { cn } from '@/lib/utils';

import Reveal from './Reveal';

interface ISectionHeadingProps {
  /** Monospace label above the title, e.g. "01 / work". */
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

const SectionHeading: React.FC<ISectionHeadingProps> = ({
  label,
  title,
  intro,
  className,
  action,
}) => (
  <Reveal
    className={cn(
      'mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between',
      className,
    )}
  >
    <div className="max-w-3xl">
      <p className="text-primary mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
        <span className="bg-primary h-px w-8" />
        {label}
      </p>
      <h2 className="font-display text-4xl leading-[1.05] font-extrabold text-balance md:text-6xl">
        {title}
      </h2>
      {intro && (
        <p className="text-muted-foreground mt-5 max-w-2xl text-lg leading-relaxed">
          {intro}
        </p>
      )}
    </div>
    {action}
  </Reveal>
);

export default SectionHeading;
