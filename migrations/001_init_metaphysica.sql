-- ============================================================================
-- DATABASE PROYEK: metaphysica (TiDB Cloud Serverless / MySQL 8 Compatible)
-- Terhubung secara logis ke orias_global.users(id) melalui kolom user_id
-- ============================================================================
CREATE DATABASE IF NOT EXISTS metaphysica
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 1. Daftar Profil Kelahiran Milik Akun (1 akun boleh menyimpan banyak profil)
-- CATATAN DOMAIN:
--   Waktu lahir tidak diketahui WAJIB disimpan sebagai birth_time = NULL dan is_time_unknown = TRUE.
--   Jangan pernah menyimpan '00:00' untuk waktu lahir yang tidak diketahui.
CREATE TABLE IF NOT EXISTS metaphysica.birth_profiles (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  name VARCHAR(120) NOT NULL,
  relationship VARCHAR(32) NOT NULL DEFAULT 'Myself',
  birth_date CHAR(10) NOT NULL,
  birth_time CHAR(5) NULL,
  is_time_unknown BOOLEAN NOT NULL DEFAULT FALSE,
  birth_place VARCHAR(160) NOT NULL,
  country VARCHAR(120) NOT NULL,
  latitude DOUBLE NOT NULL,
  longitude DOUBLE NOT NULL,
  timezone VARCHAR(64) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_bp_user (user_id)
);

-- 2. Pengaturan Akun Metaphysica (Menentukan 1 Profil Utama untuk Peta Metafisika Global)
CREATE TABLE IF NOT EXISTS metaphysica.user_settings (
  user_id CHAR(36) PRIMARY KEY,
  primary_birth_profile_id CHAR(36) NULL,
  visible_systems_json JSON NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_meta_settings_primary
    FOREIGN KEY (primary_birth_profile_id)
    REFERENCES metaphysica.birth_profiles(id)
    ON DELETE SET NULL
);

-- 3. Snapshot Ringkasan Hasil Chart Per Profil & Per Sistem (Agar pindah Profil A <-> B instan)
CREATE TABLE IF NOT EXISTS metaphysica.profile_system_snapshots (
  birth_profile_id CHAR(36) NOT NULL,
  system_id ENUM('astrology', 'human-design', 'numerology', 'tzolkin', 'bazi', 'zi-wei-dou-shu') NOT NULL,
  chart_type_id VARCHAR(64) NULL,
  snapshot_json JSON NOT NULL,
  calculated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (birth_profile_id, system_id),
  CONSTRAINT fk_snap_profile
    FOREIGN KEY (birth_profile_id)
    REFERENCES metaphysica.birth_profiles(id)
    ON DELETE CASCADE
);

-- 4. Log Bacaan Chart Per User (Untuk total Bacaan Chart, Streak Harian & pemicu Quest)
CREATE TABLE IF NOT EXISTS metaphysica.chart_readings (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  birth_profile_id CHAR(36) NULL,
  system_id ENUM('astrology', 'human-design', 'numerology', 'tzolkin', 'bazi', 'zi-wei-dou-shu') NOT NULL,
  chart_type_id VARCHAR(64) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_readings_user_time (user_id, created_at),
  CONSTRAINT fk_readings_profile
    FOREIGN KEY (birth_profile_id)
    REFERENCES metaphysica.birth_profiles(id)
    ON DELETE SET NULL
);
