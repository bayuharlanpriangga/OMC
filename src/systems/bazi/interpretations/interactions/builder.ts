import type {
  OriasInterpretationItem,
  OriasInterpretationSection,
  OriasInterpretationTone,
} from '@bayuharlanpriangga/orias-ui';
import { BaZiCalculationResult, BaZiInteractionEntry } from '../../types';
import {
  ELEMENT_LABEL_ID,
  PILLAR_DOMAIN_META,
  formatPillarList,
  getElementStatus,
  renderBaziSymbolIcon,
} from '../shared';
import { lookupBranchInteractionReading } from './earthly-branches';
import { lookupStemInteractionReading } from './heavenly-stems';

const PROXIMITY_NOTE: Record<'Direct' | 'Distant' | 'Formation', string> = {
  Direct:
    'Karena kedua pilarnya duduk bersebelahan langsung (Direct), pengaruh interaksi ini terasa paling nyata, cepat, dan konsisten dalam keseharianmu.',
  Distant:
    'Karena pilarnya terpisah jarak (Distant), dinamikanya bekerja lebih halus sebagai warna latar dan biasanya baru terasa kuat saat terpicu oleh siklus tahunan atau dekade keberuntungan (Da Yun).',
  Formation:
    'Karena membentuk formasi penuh lintas pilar (Formation), dampaknya berskala besar dan ikut mewarnai arah energi keseluruhan chart-mu.',
};

const NATURE_LABEL_ID: Record<BaZiInteractionEntry['nature'], string> = {
  Harmonious: 'Harmonis',
  Transformative: 'Transformatif',
  Challenging: 'Dinamis / Menantang',
};

function buildInteractionContext(
  interaction: BaZiInteractionEntry,
  calc: BaZiCalculationResult
): string {
  const parts: string[] = [];

  // 1. Proximity impact
  if (interaction.proximity) {
    parts.push(PROXIMITY_NOTE[interaction.proximity]);
  }

  // 2. Pillar arena impact (highlight Day / Spouse Palace & Month / Career specifically)
  const arenas = interaction.pillars.map(
    (pk) => `${PILLAR_DOMAIN_META[pk].label} (${PILLAR_DOMAIN_META[pk].shortArena.toLowerCase()})`
  );
  parts.push(`Area hidup yang saling terhubung: ${arenas.join(' ↔ ')}.`);

  if (interaction.pillars.includes('Day')) {
    parts.push(
      interaction.nature === 'Challenging'
        ? 'Karena menyentuh Pilar Hari (Inti Diri & Istana Pasangan), dinamika ini paling terasa pada ritme batin dan cara kamu berkomunikasi dalam relasi dekat.'
        : 'Karena menyentuh Pilar Hari (Inti Diri & Istana Pasangan), ikatan ini memberi daya tarik dan dukungan langsung bagi kehidupan personal maupun relasimu.'
    );
  } else if (interaction.pillars.includes('Month')) {
    parts.push(
      interaction.nature === 'Challenging'
        ? 'Karena menyentuh Pilar Bulan (Karier & Komandan Musim), energi ini sering memicu pergeseran arah karier atau pembaruan cara kerja di fase produktif.'
        : 'Karena menyentuh Pilar Bulan (Karier & Komandan Musim), interaksi ini memudahkanmu membangun sinergi kuat di lingkungan kerja dan karier.'
    );
  }

  // 3. Result element vs Yong Shen (Favorable vs Unfavorable)
  if (interaction.resultElement) {
    const status = getElementStatus(interaction.resultElement, calc);
    const elLabel = ELEMENT_LABEL_ID[interaction.resultElement];
    if (status === 'favorable') {
      parts.push(
        `Arah transformasinya menuju ${elLabel} yang termasuk elemen pendukungmu (Yong Shen), sehingga gabungan ini secara alami memperkuat keberuntungan dan keseimbangan chart-mu.`
      );
    } else if (status === 'unfavorable') {
      parts.push(
        `Arah transformasinya menuju ${elLabel} yang perlu dikelola proporsinya di chart-mu. Waspadai agar ikatan ini tidak membuatmu terlalu terikat pada kenyamanan atau pola yang menguras fokus.`
      );
    } else {
      parts.push(
        `Arah transformasinya menuju ${elLabel} yang bersifat netral di chart-mu, sehingga hasilnya sangat ditentukan oleh tujuan sadar yang kamu pilih.`
      );
    }
  }

  return parts.join(' ');
}

export function buildInteractionInterpretation(
  interaction: BaZiInteractionEntry,
  calc: BaZiCalculationResult
): OriasInterpretationItem {
  const reading =
    interaction.scope === 'Stem'
      ? lookupStemInteractionReading(interaction)
      : lookupBranchInteractionReading(interaction);

  const contextText = buildInteractionContext(interaction, calc);
  const scopeLabel =
    interaction.scope === 'Stem' ? 'Batang Langit (Heavenly Stems)' : 'Cabang Bumi (Earthly Branches)';
  const proximityBadge =
    interaction.proximity === 'Direct'
      ? 'Bersebelahan · Kuat'
      : interaction.proximity === 'Formation'
        ? interaction.type.startsWith('Half') || interaction.type.includes('Partial')
          ? 'Formasi Parsial'
          : 'Formasi Penuh'
        : 'Jarak Jauh · Halus';

  const sections: OriasInterpretationSection[] = [
    {
      label: `Dinamika ${interaction.indonesian} (${interaction.chinese})`,
      content: reading.portrait,
    },
    {
      label: 'Pengaruh Spesifik di Chart Kamu',
      content: contextText,
    },
    {
      label:
        interaction.nature === 'Challenging'
          ? 'Peluang Tersembunyi & Cara Mengelolanya'
          : 'Kekuatan, Catatan & Saran Praktis',
      content: `Nilai positifnya: ${reading.strength} Perlu diwaspadai: ${reading.caution} ${reading.advice}`,
    },
  ];

  const tone: OriasInterpretationTone =
    interaction.nature === 'Challenging'
      ? 'rose'
      : interaction.nature === 'Transformative'
        ? 'prism'
        : 'emerald';

  const primarySymbol = interaction.symbols[0];

  return {
    id: `bazi-interaction-${interaction.id}`,
    eyebrow: `Interaksi ${scopeLabel} · ${NATURE_LABEL_ID[interaction.nature]}`,
    badge: proximityBadge,
    title: `${interaction.pairLabel || interaction.symbols.join('·')} · ${interaction.type}`,
    subtitle: `${interaction.indonesian} (${interaction.chinese}) · Pilar ${formatPillarList(interaction.pillars)}${
      interaction.resultElement ? ` → ${ELEMENT_LABEL_ID[interaction.resultElement]}` : ''
    }`,
    tone,
    icon: primarySymbol ? renderBaziSymbolIcon(primarySymbol) : undefined,
    keywords: [
      interaction.chinese,
      interaction.scope === 'Stem' ? 'Heavenly Stems' : 'Earthly Branches',
      proximityBadge,
      ...(interaction.resultElement ? [`→ ${interaction.resultElement}`] : []),
    ],
    summary: reading.summary,
    sections,
    note: `Simbol terlibat: ${interaction.symbols.join(' · ')} pada Pilar ${formatPillarList(
      interaction.pillars
    )}.`,
  };
}
