import {
  BaZiLifeStage,
  TenGodGroup,
  TenGodId,
  WuXingElement,
  YinYang,
} from '../types';

export interface StemDef {
  name: string;
  chinese: string;
  element: WuXingElement;
  yinYang: YinYang;
}

export interface BranchDef {
  name: string;
  chinese: string;
  zodiacAnimal: string;
  zodiacIndonesian: string;
  element: WuXingElement;
}

export const STEMS: StemDef[] = [
  { name: 'Jia', chinese: '甲', element: 'Wood', yinYang: 'Yang' },
  { name: 'Yi', chinese: '乙', element: 'Wood', yinYang: 'Yin' },
  { name: 'Bing', chinese: '丙', element: 'Fire', yinYang: 'Yang' },
  { name: 'Ding', chinese: '丁', element: 'Fire', yinYang: 'Yin' },
  { name: 'Wu', chinese: '戊', element: 'Earth', yinYang: 'Yang' },
  { name: 'Ji', chinese: '己', element: 'Earth', yinYang: 'Yin' },
  { name: 'Geng', chinese: '庚', element: 'Metal', yinYang: 'Yang' },
  { name: 'Xin', chinese: '辛', element: 'Metal', yinYang: 'Yin' },
  { name: 'Ren', chinese: '壬', element: 'Water', yinYang: 'Yang' },
  { name: 'Gui', chinese: '癸', element: 'Water', yinYang: 'Yin' },
];

export const BRANCHES: BranchDef[] = [
  { name: 'Zi', chinese: '子', zodiacAnimal: 'Rat', zodiacIndonesian: 'Tikus', element: 'Water' },
  { name: 'Chou', chinese: '丑', zodiacAnimal: 'Ox', zodiacIndonesian: 'Kerbau', element: 'Earth' },
  { name: 'Yin', chinese: '寅', zodiacAnimal: 'Tiger', zodiacIndonesian: 'Macan', element: 'Wood' },
  { name: 'Mao', chinese: '卯', zodiacAnimal: 'Rabbit', zodiacIndonesian: 'Kelinci', element: 'Wood' },
  { name: 'Chen', chinese: '辰', zodiacAnimal: 'Dragon', zodiacIndonesian: 'Naga', element: 'Earth' },
  { name: 'Si', chinese: '巳', zodiacAnimal: 'Snake', zodiacIndonesian: 'Ular', element: 'Fire' },
  { name: 'Wu', chinese: '午', zodiacAnimal: 'Horse', zodiacIndonesian: 'Kuda', element: 'Fire' },
  { name: 'Wei', chinese: '未', zodiacAnimal: 'Goat', zodiacIndonesian: 'Kambing', element: 'Earth' },
  { name: 'Shen', chinese: '申', zodiacAnimal: 'Monkey', zodiacIndonesian: 'Monyet', element: 'Metal' },
  { name: 'You', chinese: '酉', zodiacAnimal: 'Rooster', zodiacIndonesian: 'Ayam', element: 'Metal' },
  { name: 'Xu', chinese: '戌', zodiacAnimal: 'Dog', zodiacIndonesian: 'Anjing', element: 'Earth' },
  { name: 'Hai', chinese: '亥', zodiacAnimal: 'Pig', zodiacIndonesian: 'Babi', element: 'Water' },
];

export const HIDDEN_MAP: Record<string, string[]> = {
  Zi: ['Gui'],
  Chou: ['Ji', 'Gui', 'Xin'],
  Yin: ['Jia', 'Bing', 'Wu'],
  Mao: ['Yi'],
  Chen: ['Wu', 'Yi', 'Gui'],
  Si: ['Bing', 'Wu', 'Geng'],
  Wu: ['Ding', 'Ji'],
  Wei: ['Ji', 'Ding', 'Yi'],
  Shen: ['Geng', 'Ren', 'Wu'],
  You: ['Xin'],
  Xu: ['Wu', 'Xin', 'Ding'],
  Hai: ['Ren', 'Jia'],
};

export const HIDDEN_WEIGHTS: Record<number, number[]> = {
  1: [1.0],
  2: [0.7, 0.3],
  3: [0.6, 0.3, 0.1],
};

export const HIDDEN_ROLES: Record<number, Array<'Main' | 'Middle' | 'Residual'>> = {
  1: ['Main'],
  2: ['Main', 'Middle'],
  3: ['Main', 'Middle', 'Residual'],
};

