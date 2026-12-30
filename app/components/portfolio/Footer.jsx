'use client';
import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { trackEvent } from '@/lib/analytics';

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Coaching Work', href: '#projects' },
  { label: 'How I Help', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/arman-c0der', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arman-c0der/', icon: FaLinkedin },
  // { label: 'Instagram', href: 'https://www.instagram.com/arman.arfat24/', icon: FaInstagram },
  { label: 'Email Arman', href: 'mailto:arman.arfat24@gmail.com', icon: Mail },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-card/35">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-xs font-bold text-primary">
                AA
              </span>
              <span className="text-foreground">
                arman<span className="text-primary">.arfat</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Full-stack web developer helping coaches, mentors, and online academies turn visitors
              into booked clients and enrolled students with modern websites, booking funnels, and
              learning platforms.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Connect
            </p>
            <div className="mt-4 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={s.label}
                  onClick={() => {
                    if (s.label === 'Email Arman') {
                      trackEvent('email_click', {
                        location: 'footer',
                        label: 'Footer Email Icon',
                      });
                    }
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-4 font-mono text-xs text-muted-foreground">
              arman.arfat24@gmail.com
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Arman Arfat. All rights reserved.</p>
          <p className="font-mono">Built for coaches with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
