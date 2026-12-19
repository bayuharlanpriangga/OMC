import {
  BaZiInteractionEntry,
  BaZiInteractionProximity,
  PillarKey,
  WuXingElement,
} from '../types';
import { BRANCHES } from '../data/constants';
import {
  BRANCH_SIX_CLASHES,
  BRANCH_SIX_DESTRUCTIONS,
  BRANCH_SIX_HARMONIES,
  BRANCH_SIX_HARMS,
  BRANCH_THREE_HARMONIES,
  BRANCH_THREE_MEETINGS,
  SELF_PUNISHMENT_BRANCHES,
  STEM_CLASHES,
  STEM_COMBINATIONS,
} from '../data/interactions';
import { FourPillarsPack, sortPillars, toActiveRefs } from './pillars';

const PILLAR_INDEX: Record<PillarKey, number> = {
  Year: 0,
  Month: 1,
  Day: 2,
  Hour: 3,
};

const PILLAR_ID_LABEL: Record<PillarKey, string> = {
  Year: 'Tahun',
  Month: 'Bulan',
  Day: 'Hari',
  Hour: 'Jam',
};

const ELEMENT_ID_LABEL: Record<WuXingElement, string> = {
  Wood: 'Kayu',
  Fire: 'Api',
  Earth: 'Tanah',
  Metal: 'Logam',
  Water: 'Air',
};

function pairMatches(a: string, b: string, x: string, y: string): boolean {
  return (a === x && b === y) || (a === y && b === x);
}

function getPairProximity(k1: PillarKey, k2: PillarKey): BaZiInteractionProximity {
  return Math.abs(PILLAR_INDEX[k1] - PILLAR_INDEX[k2]) === 1 ? 'Direct' : 'Distant';
}

function getGroupProximity(keys: PillarKey[], isFullTriad: boolean): BaZiInteractionProximity {
  if (isFullTriad || keys.length >= 3) return 'Formation';
  if (keys.length === 2) return getPairProximity(keys[0], keys[1]);
  return 'Distant';
}

