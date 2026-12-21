import { ZodiacSign } from '../../types';
import { ZODIAC_SIGNS } from '../../data/constants';

export const toRad = (deg: number): number => deg * (Math.PI / 180);
export const toDeg = (rad: number): number => rad * (180 / Math.PI);
export const sinD = (deg: number): number => Math.sin(toRad(deg));
export const cosD = (deg: number): number => Math.cos(toRad(deg));
export const tanD = (deg: number): number => Math.tan(toRad(deg));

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

/**
 * Decomposes an ecliptic longitude [0, 360) into sign, degree, minute, second.
 * Uses astrological truncation (floor with tiny float epsilon) so a body at
 * 29°59'59.6" never prematurely reports the next sign before actual ingress.
 */
export function decomposeDegree(absDeg: number): {
  sign: ZodiacSign;
  degree: number;
  minute: number;
  second: number;
  normalized: number;
} {
  const norm = normalizeAngle(absDeg);
  const totalSeconds = Math.floor((norm + 1e-9) * 3600) % (360 * 3600);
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
