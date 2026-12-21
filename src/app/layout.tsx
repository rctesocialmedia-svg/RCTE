// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsAppFAB from '@/components/FloatingWhatsAppFAB';

export const metadata: Metadata = {
  title: 'Rotaract Club of Thane East (RCTE) — RY 2026–27',
  description:
    'Rotaract Club of Thane East (Rotary District 3142) — RY 2026–27 theme YOLO: Don’t Just Live, Make It Count.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-primaryCanvas text-primaryText font-sans min-h-screen flex flex-col antialiased">
        <Navbar />
        <div className="flex-1 pt-28 sm:pt-32">{children}</div>
        <Footer />
        <FloatingWhatsAppFAB />
      </body>
    </html>
  );
}
