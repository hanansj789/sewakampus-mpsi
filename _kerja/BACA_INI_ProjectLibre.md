# BACA INI — ProjectLibre Proyek Akhir SewaKampus

## 0. File final yang dipakai

| File | Status |
|---|---|
| `04_ProjectLibre/ISP253_PA_Kelompok-1_SewaKampus.pod` | **Final, sudah diuji buka ulang.** Berisi 31 task, 9 resource, 30 assignment, Baseline 1, total/baseline/BAC Rp 26.000.000. |
| `04_ProjectLibre/SewaKampus_Gantt_Final.xml` | Berkas sumber/pertukaran. 31 task, 3 level WBS, 9 resource, 30 assignment. |

Buka `.pod` lewat **File > Open** untuk melihat hasil final. XML hanya dipakai bila perlu impor ulang.

## 1. Komposisi yang sudah diverifikasi

- **WBS 3 level**: `1.0` proyek → `1.1` fase → `1.1.1` paket kerja. Ada 6 fase, 21 paket kerja, dan 3 milestone.
- **Milestone**: `1.5.5` UAT Sign-Off (Hari 18), `1.5.6` Deployment Selesai (Hari 20), `1.6.4` Penutupan Proyek (Hari 20).
- **Resource**: 5 Work + 4 Material.

| Nama | Tipe | Kapasitas | Rate |
|---|---|---|---|
| Hanan Rizqullah (PM) | Work | 100% | Rp 75.000/jam |
| Moch Haikal Ramadhan (DEV1) | Work | 100% | Rp 65.000/jam |
| Fharel Sapvela Dwipa (DEV2) | Work | 100% | Rp 65.000/jam |
| Fharel Sapvela Dwipa (QA) | Work | 100% | Rp 55.000/jam |
| Muhammad Fazha Nararya Nugraha (Content) | Work | 50% | Rp 50.000/jam |
| Cloud & Tools | Material (paket) | - | Rp 1.200.000 |
| Domain, SSL, Email | Material (paket) | - | Rp 400.000 |
| Perangkat Uji & Operasional | Material (paket) | - | Rp 900.000 |
| Contingency Reserve | Material (alokasi) | - | Rp 3.000.000 |

- **Total cost, baseline cost, BAC**: Rp 26.000.000.
- **Durasi**: 20 hari kerja, 16 November–11 Desember 2026, 316 jam kerja.
- **Fixed Cost task**: Rp 0. Biaya non-SDM sudah masuk lewat 4 resource Material, jadi Fixed Cost tidak diisi agar tidak dihitung dua kali.

## 2. Kenapa cadangan bukan tipe Cost

ProjectLibre 1.9.8 hanya menyediakan tipe **Work** dan **Material** di Resource Sheet. Tipe **Cost** tidak ada. Karena itu cadangan Rp 3.000.000 dicatat sebagai **Material dengan label alokasi**. Konsekuensinya:

- Total, baseline, dan BAC tetap konsisten Rp 26.000.000.
- Jangan mengubah cadangan menjadi Fixed Cost task. Saat diuji, total menjadi Rp 26 juta tetapi Baseline Cost turun ke Rp 23 juta karena Fixed Cost tidak masuk snapshot baseline.
- Jangan memberi Standard Rate material lalu menambah assignment Cost sekaligus; biaya akan dobel.

## 3. Cara memeriksa (5 menit)

1. Buka `.pod`.
2. **Project > Information > Statistics**: Work 316 jam, Cost Rp 26.000.000, Baseline Cost Rp 26.000.000, Start 16/11/26, Finish 11/12/26.
3. **View > WBS**: pastikan `1.0` → `1.1` → `1.1.1` terlihat.
4. **View > Resource Sheet**: 5 Work + 4 Material, nama asli, role di Group.
5. **Task Sheet**: tambahkan kolom Cost dan Fixed Cost (klik kanan header > Insert Column). Cost total Rp 26.000.000, Fixed Cost Rp 0.
6. **Resource Usage**: biaya material muncul pada assignment 1.1.2, 1.5.3, 1.5.4, dan 1.4.3.
7. **Project > Information > Notes**: catatan konfigurasi dan alasan Fixed Cost Rp 0.

## 4. Kalau harus impor XML

`SewaKampus_Gantt_Final.xml` memakai format MSPDI. ProjectLibre 1.9.8 mengimpor **semua resource sebagai Work**, jadi setelah impor:

1. Buka Resource Sheet.
2. Ubah Cloud & Tools, Domain/SSL/Email, Perangkat Uji, dan Contingency menjadi **Material**.
3. Isi Material Label: `paket` untuk tiga pertama, `alokasi` untuk Contingency.
4. Isi Standard Rate sesuai tabel di atas, lalu cek Total Cost Rp 26.000.000.
5. Simpan ulang sebagai `.pod`.

Cara paling aman: pakai `.pod` yang sudah final, jangan impor ulang kecuali perlu.

## 5. Bukti screenshot

Tersedia di `_kerja/`:

- `projectlibre_wbs.png` — WBS view.
- `projectlibre_resource_sheet.png` — 5 Work + 4 Material dan rate.
- `projectlibre_fixed_cost.png` — kolom Fixed Cost dan Cost.
- `projectlibre_task_wbs_cost.png` — WBS + Cost + nama task.

## 6. Checklist cepat

| Pemeriksaan | Target |
|---|---|
| WBS | 3 level, 6 fase, 21 paket, 3 milestone |
| Dependensi | FS tanpa lag; 1.5.3 → 1.5.5 → 1.5.4 → 1.5.6 → 1.6.4 |
| Durasi | 20 hari kerja |
| Resource | 5 Work + 4 Material |
| Biaya | Total = Baseline = BAC = Rp 26.000.000 |
| Fixed Cost | Rp 0 (biaya non-SDM lewat Material) |
| Baseline | Baseline 1 tersimpan di `.pod` |
