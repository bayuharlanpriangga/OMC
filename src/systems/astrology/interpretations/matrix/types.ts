import { ZodiacSign } from '../../types';

export interface PlanetSignReading {
  /** 1-2 kalimat inti yang langsung menangkap karakter personal user */
  summary: string;
  /** Penjelasan psikologis spesifik reaksi Planet × Zodiak pada diri user */
  portrait: string;
  /** Kekuatan unik dari kombinasi ini */
  strength: string;
  /** Tantangan / jebakan khas kombinasi ini */
  shadow: string;
  /** Saran konkret 1 kalimat yang relevan */
  advice: string;
}

export type SignReadingMap = Record<ZodiacSign, PlanetSignReading>;
