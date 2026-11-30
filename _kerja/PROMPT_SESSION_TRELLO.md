# PROMPT SESSION BARU — MEMBUAT BOARD TRELLO SEWAKAMPUS

Kamu adalah agent OpenCode yang bekerja di workspace MPSI. Tugasmu membuat board Trello untuk proyek akhir SewaKampus menggunakan Playwright. Saya sudah login ke Trello di browser. Jangan minta password, jangan logout, dan jangan buka incognito atau session baru.

Jika halaman Trello menampilkan login, CAPTCHA, verifikasi email, atau meminta kredensial, berhenti dan minta saya menyelesaikannya dulu. Jangan mencoba menebak atau mengisi kredensial.

## Konteks proyek

- Mata kuliah: Manajemen Proyek Sistem Informasi (MPSI)
- Kelompok: 1
- Proyek: Implementasi Pilot MVP SewaKampus
- Board yang dibuat: **SewaKampus MVP Pilot | Kelompok 1**
- Periode: 16 November – 11 Desember 2026 (20 hari kerja)
- Jumlah kartu: 21 kartu, satu kartu per paket kerja

## Sumber data

Baca dua file ini dari workspace:

- `D:\1. Kuliah 24\5. Semester 5\MPSI\PROYEK AKHIR\SewaKampus\03_Trello\Trello_Kartu_SewaKampus.csv`
- `D:\1. Kuliah 24\5. Semester 5\MPSI\PROYEK AKHIR\SewaKampus\_kerja\Trello_Blueprint_SewaKampus.md`

CSV adalah sumber utama. Setiap baris berisi:

`List, Kode WBS, Kartu, Label, PIC, Due Date, Estimasi (jam), Checklist 1, Checklist 2, Checklist 3`

Gunakan 21 baris itu sebagai daftar kartu final. Jangan mengarang kartu baru dan jangan mengurangi kartu.

## Mapping peran ke anggota

Kolom `PIC` di CSV sudah berisi nama anggota. Gunakan nama itu langsung saat menambahkan member ke kartu. Tabel berikut menjadi rujukan peran:

| Peran | Nama Trello | Jabatan |
|---|---|---|
| Project Manager / Analyst | Hanan Rizqullah | Ketua / Project Manager |
| Fullstack Developer 1 | Moch Haikal Ramadhan | Penyusun WBS dan Jadwal |
| Fullstack Developer 2 | Fharel Sapvela Dwipa | Penyusun Estimasi dan QA |
| UI/UX Designer & QA | Fharel Sapvela Dwipa | Penyusun Estimasi dan QA |
| Content & Campus Ops | Muhammad Fazha Nararya Nugraha | Analis Kebutuhan |

Keempat nama di atas harus menjadi member board. Jika ada role yang tidak ada di CSV, abaikan.

Catatan: Fharel memegang Fullstack Developer 2 dan UI/UX Designer & QA. Jika saya meminta pembagian lain, ikuti instruksi saya saat itu.

## Struktur board

Buat list dengan urutan:

1. Backlog
2. Sprint 1
3. Sprint 2
4. Sprint 3
5. Sprint 4
6. Review
7. Done

Buat label board:

| Label | Warna |
|---|---|
| Kritis | merah |
| Backend | teal |
| Frontend | biru |
| QA | ungu |
| PM | oranye |
| Konten | hijau |

## Tugas

1. Buka `https://trello.com` dan pastikan saya sudah login.
2. Buat board baru bernama **SewaKampus MVP Pilot | Kelompok 1**.
3. Buat tujuh list di atas dengan urutan yang benar.
4. Buat enam label dengan nama dan warna yang benar.
5. Tambahkan keempat anggota sebagai member board. Jika Trello meminta email atau undangan, berhenti dan minta saya menambahkannya manual.
6. Buat 21 kartu dari CSV. Untuk setiap kartu:
   - Judul: `KODE - NAMA`, contoh `1.1.1 - Finalisasi Scope Pilot dan Backlog`.
   - List: sesuai kolom `List`.
   - Label: pecah kolom `Label` berdasarkan koma, lalu pasang setiap label. Contoh `Kritis, PM, Dokumen` menjadi tiga label.
   - Due date: sesuai kolom `Due Date`.
   - Member: sesuai kolom `PIC` di CSV, yang sudah berisi nama anggota.
   - Checklist: tiga butir dari kolom `Checklist 1`, `Checklist 2`, dan `Checklist 3`.
7. Setelah semua kartu dibuat, verifikasi:
   - Total kartu = 21.
   - Sprint 1 = 12 kartu.
   - Sprint 2 = 4 kartu.
   - Sprint 3 = 3 kartu.
   - Sprint 4 = 2 kartu.
   - Backlog, Review, dan Done kosong pada awalnya.
8. Ambil screenshot board dan simpan ke:
   `D:\1. Kuliah 24\5. Semester 5\MPSI\PROYEK AKHIR\SewaKampus\_kerja\screenshot_trello.png`
9. Laporkan URL board, jumlah kartu per list, dan daftar hambatan jika ada.

## Aturan kerja

- Gunakan browser/Playwright yang sudah terbuka. Jangan membuka session atau profil baru.
- Gunakan UI Trello lewat Playwright, bukan API Trello atau script HTTP.
- Jangan menghapus, mengganti nama, atau mengubah board lain.
- Jangan mengubah kartu yang sudah ada di board lain.
- Jangan minta kredensial, OTP, atau password.
- Jika selector gagal, tunggu sebentar, cari selector alternatif, dan verifikasi elemen sebelum klik.
- Kerjakan per list. Setelah satu list selesai, cek jumlah kartu sebelum lanjut.
- Untuk due date, gunakan date picker Trello. Jika input teks tidak diterima, buka menu kartu > Dates dan isi manual.
- Untuk checklist, buka kartu > Checklist > Add checklist, lalu isi tiga item.
- Untuk member, buka kartu > Members, lalu pilih nama sesuai mapping.
- Jika Trello membatasi jumlah aksi atau meminta verifikasi, berhenti dan laporkan.

## Format laporan akhir

Setelah selesai, kirim:

1. URL board.
2. Jumlah kartu per list.
3. Jumlah kartu yang sudah punya label, due date, member, dan checklist.
4. Path screenshot.
5. Daftar kartu atau elemen yang gagal dibuat.
