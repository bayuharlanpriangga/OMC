/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  OriasExperienceProvider,
  OriasToastViewport,
  useOriasToasts,
} from '@bayuharlanpriangga/orias-ui';
import { BirthProfile, CreateBirthProfileDto, UpdateBirthProfileDto } from './types/birth-data';
import { AstrologyChartTypeId, BaseChartResult, GenerationConfig, SystemId } from './types/systems';
import { BirthDataStorage } from './services/birth-data-storage';
import { supabase } from './services/supabase';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { GenerationOrchestrator } from './services/generation-orchestrator';
import { METAPHYSICAL_SYSTEMS } from './systems/registry';
import type { AiWebActionHandlers } from './services/ai-web-actions';

// Orias App Shell Navigation (Desktop Side Rail + Mobile Sheet + Mobile Dock)
import { Navbar, type AppNavTab } from './components/Navbar';

// Major Views
import { HomePage } from './pages/home/HomePage';
import { LibraryPage } from './pages/library/LibraryPage';
import { ResultPageRouter } from './systems/shared/Result/PageRouter';
import { LoadingScreenRouter } from './systems/shared/LoadingScreenRouter';
import { LoginPage } from './components/LoginPage';

// Modals & Floating Assistants
import { BirthDataModal } from './components/BirthData/BirthDataModal';
import { GenerateChartModal } from './components/Generation/GenerateChartModal';
import { AccountModal } from './components/Account/AccountModal';
import { OriasAI } from './components/OriasAI/OriasAI';

const APP_BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const HOME_PATH = APP_BASE_PATH ? `${APP_BASE_PATH}/` : '/';
const LOGIN_PATH = `${APP_BASE_PATH}/login`;

function isLoginPathname(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized === LOGIN_PATH;
}

function getInitialTab(): AppNavTab {
  if (typeof window !== 'undefined' && isLoginPathname(window.location.pathname)) {
    return 'login';
  }
  return 'home';
}

