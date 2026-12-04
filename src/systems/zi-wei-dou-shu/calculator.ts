import * as Astronomy from 'astronomy-engine';
import { BirthProfile } from '../../types/birth-data';
import { StarBrightness, TransformationType, ZiWeiCalculationResult, ZiWeiPalace, ZiWeiStar } from './types';

const BRANCH_NAMES = ['Zi', 'Chou', 'Yin', 'Mao', 'Chen', 'Si', 'Wu', 'Wei', 'Shen', 'You', 'Xu', 'Hai'];
const STEM_NAMES = ['Jia', 'Yi', 'Bing', 'Ding', 'Wu', 'Ji', 'Geng', 'Xin', 'Ren', 'Gui'];

const PALACE_NAMES: Array<{ name: string; chinese: string }> = [
  { name: 'Life Palace (Ming)', chinese: '命宮' },
  { name: 'Siblings', chinese: '兄弟宮' },
  { name: 'Spouse / Marriage', chinese: '夫妻宮' },
  { name: 'Children', chinese: '子女宮' },
  { name: 'Wealth & Prosperity', chinese: '財帛宮' },
  { name: 'Health & Well-being', chinese: '疾厄宮' },
  { name: 'Travel & Migration', chinese: '遷移宮' },
  { name: 'Friends & Allies', chinese: '交友宮' },
  { name: 'Career & Ambition', chinese: '官祿宮' },
  { name: 'Property & Real Estate', chinese: '田宅宮' },
  { name: 'Mental / Karma (Fu De)', chinese: '福德宮' },
  { name: 'Parents & Ancestry', chinese: '父母宮' },
];

interface MajorStarDef {
  id: string;
  name: string;
  chinese: string;
  /** Brightness codes across the 12 Earthly Branches [Zi..Hai]: M=Miao, W=Wang, D=De, L=Li/Ping, X=Xian */
  brightnessByBranch: string;
}

const MAJOR_STAR_DEFS: MajorStarDef[] = [
  { id: 'ziwei', name: 'Zi Wei (The Emperor)', chinese: '紫微', brightnessByBranch: 'LMWWDDMWMWDW' },
  { id: 'tianji', name: 'Tian Ji (The Strategist)', chinese: '天機', brightnessByBranch: 'MXDWMWLDMWXL' },
  { id: 'taiyang', name: 'Tai Yang (The Sun)', chinese: '太陽', brightnessByBranch: 'XLLWMMMWDDXX' },
  { id: 'wuqu', name: 'Wu Qu (The General)', chinese: '武曲', brightnessByBranch: 'WMDMWLLMDWWL' },
  { id: 'tiantong', name: 'Tian Tong (The Fortunate)', chinese: '天同', brightnessByBranch: 'WXLMXXWLLXXM' },
  { id: 'lianzhen', name: 'Lian Zhen (The Diplomat)', chinese: '廉貞', brightnessByBranch: 'LLMLXMLMLLXM' },
  { id: 'tianfu', name: 'Tian Fu (The Empress)', chinese: '天府', brightnessByBranch: 'MMMWDMLMWDWW' },
  { id: 'taiyin', name: 'Tai Yin (The Moon)', chinese: '太陰', brightnessByBranch: 'MWXXLLXXWMMM' },
  { id: 'tanlang', name: 'Tan Lang (The Wolf / Charisma)', chinese: '貪狼', brightnessByBranch: 'WMLLMLWMLLML' },
  { id: 'jumen', name: 'Ju Men (The Advocate)', chinese: '巨門', brightnessByBranch: 'WWMMLLWXXLWW' },
  { id: 'tianxiang', name: 'Tian Xiang (The Minister)', chinese: '天相', brightnessByBranch: 'MMMXDWMDXLMD' },
  { id: 'tianliang', name: 'Tian Liang (The Sage)', chinese: '天梁', brightnessByBranch: 'MWMMWWXWXLWX' },
  { id: 'qisha', name: 'Qi Sha (The Marshal)', chinese: '七殺', brightnessByBranch: 'MWMWLWMMLWMW' },
  { id: 'pojun', name: 'Po Jun (The Pioneer)', chinese: '破軍', brightnessByBranch: 'MWXWLLMWXLWL' },
];

