import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureNumber?: string;
  aspectClassName?: string;
  objectPositionClassName?: string;
  className?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  figureNumber,
  aspectClassName = 'aspect-[4/3]',
  objectPositionClassName = 'object-center',
  className = '',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-lg bg-[#F1EAF8] ${aspectClassName}`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#563477] p-6 text-center text-[#FFFFFF]">
            <BookOpen className="mb-3 h-7 w-7 text-[#C58B91]" aria-hidden="true" />
            <p className="max-w-xs font-serif text-lg leading-snug text-[#FFFFFF]">
              {alt}
            </p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out ${objectPositionClassName}`}
          />
        )}
      </div>
      {(caption || figureNumber) && (
        <figcaption className="mt-3 flex items-baseline gap-2 border-t border-[#E3D9EE] pt-2 text-xs leading-relaxed text-[#574868]">
          {figureNumber && (
            <span className="font-numeric shrink-0 font-semibold text-[#563477]">
              {figureNumber}
            </span>
          )}
          <span className="font-serif text-[13px] italic">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
