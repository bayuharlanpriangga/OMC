import React, { useState, useEffect } from 'react';
import {
  OriasModal,
  OriasCard,
  OriasButton,
  OriasBanner,
  OriasDropDown,
  OriasInput,
  OriasDatePicker,
  OriasEmptyState,
  OriasAstrologyIcon,
  OriasSvgIcon,
  OriasTooltip,
  OriasTzolkinNawalArtwork,
  ORIAS_TZOLKIN_NAWALS,
} from '@bayuharlanpriangga/orias-ui';
import { BirthProfile, CreateBirthProfileDto } from '../../types/birth-data';
import { AstrologyChartTypeId, GenerationConfig, SystemId, SystemValidationResult } from '../../types/systems';
import { METAPHYSICAL_SYSTEMS, SYSTEMS_LIST } from '../../systems/registry';
import { ASTROLOGY_CHART_TYPES } from '../../systems/astrology/registry';
import { GenerationOrchestrator } from '../../services/generation-orchestrator';
import { CreateBirthProfileModal } from '../BirthData/CreateBirthProfileModal';
import { SwipeCarousel } from '../SwipeCarousel';

interface GenerateChartModalProps {
  open: boolean;
  onClose: () => void;
  profiles: BirthProfile[];
  initialSystemId?: SystemId;
  initialAstrologyChartTypeId?: AstrologyChartTypeId;
  initialStep?: number;
  initialSettings?: Record<string, any>;
  onSaveProfile: (dto: CreateBirthProfileDto, editingId?: string) => void;
  onOpenBirthDataManager: () => void;
  onExecuteGeneration: (config: GenerationConfig, profiles: BirthProfile[]) => void;
}

const renderWizardSystemIcon = (systemId: SystemId, active: boolean) => {
  switch (systemId) {
    case 'astrology':
      return <OriasAstrologyIcon id="sun" size={22} active={active} showSpark={active} />;
    case 'human-design':
      return <OriasAstrologyIcon id="uranus" size={22} active={active} showSpark={active} />;
    case 'numerology':
      return <OriasSvgIcon id="grid" size={20} active={active} />;
    case 'bazi':
      return <OriasSvgIcon id="layers" size={20} active={active} />;
    case 'zi-wei-dou-shu':
      return <OriasAstrologyIcon id="jupiter" size={22} active={active} showSpark={active} />;
    case 'tzolkin':
      return <OriasTzolkinNawalArtwork nawal={ORIAS_TZOLKIN_NAWALS[19]} className="h-7 w-7" />;
    default:
      return <OriasSvgIcon id="compass" size={20} active={active} />;
  }
};

const HOUSE_SYSTEM_OPTIONS = [
  { value: 'placidus', label: 'Placidus (Standar Barat)' },
  { value: 'whole-sign', label: 'Whole Sign (Hellenistik)' },
  { value: 'koch', label: 'Koch' },
  { value: 'equal', label: 'Equal House' },
];

const ZODIAC_OPTIONS = [
  { value: 'tropical', label: 'Tropis (Musiman / Western)' },
  { value: 'sidereal', label: 'Sideris (Konstelasi / Veda)' },
];

const NODE_TYPE_OPTIONS = [
  { value: 'true', label: 'True Node (Standar Astro.com)' },
  { value: 'mean', label: 'Mean Node (Rata-rata)' },
];

const LUNAR_CYCLE_OPTIONS = [
  { value: 'current', label: 'Siklus Bulan Saat Ini (Aktif)' },
  { value: 'next', label: 'Siklus Bulan Berikutnya' },
];

const RELOCATION_OPTIONS = [
  { value: 'natal', label: 'Tempat Lahir (Natal)' },
  { value: 'current', label: 'Lokasi Relokasi (Koordinat Kustom)' },
];

const NUMEROLOGY_OPTIONS = [
  { value: 'pythagorean', label: 'Pythagorean (Standar Barat 1-9)' },
  { value: 'chaldean', label: 'Chaldean (Tradisi Mistis Kuno 1-8)' },
];

const ZIWEI_GENDER_OPTIONS = [
  { value: 'male', label: 'Pria (男命)' },
  { value: 'female', label: 'Wanita (女命)' },
];

const ZIWEI_SOLAR_TIME_OPTIONS = [
  { value: 'true', label: 'Aktif — True Solar Time (Direkomendasikan)' },
  { value: 'false', label: 'Nonaktif — Jam Lokal Standar' },
];

