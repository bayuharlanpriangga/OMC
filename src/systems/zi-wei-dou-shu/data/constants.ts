import { StarBrightness, TransformationType } from '../types';

export const BRANCH_NAMES = ['Zi', 'Chou', 'Yin', 'Mao', 'Chen', 'Si', 'Wu', 'Wei', 'Shen', 'You', 'Xu', 'Hai'] as const;
export const BRANCH_CHINESE = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;

export const STEM_NAMES = ['Jia', 'Yi', 'Bing', 'Ding', 'Wu', 'Ji', 'Geng', 'Xin', 'Ren', 'Gui'] as const;
export const STEM_CHINESE = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'] as const;

export const SHI_CHEN_LABELS = [
  'Zi (子時 · 23:00–00:59)',
  'Chou (丑時 · 01:00–02:59)',
  'Yin (寅時 · 03:00–04:59)',
  'Mao (卯時 · 05:00–06:59)',
  'Chen (辰時 · 07:00–08:59)',
  'Si (巳時 · 09:00–10:59)',
  'Wu (午時 · 11:00–12:59)',
  'Wei (未時 · 13:00–14:59)',
  'Shen (申時 · 15:00–16:59)',
  'You (酉時 · 17:00–18:59)',
  'Xu (戌時 · 19:00–20:59)',
  'Hai (亥時 · 21:00–22:59)',
] as const;

export const PALACE_NAMES: Array<{ name: string; chinese: string }> = [
  { name: 'Life Palace (Ming)', chinese: '命宮' },
  { name: 'Siblings', chinese: '兄弟宮' },
  { name: 'Spouse / Marriage', chinese: '夫妻宮' },
  { name: 'Children', chinese: '子女宮' },
  { name: 'Wealth & Prosperity', chinese: '財帛宮' },
  { name: 'Health & Well-being', chinese: '疾厄宮' },
  { name: 'Travel & Migration', chinese: '遷移宮' },
  { name: 'Friends & Allies', chinese: '交友宮' },
  { name: 'Career & Ambition', chinese: '官祿宮' },
  { name: 'Property & Real Estate', chinese: '田宅宮' },
  { name: 'Mental / Karma (Fu De)', chinese: '福德宮' },
  { name: 'Parents & Ancestry', chinese: '父母宮' },
];

export interface MajorStarDef {
  id: string;
  name: string;
  chinese: string;
  /**
   * Classical brightness across [Zi(0)..Hai(11)] per Zi Wei Dou Shu Quan Shu:
   * M=Miao (Temple), W=Wang (Bright), D=De (Good), L=Li (Average/Ping), X=Xian (Dim)
   */
  brightnessByBranch: string;
}

export const MAJOR_STAR_DEFS: MajorStarDef[] = [
  { id: 'ziwei', name: 'Zi Wei (The Emperor)', chinese: '紫微', brightnessByBranch: 'LMMWDWMMWWDL' },
  { id: 'tianji', name: 'Tian Ji (The Strategist)', chinese: '天機', brightnessByBranch: 'MXDWMLMXDWML' },
  { id: 'taiyang', name: 'Tai Yang (The Sun)', chinese: '太陽', brightnessByBranch: 'XXWMWWMDDLXX' },
  { id: 'wuqu', name: 'Wu Qu (The General)', chinese: '武曲', brightnessByBranch: 'WMDLMLWMDLML' },
  { id: 'tiantong', name: 'Tian Tong (The Fortunate)', chinese: '天同', brightnessByBranch: 'WXLMLMXLWLLM' },
  { id: 'lianzhen', name: 'Lian Zhen (The Diplomat)', chinese: '廉貞', brightnessByBranch: 'LLMLDXLLMLDX' },
  { id: 'tianfu', name: 'Tian Fu (The Empress)', chinese: '天府', brightnessByBranch: 'MMMDWDWMDWMD' },
  { id: 'taiyin', name: 'Tai Yin (The Moon)', chinese: '太陰', brightnessByBranch: 'MMWXXXXLLWWM' },
  { id: 'tanlang', name: 'Tan Lang (The Wolf / Charisma)', chinese: '貪狼', brightnessByBranch: 'WMLLMXWMLLMX' },
  { id: 'jumen', name: 'Ju Men (The Advocate)', chinese: '巨門', brightnessByBranch: 'WXMMLWWXMMLW' },
  { id: 'tianxiang', name: 'Tian Xiang (The Minister)', chinese: '天相', brightnessByBranch: 'MMMXWDWDMXWD' },
  { id: 'tianliang', name: 'Tian Liang (The Sage)', chinese: '天梁', brightnessByBranch: 'MWMMWXMWXDWX' },
  { id: 'qisha', name: 'Qi Sha (The Marshal)', chinese: '七殺', brightnessByBranch: 'WMMWLLWMMWLL' },
  { id: 'pojun', name: 'Po Jun (The Pioneer)', chinese: '破軍', brightnessByBranch: 'MWXWWLMWXWWL' },
];

