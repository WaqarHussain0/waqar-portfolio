import { STATS } from '@/assets/data/site.data';
import CountUp from '@/components/common/CountUp';
import Reveal from '@/components/common/Reveal';

/** Inverted band (navy on light theme, light on dark) to break the rhythm. */
const ProofStrip = () => (
  <section id="proof" className="bg-foreground text-background">
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-5 py-14 md:py-16 lg:grid-cols-4">
      {STATS.map((stat, i) => (
        <Reveal
          key={stat.label}
          delay={i * 100}
          className="border-background/15 pr-4 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
        >
          <p className="font-display text-primary text-5xl font-extrabold md:text-6xl">
            <CountUp
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
            />
          </p>
          <p className="mt-3 text-base font-semibold">{stat.label}</p>
          <p className="text-background/60 mt-1 text-sm leading-relaxed">
            {stat.detail}
          </p>
        </Reveal>
      ))}
    </div>
  </section>
);

export default ProofStrip;
