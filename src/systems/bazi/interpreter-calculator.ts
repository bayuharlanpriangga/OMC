import { BaseChartResult, ChartInterpretationSection } from '../../types/systems';
import { BirthProfile } from '../../types/birth-data';
import { BaZiCalculationResult } from './types';

export function mapBaZiResult(
  calc: BaZiCalculationResult,
  profile: BirthProfile
): BaseChartResult<BaZiCalculationResult> {
  const dm = calc.dayMaster;
  const domTenGod = calc.dominantTenGod;
  const auspiciousStars = calc.shenSha.filter((s) => s.nature === 'Auspicious');
  const challengingStars = calc.shenSha.filter((s) => s.nature === 'Challenging');
  const dayNaYin = calc.pillars.day.naYin
    ? `${calc.pillars.day.naYin} (${calc.pillars.day.naYinChinese})`
    : '-';

  const interpretations: ChartInterpretationSection[] = [
    {
      title: `Day Master: ${dm.name} (${dm.chinese}) — ${dm.yinYang} ${dm.element}`,
      category: 'Inti Diri (Ri Zhu)',
      summary: `Poros utama konstitusi energi dengan kekuatan ${calc.dayMasterStrength} (${calc.calculationMeta.supportRatioPercent}% Qi pendukung).`,
      content: `Day Master Anda adalah ${dm.name} (${dm.chinese}) yang merepresentasikan ${dm.yinYang} ${dm.element} dengan Na Yin pilar hari ${dayNaYin}. Status kekuatan Day Master tergolong ${calc.dayMasterStrength} (${calc.calculationMeta.deLingStatus}). Untuk menjaga keseimbangan Wu Xing, elemen yang paling mendukung (Yong Shen / Favorable) adalah ${calc.favorableElements.join(', ')}, sedangkan elemen yang perlu dikelola proporsinya adalah ${calc.unfavorableElements.join(', ')}.`,
      keywords: [
        `${dm.yinYang} ${dm.element}`,
        `Strength: ${calc.dayMasterStrength}`,
        `Favorable: ${calc.favorableElements.join(', ')}`,
      ],
      highlights: [
        { label: 'Day Master', value: `${dm.name} (${dm.chinese})` },
        { label: 'Na Yin Hari', value: dayNaYin },
        { label: 'Kekuatan Qi', value: `${calc.dayMasterStrength} (${calc.calculationMeta.supportRatioPercent}%)` },
        { label: 'Elemen Menguntungkan', value: calc.favorableElements.join(', ') },
      ],
    },
    ...(domTenGod
      ? [
          {
            title: `Dominasi Ten Gods: ${domTenGod.name} (${domTenGod.pinyin} · ${domTenGod.chinese}) — ${domTenGod.percentage}%`,
            category: 'Profil Sepuluh Dewa (Shi Shen)',
            summary: `Energi ${domTenGod.indonesian} menjadi poros perilaku utama dalam peta BaZi Anda.`,
            content: `Berdasarkan pembobotan Batang Langit dan Batang Tersembunyi (Hidden Stems) termasuk pengaruh Musim Bulan (De Ling), Ten God paling dominan adalah ${domTenGod.name} (${domTenGod.chinese}, ${domTenGod.percentage}%). Kelompok utama di peta ini menyorot dinamika ${calc.tenGodsGroupSummary
              .slice()
              .sort((a, b) => b.percentage - a.percentage)
              .slice(0, 2)
              .map((g) => `${g.label} (${g.percentage}%)`)
              .join(' dan ')}.`,
            highlights: calc.tenGodsGroupSummary.map((g) => ({
              label: g.group,
              value: `${g.percentage}%`,
            })),
          } as ChartInterpretationSection,
        ]
      : []),
    {
      title: `Bintang Simbolik (Shen Sha) & Interaksi Pilar`,
      category: 'Dinamika Bintang & Resonansi',
      summary: `${calc.shenSha.length} Shen Sha terdeteksi bersama ${calc.interactions.length} interaksi antar pilar.`,
      content:
        calc.shenSha.length > 0
          ? `Peta BaZi Anda mengaktifkan ${auspiciousStars.length} bintang pendukung (seperti ${auspiciousStars
              .slice(0, 3)
              .map((s) => `${s.name} ${s.chinese}`)
              .join(', ') || 'bintang netral'})${
              challengingStars.length > 0
                ? ` serta ${challengingStars.length} bintang pengasah ketahanan (${challengingStars
                    .slice(0, 2)
                    .map((s) => `${s.name} ${s.chinese}`)
                    .join(', ')})`
                : ''
            }. ${
              calc.interactions.length > 0
                ? `Selain itu terdapat ${calc.interactions.length} interaksi Batang & Cabang (${calc.interactions
                    .slice(0, 3)
                    .map((i) => `${i.indonesian} ${i.symbols.join('·')}`)
                    .join('; ')}) yang mewarnai dinamika hidup Anda.`
                : 'Tidak ada benturan besar antar pilar, sehingga aliran Qi antar fase hidup cenderung stabil.'
            }`
          : `Aliran pilar Anda berjalan bersih dengan keseimbangan langsung pada elemen Wu Xing dan Ten Gods utama.`,
    },
    {
      title: `Arsitektur Pilar: ${calc.hasHourPillar ? 'Empat Pilar Lengkap' : 'Tiga Pilar (Jam Lahir Tidak Diketahui)'}`,
      category: 'Struktur Temporal',
      summary: `Pemetaan Tahun (Leluhur/Sosial), Bulan (Karier/Orang Tua), Hari (Diri/Pasangan), dan Jam (Aspirasi/Keturunan).`,
      content: calc.hasHourPillar
        ? `Keempat pilar telah dihitung menggunakan True Solar Time (${calc.calculationMeta.trueSolarTimeFormatted || '-'}), mencakup dimensi Tahun (akar sosial), Bulan (karier & lingkungan kerja), Hari (inti diri & relasi pasangan), serta Jam (visi jangka panjang, karya, dan warisan).`
        : `Karena jam lahir tidak dicatat, Pilar Jam dibiarkan kosong secara akurat tanpa asumsi 00:00. Tiga pilar utama (Tahun, Bulan, Hari) tetap memberikan pembacaan menyeluruh untuk karakter inti, karier, dan dinamika relasi.`,
    },
  ];

  return {
    systemId: 'bazi',
    systemName: 'BaZi (Four Pillars)',
    generatedAt: new Date().toISOString(),
    profiles: [profile],
    data: calc,
    interpretations,
  };
}
