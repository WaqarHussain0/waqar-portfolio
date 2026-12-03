import { FaWhatsapp } from 'react-icons/fa';

import { SITE } from '@/assets/data/site.data';

const message = 'Hi Waqar, I want to discuss a project.';

const WhatsAppButton = () => (
  <a
    href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="group border-border bg-surface/90 text-foreground fixed right-5 bottom-5 z-50 flex h-12 items-center gap-0 overflow-hidden rounded-full border pr-3.5 pl-3.5 shadow-lg backdrop-blur transition-all duration-300 hover:gap-2 hover:border-[#25d366]/60"
  >
    <FaWhatsapp className="size-5 shrink-0 text-[#25d366]" />
    <span className="max-w-0 text-sm font-medium whitespace-nowrap opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:opacity-100">
      Chat on WhatsApp
    </span>
  </a>
);

export default WhatsAppButton;
