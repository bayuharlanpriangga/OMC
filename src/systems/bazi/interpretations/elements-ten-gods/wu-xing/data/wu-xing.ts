import { WuXingElement } from '../../../../types';

export interface WuXingProfile {
  labelId: string;
  hanzi: '木' | '火' | '土' | '金' | '水';
  nature: string;
  balanced: string;
  strongOrDominant: string;
  low: string;
  missing: string;
  favorableAdvice: string;
  unfavorableAdvice: string;
  practicalBoost: string;
}

export const WU_XING_PROFILES: Record<WuXingElement, WuXingProfile> = {
  Wood: {
    labelId: 'Kayu (Wood)',
    hanzi: '木',
    nature: 'pertumbuhan, visi jangka panjang, kreativitas hidup, empati, dan keberanian memulai hal baru',
    balanced:
      'Proporsi Kayu di chart-mu berada di zona sehat: kamu punya arah pertumbuhan yang jelas, mudah belajar hal baru, dan mampu menjaga empati tanpa kehilangan ketegasan.',
    strongOrDominant:
      'Energi Kayu sangat menonjol di chart-mu, memberimu dorongan tumbuh yang kuat, idealisme tinggi, dan banyak gagasan segar. Kamu hanya perlu kanal eksekusi agar tidak berubah menjadi keras kepala atau rencana yang menumpuk.',
    low:
      'Kadar Kayu di chart-mu relatif tipis, sehingga dorongan memulai langkah baru atau fleksibilitas rencana perlu dibangun secara sadar lewat kebiasaan kecil yang konsisten.',
    missing:
      'Elemen Kayu tidak muncul aktif di komposisi natalmu. Bukan kekurangan permanen, melainkan tanda bahwa inisiatif pertumbuhan jangka panjang dan keluwesan baru paling efektif kamu hadirkan lewat lingkungan, mentor, dan rutinitas sadar.',
    favorableAdvice:
      'Karena Kayu termasuk elemen pendukungmu (Yong Shen), kamu sangat diuntungkan saat aktif belajar hal baru, merancang visi jangka panjang, berkolaborasi, dan memberi ruang bagi kreativitas organik.',
    unfavorableAdvice:
      'Karena Kayu perlu dikendalikan proporsinya di chart-mu, hindari memulai terlalu banyak proyek sekaligus atau mempertahankan ide lama secara kaku. Fokuskan energimu pada penyaringan dan eksekusi konkret.',
    practicalBoost:
      'Rutinitas pagi yang segar, membaca/belajar keterampilan baru, berkarya di ruang dengan tanaman alami, dan menulis peta tujuan triwulanan.',
  },
  Fire: {
    labelId: 'Api (Fire)',
    hanzi: '火',
    nature: 'kehangatan, antusiasme, ekspresi diri, visibilitas, karisma, dan keberanian bertindak',
    balanced:
      'Proporsi Api di chart-mu terasa seimbang: kamu mampu tampil hangat, percaya diri, dan komunikatif tanpa kehilangan ketenangan saat mengambil keputusan.',
    strongOrDominant:
      'Energi Api sangat kuat di chart-mu, memancarkan semangat tinggi, ekspresi cepat, dan daya tarik langsung. Kuncinya adalah menjaga jeda istirahat agar antusiasme tidak cepat berubah menjadi impulsivitas atau burnout.',
    low:
      'Kadar Api di chart-mu tergolong ringan, membuatmu cenderung bekerja tenang di balik layar dan tidak selalu nyaman mencari sorotan, padahal sedikit keberanian tampil akan memperbesar dampak karyamu.',
    missing:
      'Elemen Api tidak muncul aktif di komposisi natalmu. Kamu cenderung mengandalkan rasio, ketenangan, atau struktur, namun perlu secara sadar melatih ekspresi hangat, presentasi diri, dan keberanian menyalakan momentum.',
    favorableAdvice:
      'Karena Api termasuk elemen pendukungmu (Yong Shen), jangan ragu mengambil panggung, membagikan gagasan ke publik, membangun jejaring hangat, dan mengeksekusi rencana dengan antusiasme terbuka.',
    unfavorableAdvice:
      'Karena Api perlu dijaga agar tidak berlebihan di chart-mu, hindari keputusan tergesa-gesa saat emosi memanas. Dinginkan ritme dengan data, jeda refleksi, dan perencanaan realistis.',
    practicalBoost:
      'Aktivitas fisik yang memacu semangat, latihan public speaking/berbagi karya, paparan cahaya matahari pagi, dan bergaul dengan komunitas yang suportif.',
  },
  Earth: {
    labelId: 'Tanah (Earth)',
    hanzi: '土',
    nature: 'kestabilan, keandalan, struktur praktis, ketekunan, dan kemampuan menampung serta merawat',
    balanced:
      'Proporsi Tanah di chart-mu seimbang, memberimu pijakan realistis, rasa percaya yang kuat dari sekitar, dan kemampuan menerjemahkan ide menjadi hasil nyata.',
    strongOrDominant:
      'Energi Tanah sangat kuat di chart-mu, menghadirkan kesabaran, loyalitas, dan daya tahan luar biasa. Perhatikan agar rasa nyaman pada kestabilan tidak membuatmu terlalu lambat merespons perubahan.',
    low:
      'Kadar Tanah di chart-mu cukup tipis, sehingga kamu bergerak lebih cair dan cepat, namun perlu sistem pencatatan, jadwal, dan fondasi finansial yang rapi agar hasil kerjamu benar-benar mengendap.',
    missing:
      'Elemen Tanah tidak muncul aktif di komposisi natalmu. Gagasan dan gerakmu bisa sangat cepat, tetapi kamu perlu membangun struktur harian, tabungan/aset jangka panjang, dan komitmen bertahap secara sengaja.',
    favorableAdvice:
      'Karena Tanah termasuk elemen pendukungmu (Yong Shen), kekuatanmu naik drastis ketika kamu membangun fondasi terstruktur, menjaga konsistensi harian, mengelola aset nyata, dan menuntaskan proyek hingga benar-benar mapan.',
    unfavorableAdvice:
      'Karena Tanah perlu dikelola proporsinya di chart-mu, waspadai kebiasaan menunda karena terlalu ingin aman atau memikirkan kekhawatiran berulang. Gerakkan kembali energimu lewat variasi dan eksekusi cepat.',
    practicalBoost:
      'Menata jadwal harian yang konsisten, pencatatan keuangan rapi, olahraga penguatan tubuh, serta menuntaskan satu kebiasaan konkret setiap minggu.',
  },
  Metal: {
    labelId: 'Logam (Metal)',
    hanzi: '金',
    nature: 'ketegasan, disiplin, standar kualitas, kejelasan batas, objektivitas, dan daya eksekusi',
    balanced:
      'Proporsi Logam di chart-mu harmonis: kamu mampu bersikap objektif, rapi, dan tegas menetapkan batas tanpa kehilangan kehangatan manusiawi.',
    strongOrDominant:
      'Energi Logam sangat menonjol di chart-mu, memberimu ketajaman logika, integritas tinggi, dan keberanian memutus hal yang tidak efisien. Jaga keluwesan agar standar tinggimu tidak terasa kaku bagi diri sendiri maupun orang lain.',
    low:
      'Kadar Logam di chart-mu relatif ringan, sehingga kamu lebih mengutamakan fleksibilitas atau empati. Melatih ketegasan berkata "tidak" dan standar prioritas akan sangat mendongkrak efektivitasmu.',
    missing:
      'Elemen Logam tidak muncul aktif di komposisi natalmu. Kamu cenderung luwes dan penuh pertimbangan, namun perlu melatih keberanian memangkas hal yang tidak penting, disiplin tenggat, dan pengambilan keputusan tegas.',
    favorableAdvice:
      'Karena Logam termasuk elemen pendukungmu (Yong Shen), hasil terbaikmu muncul saat kamu memperjelas prioritas, menaikkan standar kualitas, berani memutus distraksi, dan bekerja dengan sistem terukur.',
    unfavorableAdvice:
      'Karena Logam perlu dijaga proporsinya di chart-mu, hindari kritik terlalu keras terhadap diri sendiri maupun orang sekitar. Lunakkan ketegasan dengan empati dan ruang kompromi sehat.',
    practicalBoost:
      'Merapikan ruang kerja, memakai daftar prioritas maksimal 3 target harian, latihan pengambilan keputusan cepat, dan menjaga disiplin batas waktu.',
  },
  Water: {
    labelId: 'Air (Water)',
    hanzi: '水',
    nature: 'kebijaksanaan, kecerdasan adaptif, intuisi, arus komunikasi, dan ketajaman membaca pola',
    balanced:
      'Proporsi Air di chart-mu seimbang: pikiranmu jernih, luwes membaca perubahan situasi, dan mampu memadukan intuisi tajam dengan komunikasi yang mengalir.',
    strongOrDominant:
      'Energi Air sangat dominan di chart-mu, memberimu kecerdasan cepat, wawasan luas, dan kepekaan tinggi terhadap tren maupun perasaan. Pastikan arus pikiranmu diberi arah fokus agar tidak menyebar atau memicu overthinking.',
    low:
      'Kadar Air di chart-mu cenderung tipis, membuatmu lebih bertumpu pada aksi langsung atau struktur nyata. Meluangkan waktu jeda untuk refleksi, riset, dan mendengarkan perspektif baru akan memperkaya strategimu.',
    missing:
      'Elemen Air tidak muncul aktif di komposisi natalmu. Kamu cenderung lugas dan konkret, namun perlu melatih jeda berpikir tenang, fleksibilitas komunikasi, serta ruang istirahat mental agar tidak cepat tegang.',
    favorableAdvice:
      'Karena Air termasuk elemen pendukungmu (Yong Shen), kamu sangat diuntungkan lewat riset mendalam, perluasan jejaring komunikasi, mobilitas, dan pengambilan keputusan yang mengandalkan ketenangan strategi.',
    unfavorableAdvice:
      'Karena Air perlu dikendalikan proporsinya di chart-mu, waspadai overthinking, ragu-ragu terlalu lama, atau perubahan arah yang terlalu sering. Kunci fokusmu pada target konkret dengan tenggat jelas.',
    practicalBoost:
      'Waktu refleksi hening/journaling, memperluas bacaan lintas bidang, menjaga kualitas tidur serta hidrasi, dan berdiskusi dengan pemikir strategis.',
  },
};
