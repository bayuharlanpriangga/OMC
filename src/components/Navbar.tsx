import React, { useMemo, useState } from 'react';
import {
  OriasAstrologyIcon,
  OriasAvatar,
  OriasButton,
  OriasFloatingHeader,
  OriasMobileDock,
  OriasSideNavigation,
  type OriasSideNavItem,
} from '@bayuharlanpriangga/orias-ui';
import { User as SupabaseUser } from '@supabase/supabase-js';

export type AppNavTab = 'home' | 'library' | 'result' | 'login';

interface NavbarProps {
  currentTab: Exclude<AppNavTab, 'login'>;
  currentPageTitle: string;
  user: SupabaseUser | null;
  onNavigate: (tab: 'home' | 'library') => void;
  onOpenBirthData: () => void;
  onOpenAccount: () => void;
  onStartCalculation: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const SIDE_NAV_ITEMS: OriasSideNavItem[] = [
  {
    id: 'home',
    label: 'Beranda',
    shortLabel: 'Home',
    iconId: 'compass',
  },
  {
    id: 'library',
    label: 'Library',
    shortLabel: 'Library',
    iconId: 'layers',
  },
];

const MOBILE_CYCLE_TABS: Array<'home' | 'library'> = ['home', 'library'];

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  currentPageTitle,
  user,
  onNavigate,
  onOpenBirthData,
  onOpenAccount,
  onStartCalculation,
  onOpenAuth,
  onLogout,
  children,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const displayName = user
    ? user.user_metadata?.full_name || user.email?.split('@')[0] || 'Seeker'
    : 'Mode Tamu';

  const handleSideNavSelect = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'home' || id === 'library') {
      onNavigate(id);
    }
  };

  const activeSideNavId = currentTab === 'library' ? 'library' : 'home';

  const currentCycleIndex = useMemo(
    () => MOBILE_CYCLE_TABS.indexOf(activeSideNavId),
    [activeSideNavId]
  );
  const hasPrev = currentCycleIndex > 0;
  const hasNext = currentCycleIndex >= 0 && currentCycleIndex < MOBILE_CYCLE_TABS.length - 1;

  const renderDesktopFooter = () => {
    if (sidebarCollapsed) {
      return (
        <div className="flex flex-col items-center gap-2 py-1">
          <button
            type="button"
            onClick={user ? onOpenAccount : onOpenAuth}
            aria-label={user ? 'Kelola Akun' : 'Masuk ke Akun'}
            className="cursor-pointer rounded-full transition-transform hover:scale-105"
          >
            <OriasAvatar
              name={displayName}
              size="sm"
              status={user ? 'online' : 'offline'}
              ring={Boolean(user)}
            />
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={user ? onOpenAccount : onOpenAuth}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-[#D4DBE6]/80 bg-white/85 px-3 py-2.5 text-left transition-colors hover:border-[#93D2FF]"
        >
          <OriasAvatar
            name={displayName}
            size="sm"
            status={user ? 'online' : 'offline'}
            ring={Boolean(user)}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-[#1A1429]">{displayName}</p>
            <p className="truncate text-[11px] text-[#545A6E]">
              {user ? user.email : 'Penyimpanan lokal'}
            </p>
          </div>
        </button>

        {user ? (
          <OriasButton
            variant="outline"
            size="sm"
            iconId="close"
            className="w-full justify-center"
            onClick={onLogout}
          >
            Keluar
          </OriasButton>
        ) : (
          <OriasButton
            variant="primary"
            size="sm"
            iconId="lock"
            className="w-full justify-center"
            onClick={onOpenAuth}
          >
            Masuk Akun
          </OriasButton>
        )}
      </div>
    );
  };

  const renderMobileFooter = () => (
    <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#D4DBE6]/80 bg-white/90 px-3 py-2.5">
      <button
        type="button"
        onClick={() => {
          setMobileMenuOpen(false);
          if (user) {
            onOpenAccount();
          } else {
            onOpenAuth();
          }
        }}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left"
      >
        <OriasAvatar
          name={displayName}
          size="sm"
          status={user ? 'online' : 'offline'}
          ring={Boolean(user)}
        />
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-[#1A1429]">{displayName}</p>
          <p className="truncate text-[11px] text-[#545A6E]">
            {user ? user.email : 'Mode tamu lokal'}
          </p>
        </div>
      </button>

      {user ? (
        <OriasButton
          variant="outline"
          size="sm"
          onClick={() => {
            setMobileMenuOpen(false);
            onLogout();
          }}
        >
          Keluar
        </OriasButton>
      ) : (
        <OriasButton
          variant="primary"
          size="sm"
          onClick={() => {
            setMobileMenuOpen(false);
            onOpenAuth();
          }}
        >
          Masuk
        </OriasButton>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen w-full text-[#1A1429]">
      {/* Orias Desktop Collapsible Crystal Rail + Mobile Diagonal Sheet (Home & Library only) */}
      <OriasSideNavigation
        items={SIDE_NAV_ITEMS}
        activeId={activeSideNavId}
        onSelect={handleSideNavSelect}
        brand={{
          title: 'Metaphysica',
          ariaLabel: 'Metaphysica Beranda',
          logo: (
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl border border-[#93D2FF]/80 bg-gradient-to-br from-[#EFEAFE] via-[#E5F4FF] to-[#FFF8D4]">
              <OriasAstrologyIcon id="sun" size={18} active showSpark />
            </span>
          ),
          onClick: () => {
            setMobileMenuOpen(false);
            onNavigate('home');
          },
        }}
        collapsed={sidebarCollapsed}
        onToggleCollapse={setSidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        desktopAriaLabel="Navigasi samping Metaphysica"
        mobileAriaLabel="Menu mobile Metaphysica"
        footer={renderDesktopFooter()}
        mobileFooter={renderMobileFooter()}
      />

      {/* Main Content Stage — Full-bleed edge-to-edge behind fixed floating header and mobile dock */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        <OriasFloatingHeader
          position="fixed"
          showGrimoireProgress={currentTab === 'library' || currentTab === 'result'}
          grimoireSize="sm"
          className="no-print px-4 pt-3 sm:px-6 lg:px-8"
          right={
            <div className="flex items-center gap-2">
              <OriasButton
                variant="outline"
                size="icon"
                iconId="users"
                onClick={onOpenBirthData}
                aria-label="Birth Profiles"
                title="Birth Profiles"
              />
              <OriasButton
                variant="primary"
                size="sm"
                iconId="spark-prism"
                onClick={onStartCalculation}
                className="whitespace-nowrap"
              >
                Hitung Chart
              </OriasButton>
            </div>
          }
        />

        <main className="relative z-10 flex-1">{children}</main>
      </div>

      {/* Orias Floating Mobile Crystal Bottom Dock (< 1024px) */}
      <OriasMobileDock
        currentTitle={currentPageTitle}
        onOpenMenu={() => setMobileMenuOpen(true)}
        hasPrev={hasPrev}
        hasNext={hasNext}
        onPrev={
          hasPrev
            ? () => onNavigate(MOBILE_CYCLE_TABS[currentCycleIndex - 1])
            : undefined
        }
        onNext={
          hasNext
            ? () => onNavigate(MOBILE_CYCLE_TABS[currentCycleIndex + 1])
            : undefined
        }
        menuAriaLabel="Buka navigasi samping"
        prevAriaLabel="Halaman sebelumnya"
        nextAriaLabel="Halaman berikutnya"
        className="no-print"
      />
    </div>
  );
};
