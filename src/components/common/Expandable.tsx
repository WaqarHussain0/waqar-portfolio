'use client';

import { useId, useState } from 'react';
import { LuPlus } from 'react-icons/lu';

import { cn } from '@/lib/utils';

interface IExpandableProps {
  label: string;
  openLabel?: string;
  children: React.ReactNode;
  className?: string;
}

/** A small "show more" toggle that animates its content open. */
const Expandable: React.FC<IExpandableProps> = ({
  label,
  openLabel = 'Show less',
  children,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(v => !v)}
        className="group text-primary inline-flex cursor-pointer items-center gap-2 text-sm font-semibold"
      >
        <span className="border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground flex size-6 items-center justify-center rounded-full border transition-colors">
          <LuPlus
            className={cn(
              'size-3.5 transition-transform duration-300',
              open && 'rotate-45',
            )}
          />
        </span>
        {open ? openLabel : label}
      </button>
      <div id={id} className="collapse-grid" data-open={open}>
        <div>
          <div className="pt-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Expandable;
