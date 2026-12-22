// src/components/EditorialPlaceholder.tsx
"use client";
import { useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';

type EditorialPlaceholderProps = {
  src?: string;
  alt: string;
  label?: string;
  initials?: string;
  className?: string;
  aspectClass?: string;
  sizes?: string;
  imgClassName?: string;
};

/**
 * Art-directed visual frame that renders a real club photograph when `src` is provided,
 * a neutral initials placeholder when `initials` is provided without a photo,
 * or a clearly labelled editorial placeholder frame when photography is pending.
 */
export default function EditorialPlaceholder({
  src,
  alt,
  label = 'Photo Pending Upload',
  initials,
  className = '',
  aspectClass = 'aspect-[16/10]',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw',
  imgClassName = 'object-top',
}: EditorialPlaceholderProps) {
  const [imgError, setImgError] = useState(false);

  if (src && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-secondarySurface ${aspectClass} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          onError={() => setImgError(true)}
          className={`object-cover ${imgClassName} transition-transform duration-500 group-hover:scale-[1.03]`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-secondarySurface/60 border-b border-subtle flex flex-col items-center justify-center p-6 text-center select-none ${aspectClass} ${className}`}
    >
      {/* Subtle architectural grid pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-primary-accent) 1px, transparent 1px), linear-gradient(to bottom, var(--color-primary-accent) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        {initials ? (
          <div className="w-16 h-16 rounded-2xl border border-subtle bg-cardSurface flex items-center justify-center text-primaryText font-bold text-xl tracking-wide">
            {initials}
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full border border-subtle bg-cardSurface/80 flex items-center justify-center text-primaryAccent">
            <Camera size={18} strokeWidth={1.75} />
          </div>
        )}
        <span className="text-xs font-medium text-secondaryText px-2.5 py-1 rounded-full border border-subtle bg-cardSurface/70">
          {label}
        </span>
      </div>
    </div>
  );
}
