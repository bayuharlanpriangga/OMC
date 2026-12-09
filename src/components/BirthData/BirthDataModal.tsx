import React, { useState, useEffect } from 'react';
import {
  OriasModal,
  OriasCard,
  OriasButton,
  OriasEmptyState,
  OriasTooltip,
  OriasBanner,
} from '@bayuharlanpriangga/orias-ui';
import {
  Plus,
  Edit2,
  Trash2,
  Calendar,
  Clock,
  MapPin,
  HelpCircle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { SwipeCarousel } from '../SwipeCarousel';
import { BirthProfile, CreateBirthProfileDto } from '../../types/birth-data';
import { CreateBirthProfileModal } from './CreateBirthProfileModal';

interface BirthDataModalProps {
  open: boolean;
  onClose: () => void;
  profiles: BirthProfile[];
  selectedProfileIds: string[];
  onSelectProfiles: (ids: string[]) => void;
  onSaveProfile: (dto: CreateBirthProfileDto, editingId?: string) => void;
  onDeleteProfile: (id: string) => void;
  onResetProfiles: () => void;
  isSelectionMode?: boolean;
  onConfirmSelection?: () => void;
}

export const BirthDataModal: React.FC<BirthDataModalProps> = ({
  open,
  onClose,
  profiles,
  selectedProfileIds,
  onSelectProfiles,
  onSaveProfile,
  onDeleteProfile,
  onResetProfiles,
  isSelectionMode = false,
  onConfirmSelection,
}) => {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<BirthProfile | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!open) {
      setConfirmDeleteId(null);
      setConfirmReset(false);
    }
  }, [open]);

  const handleOpenCreateWizard = () => {
    setEditingProfile(null);
    setWizardOpen(true);
  };

  const handleOpenEditWizard = (profile: BirthProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProfile(profile);
    setWizardOpen(true);
  };

  const formatDateDisplay = (isoDate: string) => {
    try {
      const [y, m, d] = isoDate.split('-').map(Number);
      const date = new Date(y, m - 1, d);
      return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return isoDate;
    }
  };

  const renderProfileCard = (profile: BirthProfile) => {
    const isSelected = isSelectionMode && selectedProfileIds.includes(profile.id);
    const isPendingDelete = confirmDeleteId === profile.id;

    return (
      <OriasCard
        key={profile.id}
        interactive={isSelectionMode}
        selected={isSelected}
        className="h-full p-4 sm:p-5"
      >
        <div
          onClick={
            isSelectionMode
              ? () => onSelectProfiles([profile.id])
              : undefined
          }
          className={isSelectionMode ? 'cursor-pointer' : undefined}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-2">
              {/* Name & Relationship (clean unboxed metadata) */}
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="font-display text-base font-bold text-[#1A1429]">
                  {profile.name}
                </h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5227CC]">
                  · {profile.relationship}
                </span>
              </div>

              {/* Date, Time & Place */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#545A6E]">
                <span className="inline-flex items-center gap-1.5 tabular-nums text-[#1A1429]">
                  <Calendar size={14} className="shrink-0 text-[#5227CC]" />
                  {formatDateDisplay(profile.birthDate)}
                </span>

                <span className="text-[#94A3B8]">·</span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="shrink-0 text-[#0A549E]" />
                  {profile.isTimeUnknown || !profile.birthTime ? (
                    <span className="inline-flex items-center gap-1 font-medium italic text-[#B45309]">
                      Unknown
                      <OriasTooltip
                        content="Waktu lahir tidak diketahui (null). Tidak diasumsikan sebagai 00:00."
                        tone="citrine"
                        placement="top"
                      >
                        <span className="inline-flex cursor-help items-center">
                          <HelpCircle size={13} />
                        </span>
                      </OriasTooltip>
                    </span>
                  ) : (
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#1A1429]">
                      {profile.birthTime}
                    </span>
                  )}
                </span>

                <span className="hidden text-[#94A3B8] sm:inline">·</span>

                <span className="inline-flex items-center gap-1.5 text-xs text-[#545A6E] sm:text-sm">
                  <MapPin size={14} className="shrink-0 text-[#5227CC]" />
                  <span>
                    {profile.birthPlace}, {profile.country}
                  </span>
                </span>
              </div>
            </div>

            {/* Card Actions */}
            <div className="flex shrink-0 items-center gap-1">
              <OriasTooltip content="Edit Profil" placement="top" tone="ice">
                <button
                  type="button"
                  onClick={(e) => handleOpenEditWizard(profile, e)}
                  aria-label={`Edit ${profile.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-transparent text-[#545A6E] transition-colors hover:border-[#D4DBE6] hover:bg-[#E5F4FF] hover:text-[#0A549E]"
                >
                  <Edit2 size={15} />
                </button>
              </OriasTooltip>
              <OriasTooltip content="Hapus Profil" placement="top" tone="prism">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmDeleteId(isPendingDelete ? null : profile.id);
                  }}
                  aria-label={`Hapus ${profile.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-transparent text-[#545A6E] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 size={15} />
                </button>
              </OriasTooltip>
            </div>
          </div>

          {/* Inline Delete Confirmation */}
          {isPendingDelete && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/90 px-3.5 py-2.5 text-xs text-rose-800"
            >
              <span className="font-medium">Hapus profil lahir "{profile.name}"?</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="rounded-lg px-2.5 py-1 font-semibold text-[#545A6E] hover:bg-white"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteProfile(profile.id);
                    setConfirmDeleteId(null);
                  }}
                  className="rounded-lg bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-700"
                >
                  Ya, Hapus
                </button>
              </div>
            </div>
          )}
        </div>
      </OriasCard>
    );
  };

  return (
    <>
      <OriasModal
        open={open}
        onClose={onClose}
        title="Birth Data"
        subtitle="Kelola profil kelahiran, koordinat lokasi, dan zona waktu yang tersimpan"
        size="lg"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              {profiles.length > 0 && !confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                >
                  <RotateCcw size={13} />
                  Hapus Semua Data Lokal
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <OriasButton variant="outline" size="sm" onClick={onClose}>
                Tutup
              </OriasButton>
              {isSelectionMode && (
                <OriasButton
                  variant="primary"
                  size="sm"
                  disabled={selectedProfileIds.length === 0}
                  onClick={() => {
                    if (onConfirmSelection) onConfirmSelection();
                  }}
                >
                  <CheckCircle2 size={15} className="mr-1.5 inline" />
                  Gunakan Profil Terpilih
                </OriasButton>
              )}
            </div>
          </div>
        }
      >
        <div className="space-y-4">
          {/* Top Action Bar */}
          {profiles.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#545A6E] tabular-nums">
                {profiles.length} Profil Tersimpan
              </p>
              <OriasButton variant="ice" size="sm" onClick={handleOpenCreateWizard}>
                <Plus size={15} className="mr-1 inline" />
                Buat Profil Baru
              </OriasButton>
            </div>
          )}

          {/* Inline Reset All Confirmation */}
          {confirmReset && (
            <OriasBanner
              tone="warning"
              title="Reset Semua Data Lokal?"
              message="Profil yang sudah dikustomisasi akan dihapus dan dikembalikan ke keadaan awal."
              actionLabel="Ya, Reset Semua"
              onAction={() => {
                onResetProfiles();
                setConfirmReset(false);
              }}
              onDismiss={() => setConfirmReset(false)}
            />
          )}

          {/* Profile List / Empty State */}
          {profiles.length === 0 ? (
            <OriasEmptyState
              illustration="empty"
              title="Belum Ada Data Profil"
              description="Tambahkan tanggal, waktu, dan lokasi kelahiran untuk mulai menghitung chart metafisika."
              actionLabel="Buat Profil Lahir Baru"
              onAction={handleOpenCreateWizard}
            />
          ) : isDesktop ? (
            <div className="space-y-3">
              {profiles.map((profile) => renderProfileCard(profile))}
            </div>
          ) : (
            <SwipeCarousel
              itemsCount={profiles.length}
              itemsPerView={{ xs: 1, md: 1 }}
              renderItem={(index) => renderProfileCard(profiles[index])}
            />
          )}
        </div>
      </OriasModal>

      <CreateBirthProfileModal
        open={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onSave={onSaveProfile}
        initialProfile={editingProfile}
      />
    </>
  );
};
