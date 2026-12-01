import { useEffect, useMemo, useState } from 'react';
import { GameCard } from './components/GameCard';
import { GameListRow } from './components/GameListRow';
import { Header } from './components/Header';
import { HeroSpotlight } from './components/HeroSpotlight';
import { RandomSlotSection } from './components/RandomSlotSection';
import { Toolbar } from './components/Toolbar';
import { DEFAULT_GAMES } from './data/defaultGames';
import type { SortOrder, ViewMode } from './types/game';

const THEME_KEY = 'game-shelf-theme-v1';

function loadInitialTheme(): boolean {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') {
      return true;
    }
    if (saved === 'light') {
      return false;
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
}

export default function App() {
  const games = DEFAULT_GAMES;
  const [isDark, setIsDark] = useState<boolean>(loadInitialTheme);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const featuredGame = useMemo(() => {
    if (games.length === 0) {
      return null;
    }
    return [...games].sort((a, b) => b.createdAt - a.createdAt)[0];
  }, [games]);

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = games.filter((game) => {
      if (!query) {
        return true;
      }
      return (
        game.title.toLowerCase().includes(query) ||
        game.description.toLowerCase().includes(query) ||
        game.url.toLowerCase().includes(query) ||
        (game.meta?.toLowerCase().includes(query) ?? false)
      );
    });

    return [...list].sort((a, b) => {
      if (sortOrder === 'newest') {
        return b.createdAt - a.createdAt;
      }
      return a.title.localeCompare(b.title, 'ja');
    });
  }, [games, searchQuery, sortOrder]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F4] text-[#111315] dark:bg-[#0B0C0E] dark:text-[#F2F3F5] transition-colors">
      <Header featured={featuredGame} />

      <main className="flex-1">
        <HeroSpotlight featured={featuredGame} totalCount={games.length} />

        <section id="catalog" aria-label="登録ゲーム一覧" className="pb-14">
          <Toolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
          />

          <div className="mx-auto max-w-[1280px] px-6">
            {filteredGames.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14161A] px-6 py-14 text-center">
                <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  該当するゲームが見つかりません
                </p>
                <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                  検索キーワードを変更してお試しください。
                </p>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-5 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    検索をクリア
                  </button>
                )}
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredGames.map((game) => (
                  <GameListRow key={game.id} game={game} />
                ))}
              </div>
            )}
          </div>
        </section>

        <RandomSlotSection games={games} />
      </main>

      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-6">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row">
          <span>Game Shelf — Personal Game Directory</span>
          <span>Static Web App · GitHub Pages Ready</span>
        </div>
      </footer>
    </div>
  );
}
