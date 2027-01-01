import type { OriasAstrologyPlanetId } from '@bayuharlanpriangga/orias-ui';
import { ZodiacSign } from '../../types';
import { getPointSignReading } from '../points/lookup';
import {
  EssentialDignityInfo,
  PlanetSignReading,
  SignReadingMap,
} from '../shared/types';
import {
  DIGNITY_DESCRIPTIONS,
  DIGNITY_TABLE,
  JUPITER_SIGN_MATRIX,
  MARS_SIGN_MATRIX,
  MERCURY_SIGN_MATRIX,
  MOON_SIGN_MATRIX,
  NEPTUNE_SIGN_MATRIX,
  PLUTO_SIGN_MATRIX,
  SATURN_SIGN_MATRIX,
  SUN_SIGN_MATRIX,
  URANUS_SIGN_MATRIX,
  VENUS_SIGN_MATRIX,
} from './data';

export const MAJOR_PLANET_SIGN_MATRIX: Partial<Record<OriasAstrologyPlanetId, SignReadingMap>> = {
  sun: SUN_SIGN_MATRIX,
  moon: MOON_SIGN_MATRIX,
  mercury: MERCURY_SIGN_MATRIX,
  venus: VENUS_SIGN_MATRIX,
  mars: MARS_SIGN_MATRIX,
  jupiter: JUPITER_SIGN_MATRIX,
  saturn: SATURN_SIGN_MATRIX,
  uranus: URANUS_SIGN_MATRIX,
  neptune: NEPTUNE_SIGN_MATRIX,
  pluto: PLUTO_SIGN_MATRIX,
};

export function getPlanetSignReading(
  planetId: OriasAstrologyPlanetId,
  sign: ZodiacSign
): PlanetSignReading {
  const major = MAJOR_PLANET_SIGN_MATRIX[planetId];
  if (major) return major[sign];
  return getPointSignReading(planetId, sign);
}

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
