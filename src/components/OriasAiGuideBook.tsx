import React, { useMemo, useState } from 'react';
import {
  OriasAiProviderLogo,
  OriasGuideBookModal,
  OriasTabs,
  type OriasAiProviderId,
  type OriasGuideBookPage,
} from '@bayuharlanpriangga/orias-ui';

interface OriasAiGuideBookProps {
  open: boolean;
  onClose: () => void;
}

interface ProviderGuideInfo {
  id: OriasAiProviderId;
  label: string;
  portalLabel: string;
  portalUrl: string;
  keyPrefix: string;
  modelExamples: string[];
  billingNote: string;
  steps: string[];
}

const PROVIDER_GUIDES: readonly ProviderGuideInfo[] = [
  {
    id: 'gemini',
    label: 'Gemini',
    portalLabel: 'Google AI Studio',
    portalUrl: 'https://aistudio.google.com/apikey',
    keyPrefix: 'AIza...',
    modelExamples: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    billingNote: 'Tersedia kuota gratis langsung dari Google AI Studio.',
    steps: [
      'Masuk ke Google AI Studio menggunakan akun Google Anda.',
      'Buka menu Get API Key lalu klik Create API Key.',
      'Salin kunci yang diawali AIza... untuk ditempel ke Orias AI.',
    ],
  },
  {
    id: 'groq',
    label: 'Groq',
    portalLabel: 'Groq Console',
    portalUrl: 'https://console.groq.com/keys',
    keyPrefix: 'gsk_...',
    modelExamples: ['llama-3.3-70b-versatile', 'openai/gpt-oss-120b'],
    billingNote: 'Sangat cepat dengan kuota gratis harian. Beberapa model memakai prefix vendor seperti openai/.',
    steps: [
      'Daftar atau masuk di Groq Console (console.groq.com).',
      'Buka menu API Keys lalu klik Create API Key dan beri nama bebas.',
      'Salin kunci berawalan gsk_... (hanya tampil sekali saat dibuat).',
    ],
  },
  {
    id: 'openai',
    label: 'OpenAI',
    portalLabel: 'OpenAI Platform',
    portalUrl: 'https://platform.openai.com/api-keys',
    keyPrefix: 'sk-...',
    modelExamples: ['gpt-4.1-mini', 'gpt-4.1'],
    billingNote: 'Memerlukan saldo kredit API aktif di menu Billing OpenAI.',
    steps: [
      'Masuk ke platform.openai.com lalu buka halaman API Keys.',
      'Klik Create new secret key, pilih proyek, lalu simpan.',
      'Salin kunci berawalan sk-... dan pastikan saldo Billing tersedia.',
    ],
  },
  {
    id: 'anthropic',
    label: 'Anthropic',
    portalLabel: 'Anthropic Console',
    portalUrl: 'https://console.anthropic.com/settings/keys',
    keyPrefix: 'sk-ant-...',
    modelExamples: ['claude-sonnet-4-5', 'claude-3-5-haiku-latest'],
    billingNote: 'Memerlukan kredit API aktif di Anthropic Console.',
    steps: [
      'Masuk ke console.anthropic.com lalu buka Settings → API Keys.',
      'Klik Create Key, beri nama kunci, lalu konfirmasi.',
      'Salin kunci berawalan sk-ant-... sebelum menutup jendela.',
    ],
  },
  {
    id: 'deepseek',
    label: 'DeepSeek',
    portalLabel: 'DeepSeek Platform',
    portalUrl: 'https://platform.deepseek.com/api_keys',
    keyPrefix: 'sk-...',
    modelExamples: ['deepseek-chat', 'deepseek-reasoner'],
    billingNote: 'Memerlukan top-up saldo API pada dashboard DeepSeek.',
    steps: [
      'Masuk ke platform.deepseek.com lalu pilih menu API Keys.',
      'Klik Create new API key dan beri label pengingat.',
      'Salin kunci berawalan sk-... lalu masukkan ke brankas Orias AI.',
    ],
  },
  {
    id: 'openrouter',
    label: 'OpenRouter',
    portalLabel: 'OpenRouter Keys',
    portalUrl: 'https://openrouter.ai/keys',
    keyPrefix: 'sk-or-v1-...',
    modelExamples: ['openai/gpt-4.1-mini', 'google/gemini-2.5-flash'],
    billingNote: 'Satu kunci untuk banyak model. Format model wajib memakai vendor/nama-model.',
    steps: [
      'Masuk ke openrouter.ai lalu buka halaman Keys.',
      'Klik Create Key, atur batas kredit bila perlu, lalu konfirmasi.',
      'Salin kunci berawalan sk-or-v1-... untuk dipakai lintas model.',
    ],
  },
];

