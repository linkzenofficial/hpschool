import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { getInitials, isValidImageUrl } from '../../utils/formatters';

export function AvatarFallback({
  src,
  name = '',
  surname = '',
  alt,
  className = 'w-16 h-16',
  roundedClass = 'rounded-full',
  textClassName = 'text-lg',
}) {
  const [hasError, setHasError] = useState(false);
  const canShowImage = isValidImageUrl(src) && !hasError;
  const initials = getInitials(name, surname);
  const displayAlt = alt || `${name} ${surname}`.trim() || 'Avatar';

  if (canShowImage) {
    return (
      <img
        src={src}
        alt={displayAlt}
        onError={() => setHasError(true)}
        loading="lazy"
        className={`${className} ${roundedClass} object-cover bg-slate-200 flex-shrink-0`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={displayAlt}
      className={`${className} ${roundedClass} bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 text-gold-300 font-heading font-bold flex items-center justify-center flex-shrink-0 border border-gold-500/30 shadow-inner select-none ${textClassName}`}
    >
      {initials}
    </div>
  );
}

export function MediaImage({
  src,
  alt = 'Horizon Public School',
  className = 'w-full h-48',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel,
  fallbackIcon: FallbackIcon = ImageIcon,
  children,
}) {
  const [hasError, setHasError] = useState(false);
  const canShowImage = isValidImageUrl(src) && !hasError;

  if (canShowImage) {
    return (
      <div className={`relative overflow-hidden bg-navy-900/10 ${className}`}>
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          loading="lazy"
          className={imgClassName}
        />
        {children}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-850 to-navy-950 flex flex-col items-center justify-center text-center p-4 ${className}`}
    >
      <div className="w-12 h-12 rounded-2xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center mb-2">
        <FallbackIcon className="w-6 h-6 text-gold-400" />
      </div>
      {fallbackLabel && (
        <span className="text-xs font-medium text-slate-300 line-clamp-2 max-w-[14rem]">
          {fallbackLabel}
        </span>
      )}
      {children}
    </div>
  );
}
