// src/components/Footer.tsx
import Link from 'next/link';
import Image from 'next/image';
import { clubData } from '@/data/clubData';
import { Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

const exploreLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Board & Team' },
];

const communityLinks = [
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
  { href: '/join', label: 'Join RCTE' },
];

export default function Footer() {
  return (
    <footer className="border-t border-subtle bg-primarySurface/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand & Theme Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/rotary.png"
                alt="Rotaract Club of Thane East logo"
                width={220}
                height={88}
                className="hidden dark:block h-11 w-auto object-contain shrink-0 select-none"
              />
              <Image
                src="/images/rotary.png"
                alt="Rotaract Club of Thane East logo"
                width={220}
                height={88}
                className="block dark:hidden h-11 w-auto object-contain shrink-0 select-none"
              />
              <div>
                <p className="font-display font-bold text-lg text-primaryText leading-tight">
                  {clubData.clubName}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primaryAccent">
                  {clubData.district} · {clubData.theme.rotaryYear}
                </p>
              </div>
            </div>

            <p className="text-secondaryText text-sm leading-relaxed max-w-sm">
              A youth-led community under {clubData.district}, sponsored by the{' '}
              {clubData.parentClub}. Living our {clubData.theme.rotaryYear} theme:{' '}
              <span className="text-primaryText font-medium">
                {clubData.theme.name} — {clubData.theme.tagline}
              </span>
              .
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={clubData.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-subtle bg-cardSurface text-xs font-medium text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                <Instagram size={15} />
                <span>{clubData.social.instagramHandle}</span>
              </a>
              <a
                href={clubData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-subtle bg-cardSurface text-xs font-medium text-primaryText hover:border-primaryAccent hover:text-primaryAccent transition-colors"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondaryText mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primaryText hover:text-primaryAccent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondaryText mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              {communityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primaryText hover:text-primaryAccent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Club Info */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondaryText mb-4">
              Club Details
            </h4>
            <p className="text-sm text-primaryText">{clubData.contact.address}</p>
            <p className="text-xs font-mono text-secondaryText">{clubData.contact.email}</p>
            <p className="text-xs font-mono text-secondaryText">{clubData.contact.phone}</p>
            <div className="pt-2">
              <Link
                href="/join"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primaryAccent hover:underline underline-offset-4"
              >
                Become a Rotaractor <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-subtle">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-secondaryText">
          <p>&copy; 2026 {clubData.clubName}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em] text-[11px]">
            Service Above Self · {clubData.district}
          </p>
        </div>
      </div>
    </footer>
  );
}