export const GENERATING_MAP: Record<WuXingElement, WuXingElement> = {
  Wood: 'Fire',
  Fire: 'Earth',
  Earth: 'Metal',
  Metal: 'Water',
  Water: 'Wood',
};

export const CONTROLLING_MAP: Record<WuXingElement, WuXingElement> = {
  Wood: 'Earth',
  Earth: 'Water',
  Water: 'Fire',
  Fire: 'Metal',
  Metal: 'Wood',
};

export const RESOURCE_OF: Record<WuXingElement, WuXingElement> = {
  Wood: 'Water',
  Fire: 'Wood',
  Earth: 'Fire',
  Metal: 'Earth',
  Water: 'Metal',
};

export const CONTROLLER_OF: Record<WuXingElement, WuXingElement> = {
  Wood: 'Metal',
  Fire: 'Water',
  Earth: 'Wood',
  Metal: 'Fire',
  Water: 'Earth',
};

export interface TenGodMeta {
  id: TenGodId;
  name: string;
  pinyin: string;
  chinese: string;
  indonesian: string;
  fullLabel: string;
  group: TenGodGroup;
}

export const TEN_GOD_ORDER: TenGodId[] = [
  'bi-jian',
  'jie-cai',
  'shi-shen',
  'shang-guan',
  'pian-cai',
  'zheng-cai',
  'qi-sha',
  'zheng-guan',
  'pian-yin',
  'zheng-yin',
];

export const TEN_GOD_META: Record<TenGodId, TenGodMeta> = {
  'bi-jian': {
    id: 'bi-jian',
    name: 'Friend',
    pinyin: 'Bi Jian',
    chinese: '比肩',
    indonesian: 'Rekan Sejajar',
    fullLabel: 'Friend (Bi Jian)',
    group: 'Companion',
  },
  'jie-cai': {
    id: 'jie-cai',
    name: 'Rob Wealth',
    pinyin: 'Jie Cai',
    chinese: '劫财',
    indonesian: 'Pesaing / Kolaborator',
    fullLabel: 'Rob Wealth (Jie Cai)',
    group: 'Companion',
  },
  'shi-shen': {
    id: 'shi-shen',
    name: 'Eating God',
    pinyin: 'Shi Shen',
    chinese: '食神',
    indonesian: 'Dewa Ekspresi & Karya',
    fullLabel: 'Eating God (Shi Shen)',
    group: 'Output',
  },
  'shang-guan': {
    id: 'shang-guan',
    name: 'Hurting Officer',
    pinyin: 'Shang Guan',
    chinese: '伤官',
    indonesian: 'Inovator & Ekspresi Tajam',
    fullLabel: 'Hurting Officer (Shang Guan)',
    group: 'Output',
  },
  'pian-cai': {
    id: 'pian-cai',
    name: 'Indirect Wealth',
    pinyin: 'Pian Cai',
    chinese: '偏财',
    indonesian: 'Kekayaan Dinamis / Peluang',
    fullLabel: 'Indirect Wealth (Pian Cai)',
    group: 'Wealth',
  },
  'zheng-cai': {
    id: 'zheng-cai',
    name: 'Direct Wealth',
    pinyin: 'Zheng Cai',
    chinese: '正财',
    indonesian: 'Kekayaan Stabil / Terukur',
    fullLabel: 'Direct Wealth (Zheng Cai)',
    group: 'Wealth',
  },
  'qi-sha': {
    id: 'qi-sha',
    name: 'Seven Killings',
    pinyin: 'Qi Sha',
    chinese: '七杀',
    indonesian: 'Otoritas & Ketegasan',
    fullLabel: 'Seven Killings (Qi Sha)',
    group: 'Power',
  },
  'zheng-guan': {
    id: 'zheng-guan',
    name: 'Direct Officer',
    pinyin: 'Zheng Guan',
    chinese: '正官',
    indonesian: 'Struktur & Tanggung Jawab',
    fullLabel: 'Direct Officer (Zheng Guan)',
    group: 'Power',
  },
  'pian-yin': {
    id: 'pian-yin',
    name: 'Indirect Resource',
    pinyin: 'Pian Yin',
    chinese: '偏印',
    indonesian: 'Intuisi & Pengetahuan Unik',
    fullLabel: 'Indirect Resource (Pian Yin)',
    group: 'Resource',
  },
  'zheng-yin': {
    id: 'zheng-yin',
    name: 'Direct Resource',
    pinyin: 'Zheng Yin',
    chinese: '正印',
    indonesian: 'Dukungan & Pembelajaran',
    fullLabel: 'Direct Resource (Zheng Yin)',
    group: 'Resource',
  },
};