export const BRIGHTNESS_MAP: Record<string, StarBrightness> = {
  M: 'Miao (Temple)',
  W: 'Wang (Bright)',
  D: 'De (Good)',
  L: 'Li (Average)',
  X: 'Xian (Dim)',
};

/**
 * Verified 30-Pair Na Yin -> Wu Xing Ju (Five Element Bureau) table for all 60 Jia-Zi.
 * 2=Water, 3=Wood, 4=Metal, 5=Earth, 6=Fire.
 */
export const NA_YIN_JU: ReadonlyArray<2 | 3 | 4 | 5 | 6> = [
  4, 6, 3, 5, 4, 6, 2, 5, 4, 3, 2, 5, 6, 3, 2,
  4, 6, 3, 5, 4, 6, 2, 5, 4, 3, 2, 5, 6, 3, 2,
];

export const BUREAU_LABELS: Record<2 | 3 | 4 | 5 | 6, string> = {
  2: 'Water 2nd Bureau (水二局)',
  3: 'Wood 3rd Bureau (木三局)',
  4: 'Metal 4th Bureau (金四局)',
  5: 'Earth 5th Bureau (土五局)',
  6: 'Fire 6th Bureau (火六局)',
};

/** Ming Zhu (命主 / Life Master Star) by Life Palace Earthly Branch [Zi..Hai] */
export const MING_ZHU_BY_BRANCH = [
  'Tan Lang (貪狼)',
  'Ju Men (巨門)',
  'Lu Cun (祿存)',
  'Wen Qu (文曲)',
  'Lian Zhen (廉貞)',
  'Wu Qu (武曲)',
  'Po Jun (破軍)',
  'Wu Qu (武曲)',
  'Lian Zhen (廉貞)',
  'Wen Qu (文曲)',
  'Lu Cun (祿存)',
  'Ju Men (巨門)',
] as const;

/** Shen Zhu (身主 / Body Master Star) by Birth Year Earthly Branch [Zi..Hai] */
export const SHEN_ZHU_BY_BRANCH = [
  'Ling Xing (鈴星)',
  'Tian Xiang (天相)',
  'Tian Liang (天梁)',
  'Tian Tong (天同)',
  'Wen Chang (文昌)',
  'Tian Ji (天機)',
  'Huo Xing (火星)',
  'Tian Xiang (天相)',
  'Tian Liang (天梁)',
  'Tian Tong (天同)',
  'Wen Chang (文昌)',
  'Tian Ji (天機)',
] as const;

/** Chang Sheng 12 Life Stages (長生十二神) */
export const CHANG_SHENG_STAGES: ReadonlyArray<{ name: string; chinese: string }> = [
  { name: 'Chang Sheng', chinese: '長生' },
  { name: 'Mu Yu', chinese: '沐浴' },
  { name: 'Guan Dai', chinese: '冠帶' },
  { name: 'Lin Guan', chinese: '臨官' },
  { name: 'Di Wang', chinese: '帝旺' },
  { name: 'Shuai', chinese: '衰' },
  { name: 'Bing', chinese: '病' },
  { name: 'Si', chinese: '死' },
  { name: 'Mu', chinese: '墓' },
  { name: 'Jue', chinese: '絕' },
  { name: 'Tai', chinese: '胎' },
  { name: 'Yang', chinese: '養' },
];

/** Starting Earthly Branch index for Chang Sheng (長生) by Wu Xing Ju */
export const CHANG_SHENG_START_BY_JU: Record<2 | 3 | 4 | 5 | 6, number> = {
  2: 8,  // Water 2 -> Shen
  3: 11, // Wood 3  -> Hai
  4: 5,  // Metal 4 -> Si
  5: 8,  // Earth 5 -> Shen
  6: 2,  // Fire 6  -> Yin
};