const BRIGHTNESS_MAP: Record<string, StarBrightness> = {
  M: 'Miao (Temple)',
  W: 'Wang (Bright)',
  D: 'De (Good)',
  L: 'Li (Average)',
  X: 'Xian (Dim)',
};

/** Complete 10-Stem Si Hua (Four Transformations) table (Zhong Zhou / San He standard) */
const SI_HUA_BY_YEAR_STEM: Record<number, Array<{ star: string; type: TransformationType }>> = {
  0: [ // Jia
    { star: 'Lian Zhen', type: 'Hua Lu (Prosperity)' },
    { star: 'Po Jun', type: 'Hua Quan (Power)' },
    { star: 'Wu Qu', type: 'Hua Ke (Fame)' },
    { star: 'Tai Yang', type: 'Hua Ji (Karma)' },
  ],
  1: [ // Yi
    { star: 'Tian Ji', type: 'Hua Lu (Prosperity)' },
    { star: 'Tian Liang', type: 'Hua Quan (Power)' },
    { star: 'Zi Wei', type: 'Hua Ke (Fame)' },
    { star: 'Tai Yin', type: 'Hua Ji (Karma)' },
  ],
  2: [ // Bing
    { star: 'Tian Tong', type: 'Hua Lu (Prosperity)' },
    { star: 'Tian Ji', type: 'Hua Quan (Power)' },
    { star: 'Wen Chang', type: 'Hua Ke (Fame)' },
    { star: 'Lian Zhen', type: 'Hua Ji (Karma)' },
  ],
  3: [ // Ding
    { star: 'Tai Yin', type: 'Hua Lu (Prosperity)' },
    { star: 'Tian Tong', type: 'Hua Quan (Power)' },
    { star: 'Tian Ji', type: 'Hua Ke (Fame)' },
    { star: 'Ju Men', type: 'Hua Ji (Karma)' },
  ],
  4: [ // Wu
    { star: 'Tan Lang', type: 'Hua Lu (Prosperity)' },
    { star: 'Tai Yin', type: 'Hua Quan (Power)' },
    { star: 'You Bi', type: 'Hua Ke (Fame)' },
    { star: 'Tian Ji', type: 'Hua Ji (Karma)' },
  ],
  5: [ // Ji
    { star: 'Wu Qu', type: 'Hua Lu (Prosperity)' },
    { star: 'Tan Lang', type: 'Hua Quan (Power)' },
    { star: 'Tian Liang', type: 'Hua Ke (Fame)' },
    { star: 'Wen Qu', type: 'Hua Ji (Karma)' },
  ],
  6: [ // Geng
    { star: 'Tai Yang', type: 'Hua Lu (Prosperity)' },
    { star: 'Wu Qu', type: 'Hua Quan (Power)' },
    { star: 'Tai Yin', type: 'Hua Ke (Fame)' },
    { star: 'Tian Tong', type: 'Hua Ji (Karma)' },
  ],
  7: [ // Xin
    { star: 'Ju Men', type: 'Hua Lu (Prosperity)' },
    { star: 'Tai Yang', type: 'Hua Quan (Power)' },
    { star: 'Wen Qu', type: 'Hua Ke (Fame)' },
    { star: 'Wen Chang', type: 'Hua Ji (Karma)' },
  ],
  8: [ // Ren
    { star: 'Tian Liang', type: 'Hua Lu (Prosperity)' },
    { star: 'Zi Wei', type: 'Hua Quan (Power)' },
    { star: 'Zuo Fu', type: 'Hua Ke (Fame)' },
    { star: 'Wu Qu', type: 'Hua Ji (Karma)' },
  ],
  9: [ // Gui
    { star: 'Po Jun', type: 'Hua Lu (Prosperity)' },
    { star: 'Ju Men', type: 'Hua Quan (Power)' },
    { star: 'Tai Yin', type: 'Hua Ke (Fame)' },
    { star: 'Tan Lang', type: 'Hua Ji (Karma)' },
  ],
};

