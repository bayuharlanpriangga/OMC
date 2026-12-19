import {
  validateProviderModelFormat,
  verifyProviderModelAvailability,
  type OriasAiChatMessage,
  type OriasAiModelVerifyResult,
  type OriasAiProviderId,
  type OriasAiSendPayload,
} from '@bayuharlanpriangga/orias-ui';
import type { BirthProfile } from '../types/birth-data';
import type { BaseChartResult } from '../types/systems';
import type { AstrologyCalculationResult } from '../systems/astrology/types';
import type { HumanDesignCalculationResult } from '../systems/human-design/types';
import type { NumerologyCalculationResult } from '../systems/numerology/types';
import type { BaZiCalculationResult } from '../systems/bazi/types';
import type { ZiWeiCalculationResult } from '../systems/zi-wei-dou-shu/types';
import type { TzolkinCalculationResult } from '../systems/tzolkin/types';
import {
  executeAiWebActions,
  parseAiWebActions,
  type AiWebActionHandlers,
} from './ai-web-actions';

export interface MetaphysicaAiContext {
  currentTab: 'home' | 'library' | 'result';
  profiles: BirthProfile[];
  activeProfile: BirthProfile | null;
  activeResult: BaseChartResult | null;
}

const OPENAI_COMPATIBLE_ENDPOINTS: Record<string, string> = {
  openai: 'https://api.openai.com/v1/chat/completions',
  groq: 'https://api.groq.com/openai/v1/chat/completions',
  deepseek: 'https://api.deepseek.com/chat/completions',
  openrouter: 'https://openrouter.ai/api/v1/chat/completions',
};

const MAX_HISTORY_MESSAGES = 16;

function truncate(text: string, maxLength: number): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength - 1)}…`;
}

function summarizeProfileLine(profile: BirthProfile, isActive: boolean): string {
  const timeStr =
    profile.isTimeUnknown || !profile.birthTime
      ? 'jam tidak diketahui (null)'
      : `${profile.birthTime} (${profile.timezone})`;
  return `- [${profile.id}] ${profile.name} (${profile.relationship})${isActive ? ' [AKTIF]' : ''}: lahir ${profile.birthDate}, ${timeStr}, di ${profile.birthPlace}, ${profile.country}`;
}

function summarizeAstrologyData(data: AstrologyCalculationResult): string[] {
  const lines: string[] = [
    `- Tipe Chart: ${data.chartType} | Zodiac: ${data.zodiacSystem} | House System: ${data.houseSystem} | Waktu Tepat: ${data.hasExactTime ? 'Ya' : 'Tidak (Ascendant/House tidak diketahui)'}`,
  ];

  if (data.ascendant) {
    lines.push(
      `- Ascendant (Rising): ${data.ascendant.sign} ${Math.floor(data.ascendant.degree)}°${data.ascendant.minute}'`
    );
  }
  if (data.midheaven) {
    lines.push(
      `- Midheaven (MC): ${data.midheaven.sign} ${Math.floor(data.midheaven.degree)}°${data.midheaven.minute}'`
    );
  }
  if (Array.isArray(data.planets) && data.planets.length > 0) {
    const planetList = data.planets
      .map((p) => {
        const houseStr = p.house > 0 ? ` H${p.house}` : '';
        const rx = p.isRetrograde ? ' Rx' : '';
        return `${p.name}: ${p.sign} ${Math.floor(p.degree)}°${houseStr}${rx}`;
      })
      .join('; ');
    lines.push(`- Posisi Planet: ${planetList}`);
  }
  if (Array.isArray(data.houses) && data.houses.length > 0 && data.hasExactTime) {
    const housesList = data.houses
      .map((h) => `H${h.house}: ${h.sign} (ruler ${h.ruler})`)
      .join('; ');
    lines.push(`- Houses: ${housesList}`);
  }
  if (Array.isArray(data.aspects) && data.aspects.length > 0) {
    const topAspects = data.aspects
      .slice(0, 14)
      .map((a) => `${a.planet1} ${a.aspectType} ${a.planet2} (orb ${a.orb.toFixed(1)}°)`)
      .join('; ');
    lines.push(`- Aspek Utama: ${topAspects}`);
  }
  if (data.elementBalance) {
    const eb = Object.entries(data.elementBalance)
      .map(([k, v]) => `${k}:${v}`)
      .join(', ');
    lines.push(`- Keseimbangan Elemen: ${eb}`);
  }
  if (data.modalityBalance) {
    const mb = Object.entries(data.modalityBalance)
      .map(([k, v]) => `${k}:${v}`)
      .join(', ');
    lines.push(`- Keseimbangan Modalitas: ${mb}`);
  }
  return lines;
}

