import type { GlossaryTerm } from '../types/literacy';

// Menyaring istilah kamus berdasarkan kata kunci pencarian (tidak peka huruf besar/kecil)
export function filterGlossaryTerms(
  terms: readonly GlossaryTerm[],
  query: string
): GlossaryTerm[] {
  const normalized = query.trim().toLowerCase();
  // Jika kolom pencarian kosong, tampilkan seluruh daftar istilah
  if (!normalized) {
    return [...terms];
  }

  // Gabungkan judul, kategori, definisi, variasi modus, contoh kasus, dan tips untuk dicocokkan
  const matched = terms.filter((item) => {
    const haystack = [
      item.term,
      item.category,
      item.definition,
      ...item.overview,
      ...item.variants.flatMap((v) => [v.name, v.description]),
      item.sampleExample,
      ...item.realCases,
      ...item.preventionTips,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });

  // Prioritaskan hasil yang cocok langsung pada nama istilah, lalu nama variasi, lalu isi deskripsi
  return matched.sort((a, b) => {
    const scoreOf = (item: GlossaryTerm): number => {
      if (item.term.toLowerCase().includes(normalized)) return 0;
      if (item.variants.some((v) => v.name.toLowerCase().includes(normalized))) {
        return 1;
      }
      return 2;
    };
    return scoreOf(a) - scoreOf(b);
  });
}
