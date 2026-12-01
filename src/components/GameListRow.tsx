import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import type { GameItem } from '../types/game';
import { formatDisplayHost, sanitizeLaunchUrl } from '../utils/url';
import { CoverImage } from './CoverImage';

interface GameListRowProps {
  game: GameItem;
}

export function GameListRow({ game }: GameListRowProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(game.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-zinc-200/85 dark:border-zinc-800/85 bg-white dark:bg-[#14161A] p-4 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-4">
        <a
          href={sanitizeLaunchUrl(game.url)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${game.title} を開く`}
          className="aspect-[3/2] w-24 shrink-0 overflow-hidden rounded-lg bg-[#0B101B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
        >
          <CoverImage game={game} className="h-full w-full object-cover object-center" />
        </a>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="tabular-nums font-medium text-zinc-700 dark:text-zinc-300">
              {game.year}
            </span>
            {game.meta && (
              <>
                <span aria-hidden="true">·</span>
                <span>{game.meta}</span>
              </>
            )}
          </div>

          <h3 className="mt-0.5 font-display text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 truncate">
            {game.title}
          </h3>

          <p className="mt-0.5 font-mono text-xs text-zinc-400 dark:text-zinc-500 truncate">
            {formatDisplayHost(game.url)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCopyUrl}
          aria-label="URLをコピー"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-800 dark:hover:text-zinc-100 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-600 dark:text-emerald-400">コピー済み</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>URLコピー</span>
            </>
          )}
        </button>

        <a
          href={sanitizeLaunchUrl(game.url)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-white dark:text-zinc-950 transition-colors hover:bg-[#E11D48] dark:hover:bg-[#E11D48] dark:hover:text-white whitespace-nowrap shrink-0"
        >
          <span>開く</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