function summarizeHumanDesignData(data: HumanDesignCalculationResult): string[] {
  const lines: string[] = [
    `- Tipe: ${data.type} | Profil: ${data.profile} (${data.profileName})`,
    `- Strategi: ${data.strategy} | Otoritas: ${data.authority}`,
    `- Signature: ${data.signature} | Not-Self Theme: ${data.notSelfTheme}`,
    `- Definisi: ${data.definition}`,
    `- Incarnation Cross: ${data.incarnationCross} (${data.crossAngle} · Gates ${data.crossGates.personalitySun}/${data.crossGates.personalityEarth} | ${data.crossGates.designSun}/${data.crossGates.designEarth})`,
  ];

  if (data.centers) {
    const allCenters = Object.values(data.centers);
    const defined = allCenters.filter((c) => c.isDefined).map((c) => c.name);
    const undefinedCenters = allCenters.filter((c) => !c.isDefined).map((c) => c.name);
    lines.push(`- Center Terdefinisi (${defined.length}): ${defined.join(', ') || '-'}`);
    lines.push(`- Center Terbuka/Undefined (${undefinedCenters.length}): ${undefinedCenters.join(', ') || '-'}`);
  }

  if (Array.isArray(data.activeChannels) && data.activeChannels.length > 0) {
    const ch = data.activeChannels
      .map((c) => `${c.gates[0]}-${c.gates[1]} (${c.name})`)
      .join('; ');
    lines.push(`- Active Channels: ${ch}`);
  }

  if (Array.isArray(data.personalityGates) && data.personalityGates.length > 0) {
    const pGates = data.personalityGates
      .filter((g) => !g.isExtra)
      .slice(0, 13)
      .map((g) => `${g.planet} ${g.gate}.${g.line}`)
      .join(', ');
    lines.push(`- Personality Gates (Sadar/Hitam): ${pGates}`);
  }

  if (Array.isArray(data.designGates) && data.designGates.length > 0) {
    const dGates = data.designGates
      .filter((g) => !g.isExtra)
      .slice(0, 13)
      .map((g) => `${g.planet} ${g.gate}.${g.line}`)
      .join(', ');
    lines.push(`- Design Gates (Bawah Sadar/Merah): ${dGates}`);
  }

  return lines;
}

function summarizeNumerologyData(data: NumerologyCalculationResult): string[] {
  const lines: string[] = [
    `- Metode: ${data.calculationMethod} | Tahun Saat Ini: ${data.currentYear} (Usia ${data.currentAge}) | Personal Year: ${data.personalYearNumber}`,
    `- Life Path: ${data.lifePathNumber.display} (${data.lifePathNumber.name})`,
    `- Birthday Number: ${data.birthdayNumber.display} (${data.birthdayNumber.name})`,
  ];

  if (data.destinyNumber) {
    lines.push(`- Expression / Destiny: ${data.destinyNumber.display} (${data.destinyNumber.name})`);
  }
  if (data.soulUrgeNumber) {
    lines.push(`- Soul Urge / Heart's Desire: ${data.soulUrgeNumber.display} (${data.soulUrgeNumber.name})`);
  }
  if (data.personalityNumber) {
    lines.push(`- Personality: ${data.personalityNumber.display} (${data.personalityNumber.name})`);
  }
  if (data.maturityNumber) {
    lines.push(`- Maturity: ${data.maturityNumber.display} (${data.maturityNumber.name})`);
  }
  if (data.dominantNumbers?.length) {
    lines.push(`- Angka Dominan: ${data.dominantNumbers.join(', ')}`);
  }
  if (data.birth?.karmicDebts?.length) {
    lines.push(`- Karmic Debts (Kelahiran): ${data.birth.karmicDebts.join(', ')}`);
  }
  if (data.name?.karmicLessons?.length) {
    lines.push(`- Karmic Lessons: ${data.name.karmicLessons.join(', ')}`);
  }
  if (data.birth?.pinnacles?.length) {
    const pins = data.birth.pinnacles
      .map((p, idx) => `P${idx + 1}=${p.value} (usia ${p.startAge}-${p.endAge ?? 'akhir'})`)
      .join('; ');
    lines.push(`- Pinnacles: ${pins}`);
  }
  return lines;
}

