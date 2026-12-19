import { BaseChartResult, ChartInterpretationSection } from '../../types/systems';
import { BirthProfile } from '../../types/birth-data';
import { ZiWeiCalculationResult } from './types';

export function mapZiWeiDouShuResult(
  calc: ZiWeiCalculationResult,
  profile: BirthProfile
): BaseChartResult<ZiWeiCalculationResult> {
  const lifePalace = calc.palaces.find((p) => p.isLifePalace) || calc.palaces[0];
  const travelPalace = calc.palaces.find((p) => p.name.includes('Travel')) || calc.palaces[6];
  const careerPalace = calc.palaces.find((p) => p.name.includes('Career'));
  const wealthPalace = calc.palaces.find((p) => p.name.includes('Wealth'));
  const bodyPalace = calc.palaces.find((p) => p.isBodyPalace);

  const isLifeEmpty = lifePalace.majorStars.length === 0;
  const lifeDisplayStars = isLifeEmpty ? travelPalace.majorStars : lifePalace.majorStars;
  const lifeStarsLabel = lifeDisplayStars.length
    ? lifeDisplayStars
        .map((s) => (s.brightness ? `${s.name} [${s.brightness}]` : s.name))
        .join(', ')
    : 'Pure Empty Resonance';

  const lifeLuckyLabel = lifePalace.luckyStars.map((s) => s.name).join(', ');
  const lifeShaLabel = lifePalace.shaStars.map((s) => s.name).join(', ');
  const meta = calc.calculationMeta;

  const daXianSummary = calc.palaces
    .slice()
    .sort((a, b) => a.daXian.startAge - b.daXian.startAge)
    .slice(0, 4)
    .map((p) => `${p.daXian.label} (${p.name.split('(')[0].trim()})`)
    .join(' → ');

  const timePrecisionNote = meta.trueSolarTimeApplied && meta.trueSolarTimeFormatted
    ? `Koreksi Waktu Matahari Sejati (True Solar Time) diterapkan dari ${meta.civilTimeFormatted} menjadi ${meta.trueSolarTimeFormatted} (${meta.shiChenLabel})${meta.lateZiShifted ? ' dengan pergeseran Late Zi (晚子時) ke hari lunar berikutnya' : ''}.`
    : `Menggunakan waktu sipil ${meta.civilTimeFormatted} (${meta.shiChenLabel})${meta.lateZiShifted ? ' dengan pergeseran Late Zi (晚子時) ke hari lunar berikutnya' : ''}.`;

  const interpretations: ChartInterpretationSection[] = [
    {
      title: 'Life Palace (Ming Gong): Root Destiny & Archetype',
      category: 'Imperial Life Matrix',
      summary: 'The central nexus governing character, innate destiny, and lifelong tendencies.',
      content: `${
        isLifeEmpty
          ? `Berjangkar pada cabang bumi ${lifePalace.heavenlyStem} ${lifePalace.earthlyBranch} (${lifePalace.heavenlyStemChinese}${lifePalace.earthlyBranchChinese}), Istana Jiwa Anda adalah Istana Kosong (Kong Gong) yang meminjam resonansi bintang utama dari Istana Perjalanan di seberangnya (${travelPalace.earthlyBranch}): ${lifeStarsLabel}. Ini memberi fleksibilitas strategis dan daya adaptasi tinggi.`
          : `Berjangkar pada cabang bumi ${lifePalace.heavenlyStem} ${lifePalace.earthlyBranch} (${lifePalace.heavenlyStemChinese}${lifePalace.earthlyBranchChinese}), Istana Jiwa Anda menaungi ${lifeStarsLabel}. Konfigurasi ini membentuk karakter inti, ketahanan batin, dan arah takdir jangka panjang Anda.`
      }${lifeLuckyLabel ? ` Didukung bintang keberuntungan (${lifeLuckyLabel}).` : ''}${
        lifeShaLabel ? ` Kehadiran bintang tantangan (${lifeShaLabel}) menajamkan determinasi dan daya juang.` : ''
      }`,
      keywords: [lifePalace.earthlyBranch, ...lifeDisplayStars.map((s) => s.name)],
      highlights: [
        { label: 'Life Palace (命宮)', value: calc.lifePalaceBranch },
        { label: 'Element Bureau (五行局)', value: calc.elementBureau },
        { label: 'Ming Zhu (命主)', value: calc.mingZhu },
        { label: 'Shen Zhu (身主)', value: calc.shenZhu },
      ],
    },
    {
      title: 'San Fang Si Zheng & Body Palace (Shen Gong)',
      category: 'Destiny Triad Convergence',
      summary: 'The interconnected resonance between Life, Career, Wealth, Travel, and Body Palace.',
      content: `Dalam Zi Wei Dou Shu, Istana Jiwa beresonansi langsung dengan Istana Karier (${
        careerPalace?.majorStars.map((s) => s.name.split('(')[0].trim()).join(', ') || 'Kosong / Pinjam'
      }) dan Istana Kekayaan (${
        wealthPalace?.majorStars.map((s) => s.name.split('(')[0].trim()).join(', ') || 'Kosong / Pinjam'
      }). Istana Tubuh (Shen Gong) Anda berada di ${
        bodyPalace ? `${bodyPalace.name} (${bodyPalace.earthlyBranch})` : calc.bodyPalaceBranch
      }, menunjukkan fokus utama evolusi hidup di paruh kedua kehidupan, dipandu oleh Ming Zhu ${calc.mingZhu} dan Shen Zhu ${calc.shenZhu}.`,
      keywords: ['San Fang Si Zheng', 'Shen Gong', 'Ming Zhu', 'Shen Zhu'],
    },
    {
      title: 'Da Xian (10-Year Major Luck Cycles) & Astronomical Calibration',
      category: 'Temporal Luck Architecture',
      summary: 'Decade-by-decade palace progression governed by Yin/Yang Year polarity and gender.',
      content: `Sebagai ${meta.yinYangGenderLabel} dengan ${calc.elementBureau}, siklus keberuntungan 10-tahunan (Da Xian) bergerak ${
        meta.daXianDirection === 'Clockwise' ? 'searah jarum jam (順行)' : 'berlawanan jarum jam (逆行)'
      } dimulai sejak usia ${meta.bureauNumber} tahun: ${daXianSummary}. ${timePrecisionNote}`,
      keywords: [meta.yinYangGenderLabel, meta.daXianDirection, 'Da Xian'],
    },
  ];

  return {
    systemId: 'zi-wei-dou-shu',
    systemName: 'Zi Wei Dou Shu',
    generatedAt: new Date().toISOString(),
    profiles: [profile],
    data: calc,
    interpretations,
  };
}
