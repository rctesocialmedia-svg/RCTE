// src/components/FloatingWhatsAppFAB.tsx
"use client";
import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { clubData } from '@/data/clubData';

export default function FloatingWhatsAppFAB() {
  const [href, setHref] = useState<string>('');

  useEffect(() => {
    // The placeholder may be replaced later in clubData
    setHref(clubData.social.whatsapp);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-cardSurface text-primaryText border border-subtle rounded-full px-4 py-2.5 shadow-lg hover:border-primaryAccent transition-colors"
    >
      <MessageSquare className="text-[#25D366]" size={20} />
      <span className="uppercase text-sm font-medium">WhatsApp</span>
    </a>
  );
}