export const TEN_GOD_GROUP_META: Record<
  TenGodGroup,
  { label: string; indonesian: string; chinese: string }
> = {
  Companion: { label: 'Companion (Bi Jie)', indonesian: 'Kemandirian & Rekan', chinese: '比劫' },
  Output: { label: 'Output (Shi Shang)', indonesian: 'Kreativitas & Ekspresi', chinese: '食伤' },
  Wealth: { label: 'Wealth (Cai Xing)', indonesian: 'Sumber Daya & Nilai', chinese: '财星' },
  Power: { label: 'Power (Guan Sha)', indonesian: 'Otoritas & Disiplin', chinese: '官杀' },
  Resource: { label: 'Resource (Yin Xing)', indonesian: 'Ilmu & Dukungan', chinese: '印星' },
};

/** 30 Canonical Na Yin (Melodic Element) entries indexed by Math.floor(jiaZiIndex / 2). */
export const NA_YIN_TABLE: Array<{
  name: string;
  chinese: string;
  indonesian: string;
  element: WuXingElement;
}> = [
  { name: 'Sea Gold', chinese: '海中金', indonesian: 'Emas di Dasar Laut', element: 'Metal' },
  { name: 'Furnace Fire', chinese: '炉中火', indonesian: 'Api Tungku', element: 'Fire' },
  { name: 'Great Forest Wood', chinese: '大林木', indonesian: 'Kayu Hutan Raya', element: 'Wood' },
  { name: 'Roadside Earth', chinese: '路旁土', indonesian: 'Tanah Tepi Jalan', element: 'Earth' },
  { name: 'Sword Edge Metal', chinese: '剑锋金', indonesian: 'Logam Mata Pedang', element: 'Metal' },
  { name: 'Mountain Top Fire', chinese: '山头火', indonesian: 'Api Puncak Gunung', element: 'Fire' },
  { name: 'Valley Stream Water', chinese: '涧下水', indonesian: 'Air Aliran Lembah', element: 'Water' },
  { name: 'City Wall Earth', chinese: '城头土', indonesian: 'Tanah Benteng Kota', element: 'Earth' },
  { name: 'White Wax Metal', chinese: '白蜡金', indonesian: 'Logam Lilin Putih', element: 'Metal' },
  { name: 'Willow Wood', chinese: '杨柳木', indonesian: 'Kayu Pohon Willow', element: 'Wood' },
  { name: 'Spring Water', chinese: '泉中水', indonesian: 'Air Mata Air', element: 'Water' },
  { name: 'Rooftop Earth', chinese: '屋上土', indonesian: 'Tanah Atap Rumah', element: 'Earth' },
  { name: 'Thunderclap Fire', chinese: '霹雳火', indonesian: 'Api Petir', element: 'Fire' },
  { name: 'Pine & Cypress Wood', chinese: '松柏木', indonesian: 'Kayu Pinus & Cemara', element: 'Wood' },
  { name: 'Long Flowing Water', chinese: '长流水', indonesian: 'Air Sungai Panjang', element: 'Water' },
  { name: 'Sand Gold', chinese: '沙中金', indonesian: 'Emas di Dalam Pasir', element: 'Metal' },
  { name: 'Mountain Foot Fire', chinese: '山下火', indonesian: 'Api Kaki Gunung', element: 'Fire' },
  { name: 'Flatland Wood', chinese: '平地木', indonesian: 'Kayu Dataran Luas', element: 'Wood' },
  { name: 'Wall Earth', chinese: '壁上土', indonesian: 'Tanah Dinding', element: 'Earth' },
  { name: 'Gold Foil Metal', chinese: '金箔金', indonesian: 'Logam Lembaran Emas', element: 'Metal' },
  { name: 'Lamp Fire', chinese: '覆灯火', indonesian: 'Api Lentera', element: 'Fire' },
  { name: 'Celestial River Water', chinese: '天河水', indonesian: 'Air Sungai Langit', element: 'Water' },
  { name: 'Great Post Earth', chinese: '大驿土', indonesian: 'Tanah Jalur Besar', element: 'Earth' },
  { name: 'Hairpin Metal', chinese: '钗钏金', indonesian: 'Logam Perhiasan', element: 'Metal' },
  { name: 'Mulberry Wood', chinese: '桑柘木', indonesian: 'Kayu Murbei', element: 'Wood' },
  { name: 'Great Stream Water', chinese: '大溪水', indonesian: 'Air Sungai Deras', element: 'Water' },
  { name: 'Sand Earth', chinese: '沙中土', indonesian: 'Tanah Berpasir', element: 'Earth' },
  { name: 'Celestial Fire', chinese: '天上火', indonesian: 'Api Langit', element: 'Fire' },
  { name: 'Pomegranate Wood', chinese: '石榴木', indonesian: 'Kayu Delima', element: 'Wood' },
  { name: 'Great Ocean Water', chinese: '大海水', indonesian: 'Air Samudra Luas', element: 'Water' },
];

