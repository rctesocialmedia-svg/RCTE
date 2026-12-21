// src/components/FloatingWhatsAppFAB.tsx
"use client";
import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { clubData } from '@/data/clubData';

export default function FloatingWhatsAppFAB() {
  const [href, setHref] = useState<string>('/contact');

  useEffect(() => {
    setHref(clubData.social.whatsapp || '/contact');
  }, []);

  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label="Contact Rotaract Club of Thane East on WhatsApp"
      title="WhatsApp RCTE"
      className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full flex items-center justify-center bg-cardSurface text-primaryText border border-subtle shadow-lg transition-all duration-200 hover:scale-105 hover:border-primaryAccent"
    >
      <MessageSquare className="text-[#25D366]" size={20} />
    </a>
  );
}
