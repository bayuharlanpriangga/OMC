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
import { BirthProfile } from '../../types/birth-data';
import { SystemId } from '../../types/systems';
import { SYSTEMS_LIST } from '../../systems/registry';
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
            <section className="relative pb-8 pt-14 sm:pb-14 sm:pt-16 lg:pb-18">
              <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-5">
                {/* 1. Title Banner */}
                <div className="order-1 space-y-2.5 text-center lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end lg:space-y-4 lg:text-left">
                  <p className="text-[11px] font-semibold text-[#5227CC] sm:text-xs">
                    6 Sistem ·{' '}
                    {profiles.length > 0
                      ? `${profiles.length} Profil`
                      : '1 Profil Kelahiran'}
                  </p>

                  <h1 className="font-display text-[clamp(1.65rem,5.5vw,3.25rem)] font-extrabold leading-[1.15] tracking-tight text-[#1A1429] text-balance">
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

                {/* 2. Focal Anchor: Luminous Orias Astrolabe */}
                <div className="order-2 mx-auto flex w-full max-w-[260px] items-center justify-center sm:max-w-[350px] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:max-w-[460px]">
                  <CelestialMachineAnimation />
                </div>

                {/* 3. Action Buttons */}
                <div className="order-3 flex flex-wrap items-center justify-center gap-2.5 pt-1 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:justify-start">
                  <OriasButton
                    variant="primary"
                    size="sm"
                    iconId="spark-prism"
                    onClick={() => onStartCalculation()}
                    className="whitespace-nowrap"
                  >
                    Mulai Hitung
                  </OriasButton>
                  <OriasButton
                    variant="ice"
                    size="sm"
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
            <section className="border-t border-[#D4DBE6]/70 py-8 sm:py-12 lg:py-14">
              <div className="mb-4 sm:mb-6">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-[#1A1429] sm:text-2xl">
                  Pilih Sistem
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {SYSTEMS_LIST.map((system) => (
                  <OriasCard
                    key={system.id}
                    interactive
                    className="group flex flex-col justify-between bg-white/95 p-3.5 sm:p-5"
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#93D2FF]/70 bg-gradient-to-br from-[#EFEAFE] via-[#E5F4FF] to-[#FFF8D4] sm:h-10 sm:w-10">
                          {renderSystemEmblem(system.id)}
                        </div>
                        <span className="text-[11px] font-medium text-[#7A8196]">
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

                      <h3 className="font-display text-base font-bold text-[#1A1429] sm:text-lg">
                        {system.name}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#545A6E] sm:text-sm">
                        {system.tagline}
                      </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-[#E9ECF2]/80 pt-2.5 sm:mt-4 sm:pt-3">
                      <button
                        type="button"
                        onClick={() => onStartCalculation(system.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#5227CC] transition-colors hover:text-[#3B1899]"
                      >
                        <span>Hitung</span>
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

            {/* Quiet Editorial Footer */}
            <footer className="border-t border-[#D4DBE6]/60 pb-24 pt-5 lg:pb-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#545A6E]">
                  © {new Date().getFullYear()} Metaphysica
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateToLibrary()}
                  className="cursor-pointer text-xs font-semibold text-[#545A6E] transition-colors hover:text-[#5227CC]"
                >
                  Library
                </button>
              </div>
            </footer>
          </OriasPageStage>
        </div>
      </div>
    </OriasHomeStage>
  );
};
