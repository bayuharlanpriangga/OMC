import { BirthProfile } from '../../../types/birth-data';
import { AstrologyCalculationResult, HouseCusp, PlanetPosition } from '../types';
import { SIGN_ELEMENTS, SIGN_MODALITIES, getSignRuler } from '../data/constants';
import { calculateAspects, calculateElementAndModalityBalance } from './core/aspects';
import { AstrologyCalculationSettings } from './core/engine';
import { decomposeDegree, normalizeAngle } from './core/math';
import { getHouseForDegree, wholeSignCusps } from './parameters/houses';
import { calculateNatalChart } from './natal';

/**
 * Draconic Chart Calculator
 * Adjusts ALL planetary positions, house cusps, Ascendant, and Midheaven
 * by subtracting the tropical longitude of the North Node (True Node by default),
 * placing the North Node at 0°00' Aries.
 *
 * For Whole Sign houses, recomputes 0° cusps from the Draconic Ascendant sign
 * (so House 1 always starts cleanly at 0°00' of the Draconic Rising sign).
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

  const draconicAscendant = natalResult.ascendant
    ? { ...shiftPosition(natalResult.ascendant), house: 1 }
    : undefined;
  const draconicMidheaven = natalResult.midheaven
    ? { ...shiftPosition(natalResult.midheaven), house: 10 }
    : undefined;

  let draconicHouses: HouseCusp[] = [];
  if (natalResult.hasExactTime && natalResult.houses.length === 12) {
    if (natalResult.houseSystem === 'whole-sign' && draconicAscendant) {
      const wsCusps = wholeSignCusps(draconicAscendant.absoluteDegree);
      draconicHouses = wsCusps.map((cuspDeg, idx) => {
        const dec = decomposeDegree(cuspDeg);
        return {
          house: idx + 1,
          sign: dec.sign,
          degree: dec.degree,
          minute: dec.minute,
          absoluteDegree: dec.normalized,
          ruler: getSignRuler(dec.sign),
        };
      });
    } else {
      draconicHouses = natalResult.houses.map((h) => {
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
    }
  }

  const draconicPlanets: PlanetPosition[] = natalResult.planets.map((planet) => {
    const shifted = shiftPosition(planet);
    const house =
      natalResult.hasExactTime && draconicHouses.length === 12
        ? getHouseForDegree(shifted.absoluteDegree, draconicHouses)
        : 0;
    return { ...shifted, house };
  });

  const { elementBalance, modalityBalance } = calculateElementAndModalityBalance(draconicPlanets);
  const draconicAngles = draconicAscendant && draconicMidheaven ? [draconicAscendant, draconicMidheaven] : [];
  const aspects = calculateAspects(draconicPlanets, draconicAngles);

  return {
    ...natalResult,
    chartType: 'draconic',
    planets: draconicPlanets,
    houses: draconicHouses,
    aspects,
    ascendant: draconicAscendant,
    midheaven: draconicMidheaven,
    elementBalance,
    modalityBalance,
    metadata: {
      ...natalResult.metadata,
    },
  };
}