/** 12 Life Stages (Shi Er Chang Sheng) */
export const LIFE_STAGES: BaZiLifeStage[] = [
  { name: 'Birth', chinese: '长生', indonesian: 'Kelahiran & Tumbuh', strength: 'Prosperous' },
  { name: 'Bath', chinese: '沐浴', indonesian: 'Pemurnian & Pesona', strength: 'Moderate' },
  { name: 'Crown Belt', chinese: '冠带', indonesian: 'Kedewasaan Awal', strength: 'Prosperous' },
  { name: 'Coming of Age', chinese: '临官', indonesian: 'Kemapanan & Mandiri', strength: 'Prosperous' },
  { name: 'Prosperity Peak', chinese: '帝旺', indonesian: 'Puncak Kejayaan', strength: 'Prosperous' },
  { name: 'Decline', chinese: '衰', indonesian: 'Penurunan Halus', strength: 'Moderate' },
  { name: 'Sickness', chinese: '病', indonesian: 'Sensitif & Reflektif', strength: 'Declining' },
  { name: 'Death', chinese: '死', indonesian: 'Hening & Batin', strength: 'Declining' },
  { name: 'Grave', chinese: '墓', indonesian: 'Penyimpanan / Gudang', strength: 'Moderate' },
  { name: 'Extinction', chinese: '绝', indonesian: 'Titik Balik / Transisi', strength: 'Declining' },
  { name: 'Embryo', chinese: '胎', indonesian: 'Benih & Potensi', strength: 'Moderate' },
  { name: 'Nurture', chinese: '养', indonesian: 'Pemeliharaan & Tunas', strength: 'Moderate' },
];

export const CHANG_SHENG_START: Record<string, { startBranchIdx: number; direction: 1 | -1 }> = {
  Jia: { startBranchIdx: 11, direction: 1 }, // Hai
  Yi: { startBranchIdx: 6, direction: -1 },  // Wu
  Bing: { startBranchIdx: 2, direction: 1 }, // Yin
  Ding: { startBranchIdx: 9, direction: -1 }, // You
  Wu: { startBranchIdx: 2, direction: 1 },   // Yin
  Ji: { startBranchIdx: 9, direction: -1 },  // You
  Geng: { startBranchIdx: 5, direction: 1 }, // Si
  Xin: { startBranchIdx: 0, direction: -1 }, // Zi
  Ren: { startBranchIdx: 8, direction: 1 },  // Shen
  Gui: { startBranchIdx: 3, direction: -1 }, // Mao
};

/** 12 Jie Qi (Principal Solar Terms) matching 30° sectors starting at 315° Li Chun */
export const JIE_QI_SOLAR_MONTHS: Array<{ name: string; chinese: string; deg: number }> = [
  { name: 'Li Chun (Start of Spring)', chinese: '立春', deg: 315 },
  { name: 'Jing Zhe (Awakening of Insects)', chinese: '惊蛰', deg: 345 },
  { name: 'Qing Ming (Clear and Bright)', chinese: '清明', deg: 15 },
  { name: 'Li Xia (Start of Summer)', chinese: '立夏', deg: 45 },
  { name: 'Mang Zhong (Grain in Ear)', chinese: '芒种', deg: 75 },
  { name: 'Xiao Shu (Minor Heat)', chinese: '小暑', deg: 105 },
  { name: 'Li Qiu (Start of Autumn)', chinese: '立秋', deg: 135 },
  { name: 'Bai Lu (White Dew)', chinese: '白露', deg: 165 },
  { name: 'Han Lu (Cold Dew)', chinese: '寒露', deg: 195 },
  { name: 'Li Dong (Start of Winter)', chinese: '立冬', deg: 225 },
  { name: 'Da Xue (Major Snow)', chinese: '大雪', deg: 255 },
  { name: 'Xiao Han (Minor Cold)', chinese: '小寒', deg: 285 },
];
