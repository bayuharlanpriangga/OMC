import React from 'react';
import {
  BAZI_ELEMENT_META,
  OriasBaziArtwork,
  type OriasBaziElement,
  type OriasBaziHanzi,
  type OriasInterpretationTone,
} from '@bayuharlanpriangga/orias-ui';
import {
  BaZiCalculationResult,
  BaZiPillar,
  PillarKey,
  WuXingElement,
} from '../types';

export type ElementStatus = 'favorable' | 'unfavorable' | 'neutral';
export type ElementLevel = 'missing' | 'low' | 'balanced' | 'strong' | 'dominant';

export const ELEMENT_TO_ORIAS: Record<WuXingElement, OriasBaziElement> = {
  Wood: 'wood',
  Fire: 'fire',
  Earth: 'earth',
  Metal: 'metal',
  Water: 'water',
};

export const ELEMENT_LABEL_ID: Record<WuXingElement, string> = {
  Wood: 'Kayu (Wood)',
  Fire: 'Api (Fire)',
  Earth: 'Tanah (Earth)',
  Metal: 'Logam (Metal)',
  Water: 'Air (Water)',
};

export const ELEMENT_SHORT_ID: Record<WuXingElement, string> = {
  Wood: 'Kayu',
  Fire: 'Api',
  Earth: 'Tanah',
  Metal: 'Logam',
  Water: 'Air',
};

export const STRENGTH_LABEL_ID: Record<'Strong' | 'Balanced' | 'Weak', string> = {
  Strong: 'Kuat (Strong)',
  Balanced: 'Seimbang (Balanced)',
  Weak: 'Lemah (Weak)',
};

export const ELEMENT_TONE: Record<WuXingElement, OriasInterpretationTone> = {
  Wood: 'emerald',
  Fire: 'rose',
  Earth: 'gold',
  Metal: 'indigo',
  Water: 'sky',
};

export const PILLAR_DOMAIN_META: Record<
  PillarKey,
  {
    label: string;
    shortLabel: string;
    hanzi: string;
    shortArena: string;
    arena: string;
    lifePhase: string;
  }
> = {
  Year: {
    label: 'Pilar Tahun',
    shortLabel: 'Tahun',
    hanzi: '年柱',
    shortArena: 'Akar Sosial & Kesan Pertama',
    arena:
      'akar keluarga, lingkungan masa kecil, jejaring sosial luas, dan kesan pertama yang orang tangkap darimu',
    lifePhase: 'fase awal kehidupan (~0–16 tahun)',
  },
  Month: {
    label: 'Pilar Bulan',
    shortLabel: 'Bulan',
    hanzi: '月柱',
    shortArena: 'Karier & Komandan Musim',
    arena:
      'jalur karier, lingkungan kerja, hubungan dengan orang tua/mentor, serta iklim energi utama seluruh chart-mu',
    lifePhase: 'fase pertumbuhan & karier awal (~17–32 tahun)',
  },
  Day: {
    label: 'Pilar Hari',
    shortLabel: 'Hari',
    hanzi: '日柱',
    shortArena: 'Inti Diri & Istana Pasangan',
    arena:
      'jati diri terdalammu (Day Master) sekaligus Istana Pasangan dan kualitas ruang batin pribadimu',
    lifePhase: 'fase kematangan dewasa (~33–48 tahun)',
  },
  Hour: {
    label: 'Pilar Jam',
    shortLabel: 'Jam',
    hanzi: '时柱',
    shortArena: 'Visi, Karya & Warisan',
    arena:
      'aspirasi batin, karya jangka panjang, investasi masa depan, dan relasi dengan generasi penerus/tim binaan',
    lifePhase: 'fase kematangan akhir & warisan (~49+ tahun)',
  },
};

export function getElementStatus(
  element: WuXingElement,
  calc: BaZiCalculationResult
): ElementStatus {
  if (calc.favorableElements.includes(element)) return 'favorable';
  if (calc.unfavorableElements.includes(element)) return 'unfavorable';
  return 'neutral';
}