// ---------------------------------------------------------------------------
// Astronomical Gregorian -> Chinese Lunar Calendar (GB/T 33661-2017, UTC+8)
// ---------------------------------------------------------------------------
function toUtc8DayNumber(utcDate: Date): number {
  return Math.floor((utcDate.getTime() + 8 * 3600 * 1000) / 86400000);
}

function getNewMoonsAround(year: number): Date[] {
  const start = new Date(Date.UTC(year - 1, 9, 15));
  const end = new Date(Date.UTC(year + 2, 1, 15));
  const moons: Date[] = [];
  let t = start;
  while (t < end) {
    const m = Astronomy.SearchMoonPhase(0, t, 35);
    if (!m) break;
    moons.push(m.date);
    t = new Date(m.date.getTime() + 20 * 86400000);
  }
  return moons;
}

function hasZhongQiBetween(startUtc: Date, endUtc: Date): boolean {
  const lonStart = Astronomy.SunPosition(startUtc).elon;
  const nextMultiple = ((Math.floor(lonStart / 30) + 1) * 30) % 360;
  const hit = Astronomy.SearchSunLongitude(nextMultiple, startUtc, 35);
  if (!hit) return false;
  const hitDay = toUtc8DayNumber(hit.date);
  return hitDay >= toUtc8DayNumber(startUtc) && hitDay < toUtc8DayNumber(endUtc);
}

