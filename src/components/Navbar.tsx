// src/components/Navbar.tsx
"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/projects', label: 'Projects' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

function OfficialClubLogo({ className = 'w-[112px] max-h-[46px]' }: { className?: string }) {
  return (
    <>
      <Image
        src="/images/RCTE-Official-White.png"
        alt="Rotaract Club of Thane East"
        width={220}
        height={88}
        priority
        className={`hidden dark:block ${className} h-auto object-contain shrink-0 select-none`}
      />
      <Image
        src="/images/RCTE-Official-Black.png"
        alt="Rotaract Club of Thane East"
        width={220}
        height={88}
        priority
        className={`block dark:hidden ${className} h-auto object-contain shrink-0 select-none`}
      />
    </>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-5 z-50 px-4 sm:px-6 mt-5 pointer-events-none">
      <div className="w-full max-w-[1320px] mx-auto pointer-events-auto">
        {/* Desktop & Tablet: 76px pill navbar */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center justify-between h-[76px] rounded-full border backdrop-blur-md md:px-5 lg:px-8 transition-colors duration-200"
          style={{
            backgroundColor: 'var(--nav-surface)',
            borderColor: 'var(--nav-border)',
          }}
        >
          {/* LEFT – Official Club Logo */}
          <div className="md:w-[106px] lg:w-[130px] shrink-0 flex items-center justify-start">
            <Link href="/" className="flex items-center no-underline shrink-0">
              <OfficialClubLogo className="w-[98px] lg:w-[116px] max-h-[46px]" />
            </Link>
          </div>

          {/* CENTRE – Navigation Links + Join Us */}
          <div className="flex items-center justify-center md:gap-1.5 lg:gap-6">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="no-underline rounded-full md:px-2.5 lg:px-3 py-1.5 text-[13px] lg:text-[15px] font-medium whitespace-nowrap transition-all duration-200 hover:bg-[var(--nav-hover-bg)] hover:text-[var(--nav-text-primary)]"
                  style={{
                    color: active ? 'var(--nav-accent)' : 'var(--nav-text-secondary)',
                    backgroundColor: active ? 'var(--nav-active-bg)' : undefined,
                  }}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Join Us cyan pill button */}
            <Link
              href="/join"
              className="no-underline md:px-3.5 lg:px-5 py-2 rounded-full text-[13px] lg:text-[15px] font-semibold whitespace-nowrap transition-all duration-200 hover:brightness-110 hover:scale-[1.03] active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--color-cta-accent)',
                color: '#080D10',
              }}
            >
              Join Us
            </Link>
          </div>

          {/* RIGHT – Circular 44x44 Theme Toggle */}
          <div className="md:w-[56px] lg:w-[130px] shrink-0 flex items-center justify-end">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Floating Pill + Hamburger Menu */}
        <div className="md:hidden">
          <div
            className="flex items-center justify-between gap-2 h-16 px-4 rounded-full border backdrop-blur-md transition-colors duration-200"
            style={{
              backgroundColor: 'var(--nav-surface)',
              borderColor: 'var(--nav-border)',
            }}
          >
            {/* Official Logo */}
            <Link href="/" className="flex items-center no-underline min-w-0">
              <OfficialClubLogo className="w-[96px] max-h-[40px]" />
            </Link>

            {/* Theme Toggle & Hamburger */}
            <div className="flex items-center gap-2 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="w-[44px] h-[44px] rounded-full flex items-center justify-center border transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: 'var(--nav-surface)',
                  borderColor: 'var(--nav-border)',
                  color: 'var(--nav-text-primary)',
                }}
              >
                {mobileMenuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="mt-2.5 p-3 rounded-2xl border backdrop-blur-md flex flex-col gap-1"
                style={{
                  backgroundColor: 'var(--nav-surface)',
                  borderColor: 'var(--nav-border)',
                }}
              >
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="no-underline px-4 py-2.5 rounded-xl text-[15px] font-medium transition-colors duration-200 hover:bg-[var(--nav-hover-bg)]"
                      style={{
                        color: active ? 'var(--nav-accent)' : 'var(--nav-text-secondary)',
                        backgroundColor: active ? 'var(--nav-active-bg)' : undefined,
                      }}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <Link
                  href="/join"
                  onClick={() => setMobileMenuOpen(false)}
                  className="no-underline mt-1.5 px-4 py-2.5 rounded-full text-[15px] font-semibold text-center transition-all duration-200 hover:brightness-110 active:scale-[0.99]"
                  style={{
                    backgroundColor: 'var(--color-cta-accent)',
                    color: '#080D10',
                  }}
                >
                  Join Us
                </Link>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
