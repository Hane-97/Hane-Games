import { ArrowUpRight, Shuffle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { GameItem } from '../types/game';
import { sanitizeLaunchUrl } from '../utils/url';
import { CoverImage } from './CoverImage';

interface RandomSlotSectionProps {
  games: GameItem[];
}

const TILE_WIDTH = 224;
const TILE_GAP = 16;
const TILE_STEP = TILE_WIDTH + TILE_GAP;
const MIN_SPIN_TILES = 20;

export function RandomSlotSection({ games }: RandomSlotSectionProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const launchLinkRef = useRef<HTMLAnchorElement>(null);
  const timeoutRef = useRef<number | null>(null);

  const [isSpinning, setIsSpinning] = useState(false);
  const [autoOpen, setAutoOpen] = useState(true);
  const [winner, setWinner] = useState<GameItem | null>(null);
  const [translateX, setTranslateX] = useState(0);
  const [useTransition, setUseTransition] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(Math.min(2, Math.max(0, games.length - 1)));

  const lapsForTarget = useMemo(() => {
    if (games.length === 0) {
      return 0;
    }
    return Math.max(3, Math.ceil(MIN_SPIN_TILES / games.length));
  }, [games.length]);

  // Build a horizontal reel sequence repeating the registered games with trailing buffer tiles
  const reelItems = useMemo(() => {
    if (games.length === 0) {
      return [];
    }
    const totalCount = (lapsForTarget + 2) * games.length;
    const items: Array<{ key: string; game: GameItem }> = [];
    for (let i = 0; i < totalCount; i++) {
      const game = games[i % games.length];
      items.push({ key: `${game.id}-${i}`, game });
    }
    return items;
  }, [games, lapsForTarget]);

  const computeOffsetForIndex = (index: number) => {
    const viewportWidth = viewportRef.current?.clientWidth ?? 800;
    return viewportWidth / 2 - (index * TILE_STEP + TILE_WIDTH / 2);
  };

  // Center the initial preview tile on mount and resize when idle
  useEffect(() => {
    const syncCenter = () => {
      if (!isSpinning) {
        setUseTransition(false);
        setTranslateX(computeOffsetForIndex(activeIndex));
      }
    };
    syncCenter();
    window.addEventListener('resize', syncCenter);
    return () => window.removeEventListener('resize', syncCenter);
  }, [activeIndex, isSpinning]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning || games.length === 0) {
      return;
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    const pickedGameIndex = Math.floor(Math.random() * games.length);
    const chosenGame = games[pickedGameIndex];

    // Start near the beginning, then spin at least MIN_SPIN_TILES and land on exact pickedGameIndex
    const startIdx = Math.min(2, Math.max(0, reelItems.length - 1));
    const targetIdx = lapsForTarget * games.length + pickedGameIndex;

    setWinner(null);
    setIsSpinning(true);
    setUseTransition(false);
    setTranslateX(computeOffsetForIndex(startIdx));

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const durationMs = prefersReduced ? 180 : 2500;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setUseTransition(true);
        setActiveIndex(targetIdx);
        setTranslateX(computeOffsetForIndex(targetIdx));
      });
    });

    timeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      setWinner(chosenGame);

      if (autoOpen && launchLinkRef.current) {
        launchLinkRef.current.href = sanitizeLaunchUrl(chosenGame.url);
        launchLinkRef.current.click();
      }
    }, durationMs + 80);
  };

  if (games.length === 0) {
    return null;
  }

  return (
    <section
      id="random-slot"
      aria-label="ランダムでゲームを選ぶ"
      className="mx-auto max-w-[1280px] px-6 py-12 border-t border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="rounded-2xl border border-zinc-200/85 dark:border-zinc-800/85 bg-white dark:bg-[#14161A] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              ランダムで遊ぶ
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              迷ったときはスロットを回して、止まったゲームをそのまま起動できます。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoOpen}
                onChange={(e) => setAutoOpen(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 accent-[#E11D48]"
              />
              <span>停止後に自動で開く</span>
            </label>

            <button
              type="button"
              onClick={handleSpin}
              disabled={isSpinning}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#BE123C] disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#14161A]"
            >
              <Shuffle className={`h-4 w-4 ${isSpinning ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{isSpinning ? '抽選中...' : 'スロットを回す'}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Slot Viewport */}
        <div
          ref={viewportRef}
          className="relative mt-6 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#F6F6F4] dark:bg-[#0B0C0E] py-6"
        >
          {/* Center target indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[236px] -translate-x-1/2 border-x-2 border-[#E11D48]/80 bg-[#E11D48]/[0.03]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0 w-0 border-x-[7px] border-t-[9px] border-x-transparent border-t-[#E11D48]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0 w-0 border-x-[7px] border-b-[9px] border-x-transparent border-b-[#E11D48]" />
          </div>

          {/* Left / Right edge fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F6F6F4] dark:from-[#0B0C0E] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F6F6F4] dark:from-[#0B0C0E] to-transparent"
          />

          {/* Horizontal moving reel */}
          <div
            className="flex items-stretch"
            style={{
              gap: `${TILE_GAP}px`,
              transform: `translate3d(${translateX}px, 0, 0)`,
              transition: useTransition
                ? 'transform 2500ms cubic-bezier(0.12, 0.85, 0.22, 1)'
                : 'none',
            }}
          >
            {reelItems.map((item, idx) => {
              const isSelected = !isSpinning && winner && idx === activeIndex;
              return (
                <div
                  key={item.key}
                  style={{ width: `${TILE_WIDTH}px` }}
                  className={`shrink-0 overflow-hidden rounded-xl border bg-white dark:bg-[#14161A] transition-opacity ${
                    isSelected
                      ? 'border-[#E11D48] opacity-100'
                      : 'border-zinc-200/90 dark:border-zinc-800/90 opacity-85'
                  }`}
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#0B101B]">
                    <CoverImage game={item.game} className="h-full w-full object-cover object-center" />
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                      {item.game.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                      {item.game.meta || item.game.year}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hidden anchor for auto-launch after spin */}
        <a
          ref={launchLinkRef}
          href={winner ? sanitizeLaunchUrl(winner.url) : '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
        >
          auto launch
        </a>

        {/* Result bar */}
        {winner && !isSpinning && (
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#F6F6F4] dark:bg-[#0B0C0E] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#E11D48]">選ばれたゲーム</p>
              <p className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 truncate">
                {winner.title}
              </p>
            </div>

            <a
              href={sanitizeLaunchUrl(winner.url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-50 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 transition-colors hover:bg-[#E11D48] dark:hover:bg-[#E11D48] dark:hover:text-white whitespace-nowrap shrink-0"
            >
              <span>ゲームを開く</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