export const GenerateChartModal: React.FC<GenerateChartModalProps> = ({
  open,
  onClose,
  profiles,
  initialSystemId,
  initialAstrologyChartTypeId,
  initialStep = 0,
  initialSettings,
  onSaveProfile,
  onOpenBirthDataManager,
  onExecuteGeneration,
}) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const [currentStep, setCurrentStep] = useState(initialStep);
  const [selectedProfileIds, setSelectedProfileIds] = useState<string[]>([]);
  const [selectedSystemId, setSelectedSystemId] = useState<SystemId>(initialSystemId || 'astrology');
  const [selectedAstrologyChartType, setSelectedAstrologyChartType] = useState<AstrologyChartTypeId>(
    initialAstrologyChartTypeId || 'natal'
  );
  const [systemSettings, setSystemSettings] = useState<Record<string, any>>(
    initialSettings || {
      houseSystem: 'placidus',
      zodiac: 'tropical',
      nodeType: 'true',
      returnYear: new Date().getFullYear(),
      relocationCity: 'natal',
      cycleMonth: 'current',
    }
  );

  const [validationResult, setValidationResult] = useState<SystemValidationResult>({ isValid: true });
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [profileToEdit, setProfileToEdit] = useState<BirthProfile | null>(null);

  useEffect(() => {
    if (profiles.length > 0 && selectedProfileIds.length === 0) {
      setSelectedProfileIds([profiles[0].id]);
    }
  }, [profiles]);

  useEffect(() => {
    if (initialSystemId) setSelectedSystemId(initialSystemId);
  }, [initialSystemId]);

  useEffect(() => {
    if (initialAstrologyChartTypeId) setSelectedAstrologyChartType(initialAstrologyChartTypeId);
  }, [initialAstrologyChartTypeId]);

  useEffect(() => {
    if (open) {
      setCurrentStep(initialStep);
      if (initialSettings) {
        setSystemSettings(initialSettings);
      }
    }
  }, [open, initialStep, initialSettings]);

  const selectedProfiles = profiles.filter((p) => selectedProfileIds.includes(p.id));
  const primaryProfile = selectedProfiles[0];

  const toggleSelectProfile = (id: string) => {
    setSelectedProfileIds([id]);
  };

  useEffect(() => {
    if (!primaryProfile) {
      setValidationResult({ isValid: false, message: 'Harap pilih profil lahir terlebih dahulu.' });
      return;
    }

    const config: GenerationConfig = {
      systemId: selectedSystemId,
      astrologyChartTypeId: selectedSystemId === 'astrology' ? selectedAstrologyChartType : undefined,
      selectedProfileIds,
      settings: systemSettings,
    };

    const val = GenerationOrchestrator.validate(config, selectedProfiles);
    setValidationResult(val);
  }, [selectedSystemId, selectedAstrologyChartType, selectedProfileIds, profiles, systemSettings]);

  const handleNextStep = () => {
    if (currentStep === 0) {
      if (selectedProfiles.length === 0) return;
      setCurrentStep(1);
    } else if (currentStep === 1) {
      if (selectedSystemId === 'astrology') {
        setCurrentStep(2);
      } else {
        setCurrentStep(3);
      }
    } else if (currentStep === 2) {
      setCurrentStep(3);
    }
  };

  const handleBackStep = () => {
    if (currentStep === 3) {
      setCurrentStep(selectedSystemId === 'astrology' ? 2 : 1);
    } else if (currentStep === 2) {
      setCurrentStep(1);
    } else if (currentStep === 1) {
      setCurrentStep(0);
    }
  };

  const handleExecuteGeneration = () => {
    if (!validationResult.isValid) return;

    const config: GenerationConfig = {
      systemId: selectedSystemId,
      astrologyChartTypeId: selectedSystemId === 'astrology' ? selectedAstrologyChartType : undefined,
      selectedProfileIds,
      settings: systemSettings,
    };

    onClose();
    onExecuteGeneration(config, selectedProfiles);
  };

  const handleEditPrimaryProfile = () => {
    if (primaryProfile) {
      setProfileToEdit(primaryProfile);
      setEditProfileModalOpen(true);
    }
  };

  const activeStepperIndex =
    selectedSystemId === 'astrology' ? currentStep : currentStep === 3 ? 2 : currentStep;

  const profileStepLabel =
    activeStepperIndex > 0 && primaryProfile ? primaryProfile.name : 'Pilih Profil';
  const systemStepLabel =
    activeStepperIndex > 1 ? METAPHYSICAL_SYSTEMS[selectedSystemId].name : 'Pilih Sistem';
  const chartTypeStepLabel =
    activeStepperIndex > 2
      ? ASTROLOGY_CHART_TYPES[selectedAstrologyChartType].name
      : 'Tipe Chart';

  const stepLabels =
    selectedSystemId === 'astrology'
      ? [profileStepLabel, systemStepLabel, chartTypeStepLabel, 'Konfigurasi']
      : [profileStepLabel, systemStepLabel, 'Konfigurasi'];

  const renderSystemCard = (sys: (typeof SYSTEMS_LIST)[number]) => {
    const isSelected = selectedSystemId === sys.id;
    return (
      <OriasCard
        key={sys.id}
        as="button"
        interactive
        selected={isSelected}
        sparkle={isSelected}
        onClick={() => setSelectedSystemId(sys.id)}
        className="flex h-full w-full items-center gap-3.5 p-4 text-left"
      >
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-colors ${
            isSelected
              ? 'bg-[#EFEAFE] text-[#5227CC]'
              : 'bg-[#F4F5F8] text-[#545A6E]'
          }`}
        >
          {renderWizardSystemIcon(sys.id, isSelected)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-bold text-[#1A1429]">{sys.name}</p>
        </div>
        {isSelected && <OriasSvgIcon id="check-bezel" size={18} active className="shrink-0" />}
      </OriasCard>
    );
  };

  const renderChartTypeCard = (ct: (typeof ASTROLOGY_CHART_TYPES)[keyof typeof ASTROLOGY_CHART_TYPES]) => {
    const isSelected = selectedAstrologyChartType === ct.id;
    return (
      <OriasTooltip
        key={ct.id}
        fullWidth
        title={ct.name}
        content={ct.description}
        placement="top"
        tone="prism"
        maxWidthClass="max-w-[280px]"
      >
        <OriasCard
          as="button"
          type="button"
          interactive
          selected={isSelected}
          sparkle={isSelected}
          onClick={() => setSelectedAstrologyChartType(ct.id)}
          className="flex h-full w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
        >
          <p className="truncate font-display text-sm font-bold text-[#1A1429]">{ct.name}</p>
          {isSelected && <OriasSvgIcon id="check-bezel" size={18} active className="shrink-0" />}
        </OriasCard>
      </OriasTooltip>
    );
  };

  return (
    <>
      <OriasModal
        open={open}
        onClose={onClose}
        title="Generate Chart"
        subtitle="Pilih profil kelahiran, sistem metafisika, dan parameter perhitungan"
        size="lg"
        footer={
          <div className="flex items-center justify-between gap-3">
            <OriasButton variant="outline" size="sm" onClick={onClose}>
              Batal
            </OriasButton>
            <div className="flex items-center gap-2.5">
              {currentStep > 0 && (
                <OriasButton
                  variant="outline"
                  size="sm"
                  iconId="chevron-left"
                  onClick={handleBackStep}
                >
                  {!isMobile && 'Kembali'}
                </OriasButton>
              )}
              {currentStep < 3 ? (
                <OriasButton
                  variant="primary"
                  size="sm"
                  iconId="arrow-chamfer"
                  disabled={selectedProfileIds.length === 0}
                  onClick={handleNextStep}
                >
                  Lanjutkan
                </OriasButton>
              ) : (
                <OriasButton
                  variant="primary"
                  size="sm"
                  iconId="spark-prism"
                  disabled={!validationResult.isValid}
                  onClick={handleExecuteGeneration}
                >
                  {isMobile ? 'Generate' : 'Generate Chart'}
                </OriasButton>
              )}
            </div>
          </div>
        }
      >
        <div className="space-y-6">
          {/* Orias Crystal Stepper */}
          <ol
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${stepLabels.length}, minmax(0, 1fr))` }}
          >
            {stepLabels.map((label, idx) => {
              const isCompleted = activeStepperIndex > idx;
              const isActive = activeStepperIndex === idx;
              return (
                <li key={idx} className="flex min-w-0 flex-col items-center text-center">
                  <div className="flex w-full items-center">
                    <div
                      className={`h-[2px] flex-1 ${
                        idx === 0
                          ? 'bg-transparent'
                          : isCompleted || isActive
                            ? 'bg-[#5227CC]'
                            : 'bg-[#D4DBE6]'
                      }`}
                    />
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-all ${
                        isCompleted
                          ? 'bg-emerald-500 text-white'
                          : isActive
                            ? 'bg-gradient-to-br from-[#5227CC] to-[#49A6F2] text-white shadow-[0_4px_14px_rgba(82,39,204,0.3)]'
                            : 'border border-[#D4DBE6] bg-[#F4F5F8] text-[#545A6E]'
                      }`}
                    >
                      {isCompleted ? <OriasSvgIcon id="check-bezel" size={14} className="text-white" /> : idx + 1}
                    </div>
                    <div
                      className={`h-[2px] flex-1 ${
                        idx === stepLabels.length - 1
                          ? 'bg-transparent'
                          : isCompleted
                            ? 'bg-[#5227CC]'
                            : 'bg-[#D4DBE6]'
                      }`}
                    />
                  </div>
                  <span
                    title={label}
                    className={`mt-1.5 max-w-full truncate px-1 text-[11px] font-semibold leading-tight ${
                      isActive
                        ? 'text-[#5227CC]'
                        : isCompleted
                          ? 'text-emerald-700'
                          : 'text-[#545A6E]'
                    }`}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* STEP 0: SELECT PROFILE */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#1A1429]">
                  1. Pilih Profil Kelahiran
                </h3>
                <OriasButton
                  variant="outline"
                  size="sm"
                  iconId="users"
                  onClick={onOpenBirthDataManager}
                >
                  Kelola Profil
                </OriasButton>
              </div>

              {profiles.length === 0 ? (
                <OriasEmptyState
                  illustration="empty"
                  title="Belum Ada Data Profil"
                  description="Buat profil kelahiran terlebih dahulu untuk melanjutkan kalkulasi chart."
                  actionLabel="Buat Profil Lahir Baru"
                  onAction={() => {
                    setProfileToEdit(null);
                    setEditProfileModalOpen(true);
                  }}
                />
              ) : (
                <SwipeCarousel
                  itemsCount={profiles.length}
                  itemsPerView={{ xs: 1, md: 2 }}
                  renderItem={(index) => {
                    const p = profiles[index];
                    const isSelected = selectedProfileIds.includes(p.id);
                    return (
                      <OriasCard
                        key={p.id}
                        as="button"
                        interactive
                        selected={isSelected}
                        sparkle={isSelected}
                        onClick={() => toggleSelectProfile(p.id)}
                        className="h-full w-full p-4 text-left"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                                isSelected
                                  ? 'border-[#5227CC] bg-[#5227CC] text-white'
                                  : 'border-[#D4DBE6] bg-white'
                              }`}
                            >
                              {isSelected && <span className="h-2 w-2 rounded-full bg-[#FFD426]" />}
                            </span>
                            <span className="font-display text-base font-bold text-[#1A1429]">
                              {p.name}
                            </span>
                          </div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5227CC]">
                            {p.relationship}
                          </span>
                        </div>

                        <div className="mt-3 space-y-1.5 pl-7 text-xs text-[#545A6E]">
                          <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                            <OriasSvgIcon id="calendar" size={13} active />
                            <span className="font-medium text-[#1A1429]">{p.birthDate}</span>
                            <span>·</span>
                            <OriasSvgIcon id="clock" size={13} />
                            {p.isTimeUnknown || !p.birthTime ? (
                              <span className="font-medium italic text-[#B45309]">
                                Waktu Tidak Diketahui
                              </span>
                            ) : (
                              <span className="font-mono font-semibold text-[#1A1429]">
                                {p.birthTime}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <OriasSvgIcon id="compass" size={13} active className="shrink-0" />
                            <span className="truncate">
                              {p.birthPlace}, {p.country} ({p.timezone})
                            </span>
                          </div>
                        </div>
                      </OriasCard>
                    );
                  }}
                />
              )}
            </div>
          )}

          {/* STEP 1: SELECT SYSTEM */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#1A1429]">
                2. Pilih Sistem Metafisika
              </h3>

              {isMobile ? (
                <SwipeCarousel
                  itemsCount={SYSTEMS_LIST.length}
                  itemsPerView={{ xs: 1, md: 1 }}
                  renderItem={(index) => renderSystemCard(SYSTEMS_LIST[index])}
                />
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {SYSTEMS_LIST.map((sys) => renderSystemCard(sys))}
                </div>
              )}
            </div>
          )}

          {/* STEP 2: SELECT ASTROLOGY CHART TYPE */}
          {currentStep === 2 && selectedSystemId === 'astrology' && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#1A1429]">
                3. Pilih Tipe Chart Astrologi
              </h3>

              {isMobile ? (
                <SwipeCarousel
                  itemsCount={Object.values(ASTROLOGY_CHART_TYPES).length}
                  itemsPerView={{ xs: 1, md: 1 }}
                  renderItem={(index) => renderChartTypeCard(Object.values(ASTROLOGY_CHART_TYPES)[index])}
                />
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {Object.values(ASTROLOGY_CHART_TYPES).map((ct) => renderChartTypeCard(ct))}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: CONFIGURATION & VALIDATION */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <h3 className="font-display text-lg font-bold text-[#1A1429]">
                Konfigurasi &amp; Validasi Persyaratan
              </h3>

              {!validationResult.isValid && (
                <OriasBanner
                  tone="danger"
                  title={validationResult.title || 'Persyaratan Data Belum Terpenuhi'}
                  message={validationResult.message || 'Lengkapi data profil sebelum melanjutkan.'}
                  actionLabel={primaryProfile?.isTimeUnknown ? 'Edit Waktu Lahir' : undefined}
                  onAction={primaryProfile?.isTimeUnknown ? handleEditPrimaryProfile : undefined}
                />
              )}

              {validationResult.warningOnly && (
                <OriasBanner
                  tone="warning"
                  title={validationResult.title || 'Catatan Akurasi Waktu'}
                  message={validationResult.message || ''}
                />
              )}

              {primaryProfile && (
                <OriasCard selected className="p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                        Profil Terpilih
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold text-[#1A1429]">
                        {primaryProfile.name}{' '}
                        <span className="text-xs font-medium text-[#545A6E]">
                          ({primaryProfile.relationship})
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs tabular-nums text-[#545A6E]">
                        {primaryProfile.birthDate} ·{' '}
                        {primaryProfile.isTimeUnknown || !primaryProfile.birthTime
                          ? 'Waktu Tidak Diketahui'
                          : primaryProfile.birthTime}{' '}
                        · {primaryProfile.birthPlace}, {primaryProfile.country}
                      </p>
                    </div>
                    <OriasButton variant="outline" size="sm" onClick={handleEditPrimaryProfile}>
                      Ubah Data Profil
                    </OriasButton>
                  </div>
                </OriasCard>
              )}

              {/* System Parameters — hanya tampil untuk sistem yang punya kustomisasi parameter */}
              {(selectedSystemId === 'astrology' ||
                selectedSystemId === 'numerology' ||
                selectedSystemId === 'zi-wei-dou-shu') && (
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0A549E]">
                    Parameter Kalkulasi Sistem
                  </p>

                {selectedSystemId === 'astrology' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-[#1A1429]">
                          Sistem Rumah (Houses)
                        </label>
                        <OriasDropDown
                          value={systemSettings.houseSystem || 'placidus'}
                          options={HOUSE_SYSTEM_OPTIONS}
                          onChange={(val) =>
                            setSystemSettings({ ...systemSettings, houseSystem: val })
                          }
                          ariaLabel="Sistem Rumah"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-[#1A1429]">
                          Sistem Zodiak
                        </label>
                        <OriasDropDown
                          value={systemSettings.zodiac || 'tropical'}
                          options={ZODIAC_OPTIONS}
                          onChange={(val) =>
                            setSystemSettings({ ...systemSettings, zodiac: val })
                          }
                          ariaLabel="Sistem Zodiak"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-[#1A1429]">
                        Kalkulasi Lunar Node (North/South Node)
                      </label>
                      <OriasDropDown
                        value={systemSettings.nodeType || 'true'}
                        options={NODE_TYPE_OPTIONS}
                        onChange={(val) =>
                          setSystemSettings({ ...systemSettings, nodeType: val })
                        }
                        ariaLabel="Kalkulasi Lunar Node"
                      />
                    </div>

                    {selectedAstrologyChartType === 'solar-return' && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <OriasInput
                            type="number"
                            label="Tahun Solar Return"
                            value={systemSettings.returnYear || new Date().getFullYear()}
                            onChange={(e) =>
                              setSystemSettings({
                                ...systemSettings,
                                returnYear: Number(e.target.value),
                              })
                            }
                          />
                          <div className="space-y-1.5">
                            <label className="block text-xs font-semibold text-[#1A1429]">
                              Lokasi Solar Return
                            </label>
                            <OriasDropDown
                              value={systemSettings.relocationCity || 'natal'}
                              options={RELOCATION_OPTIONS}
                              onChange={(val) =>
                                setSystemSettings({ ...systemSettings, relocationCity: val })
                              }
                              ariaLabel="Lokasi Solar Return"
                            />
                          </div>
                        </div>

                        {systemSettings.relocationCity === 'current' && (
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <OriasInput
                              type="number"
                              step="0.0001"
                              label="Latitude Relokasi (-90 s/d 90)"
                              placeholder="Contoh: -6.2088"
                              value={systemSettings.relocationLatitude ?? ''}
                              onChange={(e) =>
                                setSystemSettings({
                                  ...systemSettings,
                                  relocationLatitude:
                                    e.target.value === '' ? undefined : Number(e.target.value),
                                })
                              }
                            />
                            <OriasInput
                              type="number"
                              step="0.0001"
                              label="Longitude Relokasi (-180 s/d 180)"
                              placeholder="Contoh: 106.8456"
                              value={systemSettings.relocationLongitude ?? ''}
                              onChange={(e) =>
                                setSystemSettings({
                                  ...systemSettings,
                                  relocationLongitude:
                                    e.target.value === '' ? undefined : Number(e.target.value),
                                })
                              }
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {selectedAstrologyChartType === 'lunar-return' && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-[#1A1429]">
                          Siklus Lunar Return
                        </label>
                        <OriasDropDown
                          value={systemSettings.cycleMonth || 'current'}
                          options={LUNAR_CYCLE_OPTIONS}
                          onChange={(val) =>
                            setSystemSettings({ ...systemSettings, cycleMonth: val })
                          }
                          ariaLabel="Siklus Lunar Return"
                        />
                      </div>
                    )}

                    {selectedAstrologyChartType === 'progressed' && (
                      <OriasDatePicker
                        mode="single"
                        size="sm"
                        label="Target Tanggal Progresi"
                        value={(() => {
                          const raw = systemSettings.targetDate || new Date().toISOString().slice(0, 10);
                          const [y, m, d] = raw.split('-').map(Number);
                          return y && m && d ? new Date(y, m - 1, d) : null;
                        })()}
                        onChange={(date) => {
                          if (!date) return;
                          const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
                          setSystemSettings({ ...systemSettings, targetDate: iso });
                        }}
                        placeholder="Pilih target tanggal progresi..."
                        ariaLabel="Target Tanggal Progresi"
                      />
                    )}
                  </div>
                )}

                {selectedSystemId === 'numerology' && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#1A1429]">
                      Tradisi Perhitungan
                    </label>
                    <OriasDropDown
                      value={systemSettings.method || 'pythagorean'}
                      options={NUMEROLOGY_OPTIONS}
                      onChange={(val) => setSystemSettings({ ...systemSettings, method: val })}
                      ariaLabel="Tradisi Perhitungan Numerologi"
                    />
                  </div>
                )}

                {selectedSystemId === 'zi-wei-dou-shu' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-[#1A1429]">
                        Jenis Kelamin (Arah Da Xian &amp; Chang Sheng)
                      </label>
                      <OriasDropDown
                        value={systemSettings.gender === 'female' ? 'female' : 'male'}
                        options={ZIWEI_GENDER_OPTIONS}
                        onChange={(val) =>
                          setSystemSettings({ ...systemSettings, gender: val })
                        }
                        ariaLabel="Jenis Kelamin Zi Wei Dou Shu"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-[#1A1429]">
                        Kalibrasi Waktu Lahir (Shi Chen)
                      </label>
                      <OriasDropDown
                        value={systemSettings.trueSolarTime === false ? 'false' : 'true'}
                        options={ZIWEI_SOLAR_TIME_OPTIONS}
                        onChange={(val) =>
                          setSystemSettings({
                            ...systemSettings,
                            trueSolarTime: val === 'true',
                          })
                        }
                        ariaLabel="Kalibrasi True Solar Time"
                      />
                    </div>
                  </div>
                )}
                </div>
              )}
            </div>
          )}
        </div>
      </OriasModal>

      <CreateBirthProfileModal
        open={editProfileModalOpen}
        onClose={() => setEditProfileModalOpen(false)}
        onSave={(dto, id) => {
          onSaveProfile(dto, id);
          setEditProfileModalOpen(false);
        }}
        initialProfile={profileToEdit}
      />
    </>
  );
};
