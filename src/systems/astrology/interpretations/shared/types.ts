import { ZodiacSign } from '../../types';

export interface PlanetSignReading {
  /** 1-2 kalimat inti yang langsung menangkap karakter personal user */
  summary: string;
  /** Penjelasan psikologis spesifik reaksi Planet/Point × Zodiak pada diri user */
  portrait: string;
  /** Kekuatan unik dari kombinasi ini */
  strength: string;
  /** Tantangan / jebakan khas kombinasi ini */
  shadow: string;
  /** Saran konkret 1 kalimat yang relevan */
  advice: string;
}

export type SignReadingMap = Record<ZodiacSign, PlanetSignReading>;

export interface FiveWayAspectPortrait {
  conjunction: string;
  square: string;
  opposition: string;
  trine: string;
  sextile: string;
}

export type EssentialDignityKind = 'Domicile' | 'Exaltation' | 'Detriment' | 'Fall';

export interface EssentialDignityInfo {
  kind: EssentialDignityKind;
  labelId: string;
  meaning: string;
}
