import React, { useMemo } from 'react';
import {
  getZiWeiStarById,
  OriasZiWeiDaXianBoard,
  OriasZiWeiMingPanBoard,
  OriasZiWeiProfileBanner,
  OriasZiWeiSiHuaCard,
  type OriasZiWeiBranch,
  type OriasZiWeiBrightness,
  type OriasZiWeiCenterSummary,
  type OriasZiWeiDaXianEntry,
  type OriasZiWeiPalaceEntry,
  type OriasZiWeiRulingStarEntry,
  type OriasZiWeiSiHuaBindingEntry,
  type OriasZiWeiSiHuaId,
  type OriasZiWeiStarId,
} from '@bayuharlanpriangga/orias-ui';
import { StarBrightness, TransformationType, ZiWeiCalculationResult, ZiWeiStar } from '../types';
import { extractBannerProfile, ResultBannerActions } from '../../shared/Result/HeaderBanner';
import { ResultInterpretations, ResultLayout, SystemResultPageProps } from '../../shared/Result/Layout';

function toSiHuaId(transformation: TransformationType | string): OriasZiWeiSiHuaId {
  const lower = transformation.toLowerCase();
  if (lower.includes('hua lu')) return 'hua-lu';
  if (lower.includes('hua quan')) return 'hua-quan';
  if (lower.includes('hua ke')) return 'hua-ke';
  return 'hua-ji';
}

function toOriasBrightness(brightness?: StarBrightness): OriasZiWeiBrightness | undefined {
  if (!brightness) return undefined;
  const code = brightness.split(' ')[0];
  if (
    code === 'Miao' ||
    code === 'Wang' ||
    code === 'De' ||
    code === 'Li' ||
    code === 'Ping' ||
    code === 'Bu' ||
    code === 'Xian'
  ) {
    return code;
  }
  return undefined;
}

function resolveMajorStarId(rawName: string): OriasZiWeiStarId | null {
  const clean = rawName.split('(')[0].trim();
  const found = getZiWeiStarById(clean);
  return found ? found.id : null;
}