export default function App() {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<AppNavTab>(getInitialTab);
  const [libraryInitialCategory, setLibraryInitialCategory] = useState<SystemId>('astrology');
  const [libraryActivityTitle, setLibraryActivityTitle] = useState<string>('Library');

  // Orias Toasts
  const { toasts, push: pushToast, dismiss: dismissToast } = useOriasToasts();

  // Supabase Auth State
  const [user, setUser] = useState<SupabaseUser | null>(null);

  // Modals Visibility
  const [birthDataModalOpen, setBirthDataModalOpen] = useState(false);
  const [generationWizardOpen, setGenerationWizardOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  // Generation Wizard State & Prefill
  const [initialGenerationSystemId, setInitialGenerationSystemId] = useState<SystemId | undefined>(undefined);
  const [initialAstrologyChartTypeId, setInitialAstrologyChartTypeId] = useState<AstrologyChartTypeId | undefined>(undefined);
  const [wizardInitialStep, setWizardInitialStep] = useState(0);
  const [wizardInitialSettings, setWizardInitialSettings] = useState<Record<string, any> | undefined>(undefined);

  // Calculation Execution & Result State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationContext, setGenerationContext] = useState<{
    systemId: SystemId;
    systemName: string;
    chartTypeName?: string;
    profile?: BirthProfile;
    previewResult?: BaseChartResult;
  } | null>(null);
  const [activeCalculationResult, setActiveCalculationResult] = useState<BaseChartResult | null>(null);

  // Stored Profiles Repository State
  const [profiles, setProfiles] = useState<BirthProfile[]>([]);
  const [selectedProfileIds, setSelectedProfileIds] = useState<string[]>([]);

  // Sync browser back/forward for standalone /login route
  useEffect(() => {
    const onPopState = () => {
      if (isLoginPathname(window.location.pathname)) {
        setCurrentTab('login');
      } else if (currentTab === 'login') {
        setCurrentTab('home');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [currentTab]);

  const navigateToTab = (tab: AppNavTab) => {
    setCurrentTab(tab);
    if (typeof window !== 'undefined') {
      const targetPath = tab === 'login' ? LOGIN_PATH : HOME_PATH;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Initialize Auth & Profiles on mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }: { data: { session: Session | null } }) => {
      setUser(session?.user ?? null);
      loadProfiles();
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: string, session: Session | null) => {
      setUser(session?.user ?? null);
      loadProfiles();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loadProfiles = async () => {
    const initialList = BirthDataStorage.getAll();
    setProfiles(initialList);
    if (initialList.length > 0 && selectedProfileIds.length === 0) {
      setSelectedProfileIds([initialList[0].id]);
    }

    try {
      const cloudList = await BirthDataStorage.syncFromSupabase();
      if (cloudList && cloudList.length > 0) {
        setProfiles(cloudList);
        if (selectedProfileIds.length === 0) {
          setSelectedProfileIds([cloudList[0].id]);
        }
      }
    } catch (e) {
      console.warn('Sync note:', e);
    }
  };

  const handleSaveProfile = (dto: CreateBirthProfileDto, editingId?: string) => {
    if (editingId) {
      BirthDataStorage.update({ ...dto, id: editingId });
      pushToast({
        tone: 'success',
        title: 'Profil Diperbarui',
        message: `Data lahir "${dto.name}" telah berhasil disimpan.`,
      });
    } else {
      const created = BirthDataStorage.create(dto);
      setSelectedProfileIds([created.id]);
      pushToast({
        tone: 'success',
        title: 'Profil Lahir Dibuat',
        message: `Profil "${dto.name}" siap digunakan untuk seluruh 6 sistem metafisika.`,
      });
    }
    loadProfiles();
  };

  const handleDeleteProfile = (id: string) => {
    BirthDataStorage.delete(id);
    setSelectedProfileIds((prev: string[]) => prev.filter((pId: string) => pId !== id));
    loadProfiles();
    pushToast({
      tone: 'info',
      title: 'Profil Dihapus',
      message: 'Profil lahir telah dihapus dari penyimpanan.',
    });
  };

  const handleResetProfiles = () => {
    BirthDataStorage.clearAll();
    setSelectedProfileIds([]);
    loadProfiles();
    pushToast({
      tone: 'warning',
      title: 'Data Lokal Direset',
      message: 'Seluruh profil lahir lokal telah dibersihkan.',
    });
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      loadProfiles();
      pushToast({
        tone: 'info',
        title: 'Berhasil Keluar',
        message: 'Anda sekarang berada dalam mode tamu.',
      });
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Launch Generation Wizard
  const handleStartCalculation = (systemId?: SystemId) => {
    setInitialGenerationSystemId(systemId);
    setInitialAstrologyChartTypeId(undefined);
    setWizardInitialStep(systemId ? 3 : 0);
    setWizardInitialSettings(undefined);
    setGenerationWizardOpen(true);
  };

  // Execute Generation with Loading Screen Transition
  const handleExecuteGeneration = async (config: GenerationConfig, selectedProfilesList: BirthProfile[]) => {
    const primaryProfile = selectedProfilesList[0];
    const systemName = METAPHYSICAL_SYSTEMS[config.systemId]?.name || config.systemId;
    const chartTypeName = config.astrologyChartTypeId
      ? `${config.astrologyChartTypeId.toUpperCase()} Chart`
      : undefined;

    setGenerationContext({
      systemId: config.systemId,
      systemName,
      chartTypeName,
      profile: primaryProfile,
      previewResult: undefined,
    });
    setIsGenerating(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const startTime = Date.now();

    try {
      const result = await GenerationOrchestrator.execute(config, selectedProfilesList);

      // Feed the real calculated result to the loading screen for live progressive spoilers
      setGenerationContext((prev) =>
        prev
          ? { ...prev, previewResult: result }
          : {
              systemId: config.systemId,
              systemName,
              chartTypeName,
              profile: primaryProfile,
              previewResult: result,
            },
      );

      const elapsed = Date.now() - startTime;
      const minDuration = 4600;
      if (elapsed < minDuration) {
        await new Promise((res) => setTimeout(res, minDuration - elapsed));
      }

      setActiveCalculationResult(result);
      setIsGenerating(false);
      navigateToTab('result');
    } catch (err: any) {
      console.error('Calculation error:', err);
      setIsGenerating(false);
      pushToast({
        tone: 'danger',
        title: 'Kalkulasi Gagal',
        message: err.message || 'Terjadi kesalahan saat kalkulasi.',
      });
      setGenerationWizardOpen(true);
    }
  };

  // Reconfigure from Result Page
  const handleReconfigure = () => {
    if (activeCalculationResult) {
      setInitialGenerationSystemId(activeCalculationResult.systemId);
      setInitialAstrologyChartTypeId(activeCalculationResult.chartTypeId as AstrologyChartTypeId);
      setWizardInitialStep(3);
      setWizardInitialSettings(activeCalculationResult.data?.settings);
      setGenerationWizardOpen(true);
    }
  };

  const handleCalculateOtherSystem = () => {
    setWizardInitialStep(1);
    setGenerationWizardOpen(true);
  };

  const handleNavigateToLibrary = (category?: SystemId) => {
    setLibraryInitialCategory(category || 'astrology');
    navigateToTab('library');
  };

  const pageKey =
    currentTab === 'result' && activeCalculationResult
      ? `result-${activeCalculationResult.systemId}`
      : currentTab;

  const pageLabel =
    currentTab === 'result' && activeCalculationResult
      ? activeCalculationResult.systemName
      : currentTab === 'library'
        ? 'Library'
        : currentTab === 'login'
          ? 'Masuk Akun'
          : 'Orias';

  // Keep browser tab title synced with current page, sub-page, modal, or calculation activity
  useEffect(() => {
    const sanitize = (text: string) => text.replace(/\s*[—–]\s*/g, ' | ').trim();

    let activityTitle = 'Beranda';

    if (birthDataModalOpen) {
      activityTitle = 'Profil Lahir';
    } else if (accountModalOpen) {
      activityTitle = 'Kelola Akun';
    } else if (generationWizardOpen) {
      const targetSystemName = initialGenerationSystemId
        ? METAPHYSICAL_SYSTEMS[initialGenerationSystemId]?.name
        : undefined;
      activityTitle = targetSystemName ? `Hitung Chart ${targetSystemName}` : 'Hitung Chart';
    } else if (isGenerating) {
      const targetLabel = generationContext?.chartTypeName
        ? `${generationContext.systemName} (${generationContext.chartTypeName})`
        : generationContext?.systemName || 'Chart';
      activityTitle = `Menghitung ${targetLabel}`;
    } else if (currentTab === 'login') {
      activityTitle = 'Masuk Akun';
    } else if (currentTab === 'result' && activeCalculationResult) {
      const profileName = activeCalculationResult.profiles?.[0]?.name;
      activityTitle = profileName
        ? `${activeCalculationResult.systemName} | ${profileName}`
        : activeCalculationResult.systemName;
    } else if (currentTab === 'library') {
      activityTitle = libraryActivityTitle || 'Library';
    }

    document.title = `${sanitize(activityTitle)} | Orias`;
  }, [
    accountModalOpen,
    activeCalculationResult,
    birthDataModalOpen,
    currentTab,
    generationContext,
    generationWizardOpen,
    initialGenerationSystemId,
    isGenerating,
    libraryActivityTitle,
  ]);

  const activeProfile =
    activeCalculationResult?.profiles?.[0] ??
    profiles.find((p) => selectedProfileIds.includes(p.id)) ??
    profiles[0] ??
    null;

  const aiWebActionHandlers = useMemo<AiWebActionHandlers>(
    () => ({
      getProfiles: () => BirthDataStorage.getAll(),
      createProfile: (dto: CreateBirthProfileDto) => {
        const created = BirthDataStorage.create(dto);
        setSelectedProfileIds([created.id]);
        setProfiles(BirthDataStorage.getAll());
        pushToast({
          tone: 'success',
          title: 'Profil Dibuat oleh AI',
          message: `Profil "${created.name}" (${created.birthPlace}) berhasil disimpan.`,
        });
        return created;
      },
      updateProfile: (dto: UpdateBirthProfileDto) => {
        const updated = BirthDataStorage.update(dto);
        setProfiles(BirthDataStorage.getAll());
        pushToast({
          tone: 'success',
          title: 'Profil Diperbarui oleh AI',
          message: `Data lahir "${updated.name}" telah diperbarui.`,
        });
        return updated;
      },
      generateChart: async ({ systemId, astrologyChartTypeId, profile, settings }) => {
        const config: GenerationConfig = {
          systemId,
          astrologyChartTypeId: systemId === 'astrology' ? astrologyChartTypeId || 'natal' : undefined,
          selectedProfileIds: [profile.id],
          settings: settings || {},
        };

        const validation = GenerationOrchestrator.validate(config, [profile]);
        if (!validation.isValid) {
          return {
            ok: false,
            message:
              validation.message ||
              `Data profil "${profile.name}" belum memenuhi syarat untuk menghitung ${METAPHYSICAL_SYSTEMS[systemId]?.name || systemId}.`,
          };
        }

        setSelectedProfileIds([profile.id]);
        setGenerationWizardOpen(false);
        setBirthDataModalOpen(false);

        const systemName = METAPHYSICAL_SYSTEMS[systemId]?.name || systemId;
        await handleExecuteGeneration(config, [profile]);
        return {
          ok: true,
          message: `Chart ${systemName}${config.astrologyChartTypeId ? ` (${config.astrologyChartTypeId.toUpperCase()})` : ''} untuk "${profile.name}" selesai dihitung dan halaman chart sudah dibuka.`,
        };
      },
      navigateToTab: (tab, libraryCategory) => {
        if (tab === 'library') {
          handleNavigateToLibrary(libraryCategory);
        } else if (tab === 'result') {
          if (activeCalculationResult) {
            navigateToTab('result');
          } else {
            navigateToTab('home');
          }
        } else {
          navigateToTab('home');
        }
      },
      openModal: (modal, systemId) => {
        if (modal === 'birth-data') {
          setBirthDataModalOpen(true);
        } else if (modal === 'generate-wizard') {
          handleStartCalculation(systemId);
        } else if (modal === 'account') {
          setAccountModalOpen(true);
        }
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeCalculationResult]
  );

  return (
    <OriasExperienceProvider
      pageKey={pageKey}
      pageLabel={pageLabel}
      persistKey="metaphysica-orias-atelier"
      showFloatingTrigger
      floatingPosition="bottom-right"
    >
      {/* Dedicated Standalone Login Portal (completely separate from side navigation) */}
      {currentTab === 'login' ? (
        <LoginPage
          onBackToHome={() => navigateToTab('home')}
          onNotify={pushToast}
          onAuthSuccess={(payload) => {
            loadProfiles();
            pushToast({
              tone: 'success',
              title: 'Selamat Datang!',
              message: payload?.greetingName
                ? `Halo ${payload.greetingName}, profil lahir Anda telah disinkronkan.`
                : 'Anda berhasil masuk dan profil lahir telah disinkronkan.',
            });
            navigateToTab('home');
          }}
        />
      ) : (
        <Navbar
          currentTab={currentTab}
          currentPageTitle={pageLabel}
          user={user}
          onNavigate={(tab) => navigateToTab(tab)}
          onOpenBirthData={() => setBirthDataModalOpen(true)}
          onOpenAccount={() => setAccountModalOpen(true)}
          onStartCalculation={() => handleStartCalculation()}
          onOpenAuth={() => navigateToTab('login')}
          onLogout={handleLogout}
        >
          {isGenerating ? (
            <LoadingScreenRouter
              systemId={generationContext?.systemId}
              systemName={generationContext?.systemName || 'Metafisika'}
              chartTypeName={generationContext?.chartTypeName}
              profile={generationContext?.profile}
              previewResult={generationContext?.previewResult}
            />
          ) : currentTab === 'result' && activeCalculationResult ? (
            <ResultPageRouter
              result={activeCalculationResult}
              onBackToHome={() => navigateToTab('home')}
              onReconfigure={handleReconfigure}
              onCalculateOtherSystem={handleCalculateOtherSystem}
              onNavigateToLibrary={handleNavigateToLibrary}
            />
          ) : currentTab === 'library' ? (
            <LibraryPage
              initialCategory={libraryInitialCategory}
              onStartCalculationForSystem={(sysId) => handleStartCalculation(sysId)}
              onActivityTitleChange={setLibraryActivityTitle}
            />
          ) : (
            <HomePage
              profiles={profiles}
              onStartCalculation={handleStartCalculation}
              onNavigateToLibrary={handleNavigateToLibrary}
            />
          )}
        </Navbar>
      )}

      {/* Profile Menu -> Birth Data Manager Modal */}
      <BirthDataModal
        open={birthDataModalOpen}
        onClose={() => setBirthDataModalOpen(false)}
        profiles={profiles}
        selectedProfileIds={selectedProfileIds}
        onSelectProfiles={setSelectedProfileIds}
        onSaveProfile={handleSaveProfile}
        onDeleteProfile={handleDeleteProfile}
        onResetProfiles={handleResetProfiles}
      />

      {/* Core Multi-System Generate Chart Modal */}
      <GenerateChartModal
        open={generationWizardOpen}
        onClose={() => setGenerationWizardOpen(false)}
        profiles={profiles}
        initialSystemId={initialGenerationSystemId}
        initialAstrologyChartTypeId={initialAstrologyChartTypeId}
        initialStep={wizardInitialStep}
        initialSettings={wizardInitialSettings}
        onSaveProfile={handleSaveProfile}
        onOpenBirthDataManager={() => {
          setGenerationWizardOpen(false);
          setBirthDataModalOpen(true);
        }}
        onExecuteGeneration={handleExecuteGeneration}
      />

      {/* Account Management Modal */}
      <AccountModal
        open={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        user={user}
      />

      {/* Floating BYOK AI Assistant (Orias AI) */}
      {currentTab !== 'login' && (
        <OriasAI
          currentTab={currentTab}
          profiles={profiles}
          activeProfile={activeProfile}
          activeResult={activeCalculationResult}
          actionHandlers={aiWebActionHandlers}
        />
      )}

      {/* Orias Crystal Toast Stack */}
      <OriasToastViewport toasts={toasts} onDismiss={dismissToast} />
    </OriasExperienceProvider>
  );
}
