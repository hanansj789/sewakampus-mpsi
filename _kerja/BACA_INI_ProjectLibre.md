# BACA INI — ProjectLibre Proyek Akhir SewaKampus

## 0. File final (pakai yang ini)

`04_ProjectLibre/SewaKampus_Gantt_Final.xml` — satu-satunya file Gantt yang perlu diimpor.
Berisi 30 task (6 fase, 21 paket kerja, 2 milestone), 9 resource, dan 29 assignment.

- **Name resource = inisial**: PM, DEV1, DEV2, QA, OPS (resource biaya tetap pakai nama pos).
- **Nama asli + role** ada di kolom **Group** dan **Notes** resource, mis.
  `Hanan Rizqullah (Project Manager)`. Catatan: MSPDI/ProjectLibre tidak punya field
  "RBS" native, jadi kolom Group dipakai sebagai RBS dan itulah yang tampil di Resource Sheet.
- **Mata uang Rp**: CurrencySymbol `Rp`, 0 desimal. Rate tetap angka rupiah penuh
  (75.000/jam dst), jadi total biaya 26.000.000 tanpa konversi.
- File lama (`SewaKampus_ProjectLibre_Import.xml`, `SewaKampus_ProjectLibre_Full.xml`,
  dan folder `tmp_projectlibre`) dipindah ke `_kerja/arsip_projectlibre/`.

Langkah impor: File > Import > Microsoft Project XML > pilih `SewaKampus_Gantt_Final.xml`,
lalu cek Resource Sheet (5 Work + 4 Cost), leveling, dan Set Baseline.

---

Folder ini berisi data untuk membangun file ProjectLibre proyek akhir.
File `.pod` tidak dapat dibuat dari skrip. File itu harus disimpan dari ProjectLibre
setelah impor, resource, leveling, dan baseline selesai.

## 1. Isi folder

| File | Fungsi |
|---|---|
| `SewaKampus_ProjectLibre_Import.xml` | Data impor MSPDI: 30 task, 6 fase, 21 paket kerja, 2 milestone |
| `SewaKampus_ProjectLibre_Full.xml` | Versi lengkap: 30 task + 9 resource + 29 assignment |
| `SewaKampus_ProjectLibre_Data.xlsx` | Data WBS, resource sheet, cost baseline, dan EVM |
| `SewaKampus_WBS_Jadwal.csv` | Jadwal dan CPM dalam bentuk tabel |
| `SewaKampus_Resource_Sheet.csv` | Daftar resource dan tarif |
| `SewaKampus_Cost_Baseline.csv` | PV mingguan dan kumulatif |
| `SewaKampus_Assignment.csv` | Pemetaan task ke resource dan jam |

## 2. Langkah impor

Coba `SewaKampus_ProjectLibre_Full.xml` lebih dulu. File itu sudah memuat
9 resource dan 29 assignment, jadi langkah 4 dan 5 di bawah tidak perlu dilakukan
manual. Jika resource atau assignment tidak muncul, kembali ke
`SewaKampus_ProjectLibre_Import.xml` dan ikuti langkah 4–5 secara manual.

1. Buka ProjectLibre, pilih File > Import > Microsoft Project XML.
2. Pilih SewaKampus_ProjectLibre_Import.xml, lalu tunggu proses impor selesai.
3. Periksa hierarki: 1 summary proyek, 6 summary fase, 21 paket kerja, dan 2 milestone.
4. Buka Resource Sheet, tambahkan lima tenaga kerja Work dan empat pos biaya Cost sesuai Tabel 3.
5. Isi Standard Rate per jam, Max Units, dan assign resource ke setiap task.
6. Jalankan Resource > Level Resources untuk memeriksa overallocation DEV1 dan DEV2.
7. Simpan baseline: Project > Set Baseline, pilih Baseline 1 untuk seluruh task.
8. Tampilkan Gantt Chart dengan critical path merah, lalu simpan sebagai .pod.

Catatan: pada langkah 2, pilih `SewaKampus_ProjectLibre_Full.xml` jika memakai
versi lengkap. Langkah 4 dan 5 hanya wajib jika memakai XML utama. Jika memakai
XML Full dan resource sudah muncul, lanjut ke langkah 6 (leveling) dan 7 (baseline).

## 3. Resource sheet

| Nama | Tipe | Kapasitas | Rate per Jam | Rate per Hari |
|---|---|---|---|---|
| Hanan Rizqullah (PM) | Work | 100% | Rp 75.000 / jam | Rp 600.000 / hari |
| Moch Haikal Ramadhan (DEV1) | Work | 100% | Rp 65.000 / jam | Rp 520.000 / hari |
| Fharel Sapvela Dwipa (DEV2) | Work | 100% | Rp 65.000 / jam | Rp 520.000 / hari |
| Fharel Sapvela Dwipa (QA) | Work | 100% | Rp 55.000 / jam | Rp 440.000 / hari |
| Muhammad Fazha Nararya Nugraha (Content) | Work | 50% | Rp 50.000 / jam | Rp 400.000 / hari |
| Cloud & Tools | Cost | - | Rp 1.200.000 | Paket 1 bulan |
| Domain, SSL, Email | Cost | - | Rp 400.000 | Paket 1 tahun |
| Perangkat Uji & Operasional | Cost | - | Rp 900.000 | Paket |
| Contingency Reserve | Cost | - | Rp 3.000.000 | Cadangan |

## 4. Assignment per paket kerja

