import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { LuMail } from 'react-icons/lu';

import { SITE } from '@/assets/data/site.data';

const Footer = () => (
  <footer className="border-border border-t">
    <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm md:flex-row">
      <p>
        © {new Date().getFullYear()} {SITE.name} · {SITE.location}
      </p>
      <p className="font-mono text-xs">{SITE.tagline}</p>
      <div className="flex items-center gap-4">
        <a
          href={`mailto:${SITE.email}`}
          aria-label="Email"
          className="hover:text-primary transition-colors"
        >
          <LuMail className="size-5" />
        </a>
        <a
          href={SITE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:text-primary transition-colors"
        >
          <FaLinkedin className="size-5" />
        </a>
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:text-primary transition-colors"
        >
          <FaGithub className="size-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
