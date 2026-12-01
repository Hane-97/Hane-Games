import type { GameItem } from '../types/game';

export const DEFAULT_GAMES: GameItem[] = [
  {
    id: 'umdrehen-100',
    title: 'UMDREHEN 100',
    url: 'https://hane-97.github.io/UMDREHEN100/',
    description: '合計値トップか「100の倍数」を目指し、10ptで1〜100のカードをめくり合う心理戦。',
    coverUrl: './assets/aistudio/IMG_2894_dcf6de37.jpeg',
    year: '2026',
    meta: '2〜8人用',
    createdAt: 1796085000000,
  },
  {
    id: 'mini-match',
    title: 'ミニマッチ',
    url: 'https://hane-97.github.io/Mini-match/',
    description: '配布されたポイントでステータスを割り振り戦う2人用・自動進行ターン制バトル',
    coverUrl: './assets/aistudio/IMG_2885_d8d5b5e3.jpeg',
    year: '2026',
    meta: '2人用 · 自動進行ターン制バトル',
    createdAt: 1796084000000,
  },
  {
    id: 'vs-chinchiro',
    title: 'イカサマチンチロ',
    url: 'https://hane-97.github.io/VSChinchiro/',
    description: '正々堂々イカサマをする変なルールのチンチロリン',
    coverUrl: './assets/aistudio/IMG_2882_3611959a.jpeg',
    year: '2026',
    meta: '2人用',
    createdAt: 1796083000000,
  },
  {
    id: 'fluctua-arena',
    title: 'FLUCTUA ARENA',
    url: 'https://hane-97.github.io/FLUCTUA-ARENA/',
    description:
      '相場の波を読み切り、最強のビルドで生き残れ。\n毎ターン個別に変動するスキル・ステータス市場から、限られたリソースで戦力を構築する2〜4人プレイターン制バトル',
    coverUrl: './assets/aistudio/IMG_2880_959a9de9.jpeg',
    year: '2026',
    meta: '2〜4人プレイ · ターン制バトル',
    createdAt: 1796082000000,
  },
];
