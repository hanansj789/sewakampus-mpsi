# SewaKampus — MPSI Kelompok 1

Proyek akhir **Manajemen Proyek Sistem Informasi (MPSI)**: rencana manajemen proyek terintegrasi untuk implementasi **SewaKampus**, marketplace penyewaan barang antar-mahasiswa.

| Item | Isi |
|---|---|
| Mata kuliah | Manajemen Proyek Sistem Informasi |
| Kelompok | 1 |
| Periode | 16 November – 11 Desember 2026 (20 hari kerja) |
| Anggota | Hanan Rizqullah (F1E124017) · Moch Haikal Ramadhan (F1E124047) · Fharel Sapvela Dwipa (F1E124048) · Muhammad Fazha Nararya Nugraha (F1E124041) |
| Dosen | Dr. Dedy Setiawan, S.Kom., M.IT. · Ari Andrianti, S.Kom., M.Kom. · Miranty Yudistira, S.S.I., M.Kom. |

## Isi repositori

| Folder | Isi |
|---|---|
| `01_Laporan` | Laporan proyek akhir (DOCX + PDF, 29 halaman) |
| `02_RAB` | RAB `RAB_SewaKampus.xlsx` — 6 sheet: Ringkasan, RAB SDM, RAB Non SDM, Rekap Fase, Kurva S, Beban Peran |
| `03_Trello` | Data kartu Trello (CSV, 24 kartu: 21 kerja + 3 milestone, status/progress) |
| `04_ProjectLibre` | `ISP253_PA_Kelompok-1_SewaKampus.pod` (Baseline 1, terverifikasi), XML 31 task/3 milestone/30 assignment, resource sheet, WBS/jadwal, cost baseline |
| `05_PPT` | Deck presentasi 16 slide (PPTX/PDF) + naskah presentasi (DOCX) |
| `_kerja` | Berkas kerja: blueprint Trello, panduan ProjectLibre, arsip XML, dan proyek sumber deck (SVG + spec) |

## Angka kunci

- WBS: 6 fase, 21 paket kerja, 3 milestone; 31 task ProjectLibre; 3 level (1.0 → 1.1 → 1.1.1); 30 assignment; 11 paket kerja kritis
- Durasi: 20 hari kerja; 316 jam kerja
- BAC: Rp 26.000.000 — SDM Rp 20.500.000 + Material Rp 2.500.000 + alokasi cadangan Rp 3.000.000
- Biaya non-SDM: Rp 5.500.000 (Cloud Rp 1.200.000, Domain Rp 400.000, Perangkat Rp 900.000, cadangan Rp 3.000.000) dicatat lewat 4 resource Material; Fixed Cost task Rp 0 agar tidak dobel hitung
- PV kumulatif: Rp 10,04 jt · 15,08 jt · 20,60 jt · 26,00 jt
- Simulasi EVM minggu 2: SPI 0,942 · CPI 0,922 · EAC Rp 28.197.183

## Cara membuka

1. **Laporan**: buka `01_Laporan/Laporan_Proyek_Akhir_SewaKampus_Kelompok-1.pdf`.
2. **Presentasi**: buka `05_PPT/SewaKampus_MPSI_Deck.pptx`; naskah ada di `05_PPT/Naskah_Presentasi_SewaKampus.docx`.
3. **ProjectLibre**: `File > Open` berkas `.pod` untuk melihat jadwal + Baseline 1 (disarankan). Jika memakai `File > Import > Microsoft Project XML` dengan `04_ProjectLibre/SewaKampus_Gantt_Final.xml`, atur tipe resource di Resource Sheet karena ProjectLibre 1.9.8 mengimpor semua resource sebagai Work.
4. **Trello**: board `SewaKampus | Kelompok 1` — 24 kartu (21 kerja + 3 milestone), 7 list, label, PIC, due date, checklist, dan progress 2 Done/11 Review/11 sprint.

## Catatan

- Nama resource di ProjectLibre memakai nama asli; role ada di kolom Group (RBS). Cloud, Domain, Perangkat, dan cadangan bertipe Material. ProjectLibre 1.9.8 tidak menyediakan tipe Cost, jadi cadangan dicatat sebagai alokasi Material; kolom Fixed Cost task Rp 0 agar tidak dihitung dua kali.
- Repositori ini publik untuk keperluan penilaian proyek akhir MPSI.
