import * as Astronomy from 'astronomy-engine';
import {
  CHIRON_COUNT,
  CHIRON_JD_START,
  CHIRON_STATES,
  CHIRON_STEP_DAYS,
} from '../../data/chiron-ephemeris';
import { cosD, normalizeAngle, shortestSignedAngleDiff, sinD, toRad } from './math';

/**
 * Mean obliquity of the ecliptic (Meeus / Laskar, ch. 22).
 */
export function obliquityOfEcliptic(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const seconds = 46.815 * T + 0.00059 * T * T - 0.001813 * T * T * T;
  return 23 + 26 / 60 + 21.448 / 3600 - seconds / 3600;
}

/**
 * True obliquity of the ecliptic (includes nutation in obliquity Δε),
 * matching Astronomy.SiderealTime (Greenwich Apparent Sidereal Time) & Swiss Ephemeris.
 */
export function trueObliquityOfEcliptic(date: Date): number {
  return Astronomy.e_tilt(Astronomy.MakeTime(date)).tobl;
}

/**
 * Terrestrial Time (TT) Julian Day for dynamical ephemeris formulas.
 */
export function dateToJulianDayTT(date: Date): number {
  return 2451545.0 + Astronomy.MakeTime(date).tt;
}

/**
 * Mean Lunar North Node (Meeus ch. 47 / ELP2000).
 */
export function meanLunarNode(jdTT: number): number {
  const T = (jdTT - 2451545.0) / 36525.0;
  const omega =
    125.0445479 -
    1934.1362891 * T +
    0.0020754 * T * T +
    (T ** 3) / 467441 -
    (T ** 4) / 60616000;
  return normalizeAngle(omega);
}

/**
 * Mean Black Moon Lilith (Mean Lunar Apogee, Swiss Ephemeris SE_MEAN_APOG = Mean Perigee + 180°).
 * Formula from Meeus ch. 47 / ELP2000-82.
 */
export function meanLilithLongitude(date: Date): number {
  const jdTT = dateToJulianDayTT(date);
  const T = (jdTT - 2451545.0) / 36525.0;
  const meanPerigee =
    83.3532465 +
    4069.0137287 * T -
    0.0103200 * T * T -
    (T ** 3) / 80053 +
    (T ** 4) / 18999000;
  return normalizeAngle(meanPerigee + 180);
}

/**
 * True (osculating) Lunar North Node in True Ecliptic of Date (ECT).
 */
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
// 2060 Chiron — NASA/JPL Horizons DE441 Cubic Hermite Ephemeris (1900–2100)
// with Keplerian JPL#171 fallback outside 1900–2100
// ---------------------------------------------------------------------------
const CHIRON_JD_END = CHIRON_JD_START + (CHIRON_COUNT - 1) * CHIRON_STEP_DAYS;

function interpolateChironHelioICRF(jdTT: number): { x: number; y: number; z: number } {
  const f = (jdTT - CHIRON_JD_START) / CHIRON_STEP_DAYS;
  let i = Math.floor(f);
  if (i < 0) i = 0;
  if (i >= CHIRON_COUNT - 1) i = CHIRON_COUNT - 2;

  const u = f - i; // [0, 1]
  const u2 = u * u;
  const u3 = u2 * u;

  // Cubic Hermite basis functions
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;

  const o0 = i * 6;
  const o1 = (i + 1) * 6;
  const h = CHIRON_STEP_DAYS;

  return {
    x: h00 * CHIRON_STATES[o0] + h10 * h * CHIRON_STATES[o0 + 3] + h01 * CHIRON_STATES[o1] + h11 * h * CHIRON_STATES[o1 + 3],
    y: h00 * CHIRON_STATES[o0 + 1] + h10 * h * CHIRON_STATES[o0 + 4] + h01 * CHIRON_STATES[o1 + 1] + h11 * h * CHIRON_STATES[o1 + 4],
    z: h00 * CHIRON_STATES[o0 + 2] + h10 * h * CHIRON_STATES[o0 + 5] + h01 * CHIRON_STATES[o1 + 2] + h11 * h * CHIRON_STATES[o1 + 5],
  };
}

/**
 * Pure-JS Keplerian fallback using JPL#171 J2000 osculating elements for dates outside 1900–2100.
 */
