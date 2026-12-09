import React from 'react';
import {
  OriasButton,
  OriasLoginPortal,
  type OriasLoginEnterPayload,
  type OriasLoginSubmitPayload,
} from '@bayuharlanpriangga/orias-ui';
import { supabase } from '../services/supabase';

interface LoginPageProps {
  onBackToHome: () => void;
  onAuthSuccess: (payload?: OriasLoginEnterPayload) => void;
  onNotify?: (payload: {
    tone: 'info' | 'success' | 'warning' | 'danger';
    title: string;
    message: string;
  }) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onBackToHome,
  onAuthSuccess,
  onNotify,
}) => {
  const handleSubmit = async (payload: OriasLoginSubmitPayload) => {
    const email = payload.email.trim();
    const password = payload.password;

    if (payload.mode === 'forgot') {
      if (!email) {
        throw new Error('Masukkan alamat email Anda untuk mengirim tautan pemulihan kata sandi.');
      }
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) {
        throw new Error(error.message || 'Gagal mengirim email pemulihan kata sandi.');
      }
      onNotify?.({
        tone: 'info',
        title: 'Tautan Pemulihan Terkirim',
        message: `Periksa kotak masuk ${email} untuk mengatur ulang kata sandi Anda.`,
      });
      return;
    }

    if (!email || !password) {
      throw new Error('Harap masukkan alamat email dan kata sandi.');
    }

    if (password.length < 6) {
      throw new Error('Kata sandi minimal 6 karakter.');
    }

    if (payload.mode === 'signin') {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw new Error(error.message || 'Email atau kata sandi tidak valid.');
      }

      if (!data.session) {
        throw new Error('Sesi tidak ditemukan. Pastikan email Anda sudah terverifikasi.');
      }
      return;
    }

    // Sign Up
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: payload.fullName?.trim() || email.split('@')[0],
        },
      },
    });

    if (error) {
      throw new Error(error.message || 'Pendaftaran akun gagal. Silakan coba kembali.');
    }

    if (data.user && !data.session) {
      onNotify?.({
        tone: 'info',
        title: 'Verifikasi Email Diperlukan',
        message:
          'Akun berhasil dibuat! Silakan periksa email Anda untuk verifikasi lalu masuk kembali.',
      });
      throw new Error('Silakan verifikasi email Anda terlebih dahulu sebelum masuk.');
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}${import.meta.env.BASE_URL || '/'}`,
      },
    });
    if (error) {
      onNotify?.({
        tone: 'danger',
        title: 'Login Sosial Gagal',
        message: error.message || `Tidak dapat terhubung ke ${provider}.`,
      });
      throw error;
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      <OriasLoginPortal
        accent="orias"
        surface="page"
        mascotVariant="trio"
        showGateArch
        enableRegister
        enableSocialLogin
        showDemoFill={false}
        onSubmit={handleSubmit}
        onSocialLogin={handleSocialLogin}
        onEnterApp={(payload) => onAuthSuccess(payload)}
        footerSlot={
          <div className="mt-4 flex flex-col items-center gap-2 text-center">
            <OriasButton
              variant="outline"
              size="sm"
              iconId="chevron-left"
              onClick={onBackToHome}
            >
              Kembali ke Beranda sebagai Tamu
            </OriasButton>
            <p className="text-xs text-[#545A6E]">
              Otentikasi aman &amp; sinkronisasi profil lahir lintas perangkat via Supabase.
            </p>
          </div>
        }
      />
    </div>
  );
};
