import type { Metadata } from 'next';

import Contact from '@/components/feature/home/Contact';
import ProjectsExplorer from '@/components/feature/projects/ProjectsExplorer';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Waqar Hussain: multi-tenant SaaS (Friday, Tickato), a construction ERP, a server-side AG Grid engine, real-time systems and Electron apps.',
};

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const Page = () => (
  <>
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="glow pointer-events-none absolute -top-64 -right-48 size-[760px] rounded-full"
      />
      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-12 md:pt-24">
        <p
          className="rise text-primary mb-5 flex items-center gap-3 font-mono text-xs tracking-widest uppercase"
          style={delay(0)}
        >
          <span className="bg-primary h-px w-8" />
          All projects
        </p>
        <h1
          className="rise font-display max-w-4xl text-5xl leading-[1.02] font-extrabold text-balance md:text-7xl"
          style={delay(100)}
        >
          Everything I&apos;ve{' '}
          <span className="accent">built and shipped.</span>
        </h1>
        <p
          className="rise text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed md:text-xl"
          style={delay(200)}
        >
          Click any project for my role, what I did and the stack.
        </p>
      </div>
    </section>

    <ProjectsExplorer />
    <Contact />
  </>
);

export default Page;
