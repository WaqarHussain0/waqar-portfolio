import Image from 'next/image';
import Link from 'next/link';
import { LuArrowDown, LuArrowUpRight } from 'react-icons/lu';

import { CORE_STACK, SITE } from '@/assets/data/site.data';
import TechIcon from '@/components/common/TechIcon';

import ArchitectureDiagram from './ArchitectureDiagram';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

const Hero = () => (
  <section className="relative overflow-hidden">
    <div
      aria-hidden
      className="glow pointer-events-none absolute -top-64 -right-48 size-[880px] rounded-full"
    />

    <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-12 pb-16 md:pt-16 lg:grid-cols-[1.35fr_1fr] lg:pb-24">
      <div>
        <div
          className="rise mb-8 flex flex-wrap items-center gap-x-4 gap-y-2"
          style={delay(0)}
        >
          <span className="border-border bg-surface/70 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm backdrop-blur">
            <span className="relative flex size-2">
              <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-60" />
              <span className="bg-primary relative inline-flex size-2 rounded-full" />
            </span>
            Leading Friday V3 at Techverx
          </span>
          <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
            {SITE.location}
          </span>
        </div>

        <p
          className="rise text-primary mb-5 font-mono text-xs tracking-[0.2em] uppercase md:text-sm"
          style={delay(80)}
        >
          {SITE.eyebrow}
        </p>

        <h1
          className="rise font-display text-[3.1rem] leading-[0.98] font-extrabold text-balance sm:text-7xl lg:text-[4.6rem]"
          style={delay(160)}
        >
          Building multi&#8209;tenant SaaS that{' '}
          <span className="accent">stays fast at scale.</span>
        </h1>

        <p
          className="rise text-muted-foreground mt-8 max-w-xl text-lg leading-relaxed md:text-xl"
          style={delay(280)}
        >
          I&apos;m{' '}
          <span className="text-foreground font-semibold">{SITE.name}</span>.{' '}
          {SITE.oneLiner}
        </p>

        <div
          className="rise mt-9 flex flex-wrap items-center gap-3"
          style={delay(380)}
        >
          <Link
            href="#work"
            className="group bg-primary text-primary-foreground shadow-primary/20 hover:shadow-primary/35 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold shadow-lg transition-all hover:-translate-y-0.5"
          >
            See my work
            <LuArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </Link>
          <Link
            href="#contact"
            className="border-border hover:border-primary/60 inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-base font-semibold transition-colors"
          >
            Get in touch
          </Link>
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-muted-foreground hover:text-foreground inline-flex items-center gap-1 px-2 py-3 text-base font-medium underline-offset-4 transition-colors hover:underline"
          >
            Resume
            <LuArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="rise mt-10" style={delay(480)}>
          <p className="text-muted-foreground mb-3 font-mono text-xs tracking-widest uppercase">
            Core stack
          </p>
          <ul className="flex flex-wrap gap-2">
            {CORE_STACK.map(tech => (
              <li
                key={tech}
                className="group border-border bg-surface/70 hover:border-primary/50 flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium backdrop-blur transition-all hover:-translate-y-0.5"
              >
                <TechIcon
                  name={tech}
                  className="size-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                />
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="rise relative mx-auto w-full max-w-[420px]"
        style={delay(250)}
      >
        <div
          aria-hidden
          className="spin-slow border-primary/30 absolute -inset-x-[5%] -top-[3.7%] aspect-square rounded-full border-2 border-dashed"
        />
        <div className="float relative">
          <Image
            src="/waqar-portrait.png"
            alt="Portrait of Waqar Hussain"
            width={900}
            height={1234}
            priority
            sizes="(max-width: 1024px) 80vw, 420px"
            className="relative h-auto w-full [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
          />
        </div>

        <div className="border-border bg-surface/85 absolute -bottom-4 -left-4 w-[78%] rounded-2xl border p-4 shadow-xl backdrop-blur-md sm:-left-10">
          <p className="text-muted-foreground mb-2 font-mono text-xs">
            {'// one platform, isolated tenants'}
          </p>
          <ArchitectureDiagram />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
