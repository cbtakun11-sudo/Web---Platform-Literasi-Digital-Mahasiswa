import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface IllustratedFrameProps {
  src: string;
  darkSrc?: string;
  alt: string;
  aspectClass?: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
}

export default function IllustratedFrame({
  src,
  darkSrc,
  alt,
  aspectClass = 'aspect-[4/3]',
  fallbackLabel = 'Ilustrasi Literasi Digital',
  className = '',
  imgClassName = 'object-contain p-3',
}: IllustratedFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-white transition-colors duration-200 dark:bg-slate-900 ${
        darkSrc
          ? 'dark:bg-[radial-gradient(ellipse_68%_65%_at_50%_52%,rgba(59,130,246,0.18),rgba(15,23,42,0)_76%)]'
          : ''
      } ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-50 to-slate-50 p-6 text-center dark:from-slate-800 dark:to-slate-900">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            {fallbackLabel}
          </p>
        </div>
      ) : darkSrc ? (
        <>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`block h-full w-full mix-blend-multiply dark:hidden ${imgClassName}`}
          />
          <img
            src={darkSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`hidden h-full w-full dark:block ${imgClassName}`}
          />
        </>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full transition-[filter] duration-200 dark:invert dark:hue-rotate-180 dark:brightness-95 dark:contrast-110 dark:mix-blend-screen ${imgClassName}`}
        />
      )}
    </div>
  );
}
