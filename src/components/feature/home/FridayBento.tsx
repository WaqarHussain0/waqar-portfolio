import type { IProject } from '@/assets/data/project.data';
import Chip from '@/components/common/Chip';
import CountUp from '@/components/common/CountUp';
import Expandable from '@/components/common/Expandable';
import Reveal from '@/components/common/Reveal';
import TechIcon from '@/components/common/TechIcon';
import { cn } from '@/lib/utils';

import ArchitectureDiagram from './ArchitectureDiagram';

const tile =
  'spotlight relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-8';

const TileLabel: React.FC<{ children: React.ReactNode; icons?: string[] }> = ({
  children,
  icons = [],
}) => (
  <div className="mb-4 flex items-center justify-between gap-3">
    <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
      {children}
    </p>
    {icons.length > 0 && (
      <span className="flex items-center gap-2">
        {icons.map(name => (
          <TechIcon key={name} name={name} className="size-5" />
        ))}
      </span>
    )}
  </div>
);

/** 9 developers + 2 QA, popping in one by one. */
const TeamTile = () => (
  <Reveal delay={80} className={cn(tile, 'lg:col-span-2')}>
    <TileLabel>The team</TileLabel>
    <p className="font-display text-6xl font-extrabold">
      <CountUp value={11} />
    </p>
    <p className="text-muted-foreground mt-1">engineers and QA I lead on V3</p>
    <div className="mt-6 grid grid-cols-6 gap-2.5">
      {Array.from({ length: 11 }, (_, i) => (
        <span
          key={i}
          className={cn(
            'pop aspect-square rounded-full',
            i < 9 ? 'bg-primary' : 'border-highlight border-2',
          )}
          style={{ '--pop-delay': `${300 + i * 70}ms` } as React.CSSProperties}
        />
      ))}
    </div>
    <div className="text-muted-foreground mt-4 flex gap-4 text-sm">
      <span className="flex items-center gap-1.5">
        <span className="bg-primary size-2.5 rounded-full" /> 9 developers
      </span>
      <span className="flex items-center gap-1.5">
        <span className="border-highlight size-2.5 rounded-full border-2" /> 2
        QA
      </span>
    </div>
  </Reveal>
);

/** Order sync: before/after bars sized by time taken. */
const SyncTile = () => (
  <Reveal delay={160} className={cn(tile, 'lg:col-span-2')}>
    <TileLabel>Order sync</TileLabel>
    <p className="font-display text-6xl font-extrabold">
      <CountUp value={16} />
      <span className="accent ml-2 text-3xl">min</span>
    </p>
    <p className="text-muted-foreground mt-1">
      for 22,000 orders, down from over 1 hour for 10,000
    </p>
    <div className="mt-6 space-y-3">
      {[
        {
          label: 'Before',
          time: '1 hr+',
          scale: 1,
          tone: 'bg-muted-foreground/40',
        },
        {
          label: 'After',
          time: '16 min',
          scale: 16 / 60,
          tone: 'bg-gradient-to-r from-primary to-amber-400',
        },
      ].map((row, i) => (
        <div key={row.label} className="flex items-center gap-3 text-sm">
          <span className="text-muted-foreground w-12">{row.label}</span>
          <span className="bg-muted h-2.5 flex-1 overflow-hidden rounded-full">
            <span
              className={`bar-fill block h-full rounded-full ${row.tone}`}
              style={
                {
                  '--bar': row.scale,
                  '--bar-delay': `${300 + i * 350}ms`,
                } as React.CSSProperties
              }
            />
          </span>
          <span className="w-12 text-right font-mono text-xs">{row.time}</span>
        </div>
      ))}
    </div>
  </Reveal>
);

