export const SAN_HE_GROUP: Record<string, 'Water' | 'Wood' | 'Fire' | 'Metal'> = {
  Shen: 'Water', Zi: 'Water', Chen: 'Water',
  Hai: 'Wood', Mao: 'Wood', Wei: 'Wood',
  Yin: 'Fire', Wu: 'Fire', Xu: 'Fire',
  Si: 'Metal', You: 'Metal', Chou: 'Metal',
};

export const TIAN_YI_MAP: Record<string, string[]> = {
  Jia: ['Chou', 'Wei'],
  Wu: ['Chou', 'Wei'],
  Geng: ['Chou', 'Wei'],
  Yi: ['Zi', 'Shen'],
  Ji: ['Zi', 'Shen'],
  Bing: ['Hai', 'You'],
  Ding: ['Hai', 'You'],
  Ren: ['Mao', 'Si'],
  Gui: ['Mao', 'Si'],
  Xin: ['Yin', 'Wu'],
};

export const TAI_JI_MAP: Record<string, string[]> = {
  Jia: ['Zi', 'Wu'],
  Yi: ['Zi', 'Wu'],
  Bing: ['Mao', 'You'],
  Ding: ['Mao', 'You'],
  Wu: ['Chen', 'Xu', 'Chou', 'Wei'],
  Ji: ['Chen', 'Xu', 'Chou', 'Wei'],
  Geng: ['Yin', 'Hai'],
  Xin: ['Yin', 'Hai'],
  Ren: ['Si', 'Shen'],
  Gui: ['Si', 'Shen'],
};

export const WEN_CHANG_MAP: Record<string, string> = {
  Jia: 'Si', Yi: 'Wu', Bing: 'Shen', Ding: 'You', Wu: 'Shen',
  Ji: 'You', Geng: 'Hai', Xin: 'Zi', Ren: 'Yin', Gui: 'Mao',
};

export const LU_SHEN_MAP: Record<string, string> = {
  Jia: 'Yin', Yi: 'Mao', Bing: 'Si', Ding: 'Wu', Wu: 'Si',
  Ji: 'Wu', Geng: 'Shen', Xin: 'You', Ren: 'Hai', Gui: 'Zi',
};

export const YANG_REN_MAP: Record<string, string> = {
  Jia: 'Mao', Bing: 'Wu', Wu: 'Wu', Geng: 'You', Ren: 'Zi',
};

export const JIN_YU_MAP: Record<string, string> = {
  Jia: 'Chen', Yi: 'Si', Bing: 'Wei', Ding: 'Shen', Wu: 'Wei',
  Ji: 'Shen', Geng: 'Xu', Xin: 'Hai', Ren: 'Chou', Gui: 'Yin',
};

export const GUO_YIN_MAP: Record<string, string> = {
  Jia: 'Xu', Yi: 'Hai', Bing: 'Chou', Ding: 'Yin', Wu: 'Chou',
  Ji: 'Yin', Geng: 'Chen', Xin: 'Si', Ren: 'Wei', Gui: 'Shen',
};

export const HONG_YAN_MAP: Record<string, string> = {
  Jia: 'Wu', Yi: 'Wu', Bing: 'Yin', Ding: 'Wei', Wu: 'Chen',
  Ji: 'Chen', Geng: 'Xu', Xin: 'You', Ren: 'Zi', Gui: 'Shen',
};

export const TIAN_DE_MAP: Record<string, { type: 'stem' | 'branch'; value: string }> = {
  Yin: { type: 'stem', value: 'Ding' },
  Mao: { type: 'branch', value: 'Shen' },
  Chen: { type: 'stem', value: 'Ren' },
  Si: { type: 'stem', value: 'Xin' },
  Wu: { type: 'branch', value: 'Hai' },
  Wei: { type: 'stem', value: 'Jia' },
  Shen: { type: 'stem', value: 'Gui' },
  You: { type: 'branch', value: 'Yin' },
  Xu: { type: 'stem', value: 'Bing' },
  Hai: { type: 'stem', value: 'Yi' },
  Zi: { type: 'branch', value: 'Si' },
  Chou: { type: 'stem', value: 'Geng' },
};

export const YUE_DE_MAP: Record<string, string> = {
  Yin: 'Bing', Wu: 'Bing', Xu: 'Bing',
  Shen: 'Ren', Zi: 'Ren', Chen: 'Ren',
  Hai: 'Jia', Mao: 'Jia', Wei: 'Jia',
  Si: 'Geng', You: 'Geng', Chou: 'Geng',
};

export const KUI_GANG_DAYS = new Set(['GengChen', 'GengXu', 'RenChen', 'WuXu']);

export const YIN_YANG_MISMATCH_DAYS = new Set([
  'BingZi', 'DingChou', 'WuYin', 'XinMao', 'RenChen', 'GuiSi',
  'BingWu', 'DingWei', 'WuShen', 'XinYou', 'RenXu', 'GuiHai',
]);
