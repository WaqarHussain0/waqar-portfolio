import Image from 'next/image';

import { ExperienceData } from '@/assets/data/experience.data';
import Expandable from '@/components/common/Expandable';
import Reveal from '@/components/common/Reveal';
import { cn } from '@/lib/utils';

const roles = ExperienceData.flatMap(company =>
  company.roles.map(role => ({ ...role, company })),
);

const Experience = () => (
  <section id="experience" className="border-border bg-surface/50 border-y">
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Reveal>
          <p className="text-primary mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span className="bg-primary h-px w-8" />
            02 / experience
          </p>
          <h2 className="font-display text-4xl leading-[1.05] font-extrabold md:text-6xl">
            Intern to <span className="accent">tech lead</span> in under three
            years.
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-10 grid grid-cols-3 gap-3">
          {[
            { value: ExperienceData.length, label: 'companies' },
            { value: roles.length, label: 'roles' },
            { value: 'Mar 2024', label: 'started' },
          ].map(item => (
            <div
              key={item.label}
              className="border-border bg-card rounded-2xl border p-4"
            >
              <p className="font-display text-2xl font-extrabold">
                {item.value}
              </p>
              <p className="text-muted-foreground mt-1 text-xs">{item.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={200} className="mt-6 flex items-center gap-3">
          {ExperienceData.map(company => (
            <a
              key={company.company}
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              title={company.company}
              className="border-border relative size-12 overflow-hidden rounded-xl border bg-white p-1.5 transition-transform hover:-translate-y-0.5"
            >
              <Image
                src={company.logo}
                alt={`${company.company} logo`}
                className="size-full object-contain"
              />
            </a>
          ))}
        </Reveal>
      </div>

      <ol className="border-line relative border-l">
        {roles.map((role, i) => (
          <Reveal
            as="li"
            key={`${role.company.company}-${role.title}`}
            delay={i * 80}
            className="relative pb-12 pl-8 last:pb-0 md:pl-10"
          >
            <span
              aria-hidden
              className={cn(
                'border-background absolute top-2 -left-[7px] size-3.5 rounded-full border-2',
                role.current ? 'bg-primary' : 'bg-line',
              )}
            >
              {role.current && (
                <span className="bg-primary absolute inset-0 animate-ping rounded-full opacity-60" />
              )}
            </span>

            <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
              {role.period}
            </p>
            <h3 className="font-display mt-2 text-2xl font-extrabold md:text-3xl">
              {role.title}
            </h3>
            <a
              href={role.company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary mt-1 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              <span className="relative size-5 overflow-hidden rounded bg-white p-0.5">
                <Image
                  src={role.company.logo}
                  alt=""
                  className="size-full object-contain"
                />
              </span>
              {role.company.company}
            </a>
            {role.note && (
              <p className="accent mt-3 text-base font-semibold">{role.note}</p>
            )}
            <p className="text-muted-foreground mt-3 max-w-xl text-lg leading-relaxed">
              {role.summary}
            </p>
            <Expandable
              label="Details"
              openLabel="Hide details"
              className="mt-4"
            >
              <ul className="text-muted-foreground space-y-2 leading-relaxed">
                {role.bullets.map(item => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="text-primary">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Expandable>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
