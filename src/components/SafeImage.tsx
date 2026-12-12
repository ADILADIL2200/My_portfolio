import { useState } from 'react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel = 'AO',
  loading = 'lazy',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-slate-200 via-slate-100 to-indigo-100 dark:from-slate-900 dark:via-[#0f172a] dark:to-indigo-950 text-slate-700 dark:text-slate-200 font-display font-semibold tracking-tight select-none ${className}`}
      >
        <span className="px-4 text-center text-lg sm:text-xl">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
