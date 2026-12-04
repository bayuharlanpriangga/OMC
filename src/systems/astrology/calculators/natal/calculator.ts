import * as Astronomy from 'astronomy-engine';
import * as ephemeris from 'ephemeris';
import { BirthProfile } from '../../../../types/birth-data';
import {
  AstrologyCalculationResult,
  PlanetPosition,
  HouseCusp,
  ChartAspect,
  ZodiacSign,
  AstrologicalElement,
  AstrologicalModality,
  AspectType,
} from '../../types';

export const ZODIAC_SIGNS: ZodiacSign[] = [
  'Aries', 'Taurus', 'Gemini', 'Cancer',
  'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces',
];

export const SIGN_GLYPHS: Record<ZodiacSign, string> = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓',
};

export const PLANET_GLYPHS: Record<string, string> = {
  Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂',
  Jupiter: '♃', Saturn: '♄', Uranus: '♅', Neptune: '♆', Pluto: '♇',
  NorthNode: '☊', Chiron: '⚷', Ascendant: 'AC', Midheaven: 'MC',
};

export const SIGN_ELEMENTS: Record<ZodiacSign, AstrologicalElement> = {
  Aries: 'Fire', Leo: 'Fire', Sagittarius: 'Fire',
  Taurus: 'Earth', Virgo: 'Earth', Capricorn: 'Earth',
  Gemini: 'Air', Libra: 'Air', Aquarius: 'Air',
  Cancer: 'Water', Scorpio: 'Water', Pisces: 'Water',
};

export const SIGN_MODALITIES: Record<ZodiacSign, AstrologicalModality> = {
  Aries: 'Cardinal', Cancer: 'Cardinal', Libra: 'Cardinal', Capricorn: 'Cardinal',
  Taurus: 'Fixed', Leo: 'Fixed', Scorpio: 'Fixed', Aquarius: 'Fixed',
  Gemini: 'Mutable', Virgo: 'Mutable', Sagittarius: 'Mutable', Pisces: 'Mutable',
};

const MAJOR_PLANET_IDS = new Set([
  'sun', 'moon', 'mercury', 'venus', 'mars',
  'jupiter', 'saturn', 'uranus', 'neptune', 'pluto',
]);

// ---------------------------------------------------------------------------
// Small trig & angle helpers (degrees)
// ---------------------------------------------------------------------------
const toRad = (deg: number): number => deg * (Math.PI / 180);
const toDeg = (rad: number): number => rad * (180 / Math.PI);
const sinD = (deg: number): number => Math.sin(toRad(deg));
const cosD = (deg: number): number => Math.cos(toRad(deg));
const tanD = (deg: number): number => Math.tan(toRad(deg));

