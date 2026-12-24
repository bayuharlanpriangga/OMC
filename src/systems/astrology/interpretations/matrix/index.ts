import type { OriasAstrologyPlanetId } from '@bayuharlanpriangga/orias-ui';
import { ZodiacSign } from '../../types';
import { PlanetSignReading, SignReadingMap } from './types';
import {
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
} from './planets';
import {
  ASCENDANT_SIGN_MATRIX,
  CHIRON_SIGN_MATRIX,
  FORTUNE_SIGN_MATRIX,
  LILITH_SIGN_MATRIX,
  NORTH_NODE_SIGN_MATRIX,
  SOUTH_NODE_SIGN_MATRIX,
} from './point';

export { getEssentialDignity, type EssentialDignityInfo, type EssentialDignityKind } from './dignity';
export { ASCENDANT_SIGN_MATRIX } from './point';
export {
  MAJOR_ASPECT_PAIRS,
  POINT_ASPECT_PAIRS,
  type FiveWayAspectPortrait,
} from './aspects';
export type { PlanetSignReading, SignReadingMap } from './types';

export const PLANET_SIGN_MATRIX: Record<OriasAstrologyPlanetId, SignReadingMap> = {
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
  'north-node': NORTH_NODE_SIGN_MATRIX,
  'south-node': SOUTH_NODE_SIGN_MATRIX,
  chiron: CHIRON_SIGN_MATRIX,
  lilith: LILITH_SIGN_MATRIX,
  fortune: FORTUNE_SIGN_MATRIX,
};

export function getPlanetSignReading(
  planetId: OriasAstrologyPlanetId,
  sign: ZodiacSign
): PlanetSignReading {
  return PLANET_SIGN_MATRIX[planetId][sign];
}

export function getAscendantSignReading(sign: ZodiacSign): PlanetSignReading {
  return ASCENDANT_SIGN_MATRIX[sign];
}
