import { ArrowUpRight } from 'lucide-react';
import type { GameItem } from '../types/game';
import { sanitizeLaunchUrl } from '../utils/url';

interface HeaderProps {
  featured: GameItem | null;
}

export function Header({ featured }: HeaderProps) {
  return (
    <header className="border-b border-zinc-200/80 dark:border-zinc-800/80 bg-[#F6F6F4]/95 dark:bg-[#0B0C0E]/95">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
        >
          Game Shelf
        </a>

        <nav
          aria-label="メインナビゲーション"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          <a
            href="#top"
            className="hover:text-zinc-950 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
          >
            最新作
          </a>
          <a
            href="#catalog"
            className="hover:text-zinc-950 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
          >
            ゲーム一覧
          </a>
          <a
            href="#random-slot"
            className="hover:text-zinc-950 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-sm"
          >
            ランダム
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          {featured ? (
            <a
              href={sanitizeLaunchUrl(featured.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D48] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#BE123C] active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0C0E]"
            >
              <span>最新作を遊ぶ</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <a
              href="#catalog"
              className="inline-flex items-center rounded-lg bg-[#E11D48] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#BE123C] whitespace-nowrap shrink-0"
            >
              一覧を見る
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
