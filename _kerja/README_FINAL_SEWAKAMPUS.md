# Proyek Akhir MPSI — SewaKampus (Kelompok 1)

Folder ini berisi deliverables proyek akhir untuk kasus **SewaKampus**, marketplace penyewaan barang antar-mahasiswa. Seluruh isi diturunkan dari laporan P10 Kelompok 1 dan disesuaikan dengan format `Laporan MPSI Projek Akhir (1).docx`.

## Identitas

| Item | Isi |
|---|---|
| Mata kuliah | Manajemen Proyek Sistem Informasi (MPSI) |
| Kelompok | 1 |
| Anggota | Hanan Rizqullah (F1E124017), Muhammad Fazha Nararya Nugraha (F1E124041), Moch Haikal Ramadhan (F1E124047), Fharel Sapvela Dwipa (F1E124048) |
| Proyek | Implementasi Pilot MVP SewaKampus |
| Durasi | 20 hari kerja (4 minggu), 16 November – 11 Desember 2026 |
| BAC | Rp 26.000.000 |
| WBS | 6 fase, 21 paket kerja, 2 milestone |
| Trello | 21 kartu, 4 sprint |

## Struktur folder

```
SewaKampus/
├── 01_Laporan/
│   ├── Laporan_Proyek_Akhir_SewaKampus_Kelompok-1.docx
│   └── Laporan_Proyek_Akhir_SewaKampus_Kelompok-1.pdf
├── 02_RAB/
│   └── RAB_SewaKampus.xlsx
├── 03_Trello/
│   └── Trello_Kartu_SewaKampus.csv
├── 04_ProjectLibre/
│   ├── SewaKampus_ProjectLibre_Import.xml
│   ├── SewaKampus_ProjectLibre_Full.xml
│   ├── SewaKampus_ProjectLibre_Data.xlsx
│   ├── SewaKampus_Assignment.csv
│   ├── SewaKampus_WBS_Jadwal.csv
│   ├── SewaKampus_Resource_Sheet.csv
│   └── SewaKampus_Cost_Baseline.csv
└── _kerja/
    ├── BACA_INI_ProjectLibre.md
    ├── Trello_Blueprint_SewaKampus.md
    └── README_FINAL_SEWAKAMPUS.md
```

## Status deliverables

| Deliverable | Status | Catatan |
|---|---|---|
| Laporan DOCX | Selesai | 26 halaman, cover, daftar isi, 7 bagian, 3 lampiran |
| Laporan PDF | Selesai | Hasil ekspor Word, daftar isi sudah diperbarui |
| RAB Excel | Selesai | 6 sheet: Ringkasan, RAB SDM, RAB Non SDM, Rekap Fase, Kurva S, Beban Peran |
| Trello blueprint | Selesai | Markdown dan CSV, 21 kartu |
| ProjectLibre XML | Selesai | 30 task, 6 fase, 21 paket kerja, 2 milestone |
| ProjectLibre XML Full | Selesai | 30 task + 9 resource + 29 assignment |
| ProjectLibre `.pod` | Belum | Harus disimpan dari ProjectLibre setelah impor dan baseline |
| PPT | Belum | Dikerjakan setelah laporan final |

## Angka kunci

- BAC Rp 26.000.000, terdiri atas SDM Rp 20.500.000, cloud/domain Rp 1.600.000, perangkat Rp 900.000, dan contingency Rp 3.000.000.
- 316 jam kerja, 21 paket kerja, 11 aktivitas kritis, 10 aktivitas non-kritis.
- PV kumulatif: Minggu 1 Rp 10.040.000; Minggu 2 Rp 15.080.000; Minggu 3 Rp 20.600.000; Minggu 4 Rp 26.000.000.
- EVM akhir Minggu 2: SV -Rp 880.000; CV -Rp 1.200.000; SPI 0,942; CPI 0,922; EAC Rp 28.197.183; VAC -Rp 2.197.183.
- Risiko utama: R-01 aturan deposit dan serah terima (zona merah, skor 16).

## Cara menyelesaikan berkas

1. Buka `04_ProjectLibre/SewaKampus_ProjectLibre_Full.xml` di ProjectLibre. File ini sudah memuat resource dan assignment.
2. Jika resource tidak muncul, buka `SewaKampus_ProjectLibre_Import.xml` dan tambahkan resource dari `SewaKampus_Resource_Sheet.csv` atau `SewaKampus_Assignment.csv`.
3. Jalankan resource leveling sesuai `_kerja/BACA_INI_ProjectLibre.md`.
4. Simpan baseline, lalu simpan file `.pod` dengan nama `ISP253_PA_Kelompok-1_SewaKampus.pod`.
5. Ekspor Gantt ke PDF sebagai berkas pendukung terpisah.
6. Buat board Trello sesuai `_kerja/Trello_Blueprint_SewaKampus.md` sebagai bukti pelaksanaan.
7. Buka laporan DOCX di Word, perbarui daftar isi jika perlu, ekspor ulang PDF.
8. Kumpulkan seluruh folder kepada dosen pengampu.

## Catatan

- Laporan P10 lama tidak diubah dan tetap berada di folder `PERT 10`.
- File `.pod` tidak dapat dibuat dari skrip karena format biner ProjectLibre. File itu harus disimpan dari aplikasi.
- Laporan versi dosen tidak memuat tutorial, placeholder screenshot, atau catatan kerja. Berkas pendukung tetap disimpan terpisah di folder proyek.
