import React, { useState } from 'react';
import {
  OriasModal,
  OriasTabs,
  OriasInput,
  OriasBanner,
  OriasButton,
} from '@bayuharlanpriangga/orias-ui';
import { Eye, EyeOff } from 'lucide-react';
import { supabase } from '../services/supabase';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthSuccess?: () => void;
}

const AUTH_TABS = [
  { id: 'signin', label: 'Masuk (Sign In)' },
  { id: 'signup', label: 'Daftar (Sign Up)' },
] as const;

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose, onAuthSuccess }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setFullName('');
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(false);
  };

  const handleClose = () => {
    if (loading) return;
    resetForm();
    onClose();
  };

  const handleTabChange = (nextId: string) => {
    setMode(nextId as 'signin' | 'signup');
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email || !password) {
      setErrorMsg('Harap masukkan email dan kata sandi.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Kata sandi harus minimal 6 karakter.');
      return;
    }

    setLoading(true);

    try {
      if (mode === 'signin') {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          throw error;
        }

        if (data.session) {
          setSuccessMsg('Berhasil masuk! Menyinkronkan profil...');
          setTimeout(() => {
            resetForm();
            onClose();
            if (onAuthSuccess) onAuthSuccess();
          }, 800);
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim() || email.split('@')[0],
            },
          },
        });

        if (error) {
          throw error;
        }

        if (data.session) {
          setSuccessMsg('Pendaftaran berhasil! Anda telah masuk.');
          setTimeout(() => {
            resetForm();
            onClose();
            if (onAuthSuccess) onAuthSuccess();
          }, 900);
        } else if (data.user && !data.session) {
          setSuccessMsg(
            'Akun berhasil dibuat! Silakan periksa email Anda untuk verifikasi jika konfirmasi diaktifkan, atau coba masuk.'
          );
          setMode('signin');
        }
      }
    } catch (err: any) {
      console.error('Supabase Auth Error:', err);
      setErrorMsg(err.message || 'Terjadi kesalahan saat otentikasi. Silakan periksa kredensial Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <OriasModal
      open={open}
      onClose={handleClose}
      eyebrow="Akun Metaphysica"
      title={mode === 'signin' ? 'Masuk ke Metaphysica' : 'Daftar Akun Baru'}
      subtitle="Otentikasi Supabase & sinkronisasi profil lahir lintas perangkat"
      size="sm"
    >
      <div className="space-y-5">
        <OriasTabs
          tabs={AUTH_TABS}
          value={mode}
          onChange={(next) => handleTabChange(next)}
          fullWidth
          size="sm"
        />

        {errorMsg && (
          <OriasBanner tone="danger" title="Otentikasi Gagal" message={errorMsg} />
        )}

        {successMsg && (
          <OriasBanner tone="success" title="Berhasil" message={successMsg} />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <OriasInput
              label="Nama Lengkap"
              placeholder="Contoh: Elena Vance"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={loading}
              autoComplete="name"
            />
          )}

          <OriasInput
            type="email"
            label="Alamat Email"
            placeholder="nama@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
            autoComplete="email"
          />

          <div className="relative">
            <OriasInput
              type={showPassword ? 'text' : 'password'}
              label="Kata Sandi"
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
              autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={loading}
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              className="absolute right-3 top-[38px] inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#545A6E] transition-colors hover:bg-[#EFEAFE] hover:text-[#5227CC]"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <div className="pt-1">
            <OriasButton
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              disabled={loading}
              className="w-full"
            >
              {mode === 'signin' ? 'Masuk' : 'Buat Akun'}
            </OriasButton>
          </div>
        </form>

        <p className="text-center text-xs text-[#545A6E]">
          Terhubung secara aman ke layanan otentikasi &amp; basis data Supabase.
        </p>
      </div>
    </OriasModal>
  );
};
