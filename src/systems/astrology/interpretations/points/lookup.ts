import type { OriasAstrologyPlanetId } from '@bayuharlanpriangga/orias-ui';
import { ZodiacSign } from '../../types';
import { PlanetSignReading, SignReadingMap } from '../shared/types';
import {
  ASCENDANT_SIGN_MATRIX,
  CHIRON_SIGN_MATRIX,
  FORTUNE_SIGN_MATRIX,
  LILITH_SIGN_MATRIX,
  NORTH_NODE_SIGN_MATRIX,
  SOUTH_NODE_SIGN_MATRIX,
} from './data';

export const POINT_SIGN_MATRIX: Partial<Record<OriasAstrologyPlanetId, SignReadingMap>> = {
  'north-node': NORTH_NODE_SIGN_MATRIX,
  'south-node': SOUTH_NODE_SIGN_MATRIX,
  chiron: CHIRON_SIGN_MATRIX,
  lilith: LILITH_SIGN_MATRIX,
  fortune: FORTUNE_SIGN_MATRIX,
};

export function getPointSignReading(
  pointId: OriasAstrologyPlanetId,
  sign: ZodiacSign
): PlanetSignReading {
  const map = POINT_SIGN_MATRIX[pointId] || NORTH_NODE_SIGN_MATRIX;
  return map[sign];
}

export function getAscendantSignReading(sign: ZodiacSign): PlanetSignReading {
  return ASCENDANT_SIGN_MATRIX[sign];
}
