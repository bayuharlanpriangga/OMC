# Dokumentasi Database & Backend — Metaphysica

Dokumen ini menjadi acuan resmi untuk database **`metaphysica`** (TiDB Cloud Serverless / MySQL 8) dan layanan backend terpisah **`metaphysica-api`**, termasuk mekanisme sinkronisasi ke **`orias-global`**.

---

## 1. Gambaran Arsitektur

```text
[Web Metaphysica (Frontend)]
   │
   ├── Auth, Profil Global, Bloop, Skin, Quest UI ──▶ [orias-global API] ──▶ DB: orias_global
   │
   └── Birth Profiles, Settings, Readings & Snapshots ──▶ [metaphysica-api] ──▶ DB: metaphysica
                                                                 │
                                                                 │ (Server-to-Server + X-Orias-Internal-Key)
                                                                 ├──▶ POST /internal/quests/events (chart.calculated)
                                                                 └──▶ PUT  /internal/ecosystems/metaphysica/stats/:userId
```

- **Autentikasi:** `metaphysica-api` tidak membuat sistem login sendiri. Setiap request dari frontend wajib menyertakan `Authorization: Bearer <access_token>` yang diterbitkan oleh `orias-global`, lalu diverifikasi memakai `JWT_SECRET` (atau public key) yang sama untuk mendapatkan `user_id` (`sub`).
- **Kalkulasi Chart:** Semua perhitungan astronomis dan metafisika (`astrology`, `human-design`, `numerology`, `tzolkin`, `bazi`, `zi-wei-dou-shu`) tetap berjalan di sisi frontend untuk performa cepat dan nol beban CPU server. Backend menyimpan profil kelahiran, pengaturan profil utama, snapshot ringkasan hasil chart, dan log bacaan.

---

## 2. Skema Database (`metaphysica`)

File migrasi SQL lengkap tersedia di [`migrations/001_init_metaphysica.sql`](../migrations/001_init_metaphysica.sql).

### 2.1. `metaphysica.birth_profiles`
Menyimpan seluruh daftar profil kelahiran milik satu akun (1 user boleh menyimpan banyak profil: diri sendiri, pasangan, keluarga, teman, dll.).

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `CHAR(36)` PK | UUID profil kelahiran |
| `user_id` | `CHAR(36)` NOT NULL | Merujuk ke `orias_global.users.id` (di-index `idx_bp_user`) |
| `name` | `VARCHAR(120)` | Nama profil |
| `relationship` | `VARCHAR(32)` | `'Myself' \| 'Someone Else' \| 'Family' \| 'Partner' \| 'Friend' \| 'Other'` |
| `birth_date` | `CHAR(10)` | Format ISO `YYYY-MM-DD` |
| `birth_time` | `CHAR(5)` NULL | Format `HH:mm` atau **`NULL`** jika waktu lahir tidak diketahui |
| `is_time_unknown` | `BOOLEAN` | `TRUE` jika waktu lahir tidak diketahui |
| `birth_place` | `VARCHAR(160)` | Nama kota kelahiran |
| `country` | `VARCHAR(120)` | Nama negara |
| `latitude` | `DOUBLE` | Garis lintang |
| `longitude` | `DOUBLE` | Garis bujur |
| `timezone` | `VARCHAR(64)` | IANA Timezone (contoh: `Asia/Jakarta`) |
| `created_at` | `TIMESTAMP` | Waktu dibuat |
| `updated_at` | `TIMESTAMP` | Waktu terakhir diubah |

> **Aturan Domain Kritis:** Waktu lahir tidak diketahui **WAJIB** disimpan sebagai `birth_time = NULL` dan `is_time_unknown = TRUE`. Jangan pernah mengubah waktu tidak diketahui menjadi `"00:00"`, karena `"00:00"` berarti tepat tengah malam yang diketahui.

---

### 2.2. `metaphysica.user_settings`
Menyimpan pengaturan khusus akun di ekosistem Metaphysica, terutama penentuan **1 Profil Kelahiran Utama (Showcase)** yang hasilnya ditampilkan pada kartu **Peta Metafisika** di Profil Global.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `user_id` | `CHAR(36)` PK | 1 baris per akun (`orias_global.users.id`) |
| `primary_birth_profile_id` | `CHAR(36)` NULL FK | Merujuk ke `birth_profiles.id` (`ON DELETE SET NULL`). Menjamin maksimal 1 profil utama per akun. |
| `visible_systems_json` | `JSON` NULL | Opsional: array sistem yang boleh tampil di profil publik, misal `["astrology","human-design","numerology","tzolkin","bazi","zi-wei-dou-shu"]` |
| `updated_at` | `TIMESTAMP` | Waktu terakhir diperbarui |

---

