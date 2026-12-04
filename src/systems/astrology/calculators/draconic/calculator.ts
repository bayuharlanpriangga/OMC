import { BirthProfile } from '../../../../types/birth-data';
import {
  AstrologyCalculationSettings,
  SIGN_ELEMENTS,
  SIGN_MODALITIES,
  calculateElementAndModalityBalance,
  calculateNatalChart,
  decomposeDegree,
  getHouseForDegree,
  getSignRuler,
  normalizeAngle,
} from '../natal/calculator';
import { AstrologyCalculationResult, HouseCusp, PlanetPosition } from '../../types';

/**
 * Draconic Chart Calculator
 * Adjusts ALL planetary positions, house cusps, Ascendant, and Midheaven
 * by subtracting the tropical longitude of the North Node (True Node by default),
 * placing the North Node at 0°00' Aries.
 */
export function calculateDraconicChart(
  profile: BirthProfile,
  settings: AstrologyCalculationSettings = {}
): AstrologyCalculationResult {
  const natalResult = calculateNatalChart(profile, {
    ...settings,
    zodiac: 'tropical',
    nodeType: settings.nodeType || 'true',
  });

  const northNode = natalResult.planets.find((p) => p.id === 'north-node' || p.name === 'North Node');
  const nodeOffset = northNode ? northNode.absoluteDegree : 0;

  const shiftPosition = (pos: PlanetPosition): PlanetPosition => {
    const draconicAbs = normalizeAngle(pos.absoluteDegree - nodeOffset);
    const dec = decomposeDegree(draconicAbs);
    return {
      ...pos,
      sign: dec.sign,
      degree: dec.degree,
      minute: dec.minute,
      second: dec.second,
      absoluteDegree: dec.normalized,
      element: SIGN_ELEMENTS[dec.sign],
      modality: SIGN_MODALITIES[dec.sign],
    };
  };

  const draconicHouses: HouseCusp[] = natalResult.houses.map((h) => {
    const draconicAbs = normalizeAngle(h.absoluteDegree - nodeOffset);
    const dec = decomposeDegree(draconicAbs);
    return {
      house: h.house,
      sign: dec.sign,
      degree: dec.degree,
      minute: dec.minute,
      absoluteDegree: dec.normalized,
      ruler: getSignRuler(dec.sign),
    };
  });

  const draconicPlanets: PlanetPosition[] = natalResult.planets.map((planet) => {
    const shifted = shiftPosition(planet);
    const house = natalResult.hasExactTime && draconicHouses.length === 12
      ? getHouseForDegree(shifted.absoluteDegree, draconicHouses)
      : 0;
    return { ...shifted, house };
  });

  const draconicAscendant = natalResult.ascendant ? { ...shiftPosition(natalResult.ascendant), house: 1 } : undefined;
  const draconicMidheaven = natalResult.midheaven ? { ...shiftPosition(natalResult.midheaven), house: 10 } : undefined;
  const { elementBalance, modalityBalance } = calculateElementAndModalityBalance(draconicPlanets);

  return {
    ...natalResult,
    chartType: 'draconic',
    planets: draconicPlanets,
    houses: draconicHouses,
    ascendant: draconicAscendant,
    midheaven: draconicMidheaven,
    elementBalance,
    modalityBalance,
    metadata: {
      ...natalResult.metadata,
    },
  };
}