| Kode | Paket Kerja | Resource | Jam | Biaya |
|---|---|---|---|---|
| 1.1.1 | Finalisasi Scope Pilot dan Backlog | Hanan Rizqullah (PM) 8 jam | 8 | Rp 600.000 |
| 1.1.2 | Setup Repo. CI/CD. dan Environment | Moch Haikal Ramadhan (DEV1) 8 jam | 8 | Rp 520.000 |
| 1.1.3 | Penyiapan Data Kampus. Kategori. dan Barang Contoh | Muhammad Fazha Nararya Nugraha (Content) 8 jam; Moch Haikal Ramadhan (DEV1) 4 jam | 12 | Rp 660.000 |
| 1.2.1 | Modul SSO Keycloak dan Sesi | Moch Haikal Ramadhan (DEV1) 16 jam | 16 | Rp 1.040.000 |
| 1.2.2 | Modul KTM Fallback dan Verifikasi Admin | Fharel Sapvela Dwipa (DEV2) 16 jam | 16 | Rp 1.040.000 |
| 1.2.3 | Modul Profil dan Peran | Moch Haikal Ramadhan (DEV1) 8 jam | 8 | Rp 520.000 |
| 1.2.4 | Audit Log dan MFA Admin | Fharel Sapvela Dwipa (DEV2) 8 jam | 8 | Rp 520.000 |
| 1.3.1 | Modul Katalog Barang dan Pencarian | Moch Haikal Ramadhan (DEV1) 16 jam | 16 | Rp 1.040.000 |
| 1.3.2 | Modul Kalender Ketersediaan | Fharel Sapvela Dwipa (DEV2) 24 jam | 24 | Rp 1.560.000 |
| 1.3.3 | Modul Unggah Foto dan Detail Barang | Moch Haikal Ramadhan (DEV1) 8 jam | 8 | Rp 520.000 |
| 1.4.1 | Modul Booking dan Persetujuan Pemilik | Fharel Sapvela Dwipa (DEV2) 16 jam | 16 | Rp 1.040.000 |
| 1.4.2 | Modul Deposit Simulasi | Moch Haikal Ramadhan (DEV1) 8 jam | 8 | Rp 520.000 |
| 1.4.3 | Modul Serah Terima OUT/RETURN | Fharel Sapvela Dwipa (DEV2) 24 jam | 24 | Rp 1.560.000 |
| 1.4.4 | Modul Review dan Rating | Moch Haikal Ramadhan (DEV1) 8 jam | 8 | Rp 520.000 |
| 1.5.1 | Unit dan Integration Test | Fharel Sapvela Dwipa (QA) 16 jam | 16 | Rp 880.000 |
| 1.5.2 | Security Check OWASP dan Uji Peran | Fharel Sapvela Dwipa (QA) 16 jam; Moch Haikal Ramadhan (DEV1) 8 jam | 24 | Rp 1.400.000 |
| 1.5.3 | UAT 5 Mahasiswa dan 1 Admin | Hanan Rizqullah (PM) 16 jam; Fharel Sapvela Dwipa (QA) 16 jam | 32 | Rp 2.080.000 |
| 1.5.4 | Perbaikan Cacat. Deployment. dan Serah Terima | Moch Haikal Ramadhan (DEV1) 16 jam; Fharel Sapvela Dwipa (DEV2) 16 jam | 32 | Rp 2.080.000 |
| 1.6.1 | Project Charter dan Rencana | Hanan Rizqullah (PM) 8 jam | 8 | Rp 600.000 |
| 1.6.2 | Monitoring dan Laporan Mingguan | Hanan Rizqullah (PM) 16 jam | 16 | Rp 1.200.000 |
| 1.6.3 | Pengelolaan Risiko dan Penutupan | Hanan Rizqullah (PM) 8 jam | 8 | Rp 600.000 |

## 5. Resource leveling

Sebelum leveling, Developer 1 memikul 60 jam pada Minggu 1 dan Developer 2 memikul
48 jam pada Minggu 2. Keduanya melewati kapasitas 40 jam. Pindahkan 20 jam pekerjaan
Developer 1 Minggu 1 ke Developer 2, lalu pindahkan 8 jam pekerjaan Developer 2 Minggu 2
ke Developer 1. Tarif kedua developer sama, sehingga total biaya tidak berubah.

## 6. Baseline

Pilih Project > Set Baseline, simpan Baseline 1 untuk seluruh task. Setelah baseline
tersimpan, tampilkan Gantt Chart dengan critical path berwarna merah. Simpan file
sebagai `ISP253_PA_Kelompok-1_SewaKampus.pod` dan ekspor PDF Gantt.

## 7. Checklist verifikasi

| Pemeriksaan | Target | Lokasi di ProjectLibre |
|---|---|---|
| WBS 3 level | 6 fase, 21 paket kerja, 2 milestone | Hierarki outline dan kode WBS |
| Dependensi | FS tanpa lag, buffer di 1.5.4 | Kolom Predecessor |
| Durasi | 20 hari kerja, 16 Nov–11 Des 2026 | Start dan Finish |
| Jalur kritis | 11 task kritis berwarna merah | Gantt Chart |
| Resource sheet | 5 Work dan 4 Cost | Resource Sheet |
| Leveling | DEV1 dan DEV2 di bawah 40 jam per minggu | Resource Usage |
| Baseline | Baseline 1 tersimpan | Project > Set Baseline |
| File akhir | .pod dan ekspor PDF | Save As |

## 8. Jika impor gagal

1. Pastikan ProjectLibre memakai versi terbaru.
2. Coba impor `SewaKampus_ProjectLibre_Data.xlsx` atau input manual dari `SewaKampus_WBS_Jadwal.csv`.
3. Periksa kalender proyek: Senin–Jumat, 8 jam per hari.
4. Jika tanggal bergeser, periksa hari libur dan dependensi.
5. Jika overallocation tetap muncul, periksa Max Units dan assignment ganda.
