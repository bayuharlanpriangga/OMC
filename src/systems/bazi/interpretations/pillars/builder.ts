import type {
  OriasInterpretationItem,
  OriasInterpretationSection,
} from '@bayuharlanpriangga/orias-ui';
import { getTenGodId } from '../../calculators/pillars';
import { TEN_GOD_META } from '../../data/constants';
import { BaZiCalculationResult, BaZiPillar, PillarKey, TenGodId } from '../../types';
import { TEN_GOD_PROFILES } from '../elements-ten-gods/ten-gods';
import {
  ELEMENT_LABEL_ID,
  ELEMENT_TONE,
  PILLAR_DOMAIN_META,
  STRENGTH_LABEL_ID,
  formatElementList,
  getElementStatus,
  renderBaziSymbolIcon,
} from '../shared';
import {
  BRANCH_PROFILES,
  LIFE_STAGE_VOICES,
  NA_YIN_VOICES,
  SITTING_STAR_DYNAMICS,
  STEM_PROFILES,
} from './data';

function buildPillarContext(
  pillarKey: PillarKey,
  pillar: BaZiPillar,
  calc: BaZiCalculationResult
) {
  const stem = pillar.heavenlyStem!;
  const branch = pillar.earthlyBranch!;
  const isDay = pillarKey === 'Day';

  const mainHidden = branch.hiddenStems[0];
  let sittingStarLabel: string | null = null;
  let sittingStarMeaning: string | null = null;

  if (mainHidden) {
    const sittingStarId: TenGodId = getTenGodId(stem, mainHidden);
    const dyn = SITTING_STAR_DYNAMICS[sittingStarId];
    sittingStarLabel = dyn.label;
    sittingStarMeaning = isDay ? dyn.dayPillarMeaning : dyn.generalPillarMeaning;
  }

  const contextParts: string[] = [];

  if (branch.hiddenStems.length > 0) {
    const roleLabel: Record<string, string> = {
      Main: 'Qi Utama',
      Middle: 'Qi Menengah',
      Residual: 'Qi Residu',
    };
    const parts = branch.hiddenStems.map((hs) => {
      const tg =
        hs.tenGodId && hs.tenGodId !== 'day-master' ? TEN_GOD_META[hs.tenGodId] : undefined;
      const role = hs.hiddenRole ? roleLabel[hs.hiddenRole] : 'Hidden';
      return `${hs.name} ${hs.chinese} (${role}${tg ? ` · ${tg.name}` : ''})`;
    });
    contextParts.push(
      `Di dalam cabang ${branch.name} (${branch.chinese}) tersimpan ${parts.join(', ')}.`
    );
  }

  const lifeStageVoice = pillar.lifeStage ? LIFE_STAGE_VOICES[pillar.lifeStage.name] : undefined;
  if (pillar.lifeStage && lifeStageVoice) {
    contextParts.push(
      `Fase energi ${pillar.lifeStage.name} (${pillar.lifeStage.chinese} · ${lifeStageVoice.energyLabel}): ${lifeStageVoice.meaning}`
    );
  }

  const naYinDesc = pillar.naYin ? NA_YIN_VOICES[pillar.naYin] : undefined;
  if (pillar.naYin && naYinDesc) {
    contextParts.push(
      `Elemen Na Yin ${pillar.naYinIndonesian || pillar.naYin} (${pillar.naYinChinese}) menggambarkan ${naYinDesc}.`
    );
  }

  if (pillar.isVoid) {
    contextParts.push(
      `${PILLAR_DOMAIN_META[pillarKey].label} berada di zona Kong Wang (Cabang Kosong). Dalam BaZi ini bukan berarti "tiada hasil", melainkan potensi area ini bersifat lebih halus, non-konvensional, atau baru terasa penuh saat terpicu oleh pengalaman hidup dan siklus waktu tertentu.`
    );
  }

  const touchingInteractions = calc.interactions.filter((item) =>
    item.pillars.includes(pillarKey)
  );
  if (touchingInteractions.length > 0) {
    const desc = touchingInteractions
      .slice(0, 2)
      .map((i) => `${i.indonesian} (${i.symbols.join('·')})`)
      .join(' dan ');
    const hasChallenge = touchingInteractions.some((i) => i.nature === 'Challenging');
    contextParts.push(
      `Pilar ini aktif berinteraksi lewat ${desc}, sehingga area ${PILLAR_DOMAIN_META[pillarKey].shortArena.toLowerCase()} cenderung dinamis${
        hasChallenge
          ? ' dan sering menjadi titik balik penting yang mengasah kedewasaanmu'
          : ' serta mudah terhubung dengan energi pilar lain'
      }.`
    );
  }

  const pillarShenSha = calc.shenSha.filter((star) => star.pillars.includes(pillarKey));
  if (pillarShenSha.length > 0) {
    const topStars = pillarShenSha
      .slice(0, 3)
      .map((s) => `${s.name} (${s.chinese})`)
      .join(', ');
    contextParts.push(`Bintang simbolik yang aktif di pilar ini: ${topStars}.`);
  }

  if (isDay) {
    contextParts.push(
      `Dengan kekuatan Day Master ${calc.dayMasterStrength} (${calc.calculationMeta.supportRatioPercent}% Qi pendukung · ${calc.calculationMeta.deLingStatus}), elemen yang paling menopang keseimbanganmu adalah ${formatElementList(
        calc.favorableElements
      )}.`
    );
  }

  return {
    sittingStarLabel,
    sittingStarMeaning,
    contextSectionText: contextParts.join(' '),
  };
}

