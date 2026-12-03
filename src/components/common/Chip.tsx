import { cn } from '@/lib/utils';

import TechIcon from './TechIcon';

interface IChipProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * Stack "pill", styled like the chips on the LinkedIn banner. When the label
 * is a known technology, its logo is shown in front of it.
 */
const Chip: React.FC<IChipProps> = ({ children, className, size = 'sm' }) => (
  <span
    className={cn(
      'border-foreground/15 bg-foreground/[0.04] text-foreground/90 hover:border-primary/50 hover:text-foreground inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap transition-colors',
      size === 'sm' ? 'px-3 py-1 text-[13px]' : 'px-4 py-1.5 text-[15px]',
      className,
    )}
  >
    {typeof children === 'string' && (
      <TechIcon
        name={children}
        className={size === 'sm' ? 'size-3.5' : 'size-4'}
      />
    )}
    {children}
  </span>
);

export default Chip;
