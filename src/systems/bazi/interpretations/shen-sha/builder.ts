import type {
  OriasInterpretationItem,
  OriasInterpretationSection,
  OriasInterpretationTone,
} from '@bayuharlanpriangga/orias-ui';
import { BaZiCalculationResult, BaZiShenShaEntry } from '../../types';
import {
  ELEMENT_SHORT_ID,
  PILLAR_DOMAIN_META,
  formatPillarList,
  getElementStatus,
  getPillarByKey,
  renderHankoSeal,
} from '../shared';
import {
  AUSPICIOUS_SHEN_SHA,
  CHALLENGING_SHEN_SHA,
  NEUTRAL_SHEN_SHA,
} from './data';
import { ShenShaProfile } from './types';

const SHEN_SHA_CATALOG: Record<string, ShenShaProfile> = {
  ...AUSPICIOUS_SHEN_SHA,
  ...NEUTRAL_SHEN_SHA,
  ...CHALLENGING_SHEN_SHA,
};

const NATURE_LABEL_ID: Record<BaZiShenShaEntry['nature'], string> = {
  Auspicious: 'Bintang Pendukung',
  Neutral: 'Bintang Dinamis / Netral',
  Challenging: 'Bintang Pengasah Ketahanan',
};

const TIER_LABEL_ID: Record<NonNullable<BaZiShenShaEntry['tier']>, string> = {
  Core: 'Inti',
  Key: 'Kunci',
  Support: 'Pendukung',
  Reference: 'Referensi',
};

function buildShenShaContext(
  star: BaZiShenShaEntry,
  calc: BaZiCalculationResult
): string {
  const parts: string[] = [];

  // 1. Pillar domain context
  const arenas = star.pillars.map(
    (pk) => `${PILLAR_DOMAIN_META[pk].label} (${PILLAR_DOMAIN_META[pk].shortArena.toLowerCase()})`
  );
  parts.push(
    `Di chart-mu, bintang ini aktif di ${arenas.join(' dan ')}, sehingga pengaruhnya paling nyata terasa pada area tersebut.`
  );

  // 2. Check Favorable/Unfavorable element on hosting pillar branches
  const favorablePillars = star.pillars.filter((pk) => {
    const branchEl = getPillarByKey(pk, calc).earthlyBranch?.element;
    return branchEl ? getElementStatus(branchEl, calc) === 'favorable' : false;
  });
  if (favorablePillars.length > 0) {
    const elNames = Array.from(
      new Set(
        favorablePillars
          .map((pk) => getPillarByKey(pk, calc).earthlyBranch?.element)
          .filter(Boolean)
          .map((el) => ELEMENT_SHORT_ID[el!])
      )
    ).join('/');
    parts.push(
      `Cabang tempat bintang ini duduk membawa elemen pendukungmu (${elNames} · Yong Shen), sehingga kualitas positifnya jauh lebih mudah bekerja nyata untukmu.`
    );
  }

  // 3. Check Void (Kong Wang) interaction (skip for void-emptiness itself)
  if (star.id !== 'void-emptiness') {
    const voidPillars = star.pillars.filter((pk) => getPillarByKey(pk, calc).isVoid);
    if (voidPillars.length > 0) {
      parts.push(
        star.nature === 'Challenging'
          ? `Kabar baiknya, Pilar ${formatPillarList(voidPillars)} sedang berada di zona Kong Wang (Void), sehingga ketajaman sisi menantang bintang ini ikut teredam.`
          : `Catatan khusus: Pilar ${formatPillarList(voidPillars)} berada di zona Kong Wang (Void), sehingga dukungan bintang ini bekerja lebih halus dan sering baru terasa penuh saat terpicu siklus waktu.`
      );
    }
  }

  // 4. Check Clash touching hosting pillar(s)
  const clashed = calc.interactions.find(
    (inter) =>
      (inter.type === 'Six Clash' || inter.type === 'Stem Clash') &&
      inter.pillars.some((pk) => star.pillars.includes(pk))
  );
  if (clashed) {
    parts.push(
      `Karena pilarnya juga tersentuh ${clashed.indonesian} (${clashed.symbols.join('·')}), energi bintang ini menjadi lebih dinamis dan cepat terpicu oleh perubahan situasi.`
    );
  }

  return parts.join(' ');
}

export function buildShenShaInterpretation(
  star: BaZiShenShaEntry,
  calc: BaZiCalculationResult
): OriasInterpretationItem {
  const profile = SHEN_SHA_CATALOG[star.id];
  const contextText = buildShenShaContext(star, calc);
  const tierLabel = TIER_LABEL_ID[star.tier || 'Support'];

  const summary = profile?.summary || star.summary;

  const sections: OriasInterpretationSection[] = [
    {
      label: `Esensi ${star.name} (${star.chinese})`,
      content: profile?.portrait || star.summary,
    },
    {
      label: `Posisi & Konteks di Chart Kamu`,
      content: contextText,
    },
    {
      label:
        star.nature === 'Challenging'
          ? 'Potensi Tersembunyi & Cara Mengelolanya'
          : 'Kelebihan, Catatan & Saran Praktis',
      content: profile
        ? `Nilai positifnya: ${profile.gift} Perlu dijaga: ${profile.caution} ${profile.advice}`
        : `Pemicu bintang ini berasal dari ${star.triggerBasis}. Gunakan kesadaran di area Pilar ${formatPillarList(
            star.pillars
          )} untuk mengoptimalkannya.`,
    },
  ];

  const tone: OriasInterpretationTone =
    star.nature === 'Auspicious'
      ? star.tier === 'Core'
        ? 'gold'
        : 'emerald'
      : star.nature === 'Challenging'
        ? 'rose'
        : 'prism';

  return {
    id: `bazi-shensha-${star.id}`,
    eyebrow: `Shen Sha (神煞) · ${NATURE_LABEL_ID[star.nature]}`,
    badge: `Tier ${tierLabel}`,
    title: `${star.name} (${star.chinese})`,
    subtitle: `${star.pinyin} · ${star.indonesian} · Pilar ${formatPillarList(star.pillars)}`,
    tone,
    icon: renderHankoSeal(star.chinese, { nature: star.nature }),
    keywords: [
      star.chinese,
      tierLabel,
      ...star.pillars.map((pk) => `Pilar ${PILLAR_DOMAIN_META[pk].shortLabel}`),
    ],
    summary,
    sections,
    note: `Dasar pemicu: ${star.triggerBasis}.`,
  };
}
