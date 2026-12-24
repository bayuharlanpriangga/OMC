import type { OriasAstrologyPlanetId } from '@bayuharlanpriangga/orias-ui';
import { ZodiacSign } from '../../types';

export type EssentialDignityKind = 'Domicile' | 'Exaltation' | 'Detriment' | 'Fall';

export interface EssentialDignityInfo {
  kind: EssentialDignityKind;
  labelId: string;
  meaning: string;
}

const DIGNITY_DESCRIPTIONS: Record<EssentialDignityKind, { labelId: string; meaning: string }> = {
  Domicile: {
    labelId: 'Domicile · Di Rumah Sendiri',
    meaning: 'Planet ini berada di zodiak penguasanya sendiri, sehingga karakternya mengalir paling murni, kuat, dan terasa sangat alami dalam dirimu.',
  },
  Exaltation: {
    labelId: 'Exaltation · Posisi Terhormat',
    meaning: 'Planet ini berada di posisi paling cemerlang. Sisi terbaik dan daya dorongnya mudah menonjol serta memberi hasil besar.',
  },
  Detriment: {
    labelId: 'Detriment · Zona Latihan',
    meaning: 'Planet ini bekerja di zodiak yang berlawanan dengan karakter alaminya, sehingga kamu terlatih mencari cara unik dan lebih sadar untuk mengekspresikannya.',
  },
  Fall: {
    labelId: 'Fall · Zona Pendalaman',
    meaning: 'Energi planet ini tidak keluar secara blak-blakan di sini, butuh kesadaran lebih halus, namun saat matang justru melahirkan kepekaan dan ketangguhan istimewa.',
  },
};

const DIGNITY_TABLE: Partial<Record<OriasAstrologyPlanetId, Partial<Record<ZodiacSign, EssentialDignityKind>>>> = {
  sun: { Leo: 'Domicile', Aries: 'Exaltation', Aquarius: 'Detriment', Libra: 'Fall' },
  moon: { Cancer: 'Domicile', Taurus: 'Exaltation', Capricorn: 'Detriment', Scorpio: 'Fall' },
  mercury: { Gemini: 'Domicile', Virgo: 'Domicile', Sagittarius: 'Detriment', Pisces: 'Detriment' },
  venus: { Taurus: 'Domicile', Libra: 'Domicile', Pisces: 'Exaltation', Scorpio: 'Detriment', Aries: 'Detriment', Virgo: 'Fall' },
  mars: { Aries: 'Domicile', Scorpio: 'Domicile', Capricorn: 'Exaltation', Libra: 'Detriment', Taurus: 'Detriment', Cancer: 'Fall' },
  jupiter: { Sagittarius: 'Domicile', Pisces: 'Domicile', Cancer: 'Exaltation', Gemini: 'Detriment', Virgo: 'Detriment', Capricorn: 'Fall' },
  saturn: { Capricorn: 'Domicile', Aquarius: 'Domicile', Libra: 'Exaltation', Cancer: 'Detriment', Leo: 'Detriment', Aries: 'Fall' },
  uranus: { Aquarius: 'Domicile', Scorpio: 'Exaltation', Leo: 'Detriment', Taurus: 'Fall' },
  neptune: { Pisces: 'Domicile', Cancer: 'Exaltation', Virgo: 'Detriment', Capricorn: 'Fall' },
  pluto: { Scorpio: 'Domicile', Leo: 'Exaltation', Taurus: 'Detriment', Aquarius: 'Fall' },
};

export function getEssentialDignity(
  planetId: OriasAstrologyPlanetId,
  sign: ZodiacSign
): EssentialDignityInfo | null {
  const kind = DIGNITY_TABLE[planetId]?.[sign];
  if (!kind) return null;
  const meta = DIGNITY_DESCRIPTIONS[kind];
  return {
    kind,
    labelId: meta.labelId,
    meaning: meta.meaning,
  };
}
