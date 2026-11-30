# Blueprint Trello — SewaKampus MVP Pilot

**Board:** SewaKampus MVP Pilot | Kelompok 1  
**Mata kuliah:** Manajemen Proyek Sistem Informasi  
**Periode:** 16 November – 11 Desember 2026 (20 hari kerja)  
**Jumlah kartu:** 21 kartu, satu kartu per paket kerja

## 1. Cara membuat board

1. Buat board baru dengan nama **SewaKampus MVP Pilot | Kelompok 1**.
2. Buat tujuh list berurutan: Backlog, Sprint 1, Sprint 2, Sprint 3, Sprint 4, Review, Done.
3. Buat enam label: Kritis (merah), Backend (teal), Frontend (biru), QA (ungu), PM (oranye), Konten (hijau).
4. Buat 21 kartu sesuai daftar di bawah. Pindahkan kartu ke list sprint yang tertulis.
5. Isi anggota, due date, dan checklist tiga butir pada setiap kartu.
6. Gunakan aturan Done: kartu hanya boleh masuk Done setelah quality gate lulus dan bukti diunggah.

## 2. Struktur list

| List | Fungsi |
|---|---|
| Backlog | Seluruh paket kerja yang belum masuk sprint aktif |
| Sprint 1 | Fondasi, identity, katalog, dan manajemen proyek (Hari 1–5) |
| Sprint 2 | Audit log, booking, deposit, dan security check (Hari 6–10) |
| Sprint 3 | Handover, review, dan integration test (Hari 11–16) |
| Sprint 4 | UAT, perbaikan, deployment, dan serah terima (Hari 17–20) |
| Review | Kartu yang menunggu verifikasi quality gate |
| Done | Kartu yang sudah lulus gate dan dihitung sebagai EV |

## 3. Label

| Label | Warna | Arti |
|---|---|---|
| Kritis | `#C0392B` | Berada di jalur kritis; keterlambatan menunda sign-off |
| Backend | `#0F766E` | Pekerjaan developer dan API |
| Frontend | `#2563EB` | Pekerjaan antarmuka dan integrasi tampilan |
| QA | `#7C3AED` | Pengujian, keamanan, dan quality gate |
| PM | `#B45309` | Perencanaan, koordinasi, dan dokumentasi |
| Konten | `#047857` | Data kampus, katalog, dan review konten |

## 4. Daftar kartu

### Sprint 1 (12 kartu)

#### 1.1.1 — Finalisasi Scope Pilot dan Backlog

- **List:** Sprint 1
- **Label:** Kritis, PM, Dokumen
- **PIC:** Hanan Rizqullah
- **Due date:** 16 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Kunci daftar fitur MVP dan out-of-scope
  - [ ] Prioritaskan 21 paket kerja
  - [ ] Sign-off scope oleh sponsor

#### 1.1.2 — Setup Repo, CI/CD, dan Environment

- **List:** Sprint 1
- **Label:** Backend, Setup
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 17 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Buat repo dan branch protection
  - [ ] Konfigurasi CI lint dan test
  - [ ] Siapkan staging dan variabel lingkungan

#### 1.1.3 — Penyiapan Data Kampus, Kategori, dan Barang Contoh

- **List:** Sprint 1
- **Label:** Kritis, Konten, Setup
- **PIC:** Muhammad Fazha Nararya Nugraha
- **Due date:** 17 November 2026
- **Estimasi:** 12 jam
- **Checklist:**
  - [ ] Kumpulkan 20 barang contoh
  - [ ] Isi kategori, deskripsi, dan harga sewa
  - [ ] Validasi foto dan data pemilik

#### 1.2.1 — Modul SSO Keycloak dan Sesi

- **List:** Sprint 1
- **Label:** Backend, Modul
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 19 November 2026
- **Estimasi:** 16 jam
- **Checklist:**
  - [ ] Konfigurasi realm dan client OIDC
  - [ ] Implementasi Authorization Code + PKCE
  - [ ] Uji login, logout, dan sesi kedaluwarsa

#### 1.2.2 — Modul KTM Fallback dan Verifikasi Admin

- **List:** Sprint 1
- **Label:** Backend, Modul
- **PIC:** Fharel Sapvela Dwipa
- **Due date:** 23 November 2026
- **Estimasi:** 16 jam
- **Checklist:**
  - [ ] Buat formulir unggah KTM
  - [ ] Buat antrean verifikasi admin
  - [ ] Uji 10 pengajuan KTM

#### 1.2.3 — Modul Profil dan Peran

- **List:** Sprint 1
- **Label:** Backend, Modul
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 20 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Buat halaman profil mahasiswa
  - [ ] Petakan lima peran
  - [ ] Uji akses per peran

#### 1.3.1 — Modul Katalog Barang dan Pencarian

- **List:** Sprint 1
- **Label:** Kritis, Frontend, Modul
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 19 November 2026
- **Estimasi:** 16 jam
- **Checklist:**
  - [ ] Buat grid katalog dan filter kategori
  - [ ] Implementasi pencarian kata kunci
  - [ ] Uji 20 barang contoh

#### 1.3.2 — Modul Kalender Ketersediaan

- **List:** Sprint 1
- **Label:** Kritis, Backend, Modul
- **PIC:** Fharel Sapvela Dwipa
- **Due date:** 24 November 2026
- **Estimasi:** 24 jam
- **Checklist:**
  - [ ] Tampilkan kalender per barang
  - [ ] Blokir tanggal dari booking aktif
  - [ ] Uji 20 kasus tanggal

#### 1.3.3 — Modul Unggah Foto dan Detail Barang

