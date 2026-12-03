import { useState } from 'react';
import { Bot, Globe } from 'lucide-react';
import type { ProjectType } from '../types';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  title?: string;
  type?: ProjectType;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  title,
  type = 'website',
  className = '',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFEFE9] dark:bg-[#18181B] text-[#52525B] dark:text-[#A1A1AA] px-6 text-center select-none ${className}`}
      >
        <div className="w-12 h-12 rounded-xl border border-[#D4D4D8] dark:border-[#27272A] bg-white dark:bg-[#111114] flex items-center justify-center mb-3 text-[#111113] dark:text-white">
          {type === 'bot' ? <Bot className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
        </div>
        {title && (
          <p className="font-display text-sm font-semibold text-[#111113] dark:text-white line-clamp-1 max-w-[240px]">
            {title}
          </p>
        )}
        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
          {type === 'bot' ? 'Telegram Bot' : 'Website'}
        </p>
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
