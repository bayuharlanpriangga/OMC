export type StarBrightness = 'Miao (Temple)' | 'Wang (Bright)' | 'De (Good)' | 'Li (Average)' | 'Xian (Dim)';
export type TransformationType = 'Hua Lu (Prosperity)' | 'Hua Quan (Power)' | 'Hua Ke (Fame)' | 'Hua Ji (Karma)';
export type ZiWeiGender = 'male' | 'female';
export type ZiWeiStarCategory = 'Major Imperial' | 'Minor Lucky' | 'Sha / Malevolent' | 'Helper';

export interface ZiWeiStar {
  name: string;
  chinese: string;
  brightness?: StarBrightness;
  category: ZiWeiStarCategory;
  transformation?: TransformationType;
}

export interface ZiWeiDaXianRange {
  startAge: number;
  endAge: number;
  label: string;
}

export interface ZiWeiPalace {
  index: number;
  name: string;
  chinese: string;
  earthlyBranch: string;
  earthlyBranchChinese: string;
  heavenlyStem: string;
  heavenlyStemChinese: string;
  isLifePalace: boolean;
  isBodyPalace: boolean;
  majorStars: ZiWeiStar[];
  luckyStars: ZiWeiStar[];
  shaStars: ZiWeiStar[];
  helperStars: ZiWeiStar[];
  /** Combined flat label list for backward compatibility */
  minorStars: string[];
  daXian: ZiWeiDaXianRange;
  changSheng: {
    name: string;
    chinese: string;
  };
}

export interface ZiWeiCalculationMeta {
  gender: ZiWeiGender;
  yinYangGenderLabel: string;
  daXianDirection: 'Clockwise' | 'Counter-Clockwise';
  trueSolarTimeApplied: boolean;
  civilTimeFormatted: string;
  trueSolarTimeFormatted: string | null;
  shiChenLabel: string;
  lateZiShifted: boolean;
  lunarYear: number;
  lunarMonth: number;
  lunarDay: number;
  isLeapMonth: boolean;
  leapMonthSplitApplied: boolean;
  bureauNumber: 2 | 3 | 4 | 5 | 6;
  siHuaSchool: string;
}

export interface ZiWeiCalculationResult {
  lunarBirthDate: string;
  lifePalaceBranch: string;
  bodyPalaceBranch: string;
  elementBureau: string;
  mingZhu: string;
  shenZhu: string;
  palaces: ZiWeiPalace[];
  transformationsSummary: Array<{ star: string; type: TransformationType; palace: string }>;
  calculationMeta: ZiWeiCalculationMeta;
}
