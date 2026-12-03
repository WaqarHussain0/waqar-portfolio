'use client';

import emailjs from 'emailjs-com';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { LuArrowUpRight, LuMail, LuMapPin, LuSend } from 'react-icons/lu';
import { toast } from 'sonner';

import { SITE } from '@/assets/data/site.data';
import Reveal from '@/components/common/Reveal';
import { cn } from '@/lib/utils';

interface IFormData {
  name: string;
  email: string;
  message: string;
}

const CHANNELS = [
  {
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    icon: LuMail,
  },
  {
    label: 'LinkedIn',
    value: 'in/waqar-hussain-9b49101b3',
    href: SITE.linkedin,
    icon: FaLinkedin,
  },
  {
    label: 'GitHub',
    value: 'WaqarHussain0',
    href: SITE.github,
    icon: FaGithub,
  },
  {
    label: 'WhatsApp',
    value: 'Message me',
    href: `https://wa.me/${SITE.whatsapp}`,
    icon: FaWhatsapp,
  },
];

const fieldClass =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20';

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IFormData>({
    defaultValues: { name: '', email: '', message: '' },
  });

  const onSubmit = async (data: IFormData) => {
    setIsLoading(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_TEMPLATE_ID as string,
        {
          to_name: SITE.email,
          from_name: data.name,
          from_email: data.email,
          message: data.message,
        },
        process.env.NEXT_PUBLIC_USER_ID as string,
      );
      toast.success('Message sent', {
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      reset();
    } catch (error) {
      console.error('Failed to send email.', error);
      toast.error('Message not sent', {
        description: `Something went wrong. You can email me at ${SITE.email}.`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-border relative overflow-hidden border-t"
    >
      <div
        aria-hidden
        className="glow pointer-events-none absolute -bottom-72 -left-48 size-[760px] rounded-full"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="text-primary mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span className="bg-primary h-px w-8" />
            06 / contact
          </p>
          <h2 className="font-display text-5xl leading-[1.02] font-extrabold text-balance md:text-7xl">
            Need a SaaS platform that{' '}
            <span className="accent">stays fast?</span>
          </h2>
          <p className="text-muted-foreground mt-5 max-w-md text-lg leading-relaxed">
            I help startups and growing businesses build and scale SaaS
            products: MVPs, multi-tenancy, performance fixes, AI features and
            Electron apps. Tell me what you&apos;re working on.
          </p>

          <ul className="mt-8 space-y-3">
            {CHANNELS.map(channel => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={
                    channel.href.startsWith('mailto') ? undefined : '_blank'
                  }
                  rel="noopener noreferrer"
                  className="group hover:border-border hover:bg-surface -ml-2 flex items-center gap-4 rounded-xl border border-transparent p-2 transition-colors"
                >
                  <span className="border-border bg-surface text-primary flex size-11 items-center justify-center rounded-xl border transition-transform group-hover:-rotate-6">
                    <channel.icon className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="text-muted-foreground block text-sm">
                      {channel.label}
                    </span>
                    <span className="block font-medium">{channel.value}</span>
                  </span>
                  <LuArrowUpRight className="text-muted-foreground size-5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              </li>
            ))}
            <li className="-ml-2 flex items-center gap-4 p-2">
              <span className="border-border bg-surface text-primary flex size-11 items-center justify-center rounded-xl border">
                <LuMapPin className="size-5" />
              </span>
              <span>
                <span className="text-muted-foreground block text-sm">
                  Location
                </span>
                <span className="block font-medium">{SITE.location}</span>
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="border-border bg-card space-y-4 rounded-3xl border p-6 shadow-xl shadow-black/5 md:p-8"
          >
            <p className="text-muted-foreground font-mono text-sm">
              {'// send a message'}
            </p>

            <Controller
              name="name"
              control={control}
              rules={{ required: 'Please add your name' }}
              render={({ field }) => (
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium">Name</span>
                  <input
                    {...field}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={cn(
                      fieldClass,
                      errors.name && 'border-destructive',
                    )}
                  />
                  {errors.name && (
                    <span className="text-destructive mt-1 block text-sm">
                      {errors.name.message}
                    </span>
                  )}
                </label>
              )}
            />

            <Controller
              name="email"
              control={control}
              rules={{
                required: 'Please add your email',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              }}
              render={({ field }) => (
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium">
                    Email
                  </span>
                  <input
                    {...field}
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      fieldClass,
                      errors.email && 'border-destructive',
                    )}
                  />
                  {errors.email && (
                    <span className="text-destructive mt-1 block text-sm">
                      {errors.email.message}
                    </span>
                  )}
                </label>
              )}
            />

            <Controller
              name="message"
              control={control}
              rules={{ required: 'Please add a message' }}
              render={({ field }) => (
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium">
                    Message
                  </span>
                  <textarea
                    {...field}
                    rows={5}
                    placeholder="What are you building, and where are you stuck?"
                    aria-invalid={Boolean(errors.message)}
                    className={cn(
                      fieldClass,
                      'resize-none',
                      errors.message && 'border-destructive',
                    )}
                  />
                  {errors.message && (
                    <span className="text-destructive mt-1 block text-sm">
                      {errors.message.message}
                    </span>
                  )}
                </label>
              )}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="group bg-primary text-primary-foreground hover:shadow-primary/25 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:pointer-events-none disabled:opacity-60"
            >
              {isLoading ? 'Sending…' : 'Send message'}
              <LuSend className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
