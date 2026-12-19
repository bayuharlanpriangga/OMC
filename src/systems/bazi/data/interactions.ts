import { WuXingElement } from '../types';

export const STEM_COMBINATIONS: Array<{
  a: string;
  b: string;
  element: WuXingElement;
  summary: string;
}> = [
  { a: 'Jia', b: 'Ji', element: 'Earth', summary: 'Kombinasi kesetiaan dan stabilitas yang cenderung mentransformasi Qi ke elemen Earth.' },
  { a: 'Yi', b: 'Geng', element: 'Metal', summary: 'Kombinasi ketegasan dan prinsip yang berorientasi pada struktur dan elemen Metal.' },
  { a: 'Bing', b: 'Xin', element: 'Water', summary: 'Kombinasi kewibawaan dan kecerdikan yang mengalir menuju elemen Water.' },
  { a: 'Ding', b: 'Ren', element: 'Wood', summary: 'Kombinasi empati dan daya hidup yang menumbuhkan elemen Wood.' },
  { a: 'Wu', b: 'Gui', element: 'Fire', summary: 'Kombinasi gairah dan pesona yang memantik transformasi elemen Fire.' },
];

export const STEM_CLASHES: Array<[string, string]> = [
  ['Jia', 'Geng'],
  ['Yi', 'Xin'],
  ['Bing', 'Ren'],
  ['Ding', 'Gui'],
];

export const BRANCH_SIX_HARMONIES: Array<{
  a: string;
  b: string;
  element: WuXingElement;
  summary: string;
}> = [
  { a: 'Zi', b: 'Chou', element: 'Earth', summary: 'Ikatan erat dan protektif yang mengokohkan stabilitas Earth.' },
  { a: 'Yin', b: 'Hai', element: 'Wood', summary: 'Harmoni pertumbuhan dan kebijaksanaan yang menumbuhkan Wood.' },
  { a: 'Mao', b: 'Xu', element: 'Fire', summary: 'Ikatan kolaboratif yang memantik energi Fire dan kehangatan.' },
  { a: 'Chen', b: 'You', element: 'Metal', summary: 'Harmoni ketelitian dan hasil konkret yang memperkuat Metal.' },
  { a: 'Si', b: 'Shen', element: 'Water', summary: 'Sinergi dinamis namun kompleks antara kecerdikan dan gerakan Water.' },
  { a: 'Wu', b: 'Wei', element: 'Fire', summary: 'Harmoni kehangatan dan kreativitas yang memperkaya Fire/Earth.' },
];

export const BRANCH_SIX_CLASHES: Array<[string, string]> = [
  ['Zi', 'Wu'],
  ['Chou', 'Wei'],
  ['Yin', 'Shen'],
  ['Mao', 'You'],
  ['Chen', 'Xu'],
  ['Si', 'Hai'],
];

export const BRANCH_SIX_HARMS: Array<[string, string]> = [
  ['Zi', 'Wei'],
  ['Chou', 'Wu'],
  ['Yin', 'Si'],
  ['Mao', 'Chen'],
  ['Shen', 'Hai'],
  ['You', 'Xu'],
];

export const BRANCH_SIX_DESTRUCTIONS: Array<[string, string]> = [
  ['Zi', 'You'],
  ['Wu', 'Mao'],
  ['Yin', 'Hai'],
  ['Shen', 'Si'],
  ['Chen', 'Chou'],
  ['Xu', 'Wei'],
];

export const BRANCH_THREE_HARMONIES: Array<{
  members: [string, string, string];
  peak: string;
  element: WuXingElement;
}> = [
  { members: ['Shen', 'Zi', 'Chen'], peak: 'Zi', element: 'Water' },
  { members: ['Hai', 'Mao', 'Wei'], peak: 'Mao', element: 'Wood' },
  { members: ['Yin', 'Wu', 'Xu'], peak: 'Wu', element: 'Fire' },
  { members: ['Si', 'You', 'Chou'], peak: 'You', element: 'Metal' },
];

export const BRANCH_THREE_MEETINGS: Array<{
  members: [string, string, string];
  season: string;
  element: WuXingElement;
}> = [
  { members: ['Yin', 'Mao', 'Chen'], season: 'Musim Semi', element: 'Wood' },
  { members: ['Si', 'Wu', 'Wei'], season: 'Musim Panas', element: 'Fire' },
  { members: ['Shen', 'You', 'Xu'], season: 'Musim Gugur', element: 'Metal' },
  { members: ['Hai', 'Zi', 'Chou'], season: 'Musim Dingin', element: 'Water' },
];

export const SELF_PUNISHMENT_BRANCHES = new Set(['Chen', 'Wu', 'You', 'Hai']);
