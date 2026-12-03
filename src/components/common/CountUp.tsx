'use client';

import { useEffect, useRef } from 'react';

interface ICountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

const format = (n: number) => Math.round(n).toLocaleString('en-US');

/**
 * Renders the final value on the server (so it reads correctly without JS),
 * then counts up from zero the first time it scrolls into view.
 */
const CountUp: React.FC<ICountUpProps> = ({
  value,
  prefix = '',
  suffix = '',
  duration = 1600,
  className,
}) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const render = (n: number) => {
      el.textContent = `${prefix}${format(n)}${suffix}`;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          render(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        render(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      render(value);
    };
  }, [value, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {format(value)}
      {suffix}
    </span>
  );
};

export default CountUp;
