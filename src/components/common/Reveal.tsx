'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

interface IRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in ms, for staggering items in a list. */
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'article';
  id?: string;
}

/**
 * Fades and lifts its children into view the first time they scroll on
 * screen. Sets data-visible on the element, so nested CSS (like the sync bars)
 * can key off it too.
 */
const Reveal: React.FC<IRevealProps> = ({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
  id,
}) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset.visible = 'true';
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      id={id}
      ref={ref as React.Ref<never>}
      className={cn('reveal', className)}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