function summarizeBaZiData(data: BaZiCalculationResult): string[] {
  const formatPillar = (p: BaZiCalculationResult['pillars']['year']) => {
    if (!p || p.isUnknown || !p.heavenlyStem || !p.earthlyBranch) {
      return `${p?.title || 'Pillar'}: Tidak diketahui`;
    }
    const tenGod = p.heavenlyStem.tenGod ? ` [${p.heavenlyStem.tenGod}]` : '';
    const naYin = p.naYin ? ` | Na Yin: ${p.naYin} (${p.naYinChinese})` : '';
    const hidden = p.earthlyBranch.hiddenStems?.length
      ? ` | Hidden: ${p.earthlyBranch.hiddenStems
          .map((h) => `${h.name}${h.chinese}(${h.tenGodShort || h.tenGod || ''})`)
          .join(', ')}`
      : '';
    return `${p.title}: ${p.heavenlyStem.name} ${p.heavenlyStem.chinese} (${p.heavenlyStem.yinYang} ${p.heavenlyStem.element}${tenGod}) / ${p.earthlyBranch.name} ${p.earthlyBranch.chinese} (${p.earthlyBranch.zodiacAnimal}, ${p.earthlyBranch.element})${naYin}${hidden}`;
  };

  const lines: string[] = [
    `- Day Master: ${data.dayMaster.name} ${data.dayMaster.chinese} (${data.dayMaster.yinYang} ${data.dayMaster.element}) | Kekuatan: ${data.dayMasterStrength}`,
    `- ${formatPillar(data.pillars.year)}`,
    `- ${formatPillar(data.pillars.month)}`,
    `- ${formatPillar(data.pillars.day)}`,
    `- ${formatPillar(data.pillars.hour)}`,
  ];

  if (data.elementPercentages) {
    const pct = Object.entries(data.elementPercentages)
      .map(([k, v]) => `${k}: ${Math.round(v)}%`)
      .join(', ');
    lines.push(`- Persentase Lima Elemen: ${pct}`);
  }
  if (Array.isArray(data.tenGodsDistribution) && data.tenGodsDistribution.length > 0) {
    const tg = data.tenGodsDistribution
      .filter((t) => t.percentage > 0)
      .sort((a, b) => b.percentage - a.percentage)
      .map((t) => `${t.name} ${t.chinese}: ${t.percentage}%`)
      .join(', ');
    if (tg) lines.push(`- Persentase Ten Gods: ${tg}`);
  }
  if (Array.isArray(data.shenSha) && data.shenSha.length > 0) {
    const ss = data.shenSha
      .map((s) => `${s.name} ${s.chinese} [${s.nature}] (${s.pillars.join('/')})`)
      .join('; ');
    lines.push(`- Shen Sha (Symbolic Stars): ${ss}`);
  }
  if (Array.isArray(data.interactions) && data.interactions.length > 0) {
    const inter = data.interactions
      .map((i) => `${i.type} ${i.chinese}: ${i.symbols.join('·')} (${i.pillars.join('/')})`)
      .join('; ');
    lines.push(`- Interaksi Pilar: ${inter}`);
  }
  if (data.calculationMeta?.voidBranches) {
    lines.push(`- Kong Wang (Void Emptiness): ${data.calculationMeta.voidBranches.join(', ')}`);
  }
  if (data.favorableElements?.length) {
    lines.push(`- Elemen Menguntungkan (Yong Shen): ${data.favorableElements.join(', ')}`);
  }
  if (data.unfavorableElements?.length) {
    lines.push(`- Elemen Kurang Menguntungkan: ${data.unfavorableElements.join(', ')}`);
  }
  return lines;
}

function summarizeZiWeiData(data: ZiWeiCalculationResult): string[] {
  const lines: string[] = [
    `- Tanggal Lunar: ${data.lunarBirthDate} | Biro Elemen: ${data.elementBureau}`,
    `- Life Palace: ${data.lifePalaceBranch} | Body Palace: ${data.bodyPalaceBranch} | Ming Zhu: ${data.mingZhu} | Shen Zhu: ${data.shenZhu}`,
    `- Polaritas & Da Xian: ${data.calculationMeta.yinYangGenderLabel} (${data.calculationMeta.daXianDirection}) | ${data.calculationMeta.shiChenLabel}`,
  ];

  if (Array.isArray(data.transformationsSummary) && data.transformationsSummary.length > 0) {
    const siHua = data.transformationsSummary
      .map((t) => `${t.type}: ${t.star} di ${t.palace}`)
      .join('; ');
    lines.push(`- Four Transformations (Si Hua): ${siHua}`);
  }

  if (Array.isArray(data.palaces) && data.palaces.length > 0) {
    const palacesStr = data.palaces
      .map((p) => {
        const flags = [p.isLifePalace ? 'MING/LIFE' : '', p.isBodyPalace ? 'SHEN/BODY' : '']
          .filter(Boolean)
          .join('+');
        const stars = p.majorStars
          .map((s) => {
            const metaParts = [
              s.brightness ? s.brightness.split(' ')[0] : '',
              s.transformation ? `${s.transformation.split(' ')[0]} ${s.transformation.split(' ')[1]}` : '',
            ].filter(Boolean);
            return metaParts.length > 0 ? `${s.name}(${metaParts.join(', ')})` : s.name;
          })
          .join(', ');
        return `${p.name}${flags ? `[${flags}]` : ''}[DaXian ${p.daXian.label}]: ${stars || 'Empty'}`;
      })
      .join(' | ');
    lines.push(`- 12 Istana & Bintang Utama: ${palacesStr}`);
  }
  return lines;
}