### 2.3. `metaphysica.profile_system_snapshots`
Menyimpan ringkasan hasil kalkulasi terakhir untuk setiap pasangan `(birth_profile_id, system_id)`.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `birth_profile_id` | `CHAR(36)` PK, FK | Merujuk ke `birth_profiles.id` (`ON DELETE CASCADE`) |
| `system_id` | `ENUM` PK | `'astrology' \| 'human-design' \| 'numerology' \| 'tzolkin' \| 'bazi' \| 'zi-wei-dou-shu'` |
| `chart_type_id` | `VARCHAR(64)` NULL | Khusus sistem ber-tipe chart (contoh Astrology: `'natal'`, `'draconic'`, dll.). Untuk Peta Metafisika utamakan `'natal'`. |
| `snapshot_json` | `JSON` NOT NULL | Ringkasan penempatan utama sistem tersebut (lihat Bagian 4) |
| `calculated_at` | `TIMESTAMP` | Waktu terakhir dihitung |

---

### 2.4. `metaphysica.chart_readings`
Mencatat riwayat aktivitas kalkulasi chart per akun (`user_id`) untuk menghitung total **Bacaan Chart**, **Streak Harian (`current_streak` & `longest_streak`)**, dan menghasilkan `event_dedupe_key` unik saat melapor ke Quest Engine `orias-global`.

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `CHAR(36)` PK | UUID log bacaan (dipakai juga untuk `event_dedupe_key`) |
| `user_id` | `CHAR(36)` NOT NULL | Pemilik akun (di-index `idx_readings_user_time`) |
| `birth_profile_id` | `CHAR(36)` NULL FK | Profil yang dihitung (`ON DELETE SET NULL` agar riwayat & total bacaan tidak hilang jika profil dihapus) |
| `system_id` | `ENUM` NOT NULL | Salah satu dari 6 sistem Metaphysica |
| `chart_type_id` | `VARCHAR(64)` NULL | Tipe chart (misal `'natal'`, `'solar-return'`) |
| `created_at` | `TIMESTAMP` | Waktu kalkulasi dilakukan |

---

## 3. Alur Profil Utama (Showcase) & Sinkronisasi ke `orias-global`

1. **User membuat profil kelahiran pertama:**
   - Jika `user_settings.primary_birth_profile_id` masih `NULL`, backend otomatis menetapkan profil pertama tersebut sebagai profil utama.
2. **User menghitung chart untuk Profil A (`POST /readings`):**
   - Simpan 1 baris baru di `metaphysica.chart_readings` (menambah hitungan `chart_readings` & memperbarui streak akun).
   - `UPSERT` (`INSERT ... ON DUPLICATE KEY UPDATE`) ringkasan hasil ke `metaphysica.profile_system_snapshots` untuk `(birth_profile_id, system_id)`.
   - Kirim event `chart.calculated` ke `orias-global` (`POST /internal/quests/events`) dengan `event_dedupe_key: "metaphysica:reading:<reading_id>"` agar quest aktif terpicu.
   - Jika `birth_profile_id == user_settings.primary_birth_profile_id`, rakit ulang `summary_json` dari seluruh snapshot milik profil tersebut lalu kirim ke `orias-global` (`PUT /internal/ecosystems/metaphysica/stats/:userId`).
3. **User mengganti Profil Utama dari Profil A → Profil B (`PUT /settings`):**
   - Validasi bahwa Profil B benar milik `user_id` yang sedang login.
   - Update `user_settings.primary_birth_profile_id = <profile_B_id>`.
   - Ambil seluruh baris `profile_system_snapshots` milik Profil B + agregat `chart_readings` milik `user_id`.
   - Push `summary_json` terbaru ke `orias-global` (`PUT /internal/ecosystems/metaphysica/stats/:userId`).
   - Hasilnya: kartu **Peta Metafisika** di halaman Profil Global seketika berpindah menampilkan hasil chart **Profil B**, sementara jumlah total bacaan chart dan streak akun tetap terjaga.
4. **User mengedit tanggal/waktu/lokasi Profil B (`PUT /birth-profiles/:id`):**
   - Jika data lahir inti berubah (`birth_date`, `birth_time`, `is_time_unknown`, `latitude`, `longitude`, `timezone`), hapus snapshot lama milik Profil B (`DELETE FROM profile_system_snapshots WHERE birth_profile_id = ?`) agar data lama yang sudah tidak akurat tidak tampil di Stat Global, lalu sinkronkan ulang setelah user menghitung chart terbarunya (atau frontend langsung memicu kalkulasi ulang snapshot).

---

## 4. Kontrak Struktur `snapshot_json` (Per Sistem) & `summary_json` (Global)

### 4.1. Isi `profile_system_snapshots.snapshot_json` per `system_id`

