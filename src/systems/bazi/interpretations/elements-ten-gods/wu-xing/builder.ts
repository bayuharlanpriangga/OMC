import type {
  OriasInterpretationItem,
  OriasInterpretationSection,
  OriasInterpretationTone,
} from '@bayuharlanpriangga/orias-ui';
import {
  CONTROLLER_OF,
  CONTROLLING_MAP,
  GENERATING_MAP,
  RESOURCE_OF,
  TEN_GOD_GROUP_META,
} from '../../../data/constants';
import { BaZiCalculationResult, TenGodGroup, WuXingElement } from '../../../types';
import {
  ELEMENT_SHORT_ID,
  ELEMENT_TONE,
  STRENGTH_LABEL_ID,
  formatElementList,
  getElementLevel,
  getElementStatus,
  renderWuXingSeal,
} from '../../shared';
import { WU_XING_PROFILES } from './data/wu-xing';

const STATUS_BADGE: Record<'favorable' | 'unfavorable' | 'neutral', string> = {
  favorable: 'Yong Shen · Menguntungkan',
  unfavorable: 'Perlu Dikelola',
  neutral: 'Netral',
};

const LEVEL_LABEL: Record<
  'missing' | 'low' | 'balanced' | 'strong' | 'dominant',
  string
> = {
  missing: 'Absen (0%)',
  low: 'Tipis',
  balanced: 'Seimbang',
  strong: 'Kuat',
  dominant: 'Sangat Dominan',
};

function getElementRoleForDayMaster(
  element: WuXingElement,
  dmElement: WuXingElement
): { group: TenGodGroup; groupLabelId: string; roleSentence: string } {
  if (element === dmElement) {
    return {
      group: 'Companion',
      groupLabelId: TEN_GOD_GROUP_META.Companion.label,
      roleSentence:
        'berperan sebagai Companion (Bi Jie), yaitu energi sejenis yang menguatkan kemandirian, keteguhan ego, dan daya tahan Day Master-mu',
    };
  }
  if (GENERATING_MAP[dmElement] === element) {
    return {
      group: 'Output',
      groupLabelId: TEN_GOD_GROUP_META.Output.label,
      roleSentence:
        'berperan sebagai Output (Shi Shang), yaitu kanal ekspresi, kreativitas, karya, dan cara kamu menyalurkan energi Day Master ke dunia luar',
    };
  }
  if (CONTROLLING_MAP[dmElement] === element) {
    return {
      group: 'Wealth',
      groupLabelId: TEN_GOD_GROUP_META.Wealth.label,
      roleSentence:
        'berperan sebagai Wealth (Cai Xing), yaitu sumber daya, hasil konkret, manajemen aset, dan hal-hal nyata yang kamu kelola',
    };
  }
  if (CONTROLLER_OF[dmElement] === element) {
    return {
      group: 'Power',
      groupLabelId: TEN_GOD_GROUP_META.Power.label,
      roleSentence:
        'berperan sebagai Power (Guan Sha), yaitu struktur, tanggung jawab, disiplin, otoritas, dan ujian yang menempa kapasitas dirimu',
    };
  }
  return {
    group: 'Resource',
    groupLabelId: TEN_GOD_GROUP_META.Resource.label,
    roleSentence:
      'berperan sebagai Resource (Yin Xing), yaitu sumber ilmu, dukungan batin, pemulihan energi, dan perlindungan bagi Day Master-mu',
  };
}

