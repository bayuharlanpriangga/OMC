import * as Astronomy from 'astronomy-engine';
import {
  AstrologyCalculationResult,
  HouseCusp,
  PlanetPosition,
} from '../../types';
import {
  PLANET_GLYPHS,
  SIGN_ELEMENTS,
  SIGN_MODALITIES,
  getSignRuler,
} from '../../data/constants';
import { computeMcAndAscTropical } from './angles';
import { calculateAspects, calculateElementAndModalityBalance } from './aspects';
import {
  chironEclipticLongitude,
  dateToJulianDayTT,
  eclipticSpeedDegPerDay,
  meanLilithLongitude,
  meanLunarNode,
  planetEclipticLongitude,
  trueLunarNode,
  trueObliquityOfEcliptic,
} from './ephemeris';
import { computeHouseCusps, getHouseForDegree } from '../parameters/houses';
import { decomposeDegree, normalizeAngle } from './math';
import {
  dateToJulianDay,
  formatSiderealTime,
  getGreenwichSiderealTimeHours,
} from './time';
import {
  getZodiacAyanamsa,
  normalizeZodiacSystem,
  shiftLongitudeByAyanamsa,
} from '../parameters/zodiac';

export interface AstrologyCalculationSettings {
  houseSystem?: string;
  zodiac?: string;
  nodeType?: string;
  ramcOverride?: number;
  latitudeOverride?: number;
  longitudeOverride?: number;
}

/**
 * Core astrology chart engine operating directly on an exact UTC instant.
 * Used by Natal, Solar Return, Lunar Return, and Secondary Progressions.
 */
