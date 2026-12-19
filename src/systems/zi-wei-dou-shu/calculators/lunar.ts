import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../../types/birth-data';
import { resolveSolarBirthTime } from '../../bazi/calculators/solar-time';

export interface ResolvedZiWeiDate {
  lunarYear: number;
  lunarMonth: number;
  lunarDay: number;
  isLeap: boolean;
  effectiveMonth: number;
  effectiveLunarYear: number;
  leapMonthSplitApplied: boolean;
  hourBranchIdx: number;
  lateZiShifted: boolean;
  trueSolarTimeApplied: boolean;
  civilTimeFormatted: string;
  trueSolarTimeFormatted: string | null;
}

const UTC8_OFFSET_MS = 8 * 3600 * 1000;
const DAY_MS = 86400000;

function toUtc8DayNumber(utcDate: Date): number {
  return Math.floor((utcDate.getTime() + UTC8_OFFSET_MS) / DAY_MS);
}

function utc8DayToMidnightUtc(dayNum: number): Date {
  return new Date(dayNum * DAY_MS - UTC8_OFFSET_MS);
}

function getNewMoonsAround(year: number): Date[] {
  const start = new Date(Date.UTC(year - 1, 9, 10));
  const end = new Date(Date.UTC(year + 2, 1, 20));
  const moons: Date[] = [];
  let t = start;
  while (t < end) {
    const m = Astronomy.SearchMoonPhase(0, t, 35);
    if (!m) break;
    moons.push(m.date);
    t = new Date(m.date.getTime() + 20 * DAY_MS);
  }
  return moons;
}

/**
 * Checks whether a Major Solar Term (Zhong Qi: Sun longitude = multiple of 30°)
 * falls on any UTC+8 calendar day in [startDayNum, endDayNum).
 * Starts searching from UTC+8 midnight of startDayNum (minus a 1-hour margin)
 * so a Zhong Qi occurring earlier on New Moon day is NEVER missed (GB/T 33661-2017).
 */
function hasZhongQiInLunarMonth(startDayNum: number, endDayNum: number): boolean {
  const probeStart = new Date(utc8DayToMidnightUtc(startDayNum).getTime() - 3600 * 1000);
  const lonStart = Astronomy.SunPosition(probeStart).elon;
  const nextMultiple = ((Math.floor(lonStart / 30) + 1) * 30) % 360;

  let hit = Astronomy.SearchSunLongitude(nextMultiple, probeStart, 35);
  if (hit) {
    const hitDay = toUtc8DayNumber(hit.date);
    if (hitDay >= startDayNum && hitDay < endDayNum) return true;
    // If probeStart landed slightly before a Zhong Qi on day (startDayNum - 1), check the following 30° term
    if (hitDay < startDayNum) {
      const following = (nextMultiple + 30) % 360;
      hit = Astronomy.SearchSunLongitude(following, new Date(hit.date.getTime() + 10 * DAY_MS), 35);
      if (hit) {
        const nextHitDay = toUtc8DayNumber(hit.date);
        return nextHitDay >= startDayNum && nextHitDay < endDayNum;
      }
    }
  }
  return false;
}

/**
 * Astronomical Gregorian -> Chinese Lunar Calendar converter (GB/T 33661-2017, UTC+8).
 * Handles exact New Moons (Shuo), Winter Solstice Month-11 anchors, and no-ZhongQi leap months.
 */
