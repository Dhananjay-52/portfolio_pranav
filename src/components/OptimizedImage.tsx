import { useState } from 'react';
import { getThumbSources } from '../data/projects';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  useOriginal?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  useOriginal = false,
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const sources = getThumbSources(src);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#E2E4E9]/50">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[#E2E4E9]/70"
        />
      )}
      <picture>
        {!useOriginal && (
          <>
            <source srcSet={sources.avif} type="image/avif" />
            <source srcSet={sources.webp} type="image/webp" />
          </>
        )}
        <img
          src={useOriginal ? src : sources.webp}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? undefined : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      </picture>
    </div>
  );
}