function buildWuXingCycleSynthesis(
  element: WuXingElement,
  calc: BaZiCalculationResult
): string {
  const pct = calc.elementPercentages[element];
  const level = getElementLevel(pct);
  const producer = RESOURCE_OF[element];
  const child = GENERATING_MAP[element];
  const controller = CONTROLLER_OF[element];
  const producerPct = calc.elementPercentages[producer];
  const childPct = calc.elementPercentages[child];
  const controllerPct = calc.elementPercentages[controller];

  const isMonthCommander = calc.pillars.month.earthlyBranch?.element === element;
  const isDayMasterEl = calc.dayMaster.element === element;

  const lines: string[] = [];

  if (isMonthCommander) {
    lines.push(
      `Elemen ${ELEMENT_SHORT_ID[element]} memegang kendali musim lahirmu (Komandan Bulan / Yue Ling), sehingga pengaruhnya jauh lebih dominan dan terasa sebagai iklim latar sepanjang hidupmu.`
    );
  } else if (isDayMasterEl) {
    lines.push(
      `Ini adalah elemen inti Day Master-mu (${calc.dayMaster.name} ${calc.dayMaster.chinese}), sehingga keseimbangannya langsung mencerminkan stamina dan kepercayaan dirimu.`
    );
  }

  if (level === 'strong' || level === 'dominant') {
    if (childPct >= 15) {
      lines.push(
        `Aliran energinya tersalurkan cukup sehat karena elemen penerusnya, ${ELEMENT_SHORT_ID[child]} (${childPct}%), hadir cukup kuat untuk mengubah kelebihan ${ELEMENT_SHORT_ID[element]} menjadi aksi dan hasil nyata.`
      );
    } else {
      lines.push(
        `Karena elemen penerusnya (${ELEMENT_SHORT_ID[child]}, ${childPct}%) masih tipis, energi ${ELEMENT_SHORT_ID[element]} cenderung mengumpul di dalam. Menyalurkannya lewat aktivitas ${ELEMENT_SHORT_ID[child]} akan langsung melegakan aliran chart-mu.`
      );
    }
  } else if (level === 'missing' || level === 'low') {
    if (producerPct >= 20) {
      lines.push(
        `Meski ${ELEMENT_SHORT_ID[element]} tampak tipis (${pct}%), kamu punya pasokan besar dari elemen penghasilnya, ${ELEMENT_SHORT_ID[producer]} (${producerPct}%), sehingga potensi ini cepat menyala begitu kamu memicu pemicu praktisnya.`
      );
    } else if (controllerPct >= 28) {
      lines.push(
        `Tekanan dari elemen pengendalinya, ${ELEMENT_SHORT_ID[controller]} (${controllerPct}%), cukup dominan. Membangun dukungan dari ${ELEMENT_SHORT_ID[producer]} membantu menyeimbangkan kembali ruang bagi ${ELEMENT_SHORT_ID[element]}.`
      );
    } else {
      lines.push(
        `Dalam siklus Wu Xing, ${ELEMENT_SHORT_ID[element]} disuplai oleh ${ELEMENT_SHORT_ID[producer]} (${producerPct}%) dan mengalir menuju ${ELEMENT_SHORT_ID[child]} (${childPct}%).`
      );
    }
  } else {
    lines.push(
      `Dalam siklus Wu Xing chart-mu, ${ELEMENT_SHORT_ID[element]} (${pct}%) menerima suplai dari ${ELEMENT_SHORT_ID[producer]} (${producerPct}%) dan mengalirkan energi ke ${ELEMENT_SHORT_ID[child]} (${childPct}%), menjaga ritme yang relatif stabil.`
    );
  }

  return lines.join(' ');
}

export function buildWuXingInterpretation(
  element: WuXingElement,
  calc: BaZiCalculationResult
): OriasInterpretationItem {
  const profile = WU_XING_PROFILES[element];
  const percent = calc.elementPercentages[element];
  const status = getElementStatus(element, calc);
  const level = getElementLevel(percent);
  const role = getElementRoleForDayMaster(element, calc.dayMaster.element);
  const cycleText = buildWuXingCycleSynthesis(element, calc);

  const levelReading =
    level === 'missing'
      ? profile.missing
      : level === 'low'
        ? profile.low
        : level === 'balanced'
          ? profile.balanced
          : profile.strongOrDominant;

  const statusGuidance =
    status === 'favorable'
      ? profile.favorableAdvice
      : status === 'unfavorable'
        ? profile.unfavorableAdvice
        : `Di chart-mu, ${profile.labelId} bekerja sebagai elemen penyeimbang netral. Manfaatkan sifat positifnya (${profile.nature}) sesuai kebutuhan fase hidupmu.`;

  const summary = `Bagi Day Master ${calc.dayMaster.name} (${calc.dayMaster.chinese}), ${profile.labelId} ${role.roleSentence}. Kadarnya di chart-mu sebesar ${percent}% (${LEVEL_LABEL[level]}).`;

  const sections: OriasInterpretationSection[] = [
    {
      label: `Kondisi ${profile.labelId} di Chart Kamu (${percent}%)`,
      content: `${levelReading} Elemen ini mewakili ${profile.nature}.`,
    },
    {
      label: 'Aliran Siklus Wu Xing (Sheng · Ke)',
      content: cycleText,
    },
    {
      label:
        status === 'favorable'
          ? 'Cara Mengaktifkan Elemen Pendukung Ini'
          : status === 'unfavorable'
            ? 'Cara Menjaga Keseimbangannya'
            : 'Langkah Penyelarasan Praktis',
      content: `${statusGuidance} Penyelarasan sederhana sehari-hari: ${profile.practicalBoost}`,
    },
  ];

  const tone: OriasInterpretationTone =
    status === 'favorable'
      ? 'emerald'
      : status === 'unfavorable' && (level === 'strong' || level === 'dominant')
        ? 'rose'
        : ELEMENT_TONE[element];

  return {
    id: `bazi-wuxing-${element.toLowerCase()}`,
    eyebrow: `Lima Elemen (Wu Xing) · ${role.group}`,
    badge: STATUS_BADGE[status],
    title: `${profile.labelId} · ${profile.hanzi}`,
    subtitle: `${percent}% (${LEVEL_LABEL[level]}) · Peran: ${role.groupLabelId}`,
    tone,
    icon: renderWuXingSeal(element),
    keywords: [
      `${percent}%`,
      LEVEL_LABEL[level],
      role.group,
      STATUS_BADGE[status],
    ],
    summary,
    sections,
    note: `Konteks Day Master ${calc.dayMaster.name} (${STRENGTH_LABEL_ID[calc.dayMasterStrength]}): elemen paling mendukung adalah ${formatElementList(
      calc.favorableElements
    )}.`,
  };
}
