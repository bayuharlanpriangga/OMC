export type WuXingElement = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
export type YinYang = 'Yang' | 'Yin';
export type PillarKey = 'Year' | 'Month' | 'Day' | 'Hour';

export type TenGodId =
  | 'bi-jian'
  | 'jie-cai'
  | 'shi-shen'
  | 'shang-guan'
  | 'pian-cai'
  | 'zheng-cai'
  | 'qi-sha'
  | 'zheng-guan'
  | 'pian-yin'
  | 'zheng-yin';

export type TenGodGroup = 'Companion' | 'Output' | 'Wealth' | 'Power' | 'Resource';

export interface HeavenlyStem {
  name: string;
  chinese: string;
  element: WuXingElement;
  yinYang: YinYang;
  tenGod?: string;
  tenGodId?: TenGodId | 'day-master';
  tenGodChinese?: string;
  tenGodShort?: string;
  hiddenRole?: 'Main' | 'Middle' | 'Residual';
  hiddenWeight?: number;
}

export interface EarthlyBranch {
  name: string;
  chinese: string;
  zodiacAnimal: string;
  element: WuXingElement;
  hiddenStems: HeavenlyStem[];
}

export interface BaZiLifeStage {
  name: string;
  chinese: string;
  indonesian: string;
  strength: 'Prosperous' | 'Moderate' | 'Declining';
}

export interface BaZiPillar {
  title: 'Year Pillar' | 'Month Pillar' | 'Day Pillar' | 'Hour Pillar';
  isUnknown?: boolean;
  heavenlyStem?: HeavenlyStem;
  earthlyBranch?: EarthlyBranch;
  naYin?: string;
  naYinChinese?: string;
  naYinIndonesian?: string;
  naYinElement?: WuXingElement;
  lifeStage?: BaZiLifeStage;
  isVoid?: boolean;
  pillarShenSha?: string[];
}

export interface BaZiTenGodStat {
  id: TenGodId;
  name: string;
  pinyin: string;
  chinese: string;
  indonesian: string;
  group: TenGodGroup;
  element: WuXingElement;
  polarity: YinYang;
  weight: number;
  percentage: number;
  stemCount: number;
  hiddenCount: number;
  pillars: PillarKey[];
}

export interface BaZiTenGodGroupStat {
  group: TenGodGroup;
  label: string;
  indonesian: string;
  chinese: string;
  element: WuXingElement;
  weight: number;
  percentage: number;
}

export type BaZiShenShaTier = 'Core' | 'Key' | 'Support' | 'Reference';
export type BaZiInteractionProximity = 'Direct' | 'Distant' | 'Formation';

export interface BaZiShenShaEntry {
  id: string;
  name: string;
  chinese: string;
  pinyin: string;
  indonesian: string;
  nature: 'Auspicious' | 'Neutral' | 'Challenging';
  tier?: BaZiShenShaTier;
  pillars: PillarKey[];
  triggerBasis: string;
  summary: string;
}

export interface BaZiInteractionEntry {
  id: string;
  scope: 'Stem' | 'Branch';
  type: string;
  pairLabel?: string;
  chinese: string;
  indonesian: string;
  nature: 'Harmonious' | 'Transformative' | 'Challenging';
  proximity?: BaZiInteractionProximity;
  pillars: PillarKey[];
  symbols: string[];
  resultElement?: WuXingElement;
  summary: string;
}

export interface BaZiCalculationMeta {
  method: string;
  timezone: string;
  utcOffsetLabel: string;
  civilTimeFormatted: string;
  trueSolarTimeApplied: boolean;
  trueSolarTimeFormatted: string | null;
  standardMeridianDeg: number;
  longitudeDeg: number;
  longitudeCorrectionMin: number;
  equationOfTimeMin: number | null;
  dayBoundaryRule: string;
  monthPillarBasis: string;
  solarTermName: string;
  solarTermChinese: string;
  solarLongitudeDeg: number;
  liChunUtcIso: string;
  dayPillarJiaZi: string;
  voidBranches: [string, string];
  voidBranchHanzi: [string, string];
  supportRatioPercent: number;
  deLingStatus: string;
}

export interface BaZiCalculationResult {
  hasHourPillar: boolean;
  dayMaster: HeavenlyStem;
  pillars: {
    year: BaZiPillar;
    month: BaZiPillar;
    day: BaZiPillar;
    hour: BaZiPillar;
  };
  elementDistribution: Record<WuXingElement, number>;
  elementPercentages: Record<WuXingElement, number>;
  dayMasterStrength: 'Strong' | 'Weak' | 'Balanced';
  favorableElements: WuXingElement[];
  unfavorableElements: WuXingElement[];
  tenGodsDistribution: BaZiTenGodStat[];
  tenGodsGroupSummary: BaZiTenGodGroupStat[];
  dominantTenGod?: BaZiTenGodStat;
  shenSha: BaZiShenShaEntry[];
  interactions: BaZiInteractionEntry[];
  calculationMeta: BaZiCalculationMeta;
}
