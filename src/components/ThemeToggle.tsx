"use client";
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true; // default to dark on SSR
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Apply class + data-theme attribute, persist preference
  useEffect(() => {
    const root = window.document.documentElement;
    if (dark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label="Toggle dark/light mode"
      className="w-[44px] h-[44px] rounded-full flex items-center justify-center border backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 shrink-0"
      style={{
        backgroundColor: 'var(--nav-surface)',
        borderColor: 'var(--nav-border)',
        color: 'var(--nav-accent)',
      }}
    >
      {mounted ? (
        dark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />
      ) : (
        <span className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
