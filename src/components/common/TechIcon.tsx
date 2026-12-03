import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiElectron,
  SiExpress,
  SiGooglegemini,
  SiGrafana,
  SiGraphql,
  SiJest,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiRedux,
  SiShadcnui,
  SiSocketdotio,
  SiSwagger,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
} from 'react-icons/si';
import { TbBrandAzure } from 'react-icons/tb';

import { cn } from '@/lib/utils';

interface ITech {
  icon: IconType;
  /** Brand colour. Omitted for black/white logos, which use currentColor. */
  color?: string;
  /** Darker shade for the light theme, where the brand colour is too pale. */
  colorLight?: string;
}

// Official logos from Simple Icons / Tabler, via react-icons.
const TECH: Record<string, ITech> = {
  'Next.js': { icon: SiNextdotjs },
  React: { icon: SiReact, color: '#61DAFB', colorLight: '#087EA4' },
  NestJS: { icon: SiNestjs, color: '#E0234E' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },
  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  Redis: { icon: SiRedis, color: '#FF4438' },
  RabbitMQ: { icon: SiRabbitmq, color: '#FF6600' },
  Electron: { icon: SiElectron, color: '#47848F' },
  Docker: { icon: SiDocker, color: '#2496ED' },
  Grafana: { icon: SiGrafana, color: '#F46800' },
  OpenAI: { icon: SiOpenai },
  Gemini: { icon: SiGooglegemini, color: '#8E75B2' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  Mongoose: { icon: SiMongoose },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  Express: { icon: SiExpress },
  GraphQL: { icon: SiGraphql, color: '#E10098' },
  WebSockets: { icon: SiSocketdotio },
  'Tailwind CSS': {
    icon: SiTailwindcss,
    color: '#06B6D4',
    colorLight: '#0891B2',
  },
  'shadcn/ui': { icon: SiShadcnui },
  'Redux Toolkit': { icon: SiRedux, color: '#764ABC' },
  TypeORM: { icon: SiTypeorm, color: '#FE0803' },
  'Swagger / OpenAPI': {
    icon: SiSwagger,
    color: '#85EA2D',
    colorLight: '#4D9A1F',
  },
  Jest: { icon: SiJest, color: '#C21325' },
  JWT: { icon: SiJsonwebtokens },
  Azure: { icon: TbBrandAzure, color: '#0089D6' },
};

export const hasTechIcon = (name: string) => name in TECH;

interface ITechIconProps {
  name: string;
  className?: string;
  /** Show the brand colour (default) or inherit the text colour. */
  mono?: boolean;
  /**
   * For tools without an official logo in the icon set (e.g. Grok, AG Grid),
   * render a neutral monogram instead of nothing.
   */
  fallback?: boolean;
}

const TechIcon: React.FC<ITechIconProps> = ({
  name,
  className,
  mono = false,
  fallback = false,
}) => {
  const tech = TECH[name];

  if (!tech) {
    if (!fallback) return null;
    return (
      <span
        aria-hidden
        className={cn(
          'bg-foreground text-background inline-flex size-4 shrink-0 items-center justify-center rounded-full font-mono text-[0.6em] leading-none font-bold',
          className,
        )}
      >
        {name.charAt(0)}
      </span>
    );
  }

  const Icon = tech.icon;
  return (
    <Icon
      aria-hidden
      className={cn(
        'size-4 shrink-0',
        !mono && tech.color && 'text-(--c-light) dark:text-(--c)',
        className,
      )}
      style={
        mono || !tech.color
          ? undefined
          : ({
              '--c': tech.color,
              '--c-light': tech.colorLight ?? tech.color,
            } as React.CSSProperties)
      }
    />
  );
};

export default TechIcon;
