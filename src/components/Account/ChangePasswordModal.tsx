import React, { useState } from 'react';
import {
  OriasModal,
  OriasInput,
  OriasBanner,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';
import { supabase } from '../../services/supabase';

interface ChangePasswordModalProps {
  open: boolean;
  onClose: () => void;
  userEmail: string;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  open,
  onClose,
  userEmail,
}) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const resetAndClose = () => {
    if (loading) return;
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setError(null);
    setSuccess(false);
    setLoading(false);
    onClose();
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('Semua field wajib diisi.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password baru minimal 6 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Konfirmasi password baru tidak cocok.');
      return;
    }
    if (newPassword === oldPassword) {
      setError('Password baru harus berbeda dari password lama.');
      return;
    }

    setLoading(true);
    try {
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: userEmail,
        password: oldPassword,
      });

      if (verifyError) {
        setError('Password lama salah. Silakan coba lagi.');
        setLoading(false);
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        setError(updateError.message || 'Gagal mengubah password. Silakan coba lagi.');
        setLoading(false);
        return;
      }

      setSuccess(true);
      setLoading(false);
    } catch {
      setError('Terjadi kesalahan tak terduga. Silakan coba lagi.');
      setLoading(false);
    }
  };

  return (
    <OriasModal
      open={open}
      onClose={resetAndClose}
      title="Ubah Password"
      subtitle="Konfirmasi identitas dengan password lama sebelum menetapkan password baru"
      size="sm"
      footer={
        success ? (
          <OriasButton variant="primary" size="md" onClick={resetAndClose} className="w-full">
            Selesai
          </OriasButton>
        ) : (
          <div className="flex items-center justify-end gap-2.5">
            <OriasButton variant="outline" size="sm" onClick={resetAndClose} disabled={loading}>
              Batal
            </OriasButton>
            <OriasButton
              variant="primary"
              size="sm"
              loading={loading}
              disabled={loading}
              onClick={() => handleSubmit()}
            >
              {loading ? 'Memproses...' : 'Simpan Password Baru'}
            </OriasButton>
          </div>
        )
      }
    >
      {success ? (
        <OriasBanner
          tone="success"
          title="Password Diperbarui"
          message="Password akun Anda berhasil diubah dan langsung berlaku untuk sesi berikutnya."
        />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <OriasBanner tone="danger" title="Gagal Mengubah Password" message={error} />
          )}

          <OriasInput
            type="password"
            label="Password Lama"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            disabled={loading}
            autoComplete="current-password"
          />

          <OriasInput
            type="password"
            label="Password Baru"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            disabled={loading}
            helperText="Minimal 6 karakter"
            autoComplete="new-password"
          />

          <OriasInput
            type="password"
            label="Konfirmasi Password Baru"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
            autoComplete="new-password"
          />
        </form>
      )}
    </OriasModal>
  );
};