- **List:** Sprint 1
- **Label:** Frontend, Modul
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 20 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Unggah hingga lima foto
  - [ ] Kompresi dan validasi ukuran
  - [ ] Buat halaman detail barang

#### 1.6.1 — Project Charter dan Rencana

- **List:** Sprint 1
- **Label:** PM, Dokumen
- **PIC:** Hanan Rizqullah
- **Due date:** 16 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Susun project charter
  - [ ] Kunci baseline jadwal dan biaya
  - [ ] Distribusikan rencana ke tim

#### 1.6.2 — Monitoring dan Laporan Mingguan

- **List:** Sprint 1
- **Label:** PM, Dokumen
- **PIC:** Hanan Rizqullah
- **Due date:** 18 November 2026
- **Estimasi:** 16 jam
- **Checklist:**
  - [ ] Jalankan rapat mingguan
  - [ ] Perbarui progres dan EVM
  - [ ] Eskalasi hambatan

#### 1.6.3 — Pengelolaan Risiko dan Penutupan

- **List:** Sprint 1
- **Label:** PM, Dokumen
- **PIC:** Hanan Rizqullah
- **Due date:** 17 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Review risk register
  - [ ] Perbarui contingency
  - [ ] Arsipkan dokumen penutupan

### Sprint 2 (4 kartu)

#### 1.2.4 — Audit Log dan MFA Admin

- **List:** Sprint 2
- **Label:** Backend, Modul
- **PIC:** Fharel Sapvela Dwipa
- **Due date:** 24 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Catat aksi admin dan login
  - [ ] Aktifkan MFA untuk admin
  - [ ] Uji jejak audit

#### 1.4.1 — Modul Booking dan Persetujuan Pemilik

- **List:** Sprint 2
- **Label:** Kritis, Backend, Modul
- **PIC:** Fharel Sapvela Dwipa
- **Due date:** 26 November 2026
- **Estimasi:** 16 jam
- **Checklist:**
  - [ ] Buat formulir tanggal sewa
  - [ ] Kirim permintaan ke pemilik
  - [ ] Sediakan aksi setujui dan tolak

#### 1.4.2 — Modul Deposit Simulasi

- **List:** Sprint 2
- **Label:** Kritis, Backend, Modul
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 27 November 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Hitung deposit dari harga sewa
  - [ ] Catat status deposit
  - [ ] Uji pengembalian deposit

#### 1.5.2 — Security Check OWASP dan Uji Peran

- **List:** Sprint 2
- **Label:** QA, Test
- **PIC:** Fharel Sapvela Dwipa
- **Due date:** 26 November 2026
- **Estimasi:** 24 jam
- **Checklist:**
  - [ ] Uji OWASP API Top 10 dasar
  - [ ] Uji 20 kasus akses negatif
  - [ ] Review audit log dan perbaikan

### Sprint 3 (3 kartu)

#### 1.4.3 — Modul Serah Terima OUT/RETURN

- **List:** Sprint 3
- **Label:** Kritis, Backend, Modul
- **PIC:** Fharel Sapvela Dwipa
- **Due date:** 2 Desember 2026
- **Estimasi:** 24 jam
- **Checklist:**
  - [ ] Buat formulir handover OUT
  - [ ] Buat formulir RETURN dengan foto kondisi
  - [ ] Uji 10 skenario handover

#### 1.4.4 — Modul Review dan Rating

- **List:** Sprint 3
- **Label:** Kritis, Frontend, Modul
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 3 Desember 2026
- **Estimasi:** 8 jam
- **Checklist:**
  - [ ] Buat review setelah RETURN
  - [ ] Simpan rating 1–5 dan komentar
  - [ ] Sediakan moderasi review admin

#### 1.5.1 — Unit dan Integration Test

- **List:** Sprint 3
- **Label:** Kritis, QA, Test
- **PIC:** Fharel Sapvela Dwipa
- **Due date:** 7 Desember 2026
- **Estimasi:** 16 jam
- **Checklist:**
  - [ ] Jalankan unit test modul inti
  - [ ] Jalankan integration test alur booking
  - [ ] Catat dan tutup defect

### Sprint 4 (2 kartu)

#### 1.5.3 — UAT 5 Mahasiswa dan 1 Admin

- **List:** Sprint 4
- **Label:** Kritis, PM, Test
- **PIC:** Hanan Rizqullah
- **Due date:** 9 Desember 2026
- **Estimasi:** 32 jam
- **Checklist:**
  - [ ] Siapkan skenario UAT
  - [ ] Jalankan lima sesi mahasiswa dan satu admin
  - [ ] Kumpulkan sign-off pengguna

#### 1.5.4 — Perbaikan Cacat, Deployment, dan Serah Terima

- **List:** Sprint 4
- **Label:** Kritis, Backend, Deploy
- **PIC:** Moch Haikal Ramadhan
- **Due date:** 11 Desember 2026
- **Estimasi:** 32 jam
- **Checklist:**
  - [ ] Perbaiki cacat prioritas
  - [ ] Deploy ke produksi
  - [ ] Serah terima dan dokumentasi

## 5. Aturan pemindahan kartu

| Posisi | Syarat |
|---|---|
| Backlog | Kartu sudah dibuat, belum masuk sprint aktif |
| Sprint | Kartu masuk sesuai jadwal dan PIC sudah ditentukan |
| Review | Pekerjaan selesai, bukti gate diunggah |
| Done | Quality gate lulus, progress di ProjectLibre diperbarui |

## 6. Bukti yang diunggah ke kartu

- Screenshot atau tautan hasil uji.
- Catatan defect dan status perbaikan.
- Tangkapan layar ProjectLibre untuk kartu 1.5.4.
- Sign-off pengguna untuk kartu 1.5.3.
