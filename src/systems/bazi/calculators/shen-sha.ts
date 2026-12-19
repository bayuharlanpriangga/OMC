import { BaZiShenShaEntry, BaZiShenShaTier, PillarKey } from '../types';
import { BRANCHES } from '../data/constants';
import {
  GUO_YIN_MAP,
  HONG_YAN_MAP,
  JIN_YU_MAP,
  KUI_GANG_DAYS,
  LU_SHEN_MAP,
  SAN_HE_GROUP,
  TAI_JI_MAP,
  TIAN_DE_MAP,
  TIAN_YI_MAP,
  WEN_CHANG_MAP,
  YANG_REN_MAP,
  YIN_YANG_MISMATCH_DAYS,
  YUE_DE_MAP,
} from '../data/shen-sha';
import { FourPillarsPack, sortPillars, toActiveRefs } from './pillars';

const TIER_RANK: Record<BaZiShenShaTier, number> = {
  Core: 0,
  Key: 1,
  Support: 2,
  Reference: 3,
};

export function detectShenSha(
  pillars: FourPillarsPack,
  voidBranchNames: [string, string]
): { stars: BaZiShenShaEntry[]; byPillar: Record<PillarKey, string[]> } {
  const active = toActiveRefs(pillars);
  const yearRef = active.find((r) => r.key === 'Year')!;
  const monthRef = active.find((r) => r.key === 'Month')!;
  const dayRef = active.find((r) => r.key === 'Day')!;

  const stars: BaZiShenShaEntry[] = [];
  const byPillar: Record<PillarKey, string[]> = {
    Year: [],
    Month: [],
    Day: [],
    Hour: [],
  };

  const addStar = (entry: Omit<BaZiShenShaEntry, 'pillars'>, matchedPillars: PillarKey[]) => {
    const ordered = sortPillars(matchedPillars);
    if (ordered.length === 0) return;
    stars.push({ ...entry, pillars: ordered });
    ordered.forEach((pk) => {
      const label = `${entry.chinese} ${entry.name}`;
      if (!byPillar[pk].includes(label)) {
        byPillar[pk].push(label);
      }
    });
  };

  const matchBranches = (targets: string[], excludeKeys: PillarKey[] = []): PillarKey[] => {
    const tSet = new Set(targets);
    return active
      .filter((r) => !excludeKeys.includes(r.key) && tSet.has(r.branch))
      .map((r) => r.key);
  };

  // 1. Heavenly Nobleman (Tian Yi Gui Ren) - Day Stem or Year Stem
  const tianYiTargets = new Set([
    ...(TIAN_YI_MAP[dayRef.stem] || []),
    ...(TIAN_YI_MAP[yearRef.stem] || []),
  ]);
  addStar(
    {
      id: 'heavenly-nobleman',
      name: 'Heavenly Nobleman',
      chinese: '天乙贵人',
      pinyin: 'Tian Yi Gui Ren',
      indonesian: 'Bintang Penolong Surgawi',
      nature: 'Auspicious',
      tier: 'Core',
      triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) / Batang Tahun ${yearRef.stem} (${yearRef.stemHanzi})`,
      summary:
        'Bintang pelindung tertinggi dalam BaZi; menghadirkan mentor, penolong di saat genting, serta kemudahan meredam hambatan hidup.',
    },
    matchBranches(Array.from(tianYiTargets))
  );

  // 2. Tai Ji Nobleman
  const taiJiTargets = new Set([
    ...(TAI_JI_MAP[dayRef.stem] || []),
    ...(TAI_JI_MAP[yearRef.stem] || []),
  ]);
  addStar(
    {
      id: 'tai-ji-nobleman',
      name: 'Tai Ji Nobleman',
      chinese: '太极贵人',
      pinyin: 'Tai Ji Gui Ren',
      indonesian: 'Bintang Kebijaksanaan Tai Ji',
      nature: 'Auspicious',
      tier: 'Support',
      triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) / Batang Tahun ${yearRef.stem} (${yearRef.stemHanzi})`,
      summary:
        'Kepekaan tinggi terhadap filsafat, metafisika, dan pola tersembunyi; kuat menyelesaikan persoalan dari awal hingga tuntas.',
    },
    matchBranches(Array.from(taiJiTargets))
  );

  // 3. Academic Star (Wen Chang)
  const wenChangTargets = new Set([
    WEN_CHANG_MAP[dayRef.stem],
    WEN_CHANG_MAP[yearRef.stem],
  ].filter(Boolean));
  addStar(
    {
      id: 'academic-star',
      name: 'Academic Star',
      chinese: '文昌贵人',
      pinyin: 'Wen Chang Gui Ren',
      indonesian: 'Bintang Kecerdasan & Literasi',
      nature: 'Auspicious',
      tier: 'Support',
      triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) / Batang Tahun ${yearRef.stem} (${yearRef.stemHanzi})`,
      summary:
        'Mendukung kecerdasan analitis, kemampuan menulis, artikulasi ide, dan pencapaian akademik maupun riset.',
    },
    matchBranches(Array.from(wenChangTargets))
  );

  // 4. Prosperity Star (Lu Shen) - Day Stem
  addStar(
    {
      id: 'prosperity-star',
      name: 'Prosperity Star',
      chinese: '禄神',
      pinyin: 'Lu Shen',
      indonesian: 'Bintang Rezeki & Kemandirian',
      nature: 'Auspicious',
      tier: 'Key',
      triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) → ${LU_SHEN_MAP[dayRef.stem]}`,
      summary:
        'Akar kuat bagi Day Master yang membawa sumber penghidupan stabil, kemandirian finansial, dan ketahanan pribadi.',
    },
    matchBranches([LU_SHEN_MAP[dayRef.stem]])
  );

  // 5. Golden Carriage (Jin Yu) - Day Stem
  addStar(
    {
      id: 'golden-carriage',
      name: 'Golden Carriage',
      chinese: '金舆',
      pinyin: 'Jin Yu',
      indonesian: 'Kereta Emas & Kenyamanan',
      nature: 'Auspicious',
      tier: 'Key',
      triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) → ${JIN_YU_MAP[dayRef.stem]}`,
      summary:
        'Melambangkan martabat, kenyamanan materi, dukungan keluarga/pasangan, serta perjalanan hidup yang elegan.',
    },
    matchBranches([JIN_YU_MAP[dayRef.stem]])
  );

  // 6. National Seal Nobleman (Guo Yin)
  const guoYinTargets = new Set([
    GUO_YIN_MAP[dayRef.stem],
    GUO_YIN_MAP[yearRef.stem],
  ].filter(Boolean));
  addStar(
    {
      id: 'national-seal-nobleman',
      name: 'National Seal Nobleman',
      chinese: '国印贵人',
      pinyin: 'Guo Yin Gui Ren',
      indonesian: 'Stempel Otoritas & Integritas',
      nature: 'Auspicious',
      tier: 'Key',
      triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) / Batang Tahun ${yearRef.stem} (${yearRef.stemHanzi})`,
      summary:
        'Mencerminkan kejujuran, kredibilitas, dan kapasitas memegang wewenang atau tanggung jawab kepemimpinan.',
    },
    matchBranches(Array.from(guoYinTargets))
  );

  // 7. Heavenly Virtue (Tian De) - Month Branch
  const tianDeRule = TIAN_DE_MAP[monthRef.branch];
  if (tianDeRule) {
    const matched = active
      .filter((r) =>
        tianDeRule.type === 'stem' ? r.stem === tianDeRule.value : r.branch === tianDeRule.value
      )
      .map((r) => r.key);
    addStar(
      {
        id: 'heavenly-virtue',
        name: 'Heavenly Virtue',
        chinese: '天德贵人',
        pinyin: 'Tian De Gui Ren',
        indonesian: 'Kebajikan Langit',
        nature: 'Auspicious',
        tier: 'Core',
        triggerBasis: `Cabang Bulan ${monthRef.branch} (${monthRef.branchHanzi}) → ${tianDeRule.value}`,
        summary:
          'Bintang kebajikan agung yang melembutkan bintang keras, melindungi reputasi, dan menarik keberuntungan moral.',
      },
      matched
    );
  }

  // 8. Monthly Virtue (Yue De) - Month Branch
  const yueDeStem = YUE_DE_MAP[monthRef.branch];
  if (yueDeStem) {
    const matched = active.filter((r) => r.stem === yueDeStem).map((r) => r.key);
    addStar(
      {
        id: 'monthly-virtue',
        name: 'Monthly Virtue',
        chinese: '月德贵人',
        pinyin: 'Yue De Gui Ren',
        indonesian: 'Kebajikan Bulanan',
        nature: 'Auspicious',
        tier: 'Core',
        triggerBasis: `Cabang Bulan ${monthRef.branch} (${monthRef.branchHanzi}) → Batang ${yueDeStem}`,
        summary:
          'Membawa kelapangan hati, ketenangan batin, serta perlindungan dari konflik besar maupun musibah mendadak.',
      },
      matched
    );
  }

  // 9. Heavenly Doctor (Tian Yi) - Month Branch previous branch
  const tianYiBranch = BRANCHES[(monthRef.branchIdx + 11) % 12].name;
  addStar(
    {
      id: 'heavenly-doctor',
      name: 'Heavenly Doctor',
      chinese: '天医',
      pinyin: 'Tian Yi',
      indonesian: 'Bintang Penyembuh',
      nature: 'Auspicious',
      tier: 'Support',
      triggerBasis: `Cabang Bulan ${monthRef.branch} (${monthRef.branchHanzi}) → ${tianYiBranch}`,
      summary:
        'Bakat alami di bidang kesehatan, terapi, konseling, atau pemulihan fisik dan emosional bagi diri dan orang lain.',
    },
    matchBranches([tianYiBranch], ['Month'])
  );

  // Triad-based stars (Year Branch & Day Branch)
  const triadGroups = Array.from(
    new Set([SAN_HE_GROUP[yearRef.branch], SAN_HE_GROUP[dayRef.branch]])
  );

  const triadBranchLookup = (map: Record<'Water' | 'Wood' | 'Fire' | 'Metal', string>) =>
    Array.from(new Set(triadGroups.map((g) => map[g])));

  // 10. Peach Blossom (Tao Hua)
  addStar(
    {
      id: 'peach-blossom',
      name: 'Peach Blossom',
      chinese: '桃花',
      pinyin: 'Tao Hua',
      indonesian: 'Bunga Persik (Pesona & Relasi)',
      nature: 'Neutral',
      tier: 'Support',
      triggerBasis: `Cabang Tahun/Hari (${yearRef.branch}/${dayRef.branch})`,
      summary:
        'Meningkatkan daya tarik personal, kehangatan sosial, kreativitas seni, dan peluang relasi romantis maupun jejaring.',
    },
    matchBranches(triadBranchLookup({ Water: 'You', Wood: 'Zi', Fire: 'Mao', Metal: 'Wu' }))
  );

  // 11. Traveling Horse (Yi Ma)
  addStar(
    {
      id: 'traveling-horse',
      name: 'Traveling Horse',
      chinese: '驿马',
      pinyin: 'Yi Ma',
      indonesian: 'Kuda Pos (Mobilitas & Perubahan)',
      nature: 'Neutral',
      tier: 'Support',
      triggerBasis: `Cabang Tahun/Hari (${yearRef.branch}/${dayRef.branch})`,
      summary:
        'Menandakan dinamika tinggi, mobilitas geografis, kesempatan lintas daerah/negara, dan pertumbuhan melalui pergerakan.',
    },
    matchBranches(triadBranchLookup({ Water: 'Yin', Wood: 'Si', Fire: 'Shen', Metal: 'Hai' }))
  );

  // 12. Elegant Seal / Canopy (Hua Gai)
  addStar(
    {
      id: 'elegant-seal',
      name: 'Elegant Seal',
      chinese: '华盖',
      pinyin: 'Hua Gai',
      indonesian: 'Payung Kanopi (Seni & Kontemplasi)',
      nature: 'Neutral',
      tier: 'Support',
      triggerBasis: `Cabang Tahun/Hari (${yearRef.branch}/${dayRef.branch})`,
      summary:
        'Kecenderungan artistik, pemikiran orisinal, kontemplatif, dan kedekatan dengan spiritualitas atau keahlian mendalam.',
    },
    matchBranches(triadBranchLookup({ Water: 'Chen', Wood: 'Wei', Fire: 'Xu', Metal: 'Chou' }))
  );

  // 13. General Star (Jiang Xing)
  addStar(
    {
      id: 'general-star',
      name: 'General Star',
      chinese: '将星',
      pinyin: 'Jiang Xing',
      indonesian: 'Bintang Panglima (Kepemimpinan)',
      nature: 'Auspicious',
      tier: 'Support',
      triggerBasis: `Cabang Tahun/Hari (${yearRef.branch}/${dayRef.branch})`,
      summary:
        'Memperkuat ketegasan mengambil keputusan, daya komando, serta kemampuan menggerakkan tim atau organisasi.',
    },
    matchBranches(triadBranchLookup({ Water: 'Zi', Wood: 'Mao', Fire: 'Wu', Metal: 'You' }))
  );

  // 14. Red Matchmaker (Hong Luan) & 15. Sky Happiness (Tian Xi) - Year Branch
  const hongLuanBranch = BRANCHES[(3 - yearRef.branchIdx + 12) % 12].name;
  addStar(
    {
      id: 'red-matchmaker',
      name: 'Red Matchmaker',
      chinese: '红鸾',
      pinyin: 'Hong Luan',
      indonesian: 'Bintang Jodoh & Kabar Gembira',
      nature: 'Auspicious',
      tier: 'Support',
      triggerBasis: `Cabang Tahun ${yearRef.branch} (${yearRef.branchHanzi}) → ${hongLuanBranch}`,
      summary:
        'Energi keharmonisan asmara, kabar sukacita, perayaan penting, dan daya tarik sosial yang tulus.',
    },
    matchBranches([hongLuanBranch], ['Year'])
  );

  const tianXiBranch = BRANCHES[(9 - yearRef.branchIdx + 12) % 12].name;
  addStar(
    {
      id: 'sky-happiness',
      name: 'Sky Happiness',
      chinese: '天喜',
      pinyin: 'Tian Xi',
      indonesian: 'Bintang Sukacita Langit',
      nature: 'Auspicious',
      tier: 'Support',
      triggerBasis: `Cabang Tahun ${yearRef.branch} (${yearRef.branchHanzi}) → ${tianXiBranch}`,
      summary:
        'Membawa optimisme, suasana hati yang ceria, serta momen bahagia dalam keluarga maupun relasi.',
    },
    matchBranches([tianXiBranch], ['Year'])
  );

  // 16. Red Chamber (Hong Yan Sha) - Day Stem
  addStar(
    {
      id: 'red-chamber',
      name: 'Red Chamber',
      chinese: '红艳煞',
      pinyin: 'Hong Yan Sha',
      indonesian: 'Bintang Pesona Romantis',
      nature: 'Neutral',
      tier: 'Support',
      triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) → ${HONG_YAN_MAP[dayRef.stem]}`,
      summary:
        'Sensitivitas romantis dan pesona emosional yang kuat; perlu kebijaksanaan batas diri agar relasi tetap sehat.',
    },
    matchBranches([HONG_YAN_MAP[dayRef.stem]])
  );

  // 17. Goat Blade (Yang Ren) - Yang Day Stems
  const yangRenTarget = YANG_REN_MAP[dayRef.stem];
  if (yangRenTarget) {
    addStar(
      {
        id: 'goat-blade',
        name: 'Goat Blade',
        chinese: '羊刃',
        pinyin: 'Yang Ren',
        indonesian: 'Bilah Ketegasan & Daya Juang',
        nature: 'Challenging',
        tier: 'Key',
        triggerBasis: `Batang Hari ${dayRef.stem} (${dayRef.stemHanzi}) → ${yangRenTarget}`,
        summary:
          'Dorongan tekad yang sangat tajam, berani, dan kompetitif; bila diarahkan dengan disiplin menjadi kekuatan eksekusi luar biasa.',
      },
      matchBranches([yangRenTarget])
    );
  }

  // 18. Solitary Star (Gu Chen) & 19. Lonesome Star (Gua Su) - Year Branch season
  const seasonSolitary: Record<string, { guChen: string; guaSu: string }> = {
    Hai: { guChen: 'Yin', guaSu: 'Xu' },
    Zi: { guChen: 'Yin', guaSu: 'Xu' },
    Chou: { guChen: 'Yin', guaSu: 'Xu' },
    Yin: { guChen: 'Si', guaSu: 'Chou' },
    Mao: { guChen: 'Si', guaSu: 'Chou' },
    Chen: { guChen: 'Si', guaSu: 'Chou' },
    Si: { guChen: 'Shen', guaSu: 'Chen' },
    Wu: { guChen: 'Shen', guaSu: 'Chen' },
    Wei: { guChen: 'Shen', guaSu: 'Chen' },
    Shen: { guChen: 'Hai', guaSu: 'Wei' },
    You: { guChen: 'Hai', guaSu: 'Wei' },
    Xu: { guChen: 'Hai', guaSu: 'Wei' },
  };
  const solRule = seasonSolitary[yearRef.branch];
  if (solRule) {
    addStar(
      {
        id: 'solitary-star',
        name: 'Solitary Star',
        chinese: '孤辰',
        pinyin: 'Gu Chen',
        indonesian: 'Bintang Kemandirian Batin',
        nature: 'Challenging',
        tier: 'Support',
        triggerBasis: `Cabang Tahun ${yearRef.branch} (${yearRef.branchHanzi}) → ${solRule.guChen}`,
        summary:
          'Cenderung mandiri, menjaga ruang pribadi, dan selektif dalam kedekatan emosional; cocok untuk pekerjaan fokus mendalam.',
      },
      matchBranches([solRule.guChen], ['Year'])
    );
    addStar(
      {
        id: 'lonesome-star',
        name: 'Lonesome Star',
        chinese: '寡宿',
        pinyin: 'Gua Su',
        indonesian: 'Bintang Kontemplasi Sunyi',
        nature: 'Challenging',
        tier: 'Support',
        triggerBasis: `Cabang Tahun ${yearRef.branch} (${yearRef.branchHanzi}) → ${solRule.guaSu}`,
        summary:
          'Membutuhkan waktu menyendiri untuk memulihkan energi; mengingatkan pentingnya komunikasi terbuka dalam hubungan dekat.',
      },
      matchBranches([solRule.guaSu], ['Year'])
    );
  }

  // 20. Robbery Star (Jie Sha), 21. Death God (Wang Shen), 22. Disaster Star (Zai Sha)
  addStar(
    {
      id: 'robbery-star',
      name: 'Robbery Star',
      chinese: '劫煞',
      pinyin: 'Jie Sha',
      indonesian: 'Bintang Kewaspadaan & Strategi',
      nature: 'Challenging',
      tier: 'Reference',
      triggerBasis: `Cabang Tahun/Hari (${yearRef.branch}/${dayRef.branch})`,
      summary:
        'Menguji kewaspadaan terhadap risiko mendadak dan persaingan; saat dikelola baik, mempertajam insting strategis.',
    },
    matchBranches(triadBranchLookup({ Water: 'Si', Wood: 'Shen', Fire: 'Hai', Metal: 'Yin' }))
  );

  addStar(
    {
      id: 'death-god',
      name: 'Death God',
      chinese: '亡神',
      pinyin: 'Wang Shen',
      indonesian: 'Bintang Kedalaman Strategis',
      nature: 'Challenging',
      tier: 'Reference',
      triggerBasis: `Cabang Tahun/Hari (${yearRef.branch}/${dayRef.branch})`,
      summary:
        'Pikiran analitis yang dalam dan kompleks; hindari overthinking atau keputusan impulsif saat tekanan meningkat.',
    },
    matchBranches(triadBranchLookup({ Water: 'Hai', Wood: 'Yin', Fire: 'Si', Metal: 'Shen' }))
  );

  addStar(
    {
      id: 'disaster-star',
      name: 'Disaster Star',
      chinese: '灾煞',
      pinyin: 'Zai Sha',
      indonesian: 'Bintang Ujian & Ketahanan',
      nature: 'Challenging',
      tier: 'Reference',
      triggerBasis: `Cabang Tahun/Hari (${yearRef.branch}/${dayRef.branch})`,
      summary:
        'Menuntut manajemen risiko yang disiplin dalam kesehatan, perjalanan, dan keputusan besar.',
    },
    matchBranches(triadBranchLookup({ Water: 'Wu', Wood: 'You', Fire: 'Zi', Metal: 'Mao' }))
  );

  // 23. Kui Gang (Day Pillar special)
  const dayJiaZiKey = `${dayRef.stem}${dayRef.branch}`;
  if (KUI_GANG_DAYS.has(dayJiaZiKey)) {
    addStar(
      {
        id: 'kui-gang',
        name: 'Kui Gang',
        chinese: '魁罡',
        pinyin: 'Kui Gang',
        indonesian: 'Bintang Tekad & Kewibawaan',
        nature: 'Neutral',
        tier: 'Key',
        triggerBasis: `Pilar Hari ${dayRef.stem} ${dayRef.branch} (${dayRef.stemHanzi}${dayRef.branchHanzi})`,
        summary:
          'Karakter berprinsip tegas, cerdas, dan bermental tangguh; berpotensi menonjol dalam peran kepemimpinan yang membutuhkan keteguhan.',
      },
      ['Day']
    );
  }

  // 24. Yin-Yang Mismatch (Day Pillar special)
  if (YIN_YANG_MISMATCH_DAYS.has(dayJiaZiKey)) {
    addStar(
      {
        id: 'yin-yang-mismatch',
        name: 'Yin-Yang Mismatch',
        chinese: '阴阳差错',
        pinyin: 'Yin Yang Cha Cuo',
        indonesian: 'Dinamika Penyelarasan Relasi',
        nature: 'Challenging',
        tier: 'Reference',
        triggerBasis: `Pilar Hari ${dayRef.stem} ${dayRef.branch} (${dayRef.stemHanzi}${dayRef.branchHanzi})`,
        summary:
          'Mengajarkan pentingnya keselarasan ritme dan ekspektasi dalam kemitraan atau pernikahan agar terhindar dari salah paham.',
      },
      ['Day']
    );
  }

  // 25. Void Emptiness (Kong Wang) - Non-Day pillars matching Day's void branches
  const voidMatched = matchBranches(voidBranchNames, ['Day']);
  if (voidMatched.length > 0) {
    addStar(
      {
        id: 'void-emptiness',
        name: 'Void & Emptiness',
        chinese: '空亡',
        pinyin: 'Kong Wang',
        indonesian: 'Ruang Kosong (Refleksi & Pelepasan)',
        nature: 'Neutral',
        tier: 'Key',
        triggerBasis: `Xun Kong Hari → ${voidBranchNames.join(' / ')}`,
        summary:
          'Melembutkan keterikatan materi pada pilar terkait; baik untuk kontemplasi, spiritualitas, serta meredam bintang keras.',
      },
      voidMatched
    );
  }

  // 26. Sky Net & Earth Snare (Tian Luo Di Wang)
  const branchSet = new Set(active.map((r) => r.branch));
  const netPillars: PillarKey[] = [];
  if (branchSet.has('Xu') && branchSet.has('Hai')) {
    netPillars.push(...active.filter((r) => r.branch === 'Xu' || r.branch === 'Hai').map((r) => r.key));
  }
  if (branchSet.has('Chen') && branchSet.has('Si')) {
    netPillars.push(...active.filter((r) => r.branch === 'Chen' || r.branch === 'Si').map((r) => r.key));
  }
  if (netPillars.length > 0) {
    addStar(
      {
        id: 'sky-net-earth-snare',
        name: 'Sky Net & Earth Snare',
        chinese: '天罗地网',
        pinyin: 'Tian Luo Di Wang',
        indonesian: 'Jaring Langit & Bumi',
        nature: 'Challenging',
        tier: 'Reference',
        triggerBasis:
          branchSet.has('Xu') && branchSet.has('Hai')
            ? 'Cabang Xu (戌) & Hai (亥)'
            : 'Cabang Chen (辰) & Si (巳)',
        summary:
          'Mengingatkan agar tetap disiplin pada aturan, teliti dalam komitmen hukum/administratif, dan sabar menghadapi fase transisi.',
      },
      netPillars
    );
  }

  // Sort by Tier (Core -> Key -> Support -> Reference), then Auspicious -> Neutral -> Challenging
  const natureRank: Record<BaZiShenShaEntry['nature'], number> = {
    Auspicious: 0,
    Neutral: 1,
    Challenging: 2,
  };
  stars.sort(
    (a, b) =>
      TIER_RANK[a.tier || 'Support'] - TIER_RANK[b.tier || 'Support'] ||
      natureRank[a.nature] - natureRank[b.nature]
  );

  return { stars, byPillar };
}