/** LLM fallback: a request hops OpenAI → Gemini → Grok. */
const LlmTile = () => (
  <Reveal delay={80} className={cn(tile, 'lg:col-span-3')}>
    <TileLabel icons={['OpenAI', 'Gemini']}>AI module</TileLabel>
    <h4 className="font-display text-2xl font-extrabold md:text-3xl">
      If one model fails, <span className="accent">the next one answers.</span>
    </h4>
    <div className="relative my-8 flex items-center justify-between">
      <span className="bg-line absolute inset-x-8 top-1/2 h-px" />
      <span className="absolute inset-x-8 top-1/2 h-0">
        <span className="travel bg-primary shadow-primary/60 absolute -top-1 size-2 -translate-x-1/2 rounded-full shadow-[0_0_12px_3px]" />
      </span>
      {['OpenAI', 'Gemini', 'Grok'].map(name => (
        <span
          key={name}
          className="border-border bg-card relative z-10 flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-sm"
        >
          <TechIcon name={name} fallback className="size-4" />
          {name}
        </span>
      ))}
    </div>
    <p className="text-muted-foreground">
      Retries and timeouts on every provider. It also reads menus supplied as
      images, PDFs or websites.
    </p>
  </Reveal>
);

/** Electron POS: UI and database/sync work on separate threads. */
const ThreadsTile = () => (
  <Reveal delay={160} className={cn(tile, 'lg:col-span-3')}>
    <TileLabel icons={['Electron', 'React']}>Electron POS</TileLabel>
    <h4 className="font-display text-2xl font-extrabold md:text-3xl">
      Two threads, <span className="accent">no more freezes.</span>
    </h4>
    <div className="my-8 space-y-3">
      {[
        { name: 'UI + backend', delays: ['0s', '2s'] },
        { name: 'database + sync', delays: ['1s', '3s'] },
      ].map((lane, i) => (
        <div key={lane.name} className="flex items-center gap-3">
          <span className="text-muted-foreground w-32 shrink-0 font-mono text-xs">
            thread {i + 1} · {lane.name}
          </span>
          <span className="bg-muted relative h-8 flex-1 overflow-hidden rounded-lg">
            {lane.delays.map(d => (
              <span
                key={d}
                className={cn(
                  'lane-block absolute inset-y-1.5 left-0 w-1/5 rounded-md',
                  i === 0 ? 'bg-primary/80' : 'bg-highlight/70',
                )}
                style={{ '--lane-delay': d } as React.CSSProperties}
              />
            ))}
          </span>
        </div>
      ))}
    </div>
    <p className="text-muted-foreground">
      Database and sync work moved off the UI thread, which ended the &ldquo;app
      not responding&rdquo; freezes.
    </p>
  </Reveal>
);

const FridayBento: React.FC<{ project: IProject }> = ({ project }) => (
  <div className="grid gap-4 lg:grid-cols-6">
    <Reveal className={cn(tile, 'lg:col-span-4 lg:row-span-2')}>
      <div
        aria-hidden
        className="glow pointer-events-none absolute -top-40 -right-40 size-[480px] rounded-full"
      />
      <div className="relative flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase">
            Case study
          </span>
          <span className="text-muted-foreground font-mono text-xs">
            ~/{project.slug}
          </span>
        </div>

        <h3 className="font-display mt-6 text-6xl font-extrabold md:text-8xl">
          {project.name}
        </h3>
        <p className="accent mt-2 text-xl font-semibold md:text-2xl">
          {project.tagline}
        </p>

        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          {project.summary}
        </p>
        <p className="mt-4 max-w-xl leading-relaxed">
          <span className="font-semibold">Role: </span>
          <span className="text-muted-foreground">{project.role}</span>
        </p>
        {project.status && (
          <p className="mt-2 max-w-xl leading-relaxed">
            <span className="font-semibold">Status: </span>
            <span className="text-muted-foreground">{project.status}</span>
          </p>
        )}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Friday stack">
          {project.stack.map(tech => (
            <li
              key={tech}
              title={tech}
              className="border-border bg-background/50 hover:border-primary/50 flex size-11 items-center justify-center rounded-xl border transition-all hover:-translate-y-0.5"
            >
              <TechIcon name={tech} fallback className="size-5" />
              <span className="sr-only">{tech}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 max-w-md">
          <ArchitectureDiagram idPrefix="case" />
        </div>

        <Expandable
          label="Read the full case study"
          openLabel="Hide the case study"
          className="mt-auto pt-8"
        >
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
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map(tech => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </div>
        </Expandable>
      </div>
    </Reveal>

    <TeamTile />
    <SyncTile />
    <LlmTile />
    <ThreadsTile />
  </div>
);

export default FridayBento;
