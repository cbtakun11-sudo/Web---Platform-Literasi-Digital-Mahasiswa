import type { ArticlesTab, PageId } from '../types/literacy';

export interface RouteState {
  page: PageId;
  articleId: string | null;
  termId: string | null;
  articlesTab: ArticlesTab;
}

export type TransitionKind =
  | 'mount'
  | 'lateral'
  | 'drill-in'
  | 'drill-out'
  | 'cross-detail'
  | 'none';

export interface PageTransitionMeta {
  kind: TransitionKind;
  direction: 1 | -1 | 0;
}

// Urutan menu utama untuk menentukan arah animasi geser (kiri atau kanan)
export const PAGE_ORDER: readonly PageId[] = [
  'beranda',
  'artikel',
  'etika',
  'kuis',
] as const;

export function getPageIndex(page: PageId): number {
  const index = PAGE_ORDER.indexOf(page);
  return index === -1 ? 0 : index;
}

// Mengecek apakah rute saat ini adalah halaman baca detail artikel atau detail kamus
export function isDetailRoute(route: RouteState): boolean {
  return (
    route.page === 'artikel' &&
    (route.articleId !== null || route.termId !== null)
  );
}

// Menghasilkan kunci unik layar aktif untuk memicu animasi transisi halaman
export function getRouteTransitionKey(route: RouteState): string {
  if (route.page === 'artikel') {
    if (route.articleId) {
      return `artikel-detail:${route.articleId}`;
    }
    if (route.termId) {
      return `istilah-detail:${route.termId}`;
    }
    return 'artikel-list';
  }
  return route.page;
}

// Menghitung jenis dan arah animasi perpindahan antar halaman/tab menu
export function computePageTransition(
  prev: RouteState,
  next: RouteState
): PageTransitionMeta {
  if (getRouteTransitionKey(prev) === getRouteTransitionKey(next)) {
    return { kind: 'none', direction: 0 };
  }

  const prevIsDetail = isDetailRoute(prev);
  const nextIsDetail = isDetailRoute(next);

  // Masuk dari daftar ke halaman detail
  if (!prevIsDetail && nextIsDetail) {
    return { kind: 'drill-in', direction: 1 };
  }

  // Kembali dari halaman detail ke daftar atau pindah ke menu lain
  if (prevIsDetail && !nextIsDetail) {
    if (next.page === 'artikel') {
      return { kind: 'drill-out', direction: -1 };
    }
    const direction =
      getPageIndex(next.page) >= getPageIndex(prev.page) ? 1 : -1;
    return { kind: 'lateral', direction };
  }

  // Pindah langsung antar detail artikel/istilah lain
  if (prevIsDetail && nextIsDetail) {
    return { kind: 'cross-detail', direction: 1 };
  }

  // Perpindahan antar tab utama (Beranda <-> Artikel <-> Etika <-> Kuis)
  const prevIdx = getPageIndex(prev.page);
  const nextIdx = getPageIndex(next.page);
  return {
    kind: 'lateral',
    direction: nextIdx >= prevIdx ? 1 : -1,
  };
}
