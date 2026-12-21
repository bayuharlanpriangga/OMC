import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../../../types/birth-data';

/**
 * Timezone-aware local civil time -> UTC conversion (2-pass around DST transitions).
 */
export function zonedCivilTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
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

export function dateToJulianDay(date: Date): number {
  return 2451545.0 + (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
}

export function getGreenwichSiderealTimeHours(date: Date): number {
  return Astronomy.SiderealTime(date);
}

export function formatSiderealTime(lstHours: number): string {
  const normH = ((lstHours % 24) + 24) % 24;
  const totalSec = Math.round(normH * 3600) % 86400;
  const hh = Math.floor(totalSec / 3600);
  const mm = Math.floor((totalSec % 3600) / 60);
  const ss = totalSec % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}
