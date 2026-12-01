import { ArrowUpRight } from 'lucide-react';
import type { GameItem } from '../types/game';
import { formatDisplayHost, sanitizeLaunchUrl } from '../utils/url';
import { CoverImage } from './CoverImage';

interface HeroSpotlightProps {
  featured: GameItem | null;
  totalCount: number;
}

export function HeroSpotlight({ featured, totalCount }: HeroSpotlightProps) {
  return (
    <section id="top" className="mx-auto max-w-[1280px] px-6 pt-10 pb-8">
      {featured && (
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="text-[#E11D48] font-semibold">収録作品</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{featured.year}</span>
              {featured.meta && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{featured.meta}</span>
                </>
              )}
            </div>

            <h1 className="mt-3 font-display text-[clamp(2.25rem,3.8vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-zinc-950 dark:text-zinc-50 [text-wrap:balance]">
              {featured.title}
            </h1>

            <p className="mt-4 max-w-[60ch] whitespace-pre-line text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {featured.description}
            </p>

            <p className="mt-3 font-mono text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-full">
              {formatDisplayHost(featured.url)}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={sanitizeLaunchUrl(featured.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 dark:bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 transition-colors hover:bg-[#E11D48] dark:hover:bg-[#E11D48] dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0C0E]"
              >
                <span>ゲームを開く</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#catalog"
                className="inline-flex items-center rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#14161A] px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                一覧を見る
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <a
              href={sanitizeLaunchUrl(featured.url)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${featured.title} を新しいタブで開く`}
              className="group relative block aspect-[3/2] w-full overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-[#0B101B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <CoverImage
                game={featured}
                className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.015]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-90" />
              <div className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-black/75 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white">
                <span>新しいタブで起動</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Full-width summary strip */}
      <div className="mt-10 grid grid-cols-1 gap-4 border-y border-zinc-200/80 dark:border-zinc-800/80 py-5 sm:grid-cols-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">公開作品数</span>
          <span className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
            {totalCount} <span className="text-sm font-normal text-zinc-500">本</span>
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">最新追加</span>
          <span className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 truncate">
            {featured?.title ?? '—'}
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">公開環境</span>
          <span className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            GitHub Pages
          </span>
        </div>
      </div>
    </section>
  );
}
