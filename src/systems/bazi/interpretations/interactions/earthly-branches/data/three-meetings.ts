import { WuXingElement } from '../../../../types';
import { InteractionReading } from '../../types';

export const THREE_MEETING_READINGS: Partial<Record<WuXingElement, InteractionReading>> = {
  Water: {
    summary:
      'Pertemuan Musim Dingin (Hai–Zi–Chou · 亥子丑三会). Konsentrasi penuh energi Air yang melahirkan kedalaman batin, intuisi tajam, dan ketenangan strategis.',
    portrait:
      'Tiga cabang musim dingin berkumpul memperkuat fondasi Air secara menyeluruh. Kamu memiliki stamina mental dalam menghadapi ketidakpastian dan daya baca pola yang jauh melampaui permukaan.',
    strength: 'Kedalaman riset, ketenangan strategi, intuisi jernih, dan fleksibilitas luar biasa.',
    caution: 'Waspadai terlalu lama berada di dalam pikiran sendiri atau suasana batin yang terlalu dingin/tertutup.',
    advice: 'Hadirkan kehangatan aksi nyata dan lingkungan suportif agar kedalaman pikirmu berbuah karya konkret.',
  },
  Wood: {
    summary:
      'Pertemuan Musim Semi (Yin–Mao–Chen · 寅卯辰三会). Konsentrasi penuh energi Kayu yang membawa vitalitas perintis, idealisme tinggi, dan daya ekspansi besar.',
    portrait:
      'Tiga cabang musim semi berkumpul memberi dorongan pembaruan yang sangat kuat. Kamu sulit betah di lingkungan stagnan dan paling hidup ketika membangun sesuatu yang terus bertumbuh.',
    strength: 'Semangat merintis, keteguhan visi, kecerdasan berkembang, dan daya tarik kolaboratif.',
    caution: 'Jaga kelenturan saat menghadapi batas realitas agar keteguhanmu tidak berubah menjadi keras kepala.',
    advice: 'Salurkan dorongan ekspansimu ke target berkala yang jelas ukurannya.',
  },
  Fire: {
    summary:
      'Pertemuan Musim Panas (Si–Wu–Wei · 巳午未三会). Konsentrasi penuh energi Api yang menghadirkan vitalitas meluap, ekspresi kuat, dan daya tarik besar.',
    portrait:
      'Tiga cabang musim panas menyatu memberi kehangatan, ambisi, dan kecepatan merespons peluang. Kamu sulit diabaikan di lingkunganmu dan selalu ingin memberi dampak nyata.',
    strength: 'Daya dorong luar biasa, visibilitas publik kuat, dan kreativitas penuh semangat.',
    caution: 'Perlu pengelolaan emosi dan hidrasi/istirahat cukup agar tidak mudah burnout.',
    advice: 'Jaga keseimbangan antara tancap gas dan refleksi tenang supaya sinarmu bertahan jangka panjang.',
  },
  Metal: {
    summary:
      'Pertemuan Musim Gugur (Shen–You–Xu · 申酉戌三会). Konsentrasi penuh energi Logam yang menegaskan disiplin, loyalitas, dan ketajaman batas.',
    portrait:
      'Tiga cabang musim gugur berkumpul melahirkan karakter yang sangat fokus, berprinsip, dan tidak suka membuang waktu pada hal tidak esensial.',
    strength: 'Otoritas profesional, kejelasan prioritas, ketangguhan mental, dan kesetiaan pada komitmen.',
    caution: 'Hindari pendekatan hitam-putih yang terlalu keras dalam urusan relasi personal.',
    advice: 'Gunakan ketajamanmu untuk membangun karya bermutu tinggi sambil menjaga tutur kata tetap hangat.',
  },
};