export function calculateAstrologyAtUtc(
  utcDate: Date,
  coords: { latitude: number; longitude: number },
  hasExactTime: boolean,
  settings: AstrologyCalculationSettings = {},
  chartType = 'natal'
): AstrologyCalculationResult {
  const jd = dateToJulianDay(utcDate);
  const jdTT = dateToJulianDayTT(utcDate);
  const obliquity = trueObliquityOfEcliptic(utcDate);
  const zodiac = normalizeZodiacSystem(settings.zodiac);
  const ayanamsa = getZodiacAyanamsa(zodiac, jdTT);
  const toZodiacFrame = (tropicalDeg: number) => shiftLongitudeByAyanamsa(tropicalDeg, ayanamsa);

  const latitude = settings.latitudeOverride ?? coords.latitude;
  const longitude = settings.longitudeOverride ?? coords.longitude;

  const bodyMap: Array<{ id: string; name: string; body?: Astronomy.Body; chiron?: boolean }> = [
    { id: 'sun', name: 'Sun', body: Astronomy.Body.Sun },
    { id: 'moon', name: 'Moon', body: Astronomy.Body.Moon },
    { id: 'mercury', name: 'Mercury', body: Astronomy.Body.Mercury },
    { id: 'venus', name: 'Venus', body: Astronomy.Body.Venus },
    { id: 'mars', name: 'Mars', body: Astronomy.Body.Mars },
    { id: 'jupiter', name: 'Jupiter', body: Astronomy.Body.Jupiter },
    { id: 'saturn', name: 'Saturn', body: Astronomy.Body.Saturn },
    { id: 'uranus', name: 'Uranus', body: Astronomy.Body.Uranus },
    { id: 'neptune', name: 'Neptune', body: Astronomy.Body.Neptune },
    { id: 'pluto', name: 'Pluto', body: Astronomy.Body.Pluto },
    { id: 'chiron', name: 'Chiron', chiron: true },
  ];

  let sunTropicalLon = 0;
  let moonTropicalLon = 0;

  const planetsRaw: Array<{ id: string; name: string; absDeg: number; isRetro: boolean; speed: number }> =
    bodyMap.map(({ id, name, body, chiron }) => {
      const getLon = chiron
        ? (d: Date) => chironEclipticLongitude(d)
        : (d: Date) => planetEclipticLongitude(body as Astronomy.Body, d);
      const tropDeg = getLon(utcDate);
      if (id === 'sun') sunTropicalLon = tropDeg;
      if (id === 'moon') moonTropicalLon = tropDeg;
      const speed = eclipticSpeedDegPerDay(getLon, utcDate);
      const isRetro = id === 'sun' || id === 'moon' ? false : speed < 0;
      return { id, name, absDeg: toZodiacFrame(tropDeg), isRetro, speed };
    });

  // Lunar Nodes (True Node by default — Astro.com / Astro-Seek standard; Mean Node selectable)
  const nodeType: 'true' | 'mean' = settings.nodeType === 'mean' ? 'mean' : 'true';
  const getNodeLon =
    nodeType === 'true'
      ? (d: Date) => trueLunarNode(d)
      : (d: Date) => meanLunarNode(dateToJulianDayTT(d));
  const nodeLon = getNodeLon(utcDate);
  const nodeSpeed = eclipticSpeedDegPerDay(getNodeLon, utcDate);
  const northNodeInFrame = toZodiacFrame(nodeLon);
  planetsRaw.push({
    id: 'north-node',
    name: 'North Node',
    absDeg: northNodeInFrame,
    isRetro: nodeSpeed < 0,
    speed: nodeSpeed,
  });
  planetsRaw.push({
    id: 'south-node',
    name: 'South Node',
    absDeg: normalizeAngle(northNodeInFrame + 180),
    isRetro: nodeSpeed < 0,
    speed: nodeSpeed,
  });

  // Mean Black Moon Lilith (Mean Lunar Apogee, Swiss Ephemeris SE_MEAN_APOG)
  const lilithLon = meanLilithLongitude(utcDate);
  const lilithSpeed = eclipticSpeedDegPerDay(meanLilithLongitude, utcDate);
  planetsRaw.push({
    id: 'lilith',
    name: 'Lilith',
    absDeg: toZodiacFrame(lilithLon),
    isRetro: lilithSpeed < 0,
    speed: lilithSpeed,
  });

  let ascendantDeg = 0;
  let midheavenDeg = 0;
  let houses: HouseCusp[] = [];
  let siderealTimeStr: string | undefined;
  let polarFallback = false;
  const houseSystem = settings.houseSystem || 'placidus';

  if (hasExactTime) {
    const gstHours = getGreenwichSiderealTimeHours(utcDate);
    const lstHours = ((gstHours + longitude / 15) % 24 + 24) % 24;
    const ramc = settings.ramcOverride !== undefined ? normalizeAngle(settings.ramcOverride) : lstHours * 15;
    siderealTimeStr = formatSiderealTime(ramc / 15);

    const { mc: mcTropical, asc: ascTropical, polarFlipped } = computeMcAndAscTropical(
      ramc,
      latitude,
      obliquity
    );
    polarFallback =
      polarFlipped ||
      ((houseSystem === 'placidus' || houseSystem === 'koch') && Math.abs(latitude) > 90 - obliquity);

    ascendantDeg = toZodiacFrame(ascTropical);
    midheavenDeg = toZodiacFrame(mcTropical);

    const cusps = computeHouseCusps(ramc, ascTropical, mcTropical, latitude, obliquity, houseSystem, ayanamsa);
    houses = cusps.map((cuspDeg, idx) => {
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

    // Part of Fortune (Classical Day/Night formula):
    // Day chart = Sun above horizon (Houses 7–12 -> Sun - Asc in [180°, 360°)): Asc + Moon - Sun
    // Night chart = Sun below horizon (Houses 1–6 -> Sun - Asc in [0°, 180°)): Asc + Sun - Moon
    const isDayChart = normalizeAngle(sunTropicalLon - ascTropical) >= 180;
    const pofTropical = isDayChart
      ? normalizeAngle(ascTropical + moonTropicalLon - sunTropicalLon)
      : normalizeAngle(ascTropical + sunTropicalLon - moonTropicalLon);
    planetsRaw.push({
      id: 'fortune',
      name: 'Part of Fortune',
      absDeg: toZodiacFrame(pofTropical),
      isRetro: false,
      speed: 0,
    });
  }

  const planets: PlanetPosition[] = planetsRaw.map((p) => {
    const dec = decomposeDegree(p.absDeg);
    const houseNumber = hasExactTime && houses.length === 12 ? getHouseForDegree(dec.normalized, houses) : 0;
    return {
      id: p.id,
      name: p.name,
      glyph: PLANET_GLYPHS[p.name] || '•',
      sign: dec.sign,
      degree: dec.degree,
      minute: dec.minute,
      second: dec.second,
      absoluteDegree: dec.normalized,
      house: houseNumber,
      isRetrograde: p.isRetro,
      speed: Math.round(p.speed * 1000) / 1000,
      element: SIGN_ELEMENTS[dec.sign],
      modality: SIGN_MODALITIES[dec.sign],
    };
  });

  const { elementBalance, modalityBalance } = calculateElementAndModalityBalance(planets);

  let ascendant: PlanetPosition | undefined;
  let midheaven: PlanetPosition | undefined;

  if (hasExactTime) {
    const ascDec = decomposeDegree(ascendantDeg);
    ascendant = {
      id: 'ascendant',
      name: 'Ascendant',
      glyph: 'AC',
      sign: ascDec.sign,
      degree: ascDec.degree,
      minute: ascDec.minute,
      second: ascDec.second,
      absoluteDegree: ascDec.normalized,
      house: 1,
      isRetrograde: false,
      element: SIGN_ELEMENTS[ascDec.sign],
      modality: SIGN_MODALITIES[ascDec.sign],
    };

    const mcDec = decomposeDegree(midheavenDeg);
    midheaven = {
      id: 'midheaven',
      name: 'Midheaven',
      glyph: 'MC',
      sign: mcDec.sign,
      degree: mcDec.degree,
      minute: mcDec.minute,
      second: mcDec.second,
      absoluteDegree: mcDec.normalized,
      house: 10,
      isRetrograde: false,
      element: SIGN_ELEMENTS[mcDec.sign],
      modality: SIGN_MODALITIES[mcDec.sign],
    };
  }

  const angles = ascendant && midheaven ? [ascendant, midheaven] : [];
  const aspects = calculateAspects(planets, angles);

  return {
    chartType,
    zodiacSystem: zodiac,
    houseSystem,
    hasExactTime,
    planets,
    houses,
    aspects,
    ascendant,
    midheaven,
    elementBalance,
    modalityBalance,
    metadata: {
      julianDay: jd,
      utcTimestamp: utcDate.toISOString(),
      obliquity: Math.round(obliquity * 100000) / 100000,
      ...(ayanamsa > 0 ? { ayanamsa: Math.round(ayanamsa * 100000) / 100000 } : {}),
      nodeType,
      ...(siderealTimeStr ? { siderealTime: siderealTimeStr } : {}),
      ...(polarFallback ? { polarFallback: true } : {}),
    },
  };
}
