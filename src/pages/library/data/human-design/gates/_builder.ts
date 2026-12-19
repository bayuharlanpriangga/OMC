import { LibraryArticle } from '../../../../../types/library';

export interface GateArticleSpec {
  gate: number;
  englishName: string; // e.g. 'The Gate of Mystery'
  indonesianTitle: string; // e.g. 'Gerbang Misteri & Kebenaran Batin'
  center:
    | 'Head Center'
    | 'Ajna Center'
    | 'Throat Center'
    | 'G-Center'
    | 'Heart Center'
    | 'Solar Plexus'
    | 'Sacral Center'
    | 'Spleen Center'
    | 'Root Center';
  circuit: string; // e.g. 'Individual' | 'Collective · Logic' | 'Collective · Abstract' | 'Tribal' | 'Integration'
  partnerGates: string; // e.g. 'Gate 24 (Channel 61-24 Awareness)'
  summary: string;
  essence: string;
  healthyExpression: string;
  healthyPoints: string[];
  shadowExpression: string;
  shadowPoints: string[];
  practicalAlignment: string;
  alignmentPoints: string[];
}

export function buildGateArticle(spec: GateArticleSpec): LibraryArticle {
  return {
    id: `hd-gate-${spec.gate}`,
    category: 'human-design',
    categoryName: 'Human Design',
    topic: 'gates',
    subGroup: spec.center,
    title: `Gate ${spec.gate} - ${spec.englishName}`,
    subtitle: `${spec.indonesianTitle} (${spec.center})`,
    readTime: '4 min read',
    level: 'Intermediate',
    tags: [
      'Gate',
      `Gate ${spec.gate}`,
      spec.center,
      spec.circuit,
      spec.englishName,
    ],
    summary: spec.summary,
    sections: [
      {
        heading: `Makna Inti Gate ${spec.gate}`,
        body: spec.essence,
        keyPoints: [
          `Lokasi Center: ${spec.center}`,
          `Sirkuit: ${spec.circuit}`,
          `Pasangan Harmonik: ${spec.partnerGates}`,
        ],
      },
      {
        heading: 'Ekspresi Sehat & Kekuatan Alami',
        body: spec.healthyExpression,
        keyPoints: spec.healthyPoints,
      },
      {
        heading: 'Sisi Bayangan & Pola Conditioning',
        body: spec.shadowExpression,
        keyPoints: spec.shadowPoints,
      },
      {
        heading: `Cara Praktis Menyelaraskan Gate ${spec.gate}`,
        body: spec.practicalAlignment,
        keyPoints: spec.alignmentPoints,
      },
    ],
  };
}
