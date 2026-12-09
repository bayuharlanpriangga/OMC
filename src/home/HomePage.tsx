import React, { useRef } from 'react';
import {
  OriasAstrologyIcon,
  OriasButton,
  OriasCard,
  OriasHomeStage,
  OriasMagicWandOverlay,
  OriasPageStage,
  OriasStickerWord,
  OriasSvgIcon,
  OriasTzolkinNawalArtwork,
  ORIAS_TZOLKIN_NAWALS,
} from '@bayuharlanpriangga/orias-ui';
import { BirthProfile } from '../types/birth-data';
import { SystemId } from '../types/systems';
import { SYSTEMS_LIST } from '../systems/registry';
import { CelestialMachineAnimation } from './components/CelestialMachineAnimation';

interface HomePageProps {
  profiles: BirthProfile[];
  onStartCalculation: (systemId?: SystemId) => void;
  onNavigateToLibrary: (systemId?: SystemId) => void;
}

const renderSystemEmblem = (systemId: SystemId) => {
  switch (systemId) {
    case 'astrology':
      return <OriasAstrologyIcon id="sun" size={24} active showSpark />;
    case 'human-design':
      return <OriasAstrologyIcon id="uranus" size={24} active showSpark />;
    case 'numerology':
      return <OriasSvgIcon id="grid" size={21} active />;
    case 'bazi':
      return <OriasSvgIcon id="layers" size={21} active />;
    case 'zi-wei-dou-shu':
      return <OriasAstrologyIcon id="jupiter" size={24} active showSpark />;
    case 'tzolkin':
      return (
        <OriasTzolkinNawalArtwork
          nawal={ORIAS_TZOLKIN_NAWALS[19]}
          className="h-8 w-8"
        />
      );
    default:
      return <OriasSvgIcon id="compass" size={21} active />;
  }
};

export const HomePage: React.FC<HomePageProps> = ({
  profiles,
  onStartCalculation,
  onNavigateToLibrary,
}) => {
  const stageContentRef = useRef<HTMLDivElement | null>(null);

  return (
    <OriasHomeStage
      accent="orias"
      surface="page"
      showGrid
      showStars
      showRealmBadge={false}
      showMagicWand={false}
      contentClassName="space-y-0"
    >
      <div className="relative">
        {/* Magic Wand aligned on the exact same top horizon as the top-right header controls */}
        <OriasMagicWandOverlay
          targetRef={stageContentRef}
          dockClassName="-top-3 left-0 flex-row-reverse"
        />

        <div ref={stageContentRef}>
          <OriasPageStage pageKey="home" showPortalSweep>
            {/* ============================================================== */}
            {/* CLEAN EDITORIAL HERO                                           */}
            {/* ============================================================== */}
            <section className="relative pb-12 pt-16 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-16">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6">
                {/* 1. Title Banner */}
                <div className="order-1 space-y-4 text-center lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end lg:space-y-5 lg:text-left">
                  <p className="text-xs font-semibold tracking-wide text-[#5227CC] sm:text-sm">
                    6 Sistem Metafisika ·{' '}
                    {profiles.length > 0
                      ? `${profiles.length} Profil Tersimpan`
                      : '1 Profil Kelahiran'}
                  </p>

                  <h1 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight text-[#1A1429] text-balance">
                    Decode Your{' '}
                    <OriasStickerWord
                      label={['Celestial', 'Archetypal', 'Cosmic']}
                      tone="amethyst"
                      rotateDeg={-1.5}
                      icon="spark"
                    />{' '}
                    Blueprint
                  </h1>
                </div>

                {/* 2. Focal Anchor: Luminous Orias Astrolabe (middle on mobile, right column on desktop) */}
                <div className="order-2 mx-auto flex w-full max-w-[280px] items-center justify-center sm:max-w-[340px] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:max-w-[440px]">
                  <CelestialMachineAnimation />
                </div>

                {/* 3. Action Buttons (below Celestial Ring on mobile, below title on desktop) */}
                <div className="order-3 flex flex-wrap items-center justify-center gap-3 pt-1 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:justify-start">
                  <OriasButton
                    variant="primary"
                    size="md"
                    iconId="spark-prism"
                    onClick={() => onStartCalculation()}
                    className="whitespace-nowrap"
                  >
                    Mulai Hitung
                  </OriasButton>
                  <OriasButton
                    variant="ice"
                    size="md"
                    iconId="layers"
                    onClick={() => onNavigateToLibrary()}
                    className="whitespace-nowrap"
                  >
                    Buka Library
                  </OriasButton>
                </div>
              </div>
            </section>

            {/* ============================================================== */}
            {/* SIX METAPHYSICAL DISCIPLINES                                   */}
            {/* ============================================================== */}
            <section className="border-t border-[#D4DBE6]/70 py-12 lg:py-16">
              <div className="mb-8 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0A549E]">Metaphysical Systems</p>
                  <h2 className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-[#1A1429] sm:text-3xl">
                    Pilih Disiplin untuk Dihitung
                  </h2>
                </div>
                <p className="text-xs font-medium text-[#545A6E]">
                  Klik kartu untuk langsung menghitung chart
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {SYSTEMS_LIST.map((system) => (
                  <OriasCard
                    key={system.id}
                    interactive
                    sparkle
                    className="group flex flex-col justify-between bg-white/90 p-5"
                  >
                    <div>
                      <div className="mb-3.5 flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#93D2FF]/70 bg-gradient-to-br from-[#EFEAFE] via-[#E5F4FF] to-[#FFF8D4]">
                          {renderSystemEmblem(system.id)}
                        </div>
                        <span className="text-[11px] font-semibold text-[#545A6E]">
                          {system.origin} ·{' '}
                          <span
                            className={
                              system.requirements.requiresExactTime
                                ? 'text-[#B58900]'
                                : 'text-[#059669]'
                            }
                          >
                            {system.requirements.requiresExactTime ? 'Butuh Jam' : 'Fleksibel'}
                          </span>
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#1A1429]">
                        {system.name}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#545A6E]">
                        {system.tagline}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E9ECF2]/80 pt-3.5">
                      <button
                        type="button"
                        onClick={() => onStartCalculation(system.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#5227CC] transition-colors hover:text-[#3B1899]"
                      >
                        <span>Hitung Chart</span>
                        <OriasSvgIcon id="arrow-chamfer" size={14} active />
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigateToLibrary(system.id)}
                        className="cursor-pointer text-xs font-semibold text-[#545A6E] transition-colors hover:text-[#1A1429]"
                      >
                        Pelajari
                      </button>
                    </div>
                  </OriasCard>
                ))}
              </div>
            </section>

            {/* Quiet Editorial Footer — transparent so OriasHomeStage spreads seamlessly behind OriasMobileDock */}
            <footer className="border-t border-[#D4DBE6]/60 pb-24 pt-6 lg:pb-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#545A6E]">
                  © {new Date().getFullYear()} Metaphysica
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateToLibrary()}
                  className="cursor-pointer text-xs font-semibold text-[#545A6E] transition-colors hover:text-[#5227CC]"
                >
                  Educational Library
                </button>
              </div>
            </footer>
          </OriasPageStage>
        </div>
      </div>
    </OriasHomeStage>
  );
};