const CreateKeyChapterContent: React.FC = () => {
  const [selectedProviderId, setSelectedProviderId] = useState<OriasAiProviderId>('gemini');

  const providerTabs = useMemo(
    () => PROVIDER_GUIDES.map((p) => ({ id: p.id, label: p.label })),
    []
  );

  const activeProvider =
    PROVIDER_GUIDES.find((p) => p.id === selectedProviderId) ?? PROVIDER_GUIDES[0];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <OriasTabs
          tabs={providerTabs}
          value={selectedProviderId}
          onChange={(id) => setSelectedProviderId(id as OriasAiProviderId)}
          size="sm"
          wrap={false}
          className="w-max"
          ariaLabel="Pilih provider API key"
        />
      </div>

      <div className="rounded-2xl border border-[#DCE4F2] bg-white/90 p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECEFF6] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2E8F5] bg-[#F8FAFF]">
              <OriasAiProviderLogo providerId={activeProvider.id} size={18} />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#1A1429]">
                {activeProvider.portalLabel}
              </p>
              <p className="font-mono text-[11px] text-[#545A6E]">
                Prefix kunci: <span className="font-semibold text-[#5227CC]">{activeProvider.keyPrefix}</span>
              </p>
            </div>
          </div>

          <a
            href={activeProvider.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#5227CC] underline-offset-4 hover:underline"
          >
            Buka Portal Resmi ↗
          </a>
        </div>

        <ol className="space-y-2 text-[13px] leading-relaxed text-[#334155]">
          {activeProvider.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFEAFE] font-mono text-[11px] font-bold text-[#5227CC]">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="rounded-xl bg-[#F6F8FC] px-3.5 py-2.5 text-xs space-y-1.5">
          <p className="text-[#545A6E]">
            <span className="font-semibold text-[#1A1429]">Contoh ID model:</span>{' '}
            <span className="font-mono text-[#0A549E]">
              {activeProvider.modelExamples.join(' · ')}
            </span>
          </p>
          <p className="text-[#545A6E]">{activeProvider.billingNote}</p>
        </div>
      </div>
    </div>
  );
};

const InstallKeyChapterContent: React.FC = () => {
  const steps = [
    {
      title: 'Buka Brankas Provider',
      detail:
        'Klik ikon kunci di pojok kanan atas panel Orias AI, lalu tekan tombol "+" untuk menambah API key baru.',
    },
    {
      title: 'Tempel API Key Pribadi',
      detail:
        'Tempel kunci dari provider pilihan Anda. Orias AI otomatis mendeteksi provider berdasarkan format kuncinya.',
    },
    {
      title: 'Tambahkan & Verifikasi Model',
      detail:
        'Klik provider di daftar, tekan ikon Pengaturan Model (gerigi), masukkan ID model resmi lalu klik ikon petir untuk memastikan model aktif.',
    },
    {
      title: 'Pilih Kunci Aktif',
      detail:
        'Pilih model yang sudah terverifikasi pada kartu kunci Anda. Indikator titik hijau menandakan Orias AI siap dipakai.',
    },
  ];

  return (
    <ol className="space-y-2.5">
      {steps.map((item, idx) => (
        <li
          key={item.title}
          className="flex items-start gap-3 rounded-2xl border border-[#E2E8F5] bg-white/90 px-3.5 py-3"
        >
          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5227CC] to-[#49A6F2] font-mono text-xs font-bold text-white">
            {idx + 1}
          </span>
          <div className="min-w-0">
            <p className="font-display text-[13.5px] font-bold text-[#1A1429]">{item.title}</p>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#545A6E]">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
};

const UseAiChapterContent: React.FC = () => {
  const [usageTab, setUsageTab] = useState<'generate' | 'read'>('generate');

  const usageTabs = useMemo(
    () => [
      { id: 'generate', label: 'Generate Chart Otomatis' },
      { id: 'read', label: 'Baca Chart & Navigasi' },
    ],
    []
  );

  return (
    <div className="space-y-4">
      <OriasTabs
        tabs={usageTabs}
        value={usageTab}
        onChange={(id) => setUsageTab(id as 'generate' | 'read')}
        size="sm"
        fullWidth
        ariaLabel="Pilih panduan pemakaian Orias AI"
      />

      {usageTab === 'generate' ? (
        <div className="space-y-3 rounded-2xl border border-[#DCE4F2] bg-white/90 p-4">
          <p className="text-[13px] leading-relaxed text-[#334155]">
            Anda tidak perlu mengisi wizard manual. Cukup minta Orias AI membuatkan chart dari salah satu 6 sistem (Astrology, Human Design, Numerology, BaZi, Zi Wei Dou Shu, atau Tzolkin).
          </p>

          <ol className="space-y-2 text-[12.5px] leading-relaxed text-[#334155]">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFEAFE] font-mono text-[11px] font-bold text-[#5227CC]">
                1
              </span>
              <span>
                Katakan chart apa yang ingin dibuat. Jika belum ada profil lahir, Orias AI akan menanyakan <strong>nama, tanggal lahir, jam lahir</strong> (atau beri tahu jika tidak tahu), dan <strong>kota lahir</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFEAFE] font-mono text-[11px] font-bold text-[#5227CC]">
                2
              </span>
              <span>
                Begitu data lengkap, Orias AI otomatis menyimpan profil lahir, menghitung chart, dan langsung membawa Anda masuk ke halaman hasil chart.
              </span>
            </li>
          </ol>

          <div className="rounded-xl bg-[#F6F8FC] px-3.5 py-2.5 text-xs text-[#545A6E] space-y-1">
            <p className="font-semibold text-[#1A1429]">Contoh perintah:</p>
            <p className="italic">“Buatkan chart Human Design untuk Bayu, lahir 14 Mei 1998 jam 09:30 di Bandung.”</p>
            <p className="italic">“Hitungkan BaZi dari profil saya yang sudah tersimpan.”</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-2xl border border-[#DCE4F2] bg-white/90 p-4">
          <div className="space-y-2.5 text-[12.5px] leading-relaxed text-[#334155]">
            <div>
              <p className="font-display text-[13px] font-bold text-[#1A1429]">
                Paham Konteks Chart di Layar
              </p>
              <p className="mt-0.5 text-[#545A6E]">
                Saat Anda sedang melihat hasil chart, cukup klik tombol <strong>Tanya AI</strong> di atas chart atau ketik <em>“apa artinya?”</em>—Orias AI langsung membaca seluruh planet, center, pilar, istana, angka, atau kin yang sedang tampil.
              </p>
            </div>

            <div className="border-t border-[#ECEFF6] pt-2.5">
              <p className="font-display text-[13px] font-bold text-[#1A1429]">
                Perbarui Profil &amp; Pindah Halaman
              </p>
              <p className="mt-0.5 text-[#545A6E]">
                Anda juga bisa menyuruh Orias AI memperbarui jam lahir profil, membuka halaman Library sistem tertentu, atau membuka pengelola profil lahir secara langsung.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#F6F8FC] px-3.5 py-2.5 text-xs text-[#545A6E] space-y-1">
            <p className="font-semibold text-[#1A1429]">Contoh perintah:</p>
            <p className="italic">“Apa arti Sun, Moon, dan Ascendant di chart saya saat ini?”</p>
            <p className="italic">“Buka library Human Design.”</p>
          </div>
        </div>
      )}
    </div>
  );
};

export const OriasAiGuideBook: React.FC<OriasAiGuideBookProps> = ({ open, onClose }) => {
  const pages = useMemo<readonly OriasGuideBookPage[]>(
    () => [
      {
        id: 'create-key',
        chapter: 'Buat API Key',
        title: 'Cara Membuat API Key',
        subtitle: 'Pilih provider di bawah ini untuk melihat langkah pembuatan kunci resmi.',
        iconId: 'lock',
        badge: '6 Provider',
        tip: 'API key disimpan 100% lokal di browser (localStorage) dan tidak pernah dikirim ke server pihak ketiga selain provider pilihan Anda.',
        content: <CreateKeyChapterContent />,
      },
      {
        id: 'install-key',
        chapter: 'Pasang API Key',
        title: 'Memasang Kunci & Model',
        subtitle: 'Hubungkan API key ke brankas BYOK Orias AI dalam 4 langkah singkat.',
        iconId: 'sliders',
        badge: 'BYOK Vault',
        tip: 'Anda dapat menyimpan lebih dari satu API key dan berpindah provider kapan saja melalui ikon kunci di kanan atas.',
        content: <InstallKeyChapterContent />,
      },
      {
        id: 'use-ai',
        chapter: 'Pakai Orias AI',
        title: 'Memakai Orias AI di Web',
        subtitle: 'Generate chart otomatis, pahami arti chart aktif, dan kendalikan navigasi lewat chat.',
        iconId: 'spark-prism',
        badge: 'Otomatis',
        tip: 'Human Design, Zi Wei Dou Shu, serta Solar/Lunar Return & Progressed memerlukan jam lahir tepat—Orias AI akan memintanya jika belum terisi.',
        content: <UseAiChapterContent />,
      },
    ],
    []
  );

  return (
    <OriasGuideBookModal
      open={open}
      onClose={onClose}
      bookTitle="Buku Panduan Orias AI"
      bookSubtitle="Panduan BYOK & Asisten Otomatis Metaphysica"
      pages={pages}
      finishLabel="Mengerti"
      onFinish={onClose}
      testId="orias-ai-guidebook"
    />
  );
};
