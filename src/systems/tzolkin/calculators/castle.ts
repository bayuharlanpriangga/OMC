import { CASTLES } from '../data/constants';
import { TzolkinKin } from '../types';

export interface TzolkinCastleResult {
  castle: string;
  colorDirection: string;
}

/**
 * Menghitung Castle (5 istana masing-masing 52 Kin dalam siklus 260 Kin) & kuadran warna harmonik.
 */
export function calculateCastle(destinyKin: TzolkinKin): TzolkinCastleResult {
  const castle = CASTLES[Math.floor((destinyKin.kinNumber - 1) / 52)];
  return {
    castle,
    colorDirection: `${destinyKin.seal.color} Harmonic Quadrant`,
  };
}