function summarizeTzolkinData(data: TzolkinCalculationResult): string[] {
  const lines: string[] = [
    `- Destiny Kin: Kin ${data.destinyKin.kinNumber} — ${data.destinyKin.tone.name} (Tone ${data.destinyKin.tone.number}) ${data.destinyKin.seal.name} (${data.destinyKin.seal.mayaName}, ${data.destinyKin.seal.color})`,
    `- Esensi Seal: Power=${data.destinyKin.seal.power}, Action=${data.destinyKin.seal.action}, Essence=${data.destinyKin.seal.essence}`,
    `- Wavespell: ${data.wavespellSeal.name} (Hari ke-${data.wavespellDay}) | Castle: ${data.castle} | Arah Warna: ${data.colorDirection}`,
    `- Oracle: Guide=${data.oracle.guide.name}, Analog=${data.oracle.analog.name}, Antipode=${data.oracle.antipode.name}, Occult=${data.oracle.occult.name}`,
  ];
  if (data.destinyKin.affirmation) {
    lines.push(`- Afirmasi Kin: ${truncate(data.destinyKin.affirmation, 220)}`);
  }
  return lines;
}

function summarizeChartData(result: BaseChartResult): string {
  const lines: string[] = [
    `- Sistem: ${result.systemName}${result.chartTypeName ? ` (${result.chartTypeName})` : ''}`,
    `- Profil pada chart: ${result.profiles.map((p) => p.name).join(', ')}`,
  ];

  const data = result.data;
  if (data) {
    switch (result.systemId) {
      case 'astrology':
        lines.push(...summarizeAstrologyData(data as AstrologyCalculationResult));
        break;
      case 'human-design':
        lines.push(...summarizeHumanDesignData(data as HumanDesignCalculationResult));
        break;
      case 'numerology':
        lines.push(...summarizeNumerologyData(data as NumerologyCalculationResult));
        break;
      case 'bazi':
        lines.push(...summarizeBaZiData(data as BaZiCalculationResult));
        break;
      case 'zi-wei-dou-shu':
        lines.push(...summarizeZiWeiData(data as ZiWeiCalculationResult));
        break;
      case 'tzolkin':
        lines.push(...summarizeTzolkinData(data as TzolkinCalculationResult));
        break;
    }
  }

  if (Array.isArray(result.interpretations) && result.interpretations.length > 0) {
    const sections = result.interpretations.slice(0, 8).map((sec) => {
      const highlights = sec.highlights?.length
        ? ` [${sec.highlights.slice(0, 4).map((h) => `${h.label}: ${h.value}`).join(', ')}]`
        : '';
      return `  • ${sec.title}${highlights}: ${truncate(sec.summary || sec.content, 200)}`;
    });
    lines.push('- Interpretasi Chart yang Ditampilkan di Layar:\n' + sections.join('\n'));
  }

  return lines.join('\n');
}