/** Auxiliary star lookup tables (Six Lucky, Lu Cun, Tian Ma, Huo Xing, Ling Xing) */
export const TIAN_KUI_BY_YEAR_STEM = [1, 0, 11, 11, 1, 0, 1, 6, 3, 3] as const;
export const TIAN_YUE_BY_YEAR_STEM = [7, 8, 9, 9, 7, 8, 7, 2, 5, 5] as const;
export const LU_CUN_BY_YEAR_STEM = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0] as const;
export const TIAN_MA_BY_YEAR_BRANCH = [2, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8, 5] as const;
export const HUO_START_BY_YEAR_BRANCH = [2, 3, 1, 9, 2, 3, 1, 9, 2, 3, 1, 9] as const;
export const LING_START_BY_YEAR_BRANCH = [10, 10, 3, 10, 10, 10, 3, 10, 10, 10, 3, 10] as const;

/** Canonical Si Hua display ordering */
export const SI_HUA_ORDER: ReadonlyArray<TransformationType> = [
  'Hua Lu (Prosperity)',
  'Hua Quan (Power)',
  'Hua Ke (Fame)',
  'Hua Ji (Karma)',
];

/** Complete 10-Stem Si Hua (Four Transformations) table (Zhong Zhou / Quan Shu standard) */
export const SI_HUA_BY_YEAR_STEM: Record<number, Array<{ star: string; type: TransformationType }>> = {
  0: [ // Jia
    { star: 'Lian Zhen', type: 'Hua Lu (Prosperity)' },
    { star: 'Po Jun', type: 'Hua Quan (Power)' },
    { star: 'Wu Qu', type: 'Hua Ke (Fame)' },
    { star: 'Tai Yang', type: 'Hua Ji (Karma)' },
  ],
  1: [ // Yi
    { star: 'Tian Ji', type: 'Hua Lu (Prosperity)' },
    { star: 'Tian Liang', type: 'Hua Quan (Power)' },
    { star: 'Zi Wei', type: 'Hua Ke (Fame)' },
    { star: 'Tai Yin', type: 'Hua Ji (Karma)' },
  ],
  2: [ // Bing
    { star: 'Tian Tong', type: 'Hua Lu (Prosperity)' },
    { star: 'Tian Ji', type: 'Hua Quan (Power)' },
    { star: 'Wen Chang', type: 'Hua Ke (Fame)' },
    { star: 'Lian Zhen', type: 'Hua Ji (Karma)' },
  ],
  3: [ // Ding
    { star: 'Tai Yin', type: 'Hua Lu (Prosperity)' },
    { star: 'Tian Tong', type: 'Hua Quan (Power)' },
    { star: 'Tian Ji', type: 'Hua Ke (Fame)' },
    { star: 'Ju Men', type: 'Hua Ji (Karma)' },
  ],
  4: [ // Wu
    { star: 'Tan Lang', type: 'Hua Lu (Prosperity)' },
    { star: 'Tai Yin', type: 'Hua Quan (Power)' },
    { star: 'You Bi', type: 'Hua Ke (Fame)' },
    { star: 'Tian Ji', type: 'Hua Ji (Karma)' },
  ],
  5: [ // Ji
    { star: 'Wu Qu', type: 'Hua Lu (Prosperity)' },
    { star: 'Tan Lang', type: 'Hua Quan (Power)' },
    { star: 'Tian Liang', type: 'Hua Ke (Fame)' },
    { star: 'Wen Qu', type: 'Hua Ji (Karma)' },
  ],
  6: [ // Geng
    { star: 'Tai Yang', type: 'Hua Lu (Prosperity)' },
    { star: 'Wu Qu', type: 'Hua Quan (Power)' },
    { star: 'Tai Yin', type: 'Hua Ke (Fame)' },
    { star: 'Tian Tong', type: 'Hua Ji (Karma)' },
  ],
  7: [ // Xin
    { star: 'Ju Men', type: 'Hua Lu (Prosperity)' },
    { star: 'Tai Yang', type: 'Hua Quan (Power)' },
    { star: 'Wen Qu', type: 'Hua Ke (Fame)' },
    { star: 'Wen Chang', type: 'Hua Ji (Karma)' },
  ],
  8: [ // Ren
    { star: 'Tian Liang', type: 'Hua Lu (Prosperity)' },
    { star: 'Zi Wei', type: 'Hua Quan (Power)' },
    { star: 'Zuo Fu', type: 'Hua Ke (Fame)' },
    { star: 'Wu Qu', type: 'Hua Ji (Karma)' },
  ],
  9: [ // Gui
    { star: 'Po Jun', type: 'Hua Lu (Prosperity)' },
    { star: 'Ju Men', type: 'Hua Quan (Power)' },
    { star: 'Tai Yin', type: 'Hua Ke (Fame)' },
    { star: 'Tan Lang', type: 'Hua Ji (Karma)' },
  ],
};
