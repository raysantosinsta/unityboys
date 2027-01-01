'use client';

import Image from 'next/image';
import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  fallbackLabel = 'Arquivo UNITY BOYS',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex items-end justify-between bg-[#F0F0F0] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#CE0000]">
            UNITY BOYS
          </span>
          <span className="text-sm uppercase tracking-wider text-[#595959]">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F7F7F7] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
