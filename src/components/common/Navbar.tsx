'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu';

import { SITE } from '@/assets/data/site.data';
import { PAGES_ROUTES } from '@/constants/page-route.constant';
import { cn } from '@/lib/utils';

import ThemeToggle from './ThemeToggle';

const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Education', href: '/#education' },
  { label: 'Stack', href: '/#stack' },
  { label: 'All projects', href: PAGES_ROUTES.PROJECTS },
  { label: 'Contact', href: '/#contact' },
];

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-border/70 bg-background/75 sticky top-0 z-40 w-full border-b backdrop-blur-xl">
      <div
        aria-hidden
        className="scroll-progress from-primary absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r via-orange-400 to-amber-300"
      />

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link
          href={PAGES_ROUTES.HOME}
          className="group font-display text-2xl font-extrabold"
          onClick={() => setOpen(false)}
          aria-label={`${SITE.name}, home`}
        >
          Waqar
          <span className="accent group-hover:text-primary transition-colors">
            {' '}
            Hussain
          </span>
          <span className="text-primary">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(link => {
            const active = link.href === pathname;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'text-muted-foreground hover:text-foreground relative rounded-full px-3.5 py-2 text-sm transition-colors',
                    active && 'text-foreground',
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'bg-primary absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300',
                      active && 'scale-x-100',
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground hidden items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Resume
            <LuArrowUpRight className="size-4" />
          </a>
          <button
            type="button"
            className="border-border inline-flex size-9 items-center justify-center rounded-full border md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            {open ? <LuX className="size-4" /> : <LuMenu className="size-4" />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          'grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <ul className="min-h-0 px-5">
          {[...LINKS, { label: 'Resume', href: SITE.resume }].map(link => (
            <li key={link.href} className="border-border/60 border-t">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