export function normalizeAngle(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

export function shortestSignedAngleDiff(a: number, b: number): number {
  let d = normalizeAngle(a) - normalizeAngle(b);
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
}

export function degreeToSign(degree: number): ZodiacSign {
  const norm = normalizeAngle(degree);
  const signIndex = Math.floor(norm / 30);
  return ZODIAC_SIGNS[signIndex % 12];
}

export function decomposeDegree(absDeg: number): {
  sign: ZodiacSign;
  degree: number;
  minute: number;
  second: number;
  normalized: number;
} {
  const norm = normalizeAngle(absDeg);
  const totalSeconds = Math.round(norm * 3600) % (360 * 3600);
  const signIndex = Math.floor(totalSeconds / (30 * 3600)) % 12;
  const remInSignSec = totalSeconds % (30 * 3600);
  const degree = Math.floor(remInSignSec / 3600);
  const minute = Math.floor((remInSignSec % 3600) / 60);
  const second = remInSignSec % 60;
  return {
    sign: ZODIAC_SIGNS[signIndex],
    degree,
    minute,
    second,
    normalized: norm,
  };
}

// ---------------------------------------------------------------------------
// Timezone-aware local civil time -> UTC conversion.
// ---------------------------------------------------------------------------
export function zonedCivilTimeToUtc(
  year: number, month: number, day: number, hour: number, minute: number,
  timeZone: string
): Date {
  const guess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));

  try {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    const parts = dtf.formatToParts(guess).reduce((acc: Record<string, string>, p) => {
      if (p.type !== 'literal') acc[p.type] = p.value;
      return acc;
    }, {});
    const renderedAsUtc = Date.UTC(
      parseInt(parts.year, 10),
      parseInt(parts.month, 10) - 1,
      parseInt(parts.day, 10),
      parts.hour === '24' ? 0 : parseInt(parts.hour, 10),
      parseInt(parts.minute, 10),
      parseInt(parts.second, 10)
    );
    const diffMs = renderedAsUtc - guess.getTime();
    const firstPass = new Date(guess.getTime() - diffMs);

    // Second pass around DST transitions so the resolved UTC instant formats back to the exact civil time.
    const parts2 = dtf.formatToParts(firstPass).reduce((acc: Record<string, string>, p) => {
      if (p.type !== 'literal') acc[p.type] = p.value;
      return acc;
    }, {});
    const rendered2 = Date.UTC(
      parseInt(parts2.year, 10),
      parseInt(parts2.month, 10) - 1,
      parseInt(parts2.day, 10),
      parts2.hour === '24' ? 0 : parseInt(parts2.hour, 10),
      parseInt(parts2.minute, 10),
      parseInt(parts2.second, 10)
    );
    const diff2 = rendered2 - guess.getTime();
    return new Date(firstPass.getTime() - diff2);
  } catch {
    return guess;
  }
}

