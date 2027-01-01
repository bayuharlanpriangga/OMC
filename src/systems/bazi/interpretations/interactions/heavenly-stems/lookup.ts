import { BaZiInteractionEntry } from '../../../types';
import { InteractionReading, normalizePairKey } from '../types';
import { STEM_CLASH_READINGS, STEM_COMBINATION_READINGS } from './data';

export function lookupStemInteractionReading(
  interaction: BaZiInteractionEntry
): InteractionReading {
  const key = normalizePairKey(interaction.pairLabel);

  if (interaction.type === 'Stem Combination' && STEM_COMBINATION_READINGS[key]) {
    return STEM_COMBINATION_READINGS[key];
  }
  if (interaction.type === 'Stem Clash' && STEM_CLASH_READINGS[key]) {
    return STEM_CLASH_READINGS[key];
  }

  return {
    summary: interaction.summary,
    portrait: `Interaksi Batang Langit (${interaction.pairLabel || interaction.symbols.join('·')}) bekerja di lapisan luar chart-mu, memengaruhi cara orang menangkap sikap, keputusan, dan gaya komunikasimu.`,
    strength: 'Membuat karakter eksternalmu tampil jelas, responsif, dan mudah membangun momentum.',
    caution: 'Perhatikan agar dinamika eksternal tidak membuatmu terburu-buru mengambil keputusan.',
    advice: 'Jaga konsistensi antara niat batin dan cara kamu menyampaikannya di depan orang lain.',
  };
}