export function detectInteractions(pillars: FourPillarsPack): BaZiInteractionEntry[] {
  const active = toActiveRefs(pillars);
  const results: BaZiInteractionEntry[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: BaZiInteractionEntry) => {
    if (seen.has(item.id)) return;
    seen.add(item.id);
    results.push(item);
  };

  // Pairwise Stem & Branch Checks
  for (let i = 0; i < active.length; i++) {
    for (let j = i + 1; j < active.length; j++) {
      const p1 = active[i];
      const p2 = active[j];
      const pairPillars: PillarKey[] = [p1.key, p2.key];
      const proximity = getPairProximity(p1.key, p2.key);
      const stemPair = `${p1.stem}–${p2.stem}`;
      const branchPair = `${p1.branch}–${p2.branch}`;
      const p1Label = PILLAR_ID_LABEL[p1.key];
      const p2Label = PILLAR_ID_LABEL[p2.key];

      // Stem 5 Combinations
      for (const combo of STEM_COMBINATIONS) {
        if (pairMatches(p1.stem, p2.stem, combo.a, combo.b)) {
          pushUnique({
            id: `stem-combo-${p1.key}-${p2.key}`,
            scope: 'Stem',
            type: 'Stem Combination',
            pairLabel: stemPair,
            chinese: '天干五合',
            indonesian: 'Kombinasi Batang Langit',
            nature: 'Transformative',
            proximity,
            pillars: pairPillars,
            symbols: [p1.stemHanzi, p2.stemHanzi],
            resultElement: combo.element,
            summary: `${p1.stem} (${p1Label}) & ${p2.stem} (${p2Label}): ${combo.summary}`,
          });
        }
      }

      // Stem 4 Clashes
      for (const [sa, sb] of STEM_CLASHES) {
        if (pairMatches(p1.stem, p2.stem, sa, sb)) {
          pushUnique({
            id: `stem-clash-${p1.key}-${p2.key}`,
            scope: 'Stem',
            type: 'Stem Clash',
            pairLabel: stemPair,
            chinese: '天干四冲',
            indonesian: 'Benturan Batang Langit',
            nature: 'Challenging',
            proximity,
            pillars: pairPillars,
            symbols: [p1.stemHanzi, p2.stemHanzi],
            summary: `${p1.stem} (${p1Label}) berhadapan dengan ${p2.stem} (${p2Label}), memicu dinamika ketegangan eksternal yang mendorong penyesuaian cepat.`,
          });
        }
      }

      // Branch Six Harmonies
      for (const h of BRANCH_SIX_HARMONIES) {
        if (pairMatches(p1.branch, p2.branch, h.a, h.b)) {
          pushUnique({
            id: `branch-6h-${p1.key}-${p2.key}`,
            scope: 'Branch',
            type: 'Six Harmony',
            pairLabel: branchPair,
            chinese: '地支六合',
            indonesian: 'Harmoni Enam Cabang',
            nature: 'Harmonious',
            proximity,
            pillars: pairPillars,
            symbols: [p1.branchHanzi, p2.branchHanzi],
            resultElement: h.element,
            summary: `${p1.branch} (${p1Label}) & ${p2.branch} (${p2Label}): ${h.summary}`,
          });
        }
      }

      // Branch Six Clashes
      for (const [ba, bb] of BRANCH_SIX_CLASHES) {
        if (pairMatches(p1.branch, p2.branch, ba, bb)) {
          pushUnique({
            id: `branch-clash-${p1.key}-${p2.key}`,
            scope: 'Branch',
            type: 'Six Clash',
            pairLabel: branchPair,
            chinese: '地支六冲',
            indonesian: 'Benturan Enam Cabang',
            nature: 'Challenging',
            proximity,
            pillars: pairPillars,
            symbols: [p1.branchHanzi, p2.branchHanzi],
            summary: `${p1.branch} (${p1Label}) berbenturan dengan ${p2.branch} (${p2Label}); memicu perubahan, perpindahan, atau terobosan penting pada area hidup kedua pilar.`,
          });
        }
      }

      // Branch Six Harms
      for (const [ba, bb] of BRANCH_SIX_HARMS) {
        if (pairMatches(p1.branch, p2.branch, ba, bb)) {
          pushUnique({
            id: `branch-harm-${p1.key}-${p2.key}`,
            scope: 'Branch',
            type: 'Six Harm',
            pairLabel: branchPair,
            chinese: '地支六害',
            indonesian: 'Gesekan Enam Cabang',
            nature: 'Challenging',
            proximity,
            pillars: pairPillars,
            symbols: [p1.branchHanzi, p2.branchHanzi],
            summary: `${p1.branch} (${p1Label}) & ${p2.branch} (${p2Label}) membentuk gesekan emosional halus; penting menjaga komunikasi transparan.`,
          });
        }
      }

      // Branch Six Destructions
      for (const [ba, bb] of BRANCH_SIX_DESTRUCTIONS) {
        if (pairMatches(p1.branch, p2.branch, ba, bb)) {
          pushUnique({
            id: `branch-destr-${p1.key}-${p2.key}`,
            scope: 'Branch',
            type: 'Six Destruction',
            pairLabel: branchPair,
            chinese: '地支六破',
            indonesian: 'Retakan Struktur',
            nature: 'Challenging',
            proximity,
            pillars: pairPillars,
            symbols: [p1.branchHanzi, p2.branchHanzi],
            summary: `${p1.branch} (${p1Label}) & ${p2.branch} (${p2Label}) mendorong perbaikan detail dan evaluasi ulang rencana agar lebih kokoh.`,
          });
        }
      }

      // Uncivilized Punishment (Zi - Mao)
      if (pairMatches(p1.branch, p2.branch, 'Zi', 'Mao')) {
        pushUnique({
          id: `branch-punish-zimao-${p1.key}-${p2.key}`,
          scope: 'Branch',
          type: 'Uncivilized Punishment',
          pairLabel: branchPair,
          chinese: '无礼之刑',
          indonesian: 'Hukuman Etika',
          nature: 'Challenging',
          proximity,
          pillars: pairPillars,
          symbols: [p1.branchHanzi, p2.branchHanzi],
          summary: `${p1.branch} (${p1Label}) & ${p2.branch} (${p2Label}) mengingatkan pentingnya menjaga batas, sopan santun, dan kestabilan emosi.`,
        });
      }

      // Self Punishment (Chen-Chen, Wu-Wu, You-You, Hai-Hai)
      if (p1.branch === p2.branch && SELF_PUNISHMENT_BRANCHES.has(p1.branch)) {
        pushUnique({
          id: `branch-selfpunish-${p1.key}-${p2.key}`,
          scope: 'Branch',
          type: 'Self-Punishment',
          pairLabel: branchPair,
          chinese: '自刑',
          indonesian: 'Hukuman Diri',
          nature: 'Challenging',
          proximity,
          pillars: pairPillars,
          symbols: [p1.branchHanzi, p2.branchHanzi],
          summary: `Pengulangan cabang ${p1.branch} (${p1.branchHanzi}) pada pilar ${p1Label} & ${p2Label}; waspadai perfeksionisme atau tekanan yang datang dari pikiran sendiri.`,
        });
      }
    }
  }

  // Three Harmonies (San He) & Half Three Harmonies (Ban San He)
  for (const triad of BRANCH_THREE_HARMONIES) {
    const matchingRefs = triad.members.map((m) => active.filter((r) => r.branch === m));
    const presentCount = matchingRefs.filter((arr) => arr.length > 0).length;
    const elemId = ELEMENT_ID_LABEL[triad.element];

    if (presentCount === 3) {
      const involved = sortPillars(matchingRefs.flat().map((r) => r.key));
      const symbols = triad.members.map(
        (m) => BRANCHES.find((b) => b.name === m)!.chinese
      );
      pushUnique({
        id: `branch-3h-${triad.element}`,
        scope: 'Branch',
        type: 'Three Harmony',
        pairLabel: triad.members.join('–'),
        chinese: '地支三合',
        indonesian: `Harmoni Tiga (${elemId})`,
        nature: 'Transformative',
        proximity: 'Formation',
        pillars: involved,
        symbols,
        resultElement: triad.element,
        summary: `Formasi lengkap ${triad.members.join('–')} (${symbols.join('·')}) menyatukan tiga cabang menjadi arus besar elemen ${elemId}.`,
      });
    } else if (presentCount === 2) {
      const peakPresent = active.some((r) => r.branch === triad.peak);
      if (peakPresent) {
        const presentRefs = matchingRefs.flat();
        const involved = sortPillars(presentRefs.map((r) => r.key));
        const uniqueNames = Array.from(new Set(presentRefs.map((r) => r.branch)));
        const uniqueBranches = Array.from(new Set(presentRefs.map((r) => r.branchHanzi)));
        pushUnique({
          id: `branch-half3h-${triad.element}`,
          scope: 'Branch',
          type: 'Half Three Harmony',
          pairLabel: uniqueNames.join('–'),
          chinese: '半三合',
          indonesian: `Setengah Harmoni Tiga (${elemId})`,
          nature: 'Harmonious',
          proximity: getGroupProximity(involved, false),
          pillars: involved,
          symbols: uniqueBranches,
          resultElement: triad.element,
          summary: `Pasangan ${uniqueNames.join('–')} (${uniqueBranches.join('·')}) membentuk koalisi parsial yang mengarah pada penguatan elemen ${elemId}.`,
        });
      }
    }
  }

  // Three Meetings (San Hui - Seasonal Directional Frame)
  for (const meet of BRANCH_THREE_MEETINGS) {
    const matchingRefs = meet.members.map((m) => active.filter((r) => r.branch === m));
    if (matchingRefs.every((arr) => arr.length > 0)) {
      const involved = sortPillars(matchingRefs.flat().map((r) => r.key));
      const symbols = meet.members.map(
        (m) => BRANCHES.find((b) => b.name === m)!.chinese
      );
      const elemId = ELEMENT_ID_LABEL[meet.element];
      pushUnique({
        id: `branch-3m-${meet.element}`,
        scope: 'Branch',
        type: 'Three Meeting',
        pairLabel: meet.members.join('–'),
        chinese: '地支三会',
        indonesian: `Pertemuan Musim (${elemId})`,
        nature: 'Transformative',
        proximity: 'Formation',
        pillars: involved,
        symbols,
        resultElement: meet.element,
        summary: `Tiga cabang ${meet.members.join('–')} (${symbols.join('·')}) menyatukan kekuatan penuh ${meet.season} pada elemen ${elemId}.`,
      });
    }
  }

  // Three-branch Punishments: Ungrateful (Yin-Si-Shen) & Bullying (Chou-Xu-Wei)
  const checkTriadPunishment = (
    id: string,
    members: [string, string, string],
    type: string,
    chinese: string,
    indonesian: string,
    summary: string
  ) => {
    const present = members.filter((m) => active.some((r) => r.branch === m));
    if (present.length >= 2) {
      // Only fire for full triad OR valid 2-branch active punishment pairs
      const isFull = present.length === 3;
      const validPair =
        isFull ||
        (id === 'ungrateful' &&
          ((present.includes('Yin') && present.includes('Si')) ||
            (present.includes('Si') && present.includes('Shen')))) ||
        (id === 'bullying' &&
          ((present.includes('Chou') && present.includes('Xu')) ||
            (present.includes('Xu') && present.includes('Wei'))));

      if (validPair) {
        const refs = active.filter((r) => present.includes(r.branch));
        const involved = sortPillars(refs.map((r) => r.key));
        const orderedNames = Array.from(new Set(refs.map((r) => r.branch)));
        const orderedSymbols = Array.from(new Set(refs.map((r) => r.branchHanzi)));
        pushUnique({
          id: `branch-punish-${id}`,
          scope: 'Branch',
          type: isFull ? `${type} (Full)` : `${type} (Partial)`,
          pairLabel: orderedNames.join('–'),
          chinese,
          indonesian: isFull ? `${indonesian} (Penuh)` : `${indonesian} (Parsial)`,
          nature: 'Challenging',
          proximity: getGroupProximity(involved, isFull),
          pillars: involved,
          symbols: orderedSymbols,
          summary,
        });
      }
    }
  };

  checkTriadPunishment(
    'ungrateful',
    ['Yin', 'Si', 'Shen'],
    'Ungrateful Punishment',
    '无恩之刑',
    'Hukuman Kepercayaan',
    'Kombinasi cabang 寅·巳·申 mengingatkan agar berhati-hati dalam ekspektasi balas budi dan selalu menjaga perjanjian secara tertulis.'
  );

  checkTriadPunishment(
    'bullying',
    ['Chou', 'Xu', 'Wei'],
    'Bullying Punishment',
    '恃势之刑',
    'Hukuman Tekanan Tanah',
    'Kombinasi cabang 丑·戌·未 memicu dinamika keras kepala atau tekanan tanggung jawab; latih fleksibilitas dan pendelegasian.'
  );

  // Order: Harmonious -> Transformative -> Challenging
  const orderRank: Record<BaZiInteractionEntry['nature'], number> = {
    Harmonious: 0,
    Transformative: 1,
    Challenging: 2,
  };
  results.sort((a, b) => orderRank[a.nature] - orderRank[b.nature]);

  return results;
}