export const ZiWeiResult: React.FC<SystemResultPageProps<ZiWeiCalculationResult>> = ({
  result,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
}) => {
  const { data } = result;
  const meta = data.calculationMeta;
  const profileMeta = useMemo(() => extractBannerProfile(result), [result]);

  const currentAge = useMemo(() => {
    const dob = result.profiles[0]?.birthDate;
    if (!dob) return undefined;
    const [y, m, d] = dob.split('-').map(Number);
    if (!y || !m || !d) return undefined;
    const now = new Date();
    let age = now.getFullYear() - y;
    if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) {
      age -= 1;
    }
    return Math.max(0, age);
  }, [result.profiles]);

  const mingPanPalaces = useMemo<OriasZiWeiPalaceEntry[]>(
    () =>
      data.palaces.map((palace) => {
        const siHuaIds = [...palace.majorStars, ...palace.luckyStars]
          .filter((s): s is ZiWeiStar & { transformation: TransformationType } =>
            Boolean(s.transformation)
          )
          .map((s) => toSiHuaId(s.transformation));

        return {
          branch: palace.earthlyBranch as OriasZiWeiBranch,
          stemBranch: `${palace.heavenlyStem} ${palace.earthlyBranch}`,
          title: palace.name.split('(')[0].trim(),
          hanzi: palace.chinese,
          majorStars: palace.majorStars.map((star) => ({
            name: star.name.split('(')[0].trim(),
            brightness: toOriasBrightness(star.brightness),
          })),
          auspiciousStars: [
            ...palace.luckyStars.map((s) => s.name),
            ...palace.helperStars.map((s) => s.name),
          ],
          maleficStars: palace.shaStars.map((s) => s.name),
          siHua: siHuaIds,
          lifeStage: palace.changSheng.chinese,
          ageRange: palace.daXian.label,
          isLifePalace: palace.isLifePalace,
          isBodyPalace: palace.isBodyPalace,
        };
      }),
    [data.palaces]
  );

  const mingPanCenter = useMemo<OriasZiWeiCenterSummary>(() => {
    const solarParts = [meta.shiChenLabel];
    if (meta.trueSolarTimeApplied && meta.trueSolarTimeFormatted) {
      solarParts.push(`True Solar ${meta.trueSolarTimeFormatted}`);
    }
    if (meta.lateZiShifted) {
      solarParts.push('Late Zi (+1 Hari)');
    }

    return {
      bureauTitle: data.elementBureau,
      polarityLabel: meta.yinYangGenderLabel,
      lunarCaption: data.lunarBirthDate,
      solarCaption: solarParts.join(' · '),
      lifePalaceLabel: data.lifePalaceBranch,
      bodyPalaceLabel: data.bodyPalaceBranch,
      mingZhu: data.mingZhu,
      shenZhu: data.shenZhu,
      daXianDirection:
        meta.daXianDirection === 'Clockwise' ? '順行 (Searah)' : '逆行 (Berlawanan)',
      siHuaBindings: data.transformationsSummary.map((t) => ({
        id: toSiHuaId(t.type),
        starName: t.star,
      })),
    };
  }, [data, meta]);

  const siHuaCardData = useMemo<{
    rulingStars: readonly [OriasZiWeiRulingStarEntry, OriasZiWeiRulingStarEntry];
    transformations: OriasZiWeiSiHuaBindingEntry[];
  } | null>(() => {
    const mingId = resolveMajorStarId(data.mingZhu);
    const shenId = resolveMajorStarId(data.shenZhu);
    if (!mingId || !shenId) return null;

    const transformations: OriasZiWeiSiHuaBindingEntry[] = [];
    for (const item of data.transformationsSummary) {
      const starId = resolveMajorStarId(item.star);
      if (!starId) return null;
      transformations.push({
        siHuaId: toSiHuaId(item.type),
        starId,
        palaceLabel: item.palace.split('(')[0].trim(),
      });
    }

    if (transformations.length === 0) return null;

    return {
      rulingStars: [
        {
          role: 'Ming Zhu',
          hanziRole: '命主',
          starId: mingId,
          caption: 'Bintang Penguasa Jiwa & Karakter Bawaan',
        },
        {
          role: 'Shen Zhu',
          hanziRole: '身主',
          starId: shenId,
          caption: 'Bintang Penguasa Tubuh & Evolusi Paruh Kedua',
        },
      ],
      transformations,
    };
  }, [data.mingZhu, data.shenZhu, data.transformationsSummary]);

  const daXianDecades = useMemo<OriasZiWeiDaXianEntry[]>(() => {
    const sorted = data.palaces.slice().sort((a, b) => a.daXian.startAge - b.daXian.startAge);
    return sorted.map((palace) => {
      const isCurrent =
        currentAge !== undefined &&
        currentAge >= palace.daXian.startAge &&
        currentAge <= palace.daXian.endAge;
      const firstTransform = [...palace.majorStars, ...palace.luckyStars].find((s) =>
        Boolean(s.transformation)
      );

      return {
        id: `daxian-${palace.index}`,
        ageLabel: `Usia ${palace.daXian.label}`,
        stemBranchHanzi: `${palace.heavenlyStemChinese}${palace.earthlyBranchChinese}`,
        palaceTitle: palace.name.split('(')[0].trim(),
        stars: palace.majorStars.map((s) => s.name.split('(')[0].trim()),
        lifeStage: `${palace.changSheng.chinese} · ${palace.changSheng.name}`,
        siHua: firstTransform?.transformation
          ? toSiHuaId(firstTransform.transformation)
          : undefined,
        isCurrent,
      };
    });
  }, [currentAge, data.palaces]);

  const banner = (
    <OriasZiWeiProfileBanner
      title="Zi Wei Dou Shu"
      badgeLabel={data.elementBureau.split(' (')[0]}
      name={profileMeta.name}
      birthDate={profileMeta.birthDate}
      birthTime={profileMeta.birthTime}
      location={profileMeta.location}
      polarityNote={meta.yinYangGenderLabel}
      action={<ResultBannerActions result={result} />}
    />
  );

  return (
    <ResultLayout
      systemId="zi-wei-dou-shu"
      result={result}
      backdropSrc="/backgrounds/zi-wei-bg.webp"
      banner={banner}
      libraryTitle="Library Zi Wei Dou Shu"
      libraryDescription="Pelajari 12 Istana, 14 Bintang Utama, Enam Bintang Keberuntungan & Tantangan, Da Xian, dan Si Hua."
      libraryButtonLabel="Buka Library"
      onBackToHome={onBackToHome}
      onReconfigure={onReconfigure}
      onCalculateOtherSystem={onCalculateOtherSystem}
      onNavigateToLibrary={onNavigateToLibrary}
    >
      {/* Dedicated 4×4 Interactive Ming Pan Board with San Fang Si Zheng Illumination */}
      <OriasZiWeiMingPanBoard
        palaces={mingPanPalaces}
        center={mingPanCenter}
      />

      {/* Dedicated Ruling Stars & Four Transformations Board (when all stars map to Major Stars) */}
      {siHuaCardData && (
        <OriasZiWeiSiHuaCard
          title="Si Hua (四化) & Bintang Penguasa"
          rulingStars={siHuaCardData.rulingStars}
          transformations={siHuaCardData.transformations}
        />
      )}

      {/* Dedicated 12-Sector Astrolabe Fate Dial (Da Xian) */}
      <OriasZiWeiDaXianBoard
        title="Da Xian (大限) · Siklus Keberuntungan 10 Tahunan"
        subtitle={`${meta.yinYangGenderLabel} · Arah ${
          meta.daXianDirection === 'Clockwise'
            ? 'Searah Jarum Jam (順行)'
            : 'Berlawanan Jarum Jam (逆行)'
        }${currentAge !== undefined ? ` · Usia saat ini ${currentAge} tahun` : ''}`}
        startAgeBadge={`Mulai Usia ${meta.bureauNumber}`}
        currentAge={currentAge}
        direction={meta.daXianDirection === 'Clockwise' ? 'cw' : 'ccw'}
        decades={daXianDecades}
      />

      {/* Interpretations */}
      <ResultInterpretations interpretations={result.interpretations} idPrefix="ziwei" />
    </ResultLayout>
  );
};
