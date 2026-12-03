import { SIDE_PROJECT } from '@/assets/data/project.data';
import Reveal from '@/components/common/Reveal';

const SideProject = () => (
  <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
    <Reveal className="spotlight border-border bg-card relative grid items-center gap-8 overflow-hidden rounded-3xl border p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
      <div>
        <p className="text-primary mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
          <span className="bg-primary h-px w-8" />
          05 / side project
        </p>
        <h2 className="font-display text-4xl font-extrabold md:text-5xl">
          {SIDE_PROJECT.name}
          <span className="accent"> · {SIDE_PROJECT.tagline}</span>
        </h2>
        <p className="text-foreground/85 mt-4 text-lg leading-relaxed">
          {SIDE_PROJECT.summary}
        </p>
        <p className="mt-3 text-sm">
          <span className="font-semibold">Role: </span>
          <span className="text-muted-foreground">{SIDE_PROJECT.role}</span>
        </p>
      </div>

      {/* A small, decorative "spending" chart that grows in on reveal. */}
      <div
        aria-hidden
        className="border-border bg-background/60 flex h-40 items-end gap-2.5 rounded-2xl border p-5"
      >
        {[0.45, 0.7, 0.38, 0.85, 0.55, 0.62, 0.3].map((h, i) => (
          <div
            key={i}
            className="flex h-full flex-1 items-end overflow-hidden rounded-md"
          >
            <div
              className="bar-fill-y from-primary/70 w-full rounded-md bg-gradient-to-t to-amber-300/80"
              style={
                {
                  height: `${h * 100}%`,
                  '--bar-delay': `${i * 90}ms`,
                } as React.CSSProperties
              }
            />
          </div>
        ))}
      </div>
    </Reveal>
  </section>
);

export default SideProject;
