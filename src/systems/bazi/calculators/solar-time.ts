import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../../types/birth-data';
import { zonedCivilTimeToUtc } from '../../astrology/calculators/core/time';

export interface TrueSolarCivil {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  eotMinutes: number | null;
  formatted: string | null;
}

export interface ResolvedSolarBirth {
  year: number;
  month: number;
  day: number;
  hasTime: boolean;
  timezone: string;
  birthUtc: Date;
  utcOffsetMinutes: number;
  utcOffsetLabel: string;
  standardMeridianDeg: number;
  longitudeDeg: number;
  longitudeCorrectionMin: number;
  solarCivil: TrueSolarCivil;
  liChunUtc: Date;
  sunLon: number;
}

/** Exact Gregorian calendar date -> Julian Day Number (immune to browser timezone/DST). */
export function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

function pad2(n: number): string {
  return String(Math.floor(Math.abs(n))).padStart(2, '0');
}

export function formatUtcOffsetLabel(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(Math.round(offsetMinutes));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `UTC${sign}${pad2(h)}:${pad2(m)}`;
}

/**
 * Computes True Solar Time at birthplace longitude using astronomical Greenwich
 * Apparent Sidereal Time (GAST) and apparent Sun Right Ascension.
 */
export function toTrueSolarCivil(utcDate: Date, longitudeDeg: number): TrueSolarCivil {
  const lmtMs = utcDate.getTime() + (longitudeDeg / 15) * 3600000;
  const lmtDate = new Date(lmtMs);
  const lmtHours =
    lmtDate.getUTCHours() +
    lmtDate.getUTCMinutes() / 60 +
    lmtDate.getUTCSeconds() / 3600 +
    lmtDate.getUTCMilliseconds() / 3600000;

  const astroTime = Astronomy.MakeTime(utcDate);
  const gastHours = Astronomy.SiderealTime(astroTime);
  const sunVecEqj = Astronomy.GeoVector(Astronomy.Body.Sun, astroTime, true);
  const sunVecEqd = Astronomy.RotateVector(Astronomy.Rotation_EQJ_EQD(astroTime), sunVecEqj);
  const sunRaHours = ((((Math.atan2(sunVecEqd.y, sunVecEqd.x) * 180) / Math.PI) % 360 + 360) % 360) / 15;

  // Sun hour angle in hours (0 = true solar noon, +-12 = true solar midnight)
  let hourAngle = (((gastHours + longitudeDeg / 15 - sunRaHours) % 24) + 24) % 24;
  if (hourAngle >= 12) hourAngle -= 24;
  const trueSolarHours = (((hourAngle + 12) % 24) + 24) % 24;

  // Difference (TST - LMT) wrapped to [-12h, +12h] equals the Equation of Time
  let eotHours = trueSolarHours - lmtHours;
  if (eotHours > 12) eotHours -= 24;
  if (eotHours < -12) eotHours += 24;

  const tstDate = new Date(lmtMs + eotHours * 3600000);
  const y = tstDate.getUTCFullYear();
  const m = tstDate.getUTCMonth() + 1;
  const d = tstDate.getUTCDate();
  const hh = tstDate.getUTCHours();
  const mm = tstDate.getUTCMinutes();
  const ss = tstDate.getUTCSeconds();

  return {
    year: y,
    month: m,
    day: d,
    hour: hh,
    minute: mm,
    second: ss,
    eotMinutes: Math.round(eotHours * 60 * 100) / 100,
    formatted: `${y}-${pad2(m)}-${pad2(d)} ${pad2(hh)}:${pad2(mm)}:${pad2(ss)}`,
  };
}

/** Finds exact UTC instant of Li Chun (Start of Spring, Sun ecliptic longitude = 315°) in `year`. */
export function findLiChunUtc(year: number): Date {
  const searchStart = new Date(Date.UTC(year, 0, 20, 0, 0, 0));
  const hit = Astronomy.SearchSunLongitude(315, searchStart, 35);
  return hit ? hit.date : new Date(Date.UTC(year, 1, 4, 0, 0, 0));
}

export function resolveSolarBirthTime(profile: BirthProfile): ResolvedSolarBirth {
  const [year, month, day] = profile.birthDate.split('-').map(Number);
  const hasTime = !profile.isTimeUnknown && Boolean(profile.birthTime);
  const [rawHour, rawMin] =
    hasTime && profile.birthTime ? profile.birthTime.split(':').map(Number) : [12, 0];

  const timezone = profile.timezone || 'UTC';
  const birthUtc = profile.timezone
    ? zonedCivilTimeToUtc(year, month, day, rawHour || 0, rawMin || 0, profile.timezone)
    : new Date(Date.UTC(year, month - 1, day, rawHour || 0, rawMin || 0, 0));

  // Derive exact UTC offset at birth instant (accounts for historical DST/timezone rules)
  const civilAsUtcMs = Date.UTC(year, month - 1, day, rawHour || 0, rawMin || 0, 0);
  const utcOffsetMinutes = Math.round((civilAsUtcMs - birthUtc.getTime()) / 60000);
  const standardMeridianDeg = Math.round((utcOffsetMinutes / 60) * 15 * 100) / 100;
  const longitudeDeg = Number.isFinite(profile.longitude) ? profile.longitude : 0;
  const longitudeCorrectionMin = Math.round((longitudeDeg - standardMeridianDeg) * 4 * 100) / 100;

  const solarCivil: TrueSolarCivil = hasTime
    ? toTrueSolarCivil(birthUtc, longitudeDeg)
    : {
        year,
        month,
        day,
        hour: 12,
        minute: 0,
        second: 0,
        eotMinutes: null,
        formatted: null,
      };

  const liChunUtc = findLiChunUtc(year);
  const sunLon = Astronomy.SunPosition(birthUtc).elon;

  return {
    year,
    month,
    day,
    hasTime,
    timezone,
    birthUtc,
    utcOffsetMinutes,
    utcOffsetLabel: formatUtcOffsetLabel(utcOffsetMinutes),
    standardMeridianDeg,
    longitudeDeg,
    longitudeCorrectionMin,
    solarCivil,
    liChunUtc,
    sunLon,
  };
}
