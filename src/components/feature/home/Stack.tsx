import SkillsData from '@/assets/data/skill.data';
import Chip from '@/components/common/Chip';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import TechIcon from '@/components/common/TechIcon';

const Stack = () => {
  const all = SkillsData.flatMap(group => group.skills);

  return (
    <section id="stack" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          label="04 / stack"
          title={
            <>
              The tools, <span className="accent">day to day.</span>
            </>
          }
        />
      </div>

      {/* Large scrolling line of tech names, set in the display serif. */}
      <div className="marquee mb-14 overflow-hidden py-2" aria-hidden>
        <div className="marquee-track flex w-max items-center">
          {[...all, ...all].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="font-display flex items-center text-4xl font-extrabold whitespace-nowrap md:text-6xl"
            >
              <TechIcon name={skill} className="mr-4 size-8 md:size-11" />
              <span className={i % 2 ? 'accent' : undefined}>{skill}</span>
              <span className="text-primary mx-6 text-2xl md:mx-10">✦</span>
            </span>
          ))}
        </div>
      </div>

      <dl className="mx-auto max-w-6xl px-5">
        {SkillsData.map((group, i) => (
          <Reveal
            key={group.key}
            delay={i * 60}
            className="border-border grid gap-3 border-t py-6 last:border-b md:grid-cols-[16rem_1fr] md:gap-8"
          >
            <dt className="flex items-baseline gap-3">
              <span className="text-primary font-mono text-xs">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-xl font-extrabold md:text-2xl">
                {group.title}
              </span>
            </dt>
            <dd className="flex flex-wrap gap-1.5">
              {group.skills.map(skill => (
                <Chip key={skill}>{skill}</Chip>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
};

export default Stack;