export function getElementLevel(percent: number): ElementLevel {
  if (percent <= 0) return 'missing';
  if (percent <= 10) return 'low';
  if (percent <= 26) return 'balanced';
  if (percent <= 38) return 'strong';
  return 'dominant';
}

export function getPillarByKey(
  key: PillarKey,
  calc: BaZiCalculationResult
): BaZiPillar {
  switch (key) {
    case 'Year':
      return calc.pillars.year;
    case 'Month':
      return calc.pillars.month;
    case 'Day':
      return calc.pillars.day;
    case 'Hour':
      return calc.pillars.hour;
  }
}

export function formatElementList(elements: readonly WuXingElement[]): string {
  const labels = elements.map((e) => ELEMENT_SHORT_ID[e]);
  if (labels.length === 0) return '-';
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} dan ${labels[1]}`;
  return `${labels.slice(0, -1).join(', ')}, dan ${labels[labels.length - 1]}`;
}

export function formatPillarList(pillars: readonly PillarKey[]): string {
  return pillars.map((p) => PILLAR_DOMAIN_META[p].shortLabel).join(', ');
}

export function renderBaziSymbolIcon(hanzi: string): React.ReactNode {
  return (
    <OriasBaziArtwork
      symbol={hanzi as OriasBaziHanzi}
      size={46}
      showAura
      showSparkles
    />
  );
}

export function renderWuXingSeal(element: WuXingElement): React.ReactNode {
  const oriasEl = ELEMENT_TO_ORIAS[element];
  const meta = BAZI_ELEMENT_META[oriasEl];
  const p = meta.palette;

  return (
    <div
      translate="no"
      className="notranslate flex h-11 w-11 items-center justify-center rounded-full border-2 text-xl font-black shadow-sm"
      style={{
        background: `linear-gradient(145deg, ${p.softBg} 0%, #FFFFFF 100%)`,
        borderColor: p.border,
        color: p.deep,
        boxShadow: `0 3px 10px -2px ${p.glow}`,
      }}
      aria-hidden="true"
    >
      {meta.hanzi}
    </div>
  );
}

export function renderHankoSeal(
  hanzi: string,
  options?: { element?: WuXingElement; nature?: 'Auspicious' | 'Neutral' | 'Challenging' }
): React.ReactNode {
  const shortHanzi = hanzi.length > 2 ? hanzi.slice(0, 2) : hanzi;

  if (options?.element) {
    const p = BAZI_ELEMENT_META[ELEMENT_TO_ORIAS[options.element]].palette;
    return (
      <div
        translate="no"
        className="notranslate flex h-11 w-11 items-center justify-center rounded-xl border-2 text-[15px] font-black tracking-tight shadow-sm"
        style={{
          background: `linear-gradient(155deg, ${p.softBg} 0%, #FFFFFF 100%)`,
          borderColor: p.border,
          color: p.deep,
          boxShadow: `0 3px 10px -2px ${p.glow}`,
        }}
        aria-hidden="true"
      >
        {shortHanzi}
      </div>
    );
  }

  const palette =
    options?.nature === 'Auspicious'
      ? { bg: '#FFFBEB', border: '#F2D88B', text: '#A16207', glow: 'rgba(217,155,0,0.22)' }
      : options?.nature === 'Challenging'
        ? { bg: '#FFF1F5', border: '#FDA4AF', text: '#BE123C', glow: 'rgba(225,29,72,0.20)' }
        : { bg: '#F4F1FF', border: '#D7CBF8', text: '#5227CC', glow: 'rgba(82,39,204,0.20)' };

  return (
    <div
      translate="no"
      className="notranslate flex h-11 w-11 items-center justify-center rounded-xl border-2 text-[15px] font-black tracking-tight shadow-sm"
      style={{
        background: `linear-gradient(155deg, ${palette.bg} 0%, #FFFFFF 100%)`,
        borderColor: palette.border,
        color: palette.text,
        boxShadow: `0 3px 10px -2px ${palette.glow}`,
      }}
      aria-hidden="true"
    >
      {shortHanzi}
    </div>
  );
}
