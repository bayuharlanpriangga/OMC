export interface InteractionReading {
  /** Ringkasan personal 1-2 kalimat */
  summary: string;
  /** Penjelasan psikologis & dinamika nyata interaksi ini */
  portrait: string;
  /** Sisi positif / peluang yang lahir dari interaksi ini */
  strength: string;
  /** Tantangan / jebakan khasnya */
  caution: string;
  /** Saran konkret untuk mengelolanya */
  advice: string;
}

export function normalizePairKey(pairLabel?: string): string {
  if (!pairLabel) return '';
  return pairLabel
    .split(/[–\-·\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .sort()
    .join(':');
}
