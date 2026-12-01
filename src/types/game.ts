export interface GameItem {
  id: string;
  title: string;
  url: string;
  description: string;
  coverUrl?: string;
  year: string;
  meta?: string;
  createdAt: number;
}

export type SortOrder = 'newest' | 'title';
export type ViewMode = 'grid' | 'list';
