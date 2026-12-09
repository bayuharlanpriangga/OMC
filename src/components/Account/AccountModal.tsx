import React, { useState } from 'react';
import {
  OriasModal,
  OriasAvatar,
  OriasCard,
  OriasBadge,
  OriasButton,
  OriasEmptyState,
} from '@bayuharlanpriangga/orias-ui';
import { Mail, ShieldCheck, KeyRound } from 'lucide-react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { ChangePasswordModal } from './ChangePasswordModal';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  user: SupabaseUser | null;
}

export const AccountModal: React.FC<AccountModalProps> = ({ open, onClose, user }) => {
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);

  const displayName = user
    ? user.user_metadata?.full_name || user.email?.split('@')[0] || 'Seeker'
    : null;

  return (
    <>
      <OriasModal
        open={open}
        onClose={onClose}
        title="Kelola Akun"
        subtitle="Informasi akun, metode login terhubung, dan keamanan"
        size="md"
        footer={
          <div className="flex justify-end">
            <OriasButton variant="outline" size="sm" onClick={onClose}>
              Tutup
            </OriasButton>
          </div>
        }
      >
        {user ? (
          <div className="space-y-6">
            {/* Account Summary */}
            <OriasCard className="p-5">
              <div className="flex items-center gap-4">
                <OriasAvatar name={displayName || 'Seeker'} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5227CC]">
                    <Mail size={13} />
                    Info Akun
                  </div>
                  <p className="mt-1 truncate font-display text-lg font-bold text-[#1A1429]">
                    {displayName}
                  </p>
                  <p className="truncate text-sm text-[#545A6E]">{user.email}</p>
                </div>
              </div>
            </OriasCard>

            {/* Connected Login Methods */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A549E]">
                <ShieldCheck size={15} />
                Metode Login Terhubung
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4DBE6] bg-[#F4F5F8]/80 px-4 py-3.5">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1A1429]">Email &amp; Password</p>
                  <p className="truncate text-xs text-[#545A6E]">{user.email}</p>
                </div>
                <OriasBadge tone="emerald" size="sm" live>
                  Aktif
                </OriasBadge>
              </div>

              <p className="text-xs text-[#545A6E]">
                Metode login tambahan (seperti Google) dapat dihubungkan pada pembaruan mendatang.
              </p>
            </div>

            {/* Security */}
            <div className="space-y-2.5 border-t border-[#E9ECF2] pt-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A549E]">
                <KeyRound size={15} />
                Keamanan
              </div>
              <OriasButton
                variant="outline"
                size="sm"
                onClick={() => setChangePasswordOpen(true)}
              >
                <KeyRound size={15} className="mr-1.5 inline" />
                Ubah Password
              </OriasButton>
            </div>
          </div>
        ) : (
          <OriasEmptyState
            illustration="empty"
            title="Belum Masuk Akun"
            description="Masuk akun terlebih dahulu untuk mengelola informasi akun dan pengaturan keamanan Anda."
            size="sm"
          />
        )}
      </OriasModal>

      {user && (
        <ChangePasswordModal
          open={changePasswordOpen}
          onClose={() => setChangePasswordOpen(false)}
          userEmail={user.email || ''}
        />
      )}
    </>
  );
};