export function dateToJulianDay(date: Date): number {
  return 2451545.0 + (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
}

// ---------------------------------------------------------------------------
// Mean obliquity of the ecliptic (Meeus / Laskar, ch. 22)
// ---------------------------------------------------------------------------
export function obliquityOfEcliptic(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const seconds = 46.815 * T + 0.00059 * T * T - 0.001813 * T * T * T;
  return 23 + 26 / 60 + 21.448 / 3600 - seconds / 3600;
}

// ---------------------------------------------------------------------------
// Sidereal zodiac (Chitrapaksha / Lahiri ayanamsa) from continuous Julian Day.
// ---------------------------------------------------------------------------
export function lahiriAyanamsa(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const yearsSinceJ2000 = (jd - 2451545.0) / 365.24219878;
  return 23.85709233 + 0.013969713 * yearsSinceJ2000 + 0.0003086 * T * T;
}

// ---------------------------------------------------------------------------
// Mean & True Lunar North Node
// ---------------------------------------------------------------------------
export function meanLunarNode(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const omega =
    125.0445479 -
    1934.1362891 * T +
    0.0020754 * T * T +
    (T ** 3) / 467441 -
    (T ** 4) / 60616000;
  return normalizeAngle(omega);
}

export function trueLunarNode(date: Date): number {
  const dt = 60 * 1000;
  const pos = (d: Date) => Astronomy.Ecliptic(Astronomy.GeoMoon(d)).vec;
  const a = pos(new Date(date.getTime() - dt));
  const b = pos(new Date(date.getTime() + dt));
  const r = pos(date);
  const v = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
  const hx = r.y * v.z - r.z * v.y;
  const hy = r.z * v.x - r.x * v.z;
  return normalizeAngle((Math.atan2(hx, -hy) * 180) / Math.PI);
}

// ---------------------------------------------------------------------------
// Chiron & Major Planet Longitudes
// ---------------------------------------------------------------------------
export function chironEclipticLongitude(date: Date): number {
  const r: any = ephemeris.getPlanet('chiron', date, 0, 0, 0);
  return normalizeAngle(r.observed.chiron.apparentLongitudeDd);
}

export function planetEclipticLongitude(body: Astronomy.Body, date: Date): number {
  if (body === Astronomy.Body.Sun) {
    return normalizeAngle(Astronomy.SunPosition(date).elon);
  }
  if (body === Astronomy.Body.Moon) {
    return normalizeAngle(Astronomy.EclipticGeoMoon(date).lon);
  }
  const vec = Astronomy.GeoVector(body, date, true);
  return normalizeAngle(Astronomy.Ecliptic(vec).elon);
}

/** Apparent planetary speed in degrees/day using symmetric 6-hour difference. */
function eclipticSpeedDegPerDay(getLon: (d: Date) => number, date: Date): number {
  const halfStepHours = 6;
  const dtMs = halfStepHours * 3600 * 1000;
  const before = getLon(new Date(date.getTime() - dtMs));
  const after = getLon(new Date(date.getTime() + dtMs));
  const delta = shortestSignedAngleDiff(after, before);
  return delta / ((halfStepHours * 2) / 24); // deg per day
}

// ---------------------------------------------------------------------------
// Sidereal Time & Angles (Tropical Ecliptic Frame)
// ---------------------------------------------------------------------------
export function getGreenwichSiderealTimeHours(date: Date): number {
  return Astronomy.SiderealTime(date);
}

export function computeMcAndAscTropical(
  ramc: number,
  latitude: number,
  obliquity: number
): { mc: number; asc: number } {
  const mc = normalizeAngle(toDeg(Math.atan2(sinD(ramc), cosD(ramc) * cosD(obliquity))));
  const asc = normalizeAngle(
    toDeg(Math.atan2(cosD(ramc), -(sinD(ramc) * cosD(obliquity) + tanD(latitude) * sinD(obliquity))))
  );
  return { mc, asc };
}

function raToEclipticLon(raDeg: number, obliquity: number): number {
  return normalizeAngle(toDeg(Math.atan2(sinD(raDeg), cosD(raDeg) * cosD(obliquity))));
}

function eclipticLonToDeclinationDeg(lonDeg: number, obliquity: number): number {
  return toDeg(Math.asin(Math.max(-1, Math.min(1, sinD(obliquity) * sinD(lonDeg)))));
}

// ---------------------------------------------------------------------------
// House systems (computed strictly in Tropical frame, then shifted if Sidereal)
// ---------------------------------------------------------------------------
function porphyryCusps(ascendant: number, midheaven: number): number[] {
  const ic = normalizeAngle(midheaven + 180);
  const desc = normalizeAngle(ascendant + 180);

  const q1 = normalizeAngle(ic - ascendant); // Asc -> IC
  const q2 = normalizeAngle(desc - ic); // IC -> Desc
  const q3 = normalizeAngle(midheaven - desc); // Desc -> MC
  const q4 = normalizeAngle(ascendant - midheaven); // MC -> Asc

  return [
    ascendant,
    normalizeAngle(ascendant + q1 / 3),
    normalizeAngle(ascendant + (2 * q1) / 3),
    ic,
    normalizeAngle(ic + q2 / 3),
    normalizeAngle(ic + (2 * q2) / 3),
    desc,
    normalizeAngle(desc + q3 / 3),
    normalizeAngle(desc + (2 * q3) / 3),
    midheaven,
    normalizeAngle(midheaven + q4 / 3),
    normalizeAngle(midheaven + (2 * q4) / 3),
  ];
}

/**
 * Standard Placidus house system (true iterative semi-arc trisection).
 * Falls back gracefully to Porphyry if a cusp becomes circumpolar (|lat| > ~66.5°).
 */
function placidusCuspsTropical(
  ramc: number,
  ascendant: number,
  midheaven: number,
  latitude: number,
  obliquity: number
): number[] {
  const solveCusp = (baseOffsetDeg: number, fraction: number): number | null => {
    const baseRa = normalizeAngle(ramc + baseOffsetDeg);
    let ra = baseRa;
    for (let i = 0; i < 40; i++) {
      const lon = raToEclipticLon(ra, obliquity);
      const dec = eclipticLonToDeclinationDeg(lon, obliquity);
      const x = tanD(latitude) * tanD(dec);
      if (Math.abs(x) >= 0.99999) return null; // Circumpolar failure
      const ad = toDeg(Math.asin(x));
      const nextRa = normalizeAngle(baseRa + fraction * ad);
      if (Math.abs(shortestSignedAngleDiff(nextRa, ra)) < 1e-6) {
        return raToEclipticLon(nextRa, obliquity);
      }
      ra = nextRa;
    }
    return raToEclipticLon(ra, obliquity);
  };

  const h11 = solveCusp(30, 1 / 3);
  const h12 = solveCusp(60, 2 / 3);
  const h2 = solveCusp(120, 2 / 3);
  const h3 = solveCusp(150, 1 / 3);

  if (h11 === null || h12 === null || h2 === null || h3 === null) {
    return porphyryCusps(ascendant, midheaven);
  }

  const ic = normalizeAngle(midheaven + 180);
  const desc = normalizeAngle(ascendant + 180);

  return [
    ascendant,
    h2,
    h3,
    ic,
    normalizeAngle(h11 + 180),
    normalizeAngle(h12 + 180),
    desc,
    normalizeAngle(h2 + 180),
    normalizeAngle(h3 + 180),
    midheaven,
    h11,
    h12,
  ];
}

/**
 * Standard Koch (Birthplace) house system:
 * Trisects the Midheaven's diurnal semi-arc (`90° + AD_MC`) into thirds along the horizon.
 */
function kochCuspsTropical(
  ramc: number,
  ascendant: number,
  midheaven: number,
  latitude: number,
  obliquity: number
): number[] {
  const decMC = eclipticLonToDeclinationDeg(midheaven, obliquity);
  const x = tanD(latitude) * tanD(decMC);
  if (Math.abs(x) >= 0.99999) {
    return porphyryCusps(ascendant, midheaven);
  }
  const adMC = toDeg(Math.asin(x));
  const dsa = 90 + adMC;
  const k = dsa / 3;

  const horizonLon = (lst: number) =>
    normalizeAngle(
      toDeg(Math.atan2(cosD(lst), -(sinD(lst) * cosD(obliquity) + tanD(latitude) * sinD(obliquity))))
    );

  const h11 = horizonLon(ramc - 2 * k);
  const h12 = horizonLon(ramc - k);
  const h2 = horizonLon(ramc + k);
  const h3 = horizonLon(ramc + 2 * k);

  const ic = normalizeAngle(midheaven + 180);
  const desc = normalizeAngle(ascendant + 180);

  return [
    ascendant,
    h2,
    h3,
    ic,
    normalizeAngle(h11 + 180),
    normalizeAngle(h12 + 180),
    desc,
    normalizeAngle(h2 + 180),
    normalizeAngle(h3 + 180),
    midheaven,
    h11,
    h12,
  ];
}

function equalHouseCusps(ascendant: number): number[] {
  return Array.from({ length: 12 }, (_, i) => normalizeAngle(ascendant + i * 30));
}

function wholeSignCusps(ascendant: number): number[] {
  const signStart = Math.floor(normalizeAngle(ascendant) / 30) * 30;
  return Array.from({ length: 12 }, (_, i) => normalizeAngle(signStart + i * 30));
}

export function computeHouseCusps(
  ramc: number,
  ascTropical: number,
  mcTropical: number,
  latitude: number,
  obliquity: number,
  houseSystem: string,
  ayanamsa: number
): number[] {
  const shift = (deg: number) => normalizeAngle(deg - ayanamsa);
  const ascTarget = shift(ascTropical);

  let tropicalCusps: number[];
  switch (houseSystem) {
    case 'whole-sign':
      return wholeSignCusps(ascTarget);
    case 'equal':
      return equalHouseCusps(ascTarget);
    case 'koch':
      tropicalCusps = kochCuspsTropical(ramc, ascTropical, mcTropical, latitude, obliquity);
      return tropicalCusps.map(shift);
    case 'placidus':
    default:
      tropicalCusps = placidusCuspsTropical(ramc, ascTropical, mcTropical, latitude, obliquity);
      return tropicalCusps.map(shift);
  }
}

export function formatSiderealTime(lstHours: number): string {
  const normH = ((lstHours % 24) + 24) % 24;
  const totalSec = Math.round(normH * 3600) % 86400;
  const hh = Math.floor(totalSec / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export function calculateElementAndModalityBalance(planets: PlanetPosition[]): {
  elementBalance: Record<AstrologicalElement, number>;
  modalityBalance: Record<AstrologicalModality, number>;
} {
  const elementBalance: Record<AstrologicalElement, number> = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
  const modalityBalance: Record<AstrologicalModality, number> = { Cardinal: 0, Fixed: 0, Mutable: 0 };

  const majorPlanets = planets.filter((p) => MAJOR_PLANET_IDS.has(p.id));
  const source = majorPlanets.length > 0 ? majorPlanets : planets;

  source.forEach((p) => {
    elementBalance[p.element] = (elementBalance[p.element] || 0) + 1;
    modalityBalance[p.modality] = (modalityBalance[p.modality] || 0) + 1;
  });

  return { elementBalance, modalityBalance };
}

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
  const obliquity = obliquityOfEcliptic(jd);
  const zodiac = settings.zodiac === 'sidereal' ? 'sidereal' : 'tropical';
  const ayanamsa = zodiac === 'sidereal' ? lahiriAyanamsa(jd) : 0;
  const toZodiacFrame = (tropicalDeg: number) => normalizeAngle(tropicalDeg - ayanamsa);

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

  const planetsRaw = bodyMap.map(({ id, name, body, chiron }) => {
    const getLon = chiron
      ? (d: Date) => chironEclipticLongitude(d)
      : (d: Date) => planetEclipticLongitude(body as Astronomy.Body, d);
    const absDeg = getLon(utcDate);
    const speed = eclipticSpeedDegPerDay(getLon, utcDate);
    const isRetro = id === 'sun' || id === 'moon' ? false : speed < 0;
    return { id, name, absDeg: toZodiacFrame(absDeg), isRetro, speed };
  });

  const useTrueNode = settings.nodeType === 'true';
  const getNodeLon = useTrueNode
    ? (d: Date) => trueLunarNode(d)
    : (d: Date) => meanLunarNode(dateToJulianDay(d));
  const nodeLon = getNodeLon(utcDate);
  const nodeSpeed = eclipticSpeedDegPerDay(getNodeLon, utcDate);
  planetsRaw.push({
    id: 'north-node',
    name: 'North Node',
    absDeg: toZodiacFrame(nodeLon),
    isRetro: nodeSpeed < 0,
    speed: nodeSpeed,
  });

  let ascendantDeg = 0;
  let midheavenDeg = 0;
  let houses: HouseCusp[] = [];
  let siderealTimeStr: string | undefined;
  const houseSystem = settings.houseSystem || 'placidus';

  if (hasExactTime) {
    const gstHours = getGreenwichSiderealTimeHours(utcDate);
    const lstHours = ((gstHours + longitude / 15) % 24 + 24) % 24;
    const ramc = settings.ramcOverride !== undefined ? normalizeAngle(settings.ramcOverride) : lstHours * 15;
    siderealTimeStr = formatSiderealTime(ramc / 15);

    const { mc: mcTropical, asc: ascTropical } = computeMcAndAscTropical(ramc, latitude, obliquity);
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

  const aspects = calculateAspects(planets);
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
      ...(siderealTimeStr ? { siderealTime: siderealTimeStr } : {}),
    },
  };
}

export function resolveProfileBirthUtc(profile: BirthProfile): {
  utcDate: Date;
  hasExactTime: boolean;
} {
  const [year, month, day] = profile.birthDate.split('-').map(Number);
  const hasTime = !profile.isTimeUnknown && Boolean(profile.birthTime);
  let hour = 12;
  let minute = 0;

  if (hasTime && profile.birthTime) {
    const [h, m] = profile.birthTime.split(':').map(Number);
    hour = isNaN(h) ? 12 : h;
    minute = isNaN(m) ? 0 : m;
  }

  const utcDate = profile.timezone
    ? zonedCivilTimeToUtc(year, month, day, hour, minute, profile.timezone)
    : new Date(Date.UTC(year, month - 1, day, hour, minute, 0));

  return { utcDate, hasExactTime: hasTime };
}

// ---------------------------------------------------------------------------
export function calculateNatalChart(
  profile: BirthProfile,
  settings: AstrologyCalculationSettings = {}
): AstrologyCalculationResult {
  const { utcDate, hasExactTime } = resolveProfileBirthUtc(profile);
  return calculateAstrologyAtUtc(
    utcDate,
    { latitude: profile.latitude, longitude: profile.longitude },
    hasExactTime,
    settings,
    'natal'
  );
}

export function getSignRuler(sign: ZodiacSign): string {
  const rulers: Record<ZodiacSign, string> = {
    Aries: 'Mars', Taurus: 'Venus', Gemini: 'Mercury', Cancer: 'Moon',
    Leo: 'Sun', Virgo: 'Mercury', Libra: 'Venus', Scorpio: 'Pluto',
    Sagittarius: 'Jupiter', Capricorn: 'Saturn', Aquarius: 'Uranus', Pisces: 'Neptune',
  };
  return rulers[sign];
}

export function getHouseForDegree(degree: number, houses: HouseCusp[]): number {
  const norm = normalizeAngle(degree);
  for (let i = 0; i < 12; i++) {
    const current = houses[i].absoluteDegree;
    const next = houses[(i + 1) % 12].absoluteDegree;
    if (next > current) {
      if (norm >= current && norm < next) return i + 1;
    } else {
      if (norm >= current || norm < next) return i + 1;
    }
  }
  return 1;
}

export function calculateAspects(planets: PlanetPosition[]): ChartAspect[] {
  const aspects: ChartAspect[] = [];
  const aspectDefs: Array<{ type: AspectType; angle: number; orb: number }> = [
    { type: 'Conjunction', angle: 0, orb: 8 },
    { type: 'Sextile', angle: 60, orb: 5 },
    { type: 'Square', angle: 90, orb: 7 },
    { type: 'Trine', angle: 120, orb: 8 },
    { type: 'Opposition', angle: 180, orb: 8 },
  ];

  const smallDtDays = 1 / 24; // 1 hour ahead

  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      const p1 = planets[i];
      const p2 = planets[j];
      const diff = Math.abs(p1.absoluteDegree - p2.absoluteDegree);
      const angle = diff > 180 ? 360 - diff : diff;

      for (const def of aspectDefs) {
        const delta = Math.abs(angle - def.angle);
        if (delta <= def.orb) {
          const nextDeg1 = normalizeAngle(p1.absoluteDegree + (p1.speed ?? 0) * smallDtDays);
          const nextDeg2 = normalizeAngle(p2.absoluteDegree + (p2.speed ?? 0) * smallDtDays);
          const nextDiff = Math.abs(nextDeg1 - nextDeg2);
          const nextAngle = nextDiff > 180 ? 360 - nextDiff : nextDiff;
          const nextDelta = Math.abs(nextAngle - def.angle);

          aspects.push({
            planet1: p1.name,
            planet2: p2.name,
            aspectType: def.type,
            angle: Math.round(angle * 10) / 10,
            orb: Math.round(delta * 10) / 10,
            isApplying: nextDelta < delta,
          });
        }
      }
    }
  }

  return aspects;
}
