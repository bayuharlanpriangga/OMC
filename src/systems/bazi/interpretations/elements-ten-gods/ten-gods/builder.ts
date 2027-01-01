import type {
  OriasInterpretationItem,
  OriasInterpretationSection,
  OriasInterpretationTone,
} from '@bayuharlanpriangga/orias-ui';
import { BaZiCalculationResult, BaZiTenGodStat } from '../../../types';
import {
  ELEMENT_LABEL_ID,
  ELEMENT_TONE,
  PILLAR_DOMAIN_META,
  formatPillarList,
  getElementStatus,
  renderHankoSeal,
} from '../../shared';
import { TEN_GOD_PROFILES } from './data';
import { findActiveTenGodCombos } from './lookup';

export function buildTenGodInterpretation(
  tenGod: BaZiTenGodStat,
  calc: BaZiCalculationResult
): OriasInterpretationItem {
  const profile = TEN_GOD_PROFILES[tenGod.id];
  const status = getElementStatus(tenGod.element, calc);
  const isDominant = calc.dominantTenGod?.id === tenGod.id && tenGod.percentage > 0;
  const isAbsent = tenGod.percentage <= 0;
  const hasVisibleStem = tenGod.stemCount > 0;
  const combos = findActiveTenGodCombos(tenGod, calc);

  const presenceLabel = isAbsent
    ? 'Tidak Aktif (0%)'
    : isDominant
      ? `Dominan (${tenGod.percentage}%)`
      : hasVisibleStem
        ? `Tampak di Batang (${tenGod.percentage}%)`
        : `Tersembunyi di Cabang (${tenGod.percentage}%)`;

  const pillarArenaNote =
    tenGod.pillars.length > 0
      ? `Energi ini hadir di Pilar ${formatPillarList(tenGod.pillars)}, sehingga paling nyata mewarnai ${tenGod.pillars
          .map((pk) => PILLAR_DOMAIN_META[pk].shortArena.toLowerCase())
          .join(' serta ')}.`
      : '';

  const summary = isAbsent
    ? profile.absentNote
    : `${profile.summary}${
        isDominant
          ? ' Di chart BaZi-mu, inilah Ten God paling dominan yang menjadi poros perilaku utamamu.'
          : ''
      }`;

  const sections: OriasInterpretationSection[] = [];

  if (isAbsent) {
    sections.push({
      label: `Makna ${tenGod.name} (${tenGod.chinese}) Saat Bernilai 0%`,
      content: `${profile.portrait} Karena bobotnya 0% di peta natalmu, pola ini bukan reaksi spontan pertamamu. Biasanya ia baru aktif sementara saat hadir melalui siklus tahunan, dekade keberuntungan (Da Yun), atau lingkungan sekitar.`,
    });
    sections.push({
      label: 'Kapan Energi Ini Tetap Berguna Untukmu?',
      content: `${
        status === 'favorable'
          ? `Menariknya, elemen pembawa ${tenGod.name} (${ELEMENT_LABEL_ID[tenGod.element]}) justru termasuk elemen pendukungmu (Yong Shen). Melatih sisi ini secara sadar akan memberi dorongan besar bagi keseimbanganmu.`
          : `Karena elemennya (${ELEMENT_LABEL_ID[tenGod.element]}) tidak mendesak di chart-mu, ketidakhadirannya tidak menjadi masalah. Kamu tetap bisa meminjam kualitas baiknya saat dibutuhkan.`
      } ${profile.advice}`,
    });
  } else {
    const statusRead =
      status === 'favorable'
        ? profile.favorableExpression
        : status === 'unfavorable'
          ? profile.unfavorableExpression
          : 'Berada pada elemen netral sehingga kualitasnya sangat bergantung pada caramu mengarahkan kebiasaan harian.';

    sections.push({
      label: `Cara ${tenGod.name} Bekerja Pada Dirimu`,
      content: [
        profile.portrait,
        hasVisibleStem ? profile.visibleStemNuance : profile.hiddenOnlyNuance,
        pillarArenaNote,
      ]
        .filter(Boolean)
        .join(' '),
    });

    sections.push({
      label:
        status === 'favorable'
          ? 'Konteks Chart · Elemen Mendukung (Yong Shen)'
          : status === 'unfavorable'
            ? 'Konteks Chart · Perlu Pengelolaan Proporsi'
            : 'Konteks Chart & Sinergi Antar Dewa',
      content: [statusRead, ...combos.map((c) => `${c.title}: ${c.description}`)].join(' '),
    });

    sections.push({
      label: 'Karier, Sisi Kuat & Saran Praktis',
      content: `${profile.careerLens} Kekuatanmu: ${profile.strength} Perlu diwaspadai: ${profile.shadow} ${profile.advice}`,
    });
  }

  const tone: OriasInterpretationTone = isAbsent
    ? 'indigo'
    : isDominant
      ? 'gold'
      : status === 'favorable'
        ? 'emerald'
        : status === 'unfavorable' && tenGod.percentage >= 20
          ? 'rose'
          : ELEMENT_TONE[tenGod.element];

  const keywords: string[] = [
    `${tenGod.pinyin} · ${tenGod.chinese}`,
    tenGod.group,
    ELEMENT_LABEL_ID[tenGod.element],
    presenceLabel,
    ...(status === 'favorable'
      ? ['Favorable']
      : status === 'unfavorable'
        ? ['Perlu Dikelola']
        : []),
  ];

  const note = !isAbsent
    ? `Sebaran: ${tenGod.stemCount} Batang Langit · ${tenGod.hiddenCount} Batang Tersembunyi${
        tenGod.pillars.length > 0 ? ` · Pilar ${formatPillarList(tenGod.pillars)}` : ''
      }.`
    : `Elemen pembawa: ${ELEMENT_LABEL_ID[tenGod.element]} (${
        status === 'favorable'
          ? 'Favorable'
          : status === 'unfavorable'
            ? 'Unfavorable'
            : 'Netral'
      }).`;

  return {
    id: `bazi-tengod-${tenGod.id}`,
    eyebrow: `Ten Gods (十神) · Keluarga ${tenGod.group}`,
    badge: isDominant ? 'Dominan' : `${tenGod.percentage}%`,
    title: `${tenGod.name} (${tenGod.pinyin} · ${tenGod.chinese})`,
    subtitle: `${tenGod.indonesian} · ${ELEMENT_LABEL_ID[tenGod.element]} · ${presenceLabel}`,
    tone,
    icon: renderHankoSeal(tenGod.chinese, { element: tenGod.element }),
    keywords,
    summary,
    sections,
    note,
  };
}