export function buildPillarInterpretation(
  pillarKey: PillarKey,
  pillar: BaZiPillar,
  calc: BaZiCalculationResult
): OriasInterpretationItem | undefined {
  if (pillar.isUnknown || !pillar.heavenlyStem || !pillar.earthlyBranch) {
    return undefined;
  }

  const stem = pillar.heavenlyStem;
  const branch = pillar.earthlyBranch;
  const domain = PILLAR_DOMAIN_META[pillarKey];
  const stemProfile = STEM_PROFILES[stem.name];
  const branchProfile = BRANCH_PROFILES[branch.name];
  const ctx = buildPillarContext(pillarKey, pillar, calc);

  const isDay = pillarKey === 'Day';
  const stemStatus = getElementStatus(stem.element, calc);
  const branchStatus = getElementStatus(branch.element, calc);

  const sections: OriasInterpretationSection[] = [];
  let summary = '';

  if (isDay) {
    summary = `${stemProfile.summary} Duduk di atas cabang ${branch.name} (${branchProfile.animalId}), pilar ini menjadi poros jati diri sekaligus Istana Pasanganmu.`;

    sections.push({
      label: `Inti Day Master · ${stem.name} (${stem.chinese})`,
      content: `${stemProfile.portrait} Citra alammu adalah ${stemProfile.natureImage}.`,
    });

    sections.push({
      label: ctx.sittingStarLabel
        ? `Dinamika Internal · ${ctx.sittingStarLabel}`
        : `Istana Pasangan · ${branch.name} (${branchProfile.animalId})`,
      content: [
        ctx.sittingStarMeaning,
        `Di Istana Pasangan (${branch.name} · ${branchProfile.animalId}, ${branchProfile.season}), nuansanya ${branchProfile.climate}. ${branchProfile.spousePalace}`,
      ]
        .filter(Boolean)
        .join(' '),
    });

    sections.push({
      label: 'Akar Pilar, Na Yin & Keseimbangan',
      content: ctx.contextSectionText,
    });

    sections.push({
      label: 'Kekuatan, Sisi Rentan & Saran',
      content: `Kekuatanmu: ${stemProfile.strength} Sisi yang perlu dijaga: ${stemProfile.shadow} ${stemProfile.advice}`,
    });
  } else {
    const stemTenGodId =
      stem.tenGodId && stem.tenGodId !== 'day-master' ? stem.tenGodId : undefined;
    const stemTenGodMeta = stemTenGodId ? TEN_GOD_META[stemTenGodId] : undefined;
    const stemTenGodProfile = stemTenGodId ? TEN_GOD_PROFILES[stemTenGodId] : undefined;

    const statusPhrase =
      stemStatus === 'favorable'
        ? 'yang termasuk elemen pendukungmu (Favorable)'
        : stemStatus === 'unfavorable'
          ? 'yang perlu dikelola proporsinya agar tetap seimbang'
          : 'yang bekerja secara netral di chart-mu';

    summary = stemTenGodMeta
      ? `Di ${domain.label} (${domain.shortArena}), energi ${stemTenGodMeta.name} (${stemTenGodMeta.chinese}) muncul lewat ${stem.name} di atas ${branch.name} (${branchProfile.animalId}), yang ${stemProfile.externalStyle}.`
      : `${domain.label} memadukan ${stem.name} (${stem.chinese}) di atas ${branch.name} (${branch.chinese}) untuk mewarnai ${domain.arena}.`;

    sections.push({
      label: `Panggung ${domain.shortArena}`,
      content: [
        `${domain.label} (${domain.hanzi}) memetakan ${domain.arena}, serta mewarnai ${domain.lifePhase}.`,
        stemTenGodMeta && stemTenGodProfile
          ? `Kehadiran ${stemTenGodMeta.name} (${stemTenGodMeta.pinyin} · ${stemTenGodMeta.chinese}) pada Batang Langit ${stem.name} ${statusPhrase} membuat caramu hadir di area ini ${stemProfile.externalStyle}. ${
              stemStatus === 'favorable'
                ? stemTenGodProfile.favorableExpression
                : stemStatus === 'unfavorable'
                  ? stemTenGodProfile.unfavorableExpression
                  : stemTenGodProfile.summary
            }`
          : `Batang ${stem.name} membuat pendekatanmu di area ini ${stemProfile.externalStyle}.`,
      ].join(' '),
    });

    sections.push({
      label: ctx.sittingStarLabel
        ? `Hubungan Batang & Cabang · ${ctx.sittingStarLabel}`
        : `Iklim Cabang ${branch.name} (${branchProfile.animalId})`,
      content: [
        `Cabang ${branch.name} (${branch.chinese} · ${branchProfile.animalId}, ${branchProfile.season}) memberi latar yang ${branchProfile.climate}${
          branchStatus === 'favorable'
            ? ' dan tergolong elemen pendukung (Favorable) bagi Day Master-mu.'
            : branchStatus === 'unfavorable'
              ? ' sehingga butuh kesadaran menjaga keseimbangan proporsinya.'
              : '.'
        }`,
        ctx.sittingStarMeaning,
      ]
        .filter(Boolean)
        .join(' '),
    });

    sections.push({
      label: 'Lapisan Dalam, Fase Hidup & Interaksi',
      content: ctx.contextSectionText,
    });

    sections.push({
      label: 'Kunci Mengoptimalkan Pilar Ini',
      content: `Kekuatan cabang ${branchProfile.animalId}: ${branchProfile.strength} Perlu diwaspadai: ${branchProfile.shadow} ${
        stemTenGodProfile ? stemTenGodProfile.advice : stemProfile.advice
      }`,
    });
  }

  const badge = isDay
    ? `DM ${STRENGTH_LABEL_ID[calc.dayMasterStrength].split(' ')[0]}`
    : pillar.isVoid
      ? 'Kong Wang · 空亡'
      : stem.tenGodShort || stem.element;

  const keywords: string[] = [
    `${stem.name} ${branch.name} (${stem.chinese}${branch.chinese})`,
    `${stem.yinYang} ${stem.element}`,
    branchProfile.animalId,
    ...(pillar.lifeStage ? [pillar.lifeStage.name] : []),
    ...(pillar.isVoid ? ['Void (Kong Wang)'] : []),
    ...(isDay ? [`Favorable: ${formatElementList(calc.favorableElements)}`] : []),
  ];

  const note = isDay
    ? `Status Day Master: ${STRENGTH_LABEL_ID[calc.dayMasterStrength]} (${calc.calculationMeta.supportRatioPercent}% Qi pendukung) · Elemen menguntungkan: ${formatElementList(
        calc.favorableElements
      )}.`
    : pillarKey === 'Month'
      ? `Pilar Bulan adalah Komandan Musim (Yue Ling) chart-mu: ${calc.calculationMeta.deLingStatus}.`
      : pillar.naYin
        ? `Na Yin pilar ini: ${pillar.naYinIndonesian || pillar.naYin} (${pillar.naYinChinese}).`
        : undefined;

  return {
    id: `bazi-pillar-${pillarKey.toLowerCase()}`,
    eyebrow: `${domain.label} · ${domain.hanzi}${isDay ? ' · Day Master' : ''}`,
    badge,
    title: `${stem.name} ${branch.name} (${stem.chinese}${branch.chinese})`,
    subtitle: `${domain.shortArena} · ${ELEMENT_LABEL_ID[stem.element]} di atas ${branchProfile.animalId} (${ELEMENT_LABEL_ID[branch.element]})`,
    tone: isDay ? 'gold' : pillar.isVoid ? 'indigo' : ELEMENT_TONE[stem.element],
    icon: renderBaziSymbolIcon(stem.chinese),
    keywords,
    summary,
    sections,
    note,
  };
}