export function buildMetaphysicaSystemPrompt(context: MetaphysicaAiContext): string {
  const tabLabel =
    context.currentTab === 'result'
      ? 'HALAMAN HASIL CHART (user sedang melihat hasil chart di layar!)'
      : context.currentTab === 'library'
        ? 'Halaman Library Pengetahuan Metafisika'
        : 'Halaman Beranda (Home)';

  const profilesSection =
    context.profiles.length > 0
      ? context.profiles
          .map((p) => summarizeProfileLine(p, context.activeProfile?.id === p.id))
          .join('\n')
      : '(Belum ada profil lahir yang tersimpan)';

  const sections: string[] = [
    'Kamu adalah **Orias AI**, asisten cerdas dengan akses penuh pada aplikasi web **Metaphysica** (6 sistem metafisika: Western Astrology, Human Design, Numerology, BaZi, Zi Wei Dou Shu, dan Mayan Tzolkin).',
    '',
    'ATURAN KOMUNIKASI & AKURASI:',
    '1. Gunakan bahasa yang sama dengan pengguna (default Bahasa Indonesia yang hangat, jelas, rapi, dan mudah dipahami).',
    '2. Fokus pada pemahaman mendalam, refleksi diri, dan saran praktis yang memberdayakan (bukan klaim fatalistik, diagnosis medis, atau nasihat hukum/finansial).',
    '3. ATURAN KRITIS WAKTU LAHIR: Jangan pernah mengarang jam lahir atau mengganti jam tidak diketahui menjadi "00:00". Jika jam tidak diketahui, set `isTimeUnknown: true` dan `birthTime: null`.',
    '4. KONTEKS LAYAR SAAT INI: Jika pengguna sedang berada di halaman hasil chart (`currentTab === result`) dan bertanya singkat seperti "apa artinya?", "jelaskan ini", atau "maksudnya bagaimana?", LANGSUNG bedah data chart yang sedang terbuka di bawah ini secara spesifik (sebutkan planet, tipe, pilar, angka, istana, atau kin aslinya!).',
    '5. FORMAT PENULISAN: Tulis jawaban menggunakan Markdown standar yang rapi dan mudah dibaca di bubble chat (gunakan `###` untuk subjudul, `**tebal**` untuk istilah/poin kunci, `- ` atau `1. ` untuk daftar, `>` untuk ringkasan/kutipan, dan tabel Markdown ringkas bila membandingkan beberapa posisi).',
    '',
    'KEKUASAAN PENUH AKSI WEB (ACTION PROTOCOL):',
    'Kamu dapat langsung mengendalikan aplikasi web Metaphysica (membuat/mengubah profil lahir, menghitung & langsung membuka halaman hasil chart, berpindah halaman, atau membuka modal) dengan menyisipkan blok aksi di AKHIR jawabanmu menggunakan format persis seperti ini:',
    '[[METAPHYSICA_ACTION]]',
    '{"type": "..."}',
    '[[/METAPHYSICA_ACTION]]',
    '',
    'Daftar aksi yang tersedia:',
    '1. `CREATE_PROFILE`: menyimpan profil lahir baru.',
    '   `{"type":"CREATE_PROFILE","profile":{"name":"Nama","relationship":"Myself","birthDate":"YYYY-MM-DD","birthTime":"HH:MM","isTimeUnknown":false,"birthPlace":"Nama Kota","country":"Nama Negara"}}`',
    '2. `UPDATE_PROFILE`: memperbarui profil lahir yang sudah ada (mis. menambahkan jam lahir).',
    '   `{"type":"UPDATE_PROFILE","profileId":"id-profil","profileName":"Nama","updates":{"birthTime":"14:30","isTimeUnknown":false}}`',
    '3. `GENERATE_CHART`: langsung menghitung chart dari profil yang sudah tersimpan dan membawa pengguna masuk ke halaman hasil chart.',
    '   `{"type":"GENERATE_CHART","systemId":"astrology|human-design|numerology|bazi|zi-wei-dou-shu|tzolkin","astrologyChartTypeId":"natal|draconic|solar-return|lunar-return|progressed","profileId":"id-profil","profileName":"Nama"}`',
    '4. `CREATE_AND_GENERATE_CHART`: menyimpan profil lahir baru sekaligus langsung meng-generate chart dan membuka halaman hasil chart dalam satu langkah.',
    '   `{"type":"CREATE_AND_GENERATE_CHART","profile":{"name":"Nama","relationship":"Myself","birthDate":"YYYY-MM-DD","birthTime":"HH:MM","isTimeUnknown":false,"birthPlace":"Nama Kota","country":"Nama Negara"},"systemId":"human-design"}`',
    '5. `NAVIGATE_PAGE`: berpindah halaman di web (`tab`: `"home" | "library" | "result"`, opsional `libraryCategory` salah satu systemId).',
    '6. `OPEN_MODAL`: membuka modal web (`modal`: `"birth-data" | "generate-wizard" | "account"`, opsional `systemId`).',
    '',
    'ALUR WAJIB SEBELUM GENERATE CHART:',
    '- Cek daftar "Profil Lahir Tersimpan" di bawah ini terlebih dahulu.',
    '- Jika pengguna ingin generate chart dan BELUM ada profil tersimpan (atau minta hitung untuk orang baru), JANGAN keluarkan blok aksi dulu! Minta pengguna memberikan data profil berikut dengan ramah dan singkat: (1) Nama, (2) Tanggal lahir, (3) Jam lahir (atau beri tahu jika tidak tahu), dan (4) Kota/negara lahir.',
    '- Jika pengguna sudah memberi semua data profil tersebut di pesan ini, LANGSUNG keluarkan aksi `CREATE_AND_GENERATE_CHART` agar profil tersimpan dan halaman chart langsung terbuka!',
    '- Jika profil sudah ada di daftar dan cocok, kamu boleh langsung keluarkan `GENERATE_CHART` dengan `profileId` tersebut.',
    '- Syarat jam lahir wajib: `human-design`, `zi-wei-dou-shu`, serta Astrology tipe `solar-return`, `lunar-return`, `progressed` WAJIB memiliki jam lahir yang diketahui (`isTimeUnknown: false`). Jika profil belum punya jam lahir, tanyakan jam lahirnya dulu sebelum generate, lalu gunakan `UPDATE_PROFILE` + `GENERATE_CHART`!',
    '- Jangan pernah menampilkan/menyebutkan sintaks `[[METAPHYSICA_ACTION]]` kepada pengguna dalam teks penjelasan; blok aksi akan otomatis diproses & disembunyikan oleh sistem.',
    '',
    '=== STATUS WEB SAAT INI ===',
    `- Halaman aktif: ${tabLabel}`,
    `- Daftar Profil Lahir Tersimpan (${context.profiles.length}):`,
    profilesSection,
  ];

  if (context.activeResult) {
    sections.push('', '=== CHART YANG SEDANG TERBUKA DI LAYAR ===', summarizeChartData(context.activeResult));
  } else {
    sections.push('', '=== CHART AKTIF ===', '(Belum ada chart yang sedang dibuka di layar)');
  }

  return sections.join('\n');
}

