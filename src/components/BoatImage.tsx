import { useState } from 'react';

export interface BoatImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function BoatImage({ src, alt, className = '' }: BoatImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-ocean-blue/10 via-light-turquoise to-light-primary-container text-ocean-blue p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl mb-2" aria-hidden="true">
          sailing
        </span>
        <span className="text-body-sm font-medium text-light-on-surface-variant line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
