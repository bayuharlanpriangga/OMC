import { LibraryArticle } from '../../../../../../types/library';

export interface CombinationNumberSeed {
  compound: number;
  base: number;
  tagline: string;
  formulaLabel: string;
  isKarmicDebt?: boolean;
  intermediateNote?: string;
  tags: string[];
  summary: string;
  essenceBody: string;
  essencePoints: string[];
  strengthsBody: string;
  strengthsPoints: string[];
  challengesBody: string;
  challengesPoints: string[];
  guidanceBody: string;
  guidancePoints: string[];
}

export function buildCombinationNumberArticle(seed: CombinationNumberSeed): LibraryArticle {
  const code = `${seed.compound}/${seed.base}`;
  const subtitleParts = [
    'Combination Numbers',
    seed.formulaLabel,
    ...(seed.isKarmicDebt ? ['Karmic Debt'] : []),
    ...(seed.intermediateNote ? [seed.intermediateNote] : []),
  ];

  const sections: LibraryArticle['sections'] = [
    {
      heading: seed.isKarmicDebt
        ? `Makna Kombinasi ${code} & Pelajaran Karmic Debt`
        : `Makna Kombinasi ${code} & Jalan Menuju Angka ${seed.base}`,
      body: seed.essenceBody,
      keyPoints: seed.essencePoints,
    },
    {
      heading: 'Kekuatan Alami & Potensi Terbaik',
      body: seed.strengthsBody,
      keyPoints: seed.strengthsPoints,
    },
    {
      heading: 'Tantangan & Sisi Bayangan',
      body: seed.challengesBody,
      keyPoints: seed.challengesPoints,
    },
    {
      heading: `Panduan Praktis Menyelaraskan ${code}`,
      body: seed.guidanceBody,
      keyPoints: seed.guidancePoints,
    },
  ];

  return {
    id: `num-comb-${seed.compound}-${seed.base}`,
    category: 'numerology',
    categoryName: 'Numerology',
    topic: 'numbers',
    subGroup: 'Combination Numbers',
    cardTitle: `Number ${code}`,
    title: `Number ${code} - ${seed.tagline}`,
    subtitle: subtitleParts.join(' · '),
    readTime: seed.isKarmicDebt ? '6 min read' : '5 min read',
    level: seed.isKarmicDebt ? 'Intermediate' : 'Intermediate',
    tags: [
      'Numerology',
      'Combination Numbers',
      `Number ${code}`,
      `Angka ${seed.base}`,
      ...(seed.isKarmicDebt ? ['Karmic Debt'] : []),
      ...seed.tags,
    ],
    summary: seed.summary,
    sections,
  };
}
