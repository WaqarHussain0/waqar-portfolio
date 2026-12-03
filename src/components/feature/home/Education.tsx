import Image from 'next/image';
import { LuAward, LuGraduationCap } from 'react-icons/lu';

import { EducationData } from '@/assets/data/experience.data';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import { cn } from '@/lib/utils';

// Timeline from the start of the degree to the first job (all dates are on
// the resume). Positions are fractions of the 2018 → 2025 span.
const START = 2018;
const END = 2025;
const at = (year: number) => (year - START) / (END - START);

const SEGMENTS = [
  {
    label: 'BS Software Engineering',
    from: 2018,
    to: 2022,
    tone: 'bg-primary',
  },
  {
    label: 'MERN certification',
    from: 2023 + 2 / 12,
    to: 2023 + 5 / 12,
    tone: 'bg-highlight',
  },
];

const FIRST_JOB = 2024 + 2 / 12; // Mar 2024, PieCyfer internship

const Education = () => (
  <section id="education" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
    <SectionHeading
      label="03 / education"
      title={
        <>
          Where the <span className="accent">foundation</span> came from.
        </>
      }
    />

    <div className="grid gap-4 md:grid-cols-2">
      {EducationData.map((item, i) => {
        const KindIcon = item.kind === 'Degree' ? LuGraduationCap : LuAward;
        return (
          <Reveal
            key={item.title}
            delay={i * 120}
            className="spotlight border-border bg-card relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 md:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="border-border relative size-16 shrink-0 overflow-hidden rounded-2xl border bg-white p-2">
                <Image
                  src={item.logo}
                  alt={`${item.org} logo`}
                  className="size-full object-contain"
                />
              </div>
              <span className="bg-accent text-accent-foreground inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
                <KindIcon className="size-3.5" />
                {item.kind}
              </span>
            </div>

            <h3 className="font-display mt-8 text-2xl font-extrabold md:text-3xl">
              {item.title}
            </h3>
            <p className="text-muted-foreground mt-1 text-lg">{item.org}</p>

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
              <span className="border-border rounded-full border px-3 py-1 font-mono text-xs">
                {item.period}
              </span>
              {item.detail && (
                <span className="border-border rounded-full border px-3 py-1 font-mono text-xs">
                  {item.detail}
                </span>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>

    {/* Timeline: degree → certification → first job. */}
    <Reveal
      delay={200}
      className="border-border bg-card mt-4 rounded-3xl border p-7 md:p-9"
    >
      <p className="text-muted-foreground mb-8 font-mono text-xs tracking-wider uppercase">
        Path into the industry
      </p>

      <div className="relative h-24">
        {/* Year ticks */}
        {Array.from({ length: END - START + 1 }, (_, k) => START + k).map(
          year => (
            <span
              key={year}
              className="absolute top-0 bottom-0 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${at(year) * 100}%` }}
            >
              <span className="bg-border w-px flex-1" />
              <span className="text-muted-foreground mt-2 font-mono text-[11px]">
                {year}
              </span>
            </span>
          ),
        )}

        {/* Segments */}
        {SEGMENTS.map((seg, i) => (
          <span
            key={seg.label}
            className="absolute top-3 h-7"
            style={{
              left: `${at(seg.from) * 100}%`,
              width: `${(at(seg.to) - at(seg.from)) * 100}%`,
            }}
          >
            <span
              className={`bar-fill block h-full rounded-full ${seg.tone}`}
              style={
                { '--bar-delay': `${300 + i * 500}ms` } as React.CSSProperties
              }
            />
            <span className="absolute top-8 left-0 text-xs font-semibold whitespace-nowrap max-md:hidden">
              {seg.label}
            </span>
          </span>
        ))}

        {/* First job marker */}
        <span
          className="absolute top-2 flex -translate-x-1/2 flex-col items-center"
          style={{ left: `${at(FIRST_JOB) * 100}%` }}
        >
          <span className="relative flex size-4">
            <span className="bg-primary absolute inset-0 animate-ping rounded-full opacity-60" />
            <span className="border-background bg-primary relative size-4 rounded-full border-2" />
          </span>
          <span className="text-primary mt-1 text-xs font-bold whitespace-nowrap">
            First job
          </span>
        </span>
      </div>

      <ul className="mt-6 space-y-2 text-sm md:hidden">
        {SEGMENTS.map(seg => (
          <li key={seg.label} className="flex items-center gap-2">
            <span className={cn('size-3 rounded-full', seg.tone)} />
            {seg.label}
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);

export default Education;