export function gregorianToChineseLunar(
  year: number,
  month: number,
  day: number,
): { lunarYear: number; lunarMonth: number; lunarDay: number; isLeap: boolean } {
  const birthDayNum = Math.floor(Date.UTC(year, month - 1, day) / DAY_MS);
  const moons = getNewMoonsAround(year);
  const moonDays = moons.map(toUtc8DayNumber);

  let idx = moonDays.findIndex(
    (_, i) => i < moonDays.length - 1 && moonDays[i] <= birthDayNum && birthDayNum < moonDays[i + 1],
  );
  if (idx < 0) idx = 0;

  const lunarDay = Math.max(1, Math.min(30, birthDayNum - moonDays[idx] + 1));

  const findMonth11Index = (yr: number): number => {
    const ws = Astronomy.SearchSunLongitude(270, new Date(Date.UTC(yr, 11, 1)), 40);
    const wsDay = ws ? toUtc8DayNumber(ws.date) : Math.floor(Date.UTC(yr, 11, 21) / DAY_MS);
    return moonDays.findIndex(
      (md, i) => i < moonDays.length - 1 && md <= wsDay && wsDay < moonDays[i + 1],
    );
  };

  const m11Prev = findMonth11Index(year - 1);
  const m11Curr = findMonth11Index(year);
  const m11Next = findMonth11Index(year + 1);

  let sStart: number;
  let sEnd: number;
  let lunarYearBase: number;
  if (m11Curr >= 0 && idx >= m11Curr) {
    sStart = m11Curr;
    sEnd = m11Next;
    lunarYearBase = year;
  } else {
    sStart = m11Prev;
    sEnd = m11Curr;
    lunarYearBase = year - 1;
  }

  const hasLeapInSui = sEnd - sStart === 13;
  let leapAssigned = false;
  let monthNum = 11;
  let isLeap = false;
  let lunarYear = lunarYearBase;

  for (let i = sStart + 1; i <= idx; i++) {
    const hasZq = hasZhongQiInLunarMonth(moonDays[i], moonDays[i + 1]);
    if (hasLeapInSui && !leapAssigned && !hasZq) {
      isLeap = true;
      leapAssigned = true;
    } else {
      isLeap = false;
      monthNum = (monthNum % 12) + 1;
      if (monthNum === 1) lunarYear += 1;
    }
  }

  return { lunarYear, lunarMonth: monthNum, lunarDay, isLeap };
}

function addGregorianDays(year: number, month: number, day: number, delta: number) {
  const dt = new Date(Date.UTC(year, month - 1, day + delta));
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  };
}

/**
 * Resolves birthplace True Solar Time (optional, default ON when exact time is known),
 * applies the classical Late Zi Hour (23:00-23:59 -> next Lunar Day) rule,
 * and converts to exact Chinese Lunar Date + traditional 15-day leap-month split.
 */
export function resolveZiWeiLunarDate(
  profile: BirthProfile,
  useTrueSolarTime = true,
): ResolvedZiWeiDate {
  const solar = resolveSolarBirthTime(profile);
  const [rawYear, rawMonth, rawDay] = profile.birthDate.split('-').map(Number);
  const [rawHour, rawMin] =
    solar.hasTime && profile.birthTime ? profile.birthTime.split(':').map(Number) : [12, 0];

  const pad2 = (n: number) => String(Math.floor(Math.abs(n))).padStart(2, '0');
  const civilTimeFormatted = `${rawYear}-${pad2(rawMonth)}-${pad2(rawDay)} ${
    solar.hasTime ? `${pad2(rawHour)}:${pad2(rawMin)}` : '12:00 (Default)'
  }`;

  const applyTst = Boolean(useTrueSolarTime && solar.hasTime && solar.solarCivil.formatted);
  let calcYear = applyTst ? solar.solarCivil.year : rawYear;
  let calcMonth = applyTst ? solar.solarCivil.month : rawMonth;
  let calcDay = applyTst ? solar.solarCivil.day : rawDay;
  const calcHour = applyTst ? solar.solarCivil.hour : rawHour;

  // Classical ZWDS Late Zi Hour (晚子時, 23:00-23:59):
  // Hour Branch is Zi (0) and the calendar date advances by +1 day for Lunar Date calculation.
  const lateZiShifted = solar.hasTime && calcHour >= 23;
  if (lateZiShifted) {
    const next = addGregorianDays(calcYear, calcMonth, calcDay, 1);
    calcYear = next.year;
    calcMonth = next.month;
    calcDay = next.day;
  }

  const hourBranchIdx = Math.floor(((calcHour + 1) % 24) / 2);
  const lunar = gregorianToChineseLunar(calcYear, calcMonth, calcDay);

  // Classical mid-month leap rule: Leap month days 1..15 count as current month; 16..30 count as next month
  let effectiveMonth = lunar.lunarMonth;
  let effectiveLunarYear = lunar.lunarYear;
  const leapMonthSplitApplied = lunar.isLeap && lunar.lunarDay > 15;
  if (leapMonthSplitApplied) {
    effectiveMonth = (lunar.lunarMonth % 12) + 1;
    if (effectiveMonth === 1) effectiveLunarYear += 1;
  }

  return {
    lunarYear: lunar.lunarYear,
    lunarMonth: lunar.lunarMonth,
    lunarDay: lunar.lunarDay,
    isLeap: lunar.isLeap,
    effectiveMonth,
    effectiveLunarYear,
    leapMonthSplitApplied,
    hourBranchIdx,
    lateZiShifted,
    trueSolarTimeApplied: applyTst,
    civilTimeFormatted,
    trueSolarTimeFormatted: applyTst ? solar.solarCivil.formatted : null,
  };
}
