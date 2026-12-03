import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';

import ProjectsData from '@/assets/data/project.data';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import ProjectRow from '@/components/feature/projects/ProjectRow';
import { PAGES_ROUTES } from '@/constants/page-route.constant';

import FridayBento from './FridayBento';

const SelectedWork = () => {
  const featured = ProjectsData.filter(p => p.featured);
  const [flagship, ...rest] = featured;

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading
        label="01 / selected work"
        title={
          <>
            Platforms that <span className="accent">run in production.</span>
          </>
        }
      />

      {flagship && <FridayBento project={flagship} />}

      <Reveal className="mt-20 mb-2 flex items-end justify-between gap-4 md:mt-28">
        <h3 className="font-display text-3xl font-extrabold md:text-4xl">
          More work
        </h3>
        <p className="text-muted-foreground hidden text-sm md:block">
          Click a project to read the details
        </p>
      </Reveal>

      <ol className="border-border border-t">
        {rest.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={i * 60}>
            <ProjectRow project={project} index={i + 2} />
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-10">
        <Link
          href={PAGES_ROUTES.PROJECTS}
          className="group font-display inline-flex items-center gap-3 text-2xl font-extrabold"
        >
          See all {ProjectsData.length} projects
          <span className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-full transition-transform group-hover:translate-x-1">
            <LuArrowRight className="size-4" />
          </span>
        </Link>
      </Reveal>
    </section>
  );
};

export default SelectedWork;