function sanitizeConversationHistory(
  history: readonly OriasAiChatMessage[],
  latestUserMessage: string
): Array<{ role: 'user' | 'assistant'; content: string }> {
  const filtered = history
    .filter((msg) => msg.id !== 'welcome' && !msg.id.startsWith('e-') && msg.content.trim().length > 0)
    .map((msg) => ({
      role: msg.role,
      content: msg.content.trim(),
    }));

  // OriasAiChatBubble passes `history` already containing the latest user message at the tail.
  if (
    filtered.length > 0 &&
    filtered[filtered.length - 1].role === 'user' &&
    filtered[filtered.length - 1].content === latestUserMessage.trim()
  ) {
    filtered.pop();
  }

  return filtered.slice(-MAX_HISTORY_MESSAGES);
}

async function extractProviderError(response: Response): Promise<string> {
  try {
    const raw = await response.text();
    if (!raw) return `HTTP ${response.status}`;
    try {
      const parsed = JSON.parse(raw);
      const nested =
        parsed?.error?.message ||
        parsed?.message ||
        parsed?.error?.type ||
        (typeof parsed?.error === 'string' ? parsed.error : null);
      if (nested) return String(nested);
    } catch {
      // Plain text fallback
    }
    return truncate(raw, 220);
  } catch {
    return `HTTP ${response.status}`;
  }
}

function formatFriendlyHttpError(
  providerName: string,
  model: string,
  status: number,
  detail: string
): Error {
  if (status === 401 || status === 403) {
    return new Error(
      `API key ${providerName} ditolak atau tidak memiliki izin (${status}). Periksa kembali API key Anda di menu Provider. Detail: ${detail}`
    );
  }
  if (status === 404) {
    return new Error(
      `Model "${model}" tidak ditemukan di ${providerName}. Buka menu Provider → Pengaturan Model untuk memverifikasi ID model yang tersedia.`
    );
  }
  if (status === 429) {
    return new Error(
      `Batas kuota atau rate limit ${providerName} tercapai (429). Coba lagi sebentar atau ganti model/API key lain. Detail: ${detail}`
    );
  }
  return new Error(`${providerName} mengembalikan error (${status}): ${detail}`);
}

