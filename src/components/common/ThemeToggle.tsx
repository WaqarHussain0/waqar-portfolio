'use client';

import { useSyncExternalStore } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';

import { cn } from '@/lib/utils';

type Theme = 'light' | 'dark';

const subscribe = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
};

const getSnapshot = (): Theme =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light';

// The inline script in layout.tsx sets the class before paint; on the server we
// assume the brand default (dark) so the icon matches most first loads.
const getServerSnapshot = (): Theme => 'dark';

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be unavailable (private mode); the switch still works.
  }
};

interface IThemeToggleProps {
  className?: string;
}

const ThemeToggle: React.FC<IThemeToggleProps> = ({ className }) => {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = theme === 'dark';

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = isDark ? 'light' : 'dark';
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!('startViewTransition' in document) || reduceMotion) {
      applyTheme(next);
      return;
    }

    // Circular reveal from the button.
    const x = event.clientX || window.innerWidth - 40;
    const y = event.clientY || 32;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 550,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={cn(
        'border-border bg-surface text-foreground hover:border-primary/60 hover:text-primary relative inline-flex size-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-colors',
        className,
      )}
    >
      <LuSun
        className={cn(
          'absolute size-4 transition-all duration-500',
          isDark ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0',
        )}
      />
      <LuMoon
        className={cn(
          'absolute size-4 transition-all duration-500',
          isDark ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100',
        )}
      />
    </button>
  );
};

export default ThemeToggle;