**`astrology`** *(prioritaskan chart type `'natal'` untuk showcase)*
```json
{
  "sun": { "sign": "Leo", "degree": 14 },
  "moon": { "sign": "Pisces", "degree": 22 },
  "ascendant": { "sign": "Scorpio", "degree": 8 },
  "mercury": { "sign": "Virgo", "degree": 3 },
  "venus": { "sign": "Libra", "degree": 19 },
  "mars": { "sign": "Aries", "degree": 27 }
}
```

**`human-design`**
```json
{
  "type": "Manifesting Generator",
  "profile": "6/2",
  "authority": "Sacral",
  "definition": "Single Definition",
  "active_channels": [
    { "code": "20-34", "name": "Charisma" },
    { "code": "13-33", "name": "Prodigal" }
  ]
}
```

**`numerology`**
```json
{
  "life_path": 4,
  "archetype": "Sang Pembangun",
  "expression": 7,
  "soul_urge": 2,
  "birth_date_label": "14 · 08 · 1998"
}
```

**`tzolkin`**
```json
{
  "kin": 147,
  "solar_seal": "Blue Hand",
  "galactic_tone": 4,
  "tone_name": "Self-Existing"
}
```

**`bazi`**
```json
{
  "day_master": "Jia Wood",
  "pillars": {
    "year": { "stem": "Wu", "branch": "Yin" },
    "month": { "stem": "Geng", "branch": "Shen" },
    "day": { "stem": "Jia", "branch": "Chen" },
    "hour": null
  }
}
```

**`zi-wei-dou-shu`**
```json
{
  "life_palace_branch": "Wu",
  "major_stars": ["Zi Wei", "Tian Fu"],
  "five_element_bureau": "Fire 6th Bureau"
}
```

### 4.2. Bentuk `summary_json` yang Dikirim ke `orias_global.user_ecosystem_stats`
```json
{
  "primary_birth_profile_id": "uuid-profile-b",
  "primary_profile_name": "Bayu",
  "active_systems_count": 6,
  "chart_readings_count": 34,
  "systems": {
    "astrology": { "...": "isi snapshot_json astrology" },
    "human-design": { "...": "isi snapshot_json human-design" },
    "numerology": { "...": "isi snapshot_json numerology" },
    "tzolkin": { "...": "isi snapshot_json tzolkin" },
    "bazi": { "...": "isi snapshot_json bazi" },
    "zi-wei-dou-shu": { "...": "isi snapshot_json zi-wei-dou-shu" }
  }
}
```

---

## 5. Rancangan Endpoint REST API (`metaphysica-api`)

Semua endpoint di bawah (kecuali `/health`) wajib menyertakan header `Authorization: Bearer <jwt_from_orias_global>`.

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/health` | Cek status server & koneksi database `metaphysica` |
| `GET` | `/birth-profiles` | Ambil semua profil kelahiran milik user + tandai mana yang menjadi `primary_birth_profile_id` |
| `POST` | `/birth-profiles` | Tambah profil kelahiran baru (otomatis jadi profil utama jika user belum punya) |
| `PUT` | `/birth-profiles/:id` | Ubah profil kelahiran (validasi kepemilikan `user_id`) |
| `DELETE` | `/birth-profiles/:id` | Hapus profil kelahiran (jika itu profil utama, set `primary_birth_profile_id` ke profil tersisa atau `NULL` & sync ulang ke `orias-global`) |
| `GET` | `/settings` | Ambil `primary_birth_profile_id` dan `visible_systems_json` |
| `PUT` | `/settings` | Ganti **Profil Utama (Showcase)** ke Profil A/B/C atau ubah sistem yang ditampilkan → langsung sync `summary_json` ke `orias-global` |
| `POST` | `/readings` | Catat hasil kalkulasi chart: simpan `chart_readings`, upsert `profile_system_snapshots`, kirim event `chart.calculated` ke `orias-global`, dan update `summary_json` jika yang dihitung adalah Profil Utama |
| `GET` | `/stats/me` | Ambil ringkasan stat Metaphysica user (total bacaan, streak, dan snapshot Profil Utama saat ini) |

---

## 6. Environment Variables (`metaphysica-api/.env`)

```env
PORT=8081
TIDB_HOST=gateway01.ap-southeast-1.prod.aws.tidbcloud.com
TIDB_PORT=4000
TIDB_USER=3ZnaNFbxrKuaab4.root
TIDB_PASSWORD=PASSWORD_TIDB_KAMU
TIDB_DATABASE=metaphysica

# Wajib sama persis dengan JWT_SECRET di orias-global
JWT_SECRET=JWT_SECRET_YANG_SAMA_DENGAN_ORIAS_GLOBAL

# Untuk komunikasi server-to-server ke orias-global
ORIAS_GLOBAL_API_URL=https://orias-global.onrender.com
ORIAS_INTERNAL_API_KEY=INTERNAL_KEY_YANG_SAMA_DENGAN_ORIAS_GLOBAL

ALLOWED_ORIGINS=http://localhost:3000,https://omc-o.vercel.app
```