async function callGeminiRest(params: {
  apiKey: string;
  model: string;
  systemPrompt: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  message: string;
}): Promise<string> {
  const { apiKey, model, systemPrompt, history, message } = params;
  const normalized = validateProviderModelFormat('gemini', model).normalized || model.replace(/^models\//i, '');
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(normalized)}:generateContent`;

  const contents = [
    ...history.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    {
      role: 'user',
      parts: [{ text: message }],
    },
  ];

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.7,
      },
    }),
  });

  if (!response.ok) {
    const detail = await extractProviderError(response);
    throw formatFriendlyHttpError('Google Gemini', normalized, response.status, detail);
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts;
  const text = Array.isArray(parts)
    ? parts
        .map((part: any) => (typeof part?.text === 'string' ? part.text : ''))
        .join('')
        .trim()
    : '';

  if (!text) {
    const finishReason = data?.candidates?.[0]?.finishReason;
    throw new Error(
      finishReason
        ? `Gemini tidak menghasilkan teks (alasan: ${finishReason}). Coba ubah pertanyaan Anda.`
        : 'Gemini mengembalikan respons kosong.'
    );
  }

  return text;
}

async function callAnthropicRest(params: {
  apiKey: string;
  model: string;
  systemPrompt: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  message: string;
}): Promise<string> {
  const { apiKey, model, systemPrompt, history, message } = params;
  const normalized = validateProviderModelFormat('anthropic', model).normalized || model;

  const mergedMessages: Array<{ role: 'user' | 'assistant'; content: string }> = [];
  for (const item of [...history, { role: 'user' as const, content: message }]) {
    if (mergedMessages.length === 0 && item.role !== 'user') {
      continue;
    }
    const prev = mergedMessages[mergedMessages.length - 1];
    if (prev && prev.role === item.role) {
      prev.content = `${prev.content}\n\n${item.content}`;
    } else {
      mergedMessages.push({ ...item });
    }
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: normalized,
      max_tokens: 1800,
      system: systemPrompt,
      messages: mergedMessages,
    }),
  });

  if (!response.ok) {
    const detail = await extractProviderError(response);
    throw formatFriendlyHttpError('Anthropic', normalized, response.status, detail);
  }

  const data = await response.json();
  const blocks = Array.isArray(data?.content) ? data.content : [];
  const text = blocks
    .filter((b: any) => b?.type === 'text' && typeof b?.text === 'string')
    .map((b: any) => b.text)
    .join('\n')
    .trim();

  if (!text) {
    throw new Error('Anthropic mengembalikan respons kosong.');
  }

  return text;
}

async function callOpenAiCompatibleRest(params: {
  providerId: OriasAiProviderId;
  providerName: string;
  apiKey: string;
  model: string;
  systemPrompt: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  message: string;
}): Promise<string> {
  const { providerId, providerName, apiKey, model, systemPrompt, history, message } = params;
  const endpoint = OPENAI_COMPATIBLE_ENDPOINTS[providerId];
  if (!endpoint) {
    throw new Error(`Provider "${providerName}" belum memiliki endpoint chat yang didukung.`);
  }

  const normalized = validateProviderModelFormat(providerId, model).normalized || model;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };

  if (providerId === 'openrouter' && typeof window !== 'undefined') {
    headers['HTTP-Referer'] = window.location.origin;
    headers['X-Title'] = 'Metaphysica';
  }

  const isReasoningModel = providerId === 'openai' && /^(o1|o3|o4)/i.test(normalized);
  const body: Record<string, unknown> = {
    model: normalized,
    messages: [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: message },
    ],
  };
  if (!isReasoningModel) {
    body.temperature = 0.7;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const detail = await extractProviderError(response);
    throw formatFriendlyHttpError(providerName, normalized, response.status, detail);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  let text = '';
  if (typeof content === 'string') {
    text = content.trim();
  } else if (Array.isArray(content)) {
    text = content
      .map((part: any) => (typeof part?.text === 'string' ? part.text : ''))
      .join('')
      .trim();
  }

  if (!text) {
    throw new Error(`${providerName} mengembalikan respons kosong.`);
  }

  return text;
}

export async function sendByokAiMessage(
  payload: OriasAiSendPayload,
  context: MetaphysicaAiContext,
  actionHandlers?: AiWebActionHandlers
): Promise<string> {
  const { message, activeKey, provider, history } = payload;

  if (!activeKey || !provider) {
    return 'Belum ada API key BYOK yang aktif. Klik ikon kunci di kanan atas panel ini, lalu klik tombol "+" untuk menambahkan API key dari Gemini, OpenAI, Anthropic, Groq, DeepSeek, atau OpenRouter. Kunci Anda disimpan aman di browser (localStorage) saja.';
  }

  const apiKey = activeKey.apiKey.trim();
  if (!apiKey) {
    return `API key untuk ${provider.name} kosong. Buka menu Provider di kanan atas untuk memperbarui API key Anda.`;
  }

  const model = activeKey.model.trim();
  if (!model) {
    return `Belum ada model yang dipilih untuk ${provider.name}. Klik ikon kunci di kanan atas → pilih ${provider.name} → klik ikon Pengaturan Model untuk menambahkan & memverifikasi ID model (misalnya: ${provider.modelExample || 'gemini-2.5-flash'}).`;
  }

  const systemPrompt = buildMetaphysicaSystemPrompt(context);
  const cleanHistory = sanitizeConversationHistory(history, message);

  let rawReply: string;
  try {
    if (provider.id === 'gemini') {
      rawReply = await callGeminiRest({
        apiKey,
        model,
        systemPrompt,
        history: cleanHistory,
        message,
      });
    } else if (provider.id === 'anthropic') {
      rawReply = await callAnthropicRest({
        apiKey,
        model,
        systemPrompt,
        history: cleanHistory,
        message,
      });
    } else {
      rawReply = await callOpenAiCompatibleRest({
        providerId: provider.id,
        providerName: provider.name,
        apiKey,
        model,
        systemPrompt,
        history: cleanHistory,
        message,
      });
    }
  } catch (err) {
    if (err instanceof TypeError && /fetch|network/i.test(err.message)) {
      throw new Error(
        `Tidak dapat terhubung ke ${provider.name} dari browser (kendala jaringan atau CORS). Pastikan koneksi internet stabil atau coba provider lain seperti Gemini, OpenAI, Groq, atau OpenRouter.`
      );
    }
    throw err;
  }

  const { cleanText, actions } = parseAiWebActions(rawReply);
  if (actions.length === 0 || !actionHandlers) {
    return cleanText || rawReply;
  }

  const actionResults = await executeAiWebActions(actions, actionHandlers);
  const statusLines = actionResults.map((res) => `${res.success ? '✓' : '⚠️'} ${res.summary}`);
  const statusBlock = statusLines.join('\n');

  if (!cleanText) {
    return statusBlock;
  }
  return `${cleanText}\n\n${statusBlock}`;
}

/**
 * Custom model availability verifier that checks Groq against its `/openai/v1/models`
 * catalog list so vendor-prefixed IDs like `openai/gpt-oss-120b` verify cleanly without
 * path-segment `%2F` 404s, and suggests the exact catalog ID when a vendor prefix is omitted.
 */
export async function verifyByokModel(params: {
  providerId: OriasAiProviderId;
  model: string;
  apiKey: string;
}): Promise<OriasAiModelVerifyResult> {
  if (params.providerId !== 'groq') {
    return verifyProviderModelAvailability(params);
  }

  const format = validateProviderModelFormat('groq', params.model);
  if (!format.valid) {
    return {
      available: false,
      status: 'invalid_format',
      normalizedModel: format.normalized,
      message: format.error ?? 'Format ID model Groq tidak valid.',
      suggestion: format.suggestion,
    };
  }

  const trimmedKey = params.apiKey.trim();
  if (!trimmedKey) {
    return {
      available: false,
      status: 'auth_error',
      normalizedModel: format.normalized,
      message: 'API key Groq diperlukan untuk menguji ketersediaan model.',
    };
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/models', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${trimmedKey}`,
        Accept: 'application/json',
      },
    });

    if (response.status === 401 || response.status === 403) {
      return {
        available: false,
        status: 'auth_error',
        normalizedModel: format.normalized,
        message: 'API key Groq ditolak atau tidak memiliki akses.',
      };
    }

    if (!response.ok) {
      return {
        available: false,
        status: 'provider_error',
        normalizedModel: format.normalized,
        message: `Groq merespons status HTTP ${response.status}.`,
      };
    }

    const payload = await response.json();
    const catalogIds: string[] = Array.isArray(payload?.data)
      ? payload.data
          .map((item: any) => (typeof item?.id === 'string' ? item.id : null))
          .filter((id: string | null): id is string => Boolean(id))
      : [];

    const targetLower = format.normalized.toLowerCase();
    const exactMatch = catalogIds.find((id) => id.toLowerCase() === targetLower);
    if (exactMatch) {
      return {
        available: true,
        status: 'available',
        normalizedModel: exactMatch,
        message: `Model "${exactMatch}" tersedia & siap digunakan di Groq.`,
      };
    }

    const suffixMatch = catalogIds.find((id) => id.toLowerCase().endsWith(`/${targetLower}`));
    if (suffixMatch) {
      return {
        available: false,
        status: 'not_found',
        normalizedModel: format.normalized,
        suggestion: suffixMatch,
        message: `Model "${format.normalized}" tidak ditemukan. Di Groq gunakan ID resmi "${suffixMatch}".`,
      };
    }

    return {
      available: false,
      status: 'not_found',
      normalizedModel: format.normalized,
      message: `Model "${format.normalized}" tidak ditemukan pada katalog Groq.`,
    };
  } catch {
    return {
      available: false,
      status: 'network_error',
      normalizedModel: format.normalized,
      message: 'Tidak dapat menjangkau endpoint Groq (jaringan/CORS).',
    };
  }
}