function keplerianChironHelioICRF(jdTT: number): { x: number; y: number; z: number } {
  const e = 0.3824171374703196;
  const q = 8.427522999110739;
  const a = q / (1 - e);
  const tp = 2450143.7110841358;
  const om = 209.2011323125998;
  const w = 339.6529896907077;
  const inc = 6.94959060447848;

  // Gauss gravitational constant k = 0.01720209895 rad/day
  const n = 0.01720209895 / Math.pow(a, 1.5);
  const M = n * (jdTT - tp);
  let E = M;
  for (let k = 0; k < 8; k++) {
    E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }

  const xv = a * (Math.cos(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);

  const cosO = cosD(om), sinO = sinD(om);
  const cosW = cosD(w), sinW = sinD(w);
  const cosI = cosD(inc), sinI = sinD(inc);

  // Heliocentric J2000 ecliptic
  const xe = (cosO * cosW - sinO * sinW * cosI) * xv + (-cosO * sinW - sinO * cosW * cosI) * yv;
  const ye = (sinO * cosW + cosO * sinW * cosI) * xv + (-sinO * sinW + cosO * cosW * cosI) * yv;
  const ze = (sinW * sinI) * xv + (cosW * sinI) * yv;

  // Rotate J2000 ecliptic -> J2000 equatorial (ICRF), obliquity J2000 = 23.4392911°
  const eps0 = toRad(23.4392911);
  const cosE = Math.cos(eps0), sinE = Math.sin(eps0);
  return {
    x: xe,
    y: ye * cosE - ze * sinE,
    z: ye * sinE + ze * cosE,
  };
}

function chironHelioICRF(jdTT: number): { x: number; y: number; z: number } {
  if (jdTT >= CHIRON_JD_START && jdTT <= CHIRON_JD_END) {
    return interpolateChironHelioICRF(jdTT);
  }
  return keplerianChironHelioICRF(jdTT);
}

/**
 * Apparent geocentric True Ecliptic of Date (ECT) longitude of 2060 Chiron.
 * Uses NASA/JPL Horizons DE441 cubic Hermite ephemeris (1900–2100) with light-time
 * correction, annual aberration, and exact J2000->ECT rotation (precession + nutation).
 */
export function chironEclipticLongitude(date: Date): number {
  const astroTime = Astronomy.MakeTime(date);
  const jdTT = 2451545.0 + astroTime.tt;

  const earth = Astronomy.HelioVector(Astronomy.Body.Earth, astroTime);

  // Light-time iteration (2 passes; Chiron is ~8.5–19 AU away -> ~70–160 min light time)
  let cPos = chironHelioICRF(jdTT);
  let gx = cPos.x - earth.x;
  let gy = cPos.y - earth.y;
  let gz = cPos.z - earth.z;
  let dist = Math.hypot(gx, gy, gz);

  for (let pass = 0; pass < 2; pass++) {
    const lightTimeDays = dist / Astronomy.C_AUDAY;
    cPos = chironHelioICRF(jdTT - lightTimeDays);
    gx = cPos.x - earth.x;
    gy = cPos.y - earth.y;
    gz = cPos.z - earth.z;
    dist = Math.hypot(gx, gy, gz);
  }

  // Annual aberration using Earth's heliocentric velocity
  const dtDays = 0.01;
  const eBefore = Astronomy.HelioVector(Astronomy.Body.Earth, astroTime.AddDays(-dtDays));
  const eAfter = Astronomy.HelioVector(Astronomy.Body.Earth, astroTime.AddDays(dtDays));
  const inv2dt = 1 / (2 * dtDays);
  const vex = (eAfter.x - eBefore.x) * inv2dt;
  const vey = (eAfter.y - eBefore.y) * inv2dt;
  const vez = (eAfter.z - eBefore.z) * inv2dt;
  const abScale = dist / Astronomy.C_AUDAY;

  const appVec = new Astronomy.Vector(
    gx + abScale * vex,
    gy + abScale * vey,
    gz + abScale * vez,
    astroTime
  );

  // Rotate ICRF/EQJ -> True Ecliptic of Date (ECT: precession + nutation)
  const rot = Astronomy.Rotation_EQJ_ECT(astroTime);
  const ect = Astronomy.RotateVector(rot, appVec);
  return normalizeAngle((Math.atan2(ect.y, ect.x) * 180) / Math.PI);
}

/**
 * Apparent geocentric True Ecliptic of Date (ECT) longitude for Sun, Moon, and Mercury–Pluto.
 */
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

/**
 * Apparent planetary speed in degrees/day using symmetric 6-hour difference.
 */
export function eclipticSpeedDegPerDay(getLon: (d: Date) => number, date: Date): number {
  const halfStepHours = 6;
  const dtMs = halfStepHours * 3600 * 1000;
  const before = getLon(new Date(date.getTime() - dtMs));
  const after = getLon(new Date(date.getTime() + dtMs));
  const delta = shortestSignedAngleDiff(after, before);
  return delta / ((halfStepHours * 2) / 24);
}