function gregorianToChineseLunar(
  year: number,
  month: number,
  day: number
): { lunarYear: number; lunarMonth: number; lunarDay: number; isLeap: boolean } {
  const birthDayNum = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
  const moons = getNewMoonsAround(year);
  const moonDays = moons.map(toUtc8DayNumber);

  let idx = moonDays.findIndex((_, i) => i < moonDays.length - 1 && moonDays[i] <= birthDayNum && birthDayNum < moonDays[i + 1]);
  if (idx < 0) idx = 0;

  const lunarDay = Math.max(1, Math.min(30, birthDayNum - moonDays[idx] + 1));

  const findMonth11Index = (yr: number): number => {
    const ws = Astronomy.SearchSunLongitude(270, new Date(Date.UTC(yr, 11, 1)), 40);
    const wsDay = ws ? toUtc8DayNumber(ws.date) : Math.floor(Date.UTC(yr, 11, 21) / 86400000);
    return moonDays.findIndex((md, i) => i < moonDays.length - 1 && md <= wsDay && wsDay < moonDays[i + 1]);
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
    const hasZq = hasZhongQiBetween(moons[i], moons[i + 1]);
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

/**
 * 60 Jia-Zi Na Yin -> Wu Xing Ju (Five Element Bureau: 2, 3, 4, 5, 6).
 * Derived from the Life Palace's Heavenly Stem and Earthly Branch.
 */
function getElementBureau(stemIdx: number, branchIdx: number): {
  ju: 2 | 3 | 4 | 5 | 6;
  label: string;
} {
  // Find pair index k in 0..29 along the 60 Jia-Zi cycle (two consecutive stems share Na Yin)
  let sexagenaryIdx = 0;
  for (let i = 0; i < 60; i++) {
    if (i % 10 === stemIdx && i % 12 === branchIdx) {
      sexagenaryIdx = i;
      break;
    }
  }
  const pairIdx = Math.floor(sexagenaryIdx / 2); // 0..29
  // Na Yin Wu Xing Ju table for the 30 pairs (JiaZi/YiChou = Metal 4, BingYin/DingMao = Fire 6, etc.)
  const NA_YIN_JU: Array<2 | 3 | 4 | 5 | 6> = [
    4, 6, 3, 5, 4, 6, 2, 5, 6, 3, 2, 5, 6, 3, 4,
    4, 6, 3, 5, 4, 6, 2, 5, 6, 3, 2, 5, 6, 3, 4,
  ];
  const ju = NA_YIN_JU[pairIdx];
  const labels: Record<number, string> = {
    2: 'Water 2nd Bureau',
    3: 'Wood 3rd Bureau',
    4: 'Metal 4th Bureau',
    5: 'Earth 5th Bureau',
    6: 'Fire 6th Bureau',
  };
  return { ju, label: labels[ju] };
}

/** Classical An Zi Wei Xing (Purple Star placement from Lunar Day 1..30 & Bureau 2..6). */
function getZiWeiBranchIndex(lunarDay: number, ju: number): number {
  const r = lunarDay % ju;
  const x = r === 0 ? 0 : ju - r;
  const q = (lunarDay + x) / ju;
  const base = (2 + q - 1) % 12; // Start at Yin (2)
  return x % 2 === 1 ? ((base - x) % 12 + 12) % 12 : (base + x) % 12;
}

export function calculateZiWeiDouShu(
  profile: BirthProfile,
  _settings: Record<string, any> = {}
): ZiWeiCalculationResult {
  const [year, month, day] = profile.birthDate.split('-').map(Number);
  const [hour] = (!profile.isTimeUnknown && profile.birthTime ? profile.birthTime : '12:00')
    .split(':')
    .map(Number);

  // 1. Convert Gregorian birth date to exact Chinese Lunar Date
  const lunar = gregorianToChineseLunar(year, month, day);
  // Traditional ZWDS leap-month rule: days 1..15 count as current month, days 16..30 count as next month
  let effectiveMonth = lunar.lunarMonth;
  let effectiveLunarYear = lunar.lunarYear;
  if (lunar.isLeap && lunar.lunarDay > 15) {
    effectiveMonth = (lunar.lunarMonth % 12) + 1;
    if (effectiveMonth === 1) effectiveLunarYear += 1;
  }

  // Hour branch index (0=Zi .. 11=Hai)
  const hourBranchIdx = Math.floor(((hour + 1) % 24) / 2);

  // Lunar Year Stem & Branch
  const yearStemIdx = ((effectiveLunarYear - 4) % 10 + 10) % 10;
  const yearBranchIdx = ((effectiveLunarYear - 4) % 12 + 12) % 12;

  // 2. Ming Gong (Life Palace) & Shen Gong (Body Palace)
  const lifePalaceBranchIdx = ((2 + (effectiveMonth - 1) - hourBranchIdx) % 12 + 12) % 12;
  const bodyPalaceBranchIdx = ((2 + (effectiveMonth - 1) + hourBranchIdx) % 12 + 12) % 12;

  // 3. Life Palace Stem via Wu Hu Dun (Five Tigers) & Element Bureau (Wu Xing Ju)
  const yinStemIdx = (yearStemIdx % 5) * 2 + 2;
  const stemForBranch = (bIdx: number) => (yinStemIdx + ((bIdx - 2 + 12) % 12)) % 10;
  const lifePalaceStemIdx = stemForBranch(lifePalaceBranchIdx);
  const { ju, label: elementBureau } = getElementBureau(lifePalaceStemIdx, lifePalaceBranchIdx);

  // 4. Place all 14 Major Stars on their exact branches
  const ziWeiBranch = getZiWeiBranchIndex(lunar.lunarDay, ju);
  const tianFuBranch = ((4 - ziWeiBranch) % 12 + 12) % 12; // Mirror across Yin-Shen axis

  const majorStarBranches: Record<string, number> = {
    ziwei: ziWeiBranch,
    tianji: (ziWeiBranch - 1 + 12) % 12,
    taiyang: (ziWeiBranch - 3 + 12) % 12,
    wuqu: (ziWeiBranch - 4 + 12) % 12,
    tiantong: (ziWeiBranch - 5 + 12) % 12,
    lianzhen: (ziWeiBranch - 8 + 12) % 12,
    tianfu: tianFuBranch,
    taiyin: (tianFuBranch + 1) % 12,
    tanlang: (tianFuBranch + 2) % 12,
    jumen: (tianFuBranch + 3) % 12,
    tianxiang: (tianFuBranch + 4) % 12,
    tianliang: (tianFuBranch + 5) % 12,
    qisha: (tianFuBranch + 6) % 12,
    pojun: (tianFuBranch + 10) % 12,
  };

  // 5. Place Auxiliary Lucky Stars + Lu Cun + Tian Kui/Yue
  const luCunTable = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]; // Jia..Gui
  const tianKuiTable = [1, 0, 11, 11, 1, 0, 1, 6, 3, 3];
  const tianYueTable = [7, 8, 9, 9, 7, 8, 7, 2, 5, 5];

  const auxByBranch = new Map<number, string[]>();
  const addAux = (bIdx: number, label: string) => {
    const arr = auxByBranch.get(bIdx) || [];
    arr.push(label);
    auxByBranch.set(bIdx, arr);
  };

  addAux((4 + (effectiveMonth - 1)) % 12, 'Zuo Fu (左輔)');
  addAux(((10 - (effectiveMonth - 1)) % 12 + 12) % 12, 'You Bi (右弼)');
  addAux(((10 - hourBranchIdx) % 12 + 12) % 12, 'Wen Chang (文昌)');
  addAux((4 + hourBranchIdx) % 12, 'Wen Qu (文曲)');
  addAux(luCunTable[yearStemIdx], 'Lu Cun (祿存)');
  addAux(tianKuiTable[yearStemIdx], 'Tian Kui (天魁)');
  addAux(tianYueTable[yearStemIdx], 'Tian Yue (天鉞)');

  // Qing Yang (+1 from Lu Cun) & Tuo Luo (-1 from Lu Cun)
  addAux((luCunTable[yearStemIdx] + 1) % 12, 'Qing Yang (擎羊)');
  addAux((luCunTable[yearStemIdx] - 1 + 12) % 12, 'Tuo Luo (陀羅)');

  // 6. Active Si Hua (Four Transformations) for Lunar Year Stem
  const activeTransforms = SI_HUA_BY_YEAR_STEM[yearStemIdx] || SI_HUA_BY_YEAR_STEM[0];
  const transformationsSummary: Array<{ star: string; type: TransformationType; palace: string }> = [];

  // 7. Build the 12 Palaces counter-clockwise starting from Life Palace
  const palaces: ZiWeiPalace[] = [];
  for (let i = 0; i < 12; i++) {
    const palaceBranchIdx = ((lifePalaceBranchIdx - i) % 12 + 12) % 12;
    const branchName = BRANCH_NAMES[palaceBranchIdx];
    const stemName = STEM_NAMES[stemForBranch(palaceBranchIdx)];
    const palaceDef = PALACE_NAMES[i];

    const majorStars: ZiWeiStar[] = [];
    for (const def of MAJOR_STAR_DEFS) {
      if (majorStarBranches[def.id] !== palaceBranchIdx) continue;
      const code = def.brightnessByBranch[palaceBranchIdx] || 'L';
      const brightness = BRIGHTNESS_MAP[code] || 'Li (Average)';
      const trans = activeTransforms.find((t) => def.name.includes(t.star));

      majorStars.push({
        name: def.name,
        chinese: def.chinese,
        brightness,
        category: 'Major Imperial',
        transformation: trans?.type,
      });

      if (trans) {
        transformationsSummary.push({
          star: def.name,
          type: trans.type,
          palace: palaceDef.name,
        });
      }
    }

    const minorStars = auxByBranch.get(palaceBranchIdx) || [];
    // Check Si Hua on auxiliary stars (Wen Chang, Wen Qu, Zuo Fu, You Bi)
    for (const trans of activeTransforms) {
      if (minorStars.some((ms) => ms.includes(trans.star))) {
        transformationsSummary.push({
          star: trans.star,
          type: trans.type,
          palace: palaceDef.name,
        });
      }
    }

    palaces.push({
      index: i,
      name: palaceDef.name,
      chinese: palaceDef.chinese,
      earthlyBranch: branchName,
      heavenlyStem: stemName,
      isLifePalace: i === 0,
      isBodyPalace: palaceBranchIdx === bodyPalaceBranchIdx,
      majorStars,
      minorStars,
    });
  }

  const lunarYearLabel = `${STEM_NAMES[yearStemIdx]} ${BRANCH_NAMES[yearBranchIdx]}`;
  const leapTag = lunar.isLeap ? ' (Leap)' : '';

  return {
    lunarBirthDate: `${lunarYearLabel} · Lunar Month ${lunar.lunarMonth}${leapTag}, Day ${lunar.lunarDay}`,
    lifePalaceBranch: BRANCH_NAMES[lifePalaceBranchIdx],
    bodyPalaceBranch: BRANCH_NAMES[bodyPalaceBranchIdx],
    elementBureau,
    palaces,
    transformationsSummary,
  };
}
