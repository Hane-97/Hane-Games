import { useState } from 'react';
import type { GameItem } from '../types/game';

interface CoverImageProps {
  game: GameItem;
  className?: string;
}

export function CoverImage({ game, className = '' }: CoverImageProps) {
  const [hasError, setHasError] = useState(false);

  const resolvedSrc = game.coverUrl?.trim();

  if (!resolvedSrc || hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 p-6 text-zinc-100 select-none ${className}`}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
          viewBox="0 0 400 300"
          fill="none"
        >
          <circle cx="320" cy="70" r="95" stroke="currentColor" strokeWidth="1" />
          <circle cx="320" cy="70" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M0 240 L400 180" stroke="currentColor" strokeWidth="1" />
          <path d="M40 0 L110 300" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="relative text-xs font-medium tracking-wide text-zinc-400">
          {game.meta || game.year}
        </span>
        <div className="relative">
          <p className="font-display text-xl font-semibold tracking-tight text-white line-clamp-2">
            {game.title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={`${game.title} のスクリーンショット`}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
