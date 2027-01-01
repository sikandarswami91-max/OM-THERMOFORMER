import { useEffect, useState } from 'react';
import { Factory } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  pictureClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  webpSrcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
}

export function SafeImage({
  src,
  alt,
  className = '',
  pictureClassName = 'block w-full',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority,
  webpSrcSet,
  sizes,
  width,
  height,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container-low text-on-surface-variant p-6 text-center border border-outline-variant ${className}`}
      >
        <Factory className="w-8 h-8 text-accent" aria-hidden="true" />
        <span className="text-xs font-medium leading-snug max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const resolvedPriority = fetchPriority ?? (loading === 'eager' ? 'high' : 'auto');
  const imgElement = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={webpSrcSet ? undefined : sizes}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={resolvedPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );

  if (webpSrcSet) {
    return (
      <picture className={pictureClassName}>
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        {imgElement}
      </picture>
    );
  }

  return imgElement;
}
