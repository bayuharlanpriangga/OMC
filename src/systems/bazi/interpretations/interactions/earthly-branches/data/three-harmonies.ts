import { WuXingElement } from '../../../../types';
import { InteractionReading } from '../../types';

export const THREE_HARMONY_READINGS: Partial<Record<WuXingElement, InteractionReading>> = {
  Water: {
    summary:
      'Formasi Harmoni Tiga Air (Shen–Zi–Chen · 申子辰三合). Tiga cabang bersatu mengalirkan arus besar kecerdasan, mobilitas, dan jaringan luas.',
    portrait:
      'Koalisi Shen, Zi, dan Chen membentuk bingkai elemen Air yang sangat kuat. Pikiranmu bekerja sangat cepat, wawasanmu luas, dan kamu punya keluwesan strategis tinggi dalam menjembatani ide, pasar, maupun berbagai kalangan.',
    strength: 'Kecerdasan strategis luar biasa, jejaring luas, kelincahan adaptasi, dan daya komunikasi yang mengalir jauh.',
    caution: 'Arus Air yang terlalu besar bisa memicu fokus bercabang atau perubahan arah terlalu cepat tanpa jangkar.',
    advice: 'Tetapkan satu tujuan besar yang jelas agar arus deras formasi ini mendorong pencapaian berskala besar.',
  },
  Wood: {
    summary:
      'Formasi Harmoni Tiga Kayu (Hai–Mao–Wei · 亥卯未三合). Tiga cabang bersinergi menumbuhkan kreativitas, visi panjang, dan kepedulian sosial yang kuat.',
    portrait:
      'Koalisi Hai, Mao, dan Wei membentuk arus pertumbuhan Kayu yang subur. Kamu terus terdorong belajar, berkembang, membangun karya yang memberi manfaat, serta punya pesona ramah yang mudah menarik kolaborator.',
    strength: 'Daya tumbuh berkelanjutan, empati hangat, kreativitas organik, dan kemampuan merawat relasi jangka panjang.',
    caution: 'Hati-hati agar idealisme tinggi tidak membuatmu menampung terlalu banyak tanggung jawab sekaligus.',
    advice: 'Fokuskan pertumbuhanmu pada 1–2 bidang utama lalu salurkan lewat aksi terukur (Api/Tanah).',
  },
  Fire: {
    summary:
      'Formasi Harmoni Tiga Api (Yin–Wu–Xu · 寅午戌三合). Tiga cabang bersatu menyalakan karisma, keberanian tampil, dan semangat eksekusi tinggi.',
    portrait:
      'Koalisi Yin, Wu, dan Xu membentuk arus Api yang terang dan menginspirasi. Kehadiranmu mudah memicu antusiasme orang banyak, penuh inisiatif, dan kuat dalam peran kepemimpinan, komunikasi publik, maupun inovasi.',
    strength: 'Karisma tinggi, kecepatan aksi, optimisme menular, dan keberanian memimpin dari depan.',
    caution: 'Energi Api besar rawan memicu ketidaksabaran, reaksi terlalu panas, atau kelelahan bila kurang jeda.',
    advice: 'Jadwalkan waktu pendinginan dan evaluasi tenang agar semangat besarmu selalu mendarat tepat sasaran.',
  },
  Metal: {
    summary:
      'Formasi Harmoni Tiga Logam (Si–You–Chou · 巳酉丑三合). Tiga cabang menyatu membentuk ketajaman analisis, disiplin baja, dan standar eksekusi tinggi.',
    portrait:
      'Koalisi Si, You, dan Chou menciptakan bingkai Logam yang solid. Kamu objektif, menghargai kualitas dan keadilan, serta sangat andal merapikan kekacauan menjadi sistem yang presisi.',
    strength: 'Ketegasan keputusan, kredibilitas tinggi, efisiensi kerja, dan keberanian memegang prinsip.',
    caution: 'Kadar Logam tinggi dapat membuat sikap terasa terlalu kaku atau terlalu keras mengkritik diri sendiri.',
    advice: 'Sisipkan kehangatan empati dan ruang fleksibilitas agar ketajamanmu mengundang hormat sekaligus kedekatan.',
  },
};
