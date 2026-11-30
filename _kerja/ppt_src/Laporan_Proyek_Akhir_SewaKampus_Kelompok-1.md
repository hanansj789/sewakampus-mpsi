__LAPORAN PROYEK AKHIR__

__RENCANA MANAJEMEN PROYEK TERINTEGRASI  
IMPLEMENTASI PILOT MVP SEWAKAMPUS  
MARKETPLACE PENYEWAAN BARANG ANTAR\-MAHASISWA__

Mata Kuliah: Manajemen Proyek Sistem Informasi (MPSI)  
Tahun Akademik 2026/2027

__KELOMPOK 1__

![](Laporan\_Proyek\_Akhir\_SewaKampus\_Kelompok\-1\_files/image\_001.png)

Dosen Pengampu:

Dr. Dedy Setiawan, S.Kom., M.IT.  
Ari Andrianti, S.Kom., M.Kom.  
Miranty Yudistira, S.S.I., M.Kom.

Oleh:

| Hanan Rizqullah | F1E124017 | Ketua / Project Manager |
| --- | --- | --- |
| Muhammad Fazha Nararya Nugraha | F1E124041 | Analis Kebutuhan |
| Moch Haikal Ramadhan | F1E124047 | Penyusun WBS dan Jadwal |
| Fharel Sapvela Dwipa | F1E124048 | Penyusun Estimasi dan QA |

__PROGRAM STUDI SISTEM INFORMASI__

__FAKULTAS SAINS DAN TEKNOLOGI__

__UNIVERSITAS JAMBI__

<a id="_heading=h.30j0zll"></a>__2026__

__DAFTAR ISI__

[1. FONDASI DAN MANAJEMEN JADWAL	1](\#\_Toc246977041)

[1.1 Ruang Lingkup Proyek dan Pendekatan SDLC	1](\#\_Toc246977042)

[1.2 Struktur Rincian Kerja (WBS 3 Level)	2](\#\_Toc246977043)

[1.3 Tabel Jadwal Kerja, Durasi, Dependensi, dan Jalur Kritis (CPM)	3](\#\_Toc246977044)

[1.4 Hitungan Maju, Hitungan Mundur, dan Total Float	4](\#\_Toc246977045)

[1.4.1 Hitungan Maju (Forward Pass)	4](\#\_Toc246977046)

[1.4.2 Hitungan Mundur (Backward Pass)	4](\#\_Toc246977047)

[1.4.3 Total Float (TF)	4](\#\_Toc246977048)

[1.4.4 Status Lintasan (Kritis dan Non\-Kritis)	4](\#\_Toc246977049)

[1.5 Diagram AON dan Gantt Chart	5](\#\_Toc246977050)

[1.6 Pemerataan Beban Sumber Daya (Resource Leveling)	7](\#\_Toc246977051)

[2. RENCANA DAN BASELINE BIAYA	8](\#\_Toc246977052)

[2.1 Lembar Sumber Daya (Resource Sheet)	8](\#\_Toc246977053)

[2.2 Estimasi Biaya Bottom\-Up per Paket Kerja	8](\#\_Toc246977054)

[2.3 Komposisi RAB dan Contingency Reserve	10](\#\_Toc246977055)

[2.4 Baseline Biaya (Cost Baseline) dan Kurva S	11](\#\_Toc246977056)

[3. MANAJEMEN RISIKO TERINTEGRASI	13](\#\_Toc246977057)

[3.1 Register Risiko Proyek (Risk Register)	13](\#\_Toc246977058)

[3.2 Pemetaan Matriks Probabilitas × Dampak	13](\#\_Toc246977059)

[3.3 Integrasi Risiko ke Jadwal dan Biaya	14](\#\_Toc246977060)

[4. MANAJEMEN KUALITAS	15](\#\_Toc246977061)

[4.1 Standar Penerimaan Mutu per Paket Kerja Kritis (Quality Gates)	15](\#\_Toc246977062)

[4.2 Alur Prosedur Kerja Pengendalian Mutu (Siklus PDCA)	15](\#\_Toc246977063)

[4.3 Hubungan Mutu, Biaya, dan Earned Value	15](\#\_Toc246977064)

[5. KENDALI PERUBAHAN DAN EVM	16](\#\_Toc246977065)

[5.1 Simulasi Deviasi Akhir Minggu ke\-2	16](\#\_Toc246977066)

[5.2 Perhitungan Earned Value Management (EVM)	16](\#\_Toc246977067)

[5.2.1 Schedule Variance (SV)	16](\#\_Toc246977068)

[5.2.2 Cost Variance (CV)	16](\#\_Toc246977069)

[5.2.3 Schedule Performance Index (SPI)	16](\#\_Toc246977070)

[5.2.4 Cost Performance Index (CPI)	17](\#\_Toc246977071)

[5.2.5 Estimate at Completion (EAC)	17](\#\_Toc246977072)

[5.2.6 Variance at Completion (VAC)	17](\#\_Toc246977073)

[5.3 Prosedur Kendali Perubahan Terpadu (Integrated Change Control)	17](\#\_Toc246977074)

[5.4 Pembaruan Baseline	18](\#\_Toc246977075)

[6. MANAJEMEN PELAKSANAAN: PROJECTLIBRE DAN TRELLO	19](\#\_Toc246977076)

[6.1 Konfigurasi ProjectLibre	19](\#\_Toc246977077)

[6.2 Trello: Board Sprint Empat Minggu	20](\#\_Toc246977078)

[6.3 Traceability: WBS, ProjectLibre, Trello, dan Quality Gate	20](\#\_Toc246977079)

[7. KESIMPULAN DAN BERKAS PROYEK	22](\#\_Toc246977080)

[7.1 Kesimpulan	22](\#\_Toc246977081)

[7.2 Berkas Proyek	22](\#\_Toc246977082)

[LAMPIRAN A. WBS DICTIONARY PAKET KERJA KRITIS	23](\#\_Toc246977083)

[LAMPIRAN B. RAB RINCI PER PAKET KERJA	24](\#\_Toc246977084)

[LAMPIRAN C. REGISTER KARTU TRELLO	25](\#\_Toc246977085)

# <a id="_Toc246977041"></a>1. FONDASI DAN MANAJEMEN JADWAL

## <a id="_Toc246977042"></a>1.1 Ruang Lingkup Proyek dan Pendekatan SDLC

SewaKampus adalah *marketplace* penyewaan barang antar\-mahasiswa di satu kampus. Mahasiswa dapat menyewakan barang yang jarang dipakai, dan mahasiswa lain dapat menyewa tanpa harus membeli. Contoh barang yang paling sering dicari adalah kamera, lensa, proyektor, speaker, tenda, *lighting*, alat *camping*, kostum, dan alat laboratorium. Transaksi saat ini berjalan di grup WhatsApp tanpa katalog, tanpa kalender ketersediaan, tanpa aturan deposit, dan tanpa riwayat review.

Laporan proyek akhir ini merencanakan implementasi *pilot* MVP SewaKampus selama empat minggu atau 20 hari kerja, mulai 16 November sampai 11 Desember 2026. Tim terdiri atas empat mahasiswa. Desain arsitektur, ERD, kontrak API, dan rancangan *deployment* sudah disusun pada tugas Enterprise Architecture, sehingga pekerjaan proyek akhir berfokus pada implementasi *pilot*, pengendalian jadwal dan biaya, serta bukti pelaksanaan di ProjectLibre dan Trello.

Ruang lingkup MVP mencakup SSO OIDC melalui Keycloak, KTM *fallback*, profil dan peran, katalog barang, kalender ketersediaan, *booking* dan persetujuan pemilik, deposit simulasi, serah terima OUT/RETURN, *review*, verifikasi admin, dan audit log dasar. Fitur di luar MVP tidak dikerjakan pada siklus ini. Tabel 1 memisahkan keduanya agar batas pekerjaan tidak melebar.

Tabel 1. Batas ruang lingkup MVP SewaKampus

| Dalam Ruang Lingkup MVP | Di Luar Ruang Lingkup |
| --- | --- |
| SSO Keycloak, KTM fallback, profil, dan lima peran | Chat antar-pengguna dan notifikasi WhatsApp |
| Katalog, pencarian, unggah foto, dan detail barang | Payment gateway dan pencairan dana |
| Kalender ketersediaan dan pencegahan double booking | Aplikasi mobile native |
| Booking, persetujuan pemilik, dan deposit simulasi | Multi-kampus dan white-label |
| Serah terima OUT/RETURN, review, dan rating | Analitik lanjutan dan rekomendasi berbasis AI |
| Verifikasi admin, audit log, dan MFA admin | Integrasi penuh dengan SIAKAD dan sistem keuangan kampus |

Pendekatan pengembangan memakai *incremental delivery* dengan *quality gate* mingguan. Setiap akhir minggu, tim memeriksa progres, risiko, dan mutu sebelum pekerjaan minggu berikutnya dimulai. *Baseline* jadwal dan biaya disimpan setelah rencana ini disetujui, sehingga setiap perubahan berikutnya melewati prosedur kendali perubahan.

## <a id="_Toc246977043"></a>1.2 Struktur Rincian Kerja (WBS 3 Level)

WBS memakai tiga level. Level 0 adalah proyek, Level 1 adalah fase, dan Level 2 adalah paket kerja. Enam fase Level 1 mencakup seluruh pekerjaan *pilot*. Setiap paket kerja memiliki kode unik, durasi, predecessor, dan penanggung jawab. Kaidah 100% terpenuhi karena seluruh pekerjaan MVP masuk ke WBS dan tidak ada pekerjaan di luar ruang lingkup. Prinsip MECE terpenuhi karena paket kerja sejajar tidak saling tumpang tindih.

1\.0 IMPLEMENTASI PILOT MVP SEWAKAMPUS  
├── 1.1 Inisiasi dan Persiapan  
│   ├── 1.1.1 Finalisasi Scope  
│   ├── 1.1.2 Setup Repo dan CI/CD  
│   └── 1.1.3 Data Kampus dan Barang  
├── 1.2 Identity dan KTM  
│   ├── 1.2.1 SSO Keycloak dan Sesi  
│   ├── 1.2.2 KTM Fallback dan Verifikasi  
│   ├── 1.2.3 Profil dan Peran  
│   └── 1.2.4 Audit Log dan MFA  
├── 1.3 Katalog dan Ketersediaan  
│   ├── 1.3.1 Katalog dan Pencarian  
│   ├── 1.3.2 Kalender Ketersediaan  
│   └── 1.3.3 Foto dan Detail Barang  
├── 1.4 Booking, Deposit, Handover, Review  
│   ├── 1.4.1 Booking dan Persetujuan  
│   ├── 1.4.2 Deposit Simulasi  
│   ├── 1.4.3 Serah Terima OUT/RETURN  
│   └── 1.4.4 Review dan Rating  
├── 1.5 Pengujian dan Implementasi  
│   ├── 1.5.1 Unit dan Integration Test  
│   ├── 1.5.2 Security Check OWASP  
│   ├── 1.5.3 UAT 5 Mahasiswa  
│   ├── 1.5.4 Perbaikan dan Deployment  
│   └── 1.5.5 Milestone Sign\-Off  
└── 1.6 Manajemen Proyek  
    ├── 1.6.1 Project Charter  
    ├── 1.6.2 Monitoring Mingguan  
    ├── 1.6.3 Risiko dan Penutupan  
    └── 1.6.4 Penutupan Proyek

WBS berisi 21 paket kerja dan dua milestone. Total durasi task 34 hari, tetapi *elapsed* proyek 20 hari karena beberapa task berjalan paralel, misalnya 1.1.2 dengan 1.1.3, 1.2.1 dengan 1.3.1, serta 1.2.2 dengan 1.3.3. Tabel 2 merangkum bobot setiap fase.

Tabel 2. Rekapitulasi WBS Level 1

| Kode | Fase | Fokus Pekerjaan | Paket Kerja | Durasi (hari) |
| --- | --- | --- | --- | --- |
| 1.1 | Inisiasi dan Persiapan | Scope pilot, environment, data kampus, dan barang contoh | 3 | 3 |
| 1.2 | Identity dan KTM | SSO Keycloak, KTM fallback, profil, audit log | 4 | 6 |
| 1.3 | Katalog dan Ketersediaan | Katalog, pencarian, foto, kalender ketersediaan | 3 | 5 |
| 1.4 | Booking, Deposit, Handover, Review | Booking, deposit simulasi, serah terima, review | 4 | 7 |
| 1.5 | Pengujian dan Implementasi | Integration test, security, UAT, deployment | 4 | 8 |
| 1.6 | Manajemen Proyek | Charter, monitoring, risiko, penutupan | 3 | 4 |

## <a id="_Toc246977044"></a>1.3 Tabel Jadwal Kerja, Durasi, Dependensi, dan Jalur Kritis (CPM)

Kalender kerja Senin sampai Jumat, 8 jam per hari, 40 jam per minggu. Dependensi memakai *finish\-to\-start* (FS) tanpa *lag*, kecuali *buffer* risiko yang sudah dialokasikan di 1.5.4. Tabel 3 memuat hasil hitungan maju, hitungan mundur, total *float*, dan status lintasan. Keterangan: ES = *Early Start*, EF = *Early Finish*, LS = *Late Start*, LF = *Late Finish*, TF = *Total Float* dalam hari kerja.

Tabel 3. Jadwal kerja, dependensi, dan jalur kritis

| Kode | Aktivitas | Durasi | Pred. | ES | EF | LS | LF | TF | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1.1.1 | Finalisasi Scope Pilot dan Backlog | 1 | - | 1 | 1 | 1 | 1 | 0 | KRITIS |
| 1.1.2 | Setup Repo, CI/CD, dan Environment | 1 | 1.1.1 | 2 | 2 | 9 | 9 | 7 | Non-Kritis |
| 1.1.3 | Penyiapan Data Kampus, Kategori, dan Barang Contoh | 1 | 1.1.1 | 2 | 2 | 2 | 2 | 0 | KRITIS |
| 1.2.1 | Modul SSO Keycloak dan Sesi | 2 | 1.1.2 | 3 | 4 | 10 | 11 | 7 | Non-Kritis |
| 1.2.2 | Modul KTM Fallback dan Verifikasi Admin | 2 | 1.2.1 | 5 | 6 | 12 | 13 | 7 | Non-Kritis |
| 1.2.3 | Modul Profil dan Peran | 1 | 1.2.1 | 5 | 5 | 20 | 20 | 15 | Non-Kritis |
| 1.2.4 | Audit Log dan MFA Admin | 1 | 1.2.2 | 7 | 7 | 14 | 14 | 7 | Non-Kritis |
| 1.3.1 | Modul Katalog Barang dan Pencarian | 2 | 1.1.3 | 3 | 4 | 3 | 4 | 0 | KRITIS |
| 1.3.2 | Modul Kalender Ketersediaan | 3 | 1.3.1 | 5 | 7 | 5 | 7 | 0 | KRITIS |
| 1.3.3 | Modul Unggah Foto dan Detail Barang | 1 | 1.3.1 | 5 | 5 | 20 | 20 | 15 | Non-Kritis |
| 1.4.1 | Modul Booking dan Persetujuan Pemilik | 2 | 1.3.2 | 8 | 9 | 8 | 9 | 0 | KRITIS |
| 1.4.2 | Modul Deposit Simulasi | 1 | 1.4.1 | 10 | 10 | 10 | 10 | 0 | KRITIS |
| 1.4.3 | Modul Serah Terima OUT/RETURN | 3 | 1.4.2 | 11 | 13 | 11 | 13 | 0 | KRITIS |
| 1.4.4 | Modul Review dan Rating | 1 | 1.4.3 | 14 | 14 | 14 | 14 | 0 | KRITIS |
| 1.5.1 | Unit dan Integration Test | 2 | 1.4.4, 1.2.4 | 15 | 16 | 15 | 16 | 0 | KRITIS |
| 1.5.2 | Security Check OWASP dan Uji Peran | 2 | 1.2.4 | 8 | 9 | 15 | 16 | 7 | Non-Kritis |
| 1.5.3 | UAT 5 Mahasiswa dan 1 Admin | 2 | 1.5.1, 1.5.2 | 17 | 18 | 17 | 18 | 0 | KRITIS |
| 1.5.4 | Perbaikan Cacat, Deployment, dan Serah Terima | 2 | 1.5.3 | 19 | 20 | 19 | 20 | 0 | KRITIS |
| 1.6.1 | Project Charter dan Rencana | 1 | - | 1 | 1 | 18 | 18 | 17 | Non-Kritis |
| 1.6.2 | Monitoring dan Laporan Mingguan | 2 | 1.6.1 | 2 | 3 | 19 | 20 | 17 | Non-Kritis |
| 1.6.3 | Pengelolaan Risiko dan Penutupan | 1 | 1.6.1 | 2 | 2 | 20 | 20 | 18 | Non-Kritis |
| 1.5.5 | Milestone Sign-Off | 0 | 1.5.4 | 20 | 20 | 20 | 20 | 0 | Milestone |
| 1.6.4 | Penutupan Proyek | 0 | 1.5.5 | 20 | 20 | 20 | 20 | 0 | Milestone |

Jalur kritis berdurasi 20 hari melalui 1.1.1, 1.1.3, 1.3.1, 1.3.2, 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.5.1, 1.5.3, dan 1.5.4. Sebelas aktivitas ini memiliki total *float* nol. Keterlambatan satu hari pada salah satunya memundurkan *sign\-off* satu hari. Sepuluh aktivitas lain memiliki *float* 7 sampai 18 hari, sehingga masih dapat digeser tanpa mengubah tanggal akhir.

## <a id="_Toc246977045"></a>1.4 Hitungan Maju, Hitungan Mundur, dan Total Float

### <a id="_Toc246977046"></a>1.4.1 Hitungan Maju (Forward Pass)

Hitungan maju bergerak dari aktivitas awal menuju aktivitas akhir untuk mencari waktu paling cepat suatu pekerjaan dapat dimulai dan diselesaikan. Rumusnya: ES aktivitas pertama = Hari 1; EF = ES \+ durasi \- 1; ES aktivitas berikutnya = EF pendahulu \+ 1. Jika ada beberapa pendahulu, ambil EF terbesar.

Contoh 1.1.1 dengan durasi 1 hari menghasilkan ES = 1 dan EF = 1 \+ 1 \- 1 = 1. Contoh 1.2.2 dengan durasi 2 hari dan pendahulu 1.2.1 yang selesai Hari 4 menghasilkan ES = 4 \+ 1 = 5 dan EF = 5 \+ 2 \- 1 = 6.

### <a id="_Toc246977047"></a>1.4.2 Hitungan Mundur (Backward Pass)

Hitungan mundur bergerak dari aktivitas paling akhir menuju awal untuk mencari batas waktu paling lambat pekerjaan boleh dimulai atau diselesaikan tanpa menunda target akhir proyek. Rumusnya: LF aktivitas terakhir = EF aktivitas terakhir; LS = LF \- durasi \+ 1; LF aktivitas sebelumnya = LS setelahnya \- 1. Jika ada beberapa penerus, ambil LS terkecil.

Contoh 1.5.4 dengan durasi 2 hari dan EF 20 menghasilkan LF = 20 dan LS = 20 \- 2 \+ 1 = 19. Contoh 1.5.3 dengan durasi 2 hari menghasilkan LF = LS 1.5.4 \- 1 = 18 dan LS = 18 \- 2 \+ 1 = 17.

### <a id="_Toc246977048"></a>1.4.3 Total Float (TF)

Total *float* adalah batas kelonggaran waktu tunda suatu aktivitas tanpa memengaruhi tanggal akhir proyek. Rumusnya: TF = LS \- ES atau LF \- EF. Nilai nol berarti aktivitas kritis, sedangkan nilai positif berarti aktivitas non\-kritis.

Contoh 1.1.1 menghasilkan 1 \- 1 = 0 sehingga kritis. Contoh 1.2.1 menghasilkan LS 8 dikurangi ES 3 sama dengan 5 sehingga non\-kritis. Contoh 1.6.3 menghasilkan 19 \- 1 = 18 sehingga memiliki kelonggaran paling besar.

### <a id="_Toc246977049"></a>1.4.4 Status Lintasan (Kritis dan Non\-Kritis)

Jika total *float* sama dengan nol, status aktivitas adalah KRITIS. Keterlambatan satu hari langsung menunda proyek. Jika total *float* lebih besar dari nol, status aktivitas adalah Non\-Kritis dan memiliki toleransi jeda. Tabel 3 menandai 11 aktivitas kritis, 10 aktivitas non\-kritis, dan dua milestone.

## <a id="_Toc246977050"></a>1.5 Diagram AON dan Gantt Chart

Gambar 1 menampilkan jaringan aktivitas *Activity on Node* (AON) untuk lintasan kritis. Setiap kotak memuat kode, nama singkat, durasi, serta ES dan EF. Panah menunjukkan dependensi FS. Lintasan atas dan bawah bertemu pada milestone *sign\-off* di Hari 20.

![](Laporan\_Proyek\_Akhir\_SewaKampus\_Kelompok\-1\_files/image\_002.png)

*Gambar 1. Diagram AON jalur kritis proyek SewaKampus*

Gantt Chart pada Gambar 2 menunjukkan seluruh 21 paket kerja dan dua milestone. Batang merah menandai task kritis, batang hijau menandai task non\-kritis, dan belah ketupat amber menandai milestone. Garis putus\-putus vertikal memisahkan empat minggu kerja. Minggu 1 memuat paling banyak task paralel, beban turun pada Minggu 2 dan 3, lalu kembali naik pada Minggu 4 untuk UAT, perbaikan, dan *deployment*. Setelah data diimpor ke ProjectLibre, tangkapan layar ProjectLibre dapat menggantikan Gambar 2 tanpa mengubah isi jadwal.

![](Laporan\_Proyek\_Akhir\_SewaKampus\_Kelompok\-1\_files/image\_003.png)

*Gambar 2. Gantt Chart rencana pilot SewaKampus*

## <a id="_Toc246977051"></a>1.6 Pemerataan Beban Sumber Daya (Resource Leveling)

Pemerataan beban dilakukan setelah jadwal awal disusun. Tim menghitung jam kerja setiap peran per minggu, membandingkannya dengan kapasitas 40 jam per minggu untuk tenaga kerja 100% dan 20 jam untuk *Content & Campus Ops* yang dialokasikan 50%. Tabel 4 menunjukkan kondisi sebelum pemerataan.

Tabel 4. Beban kerja per anggota sebelum leveling (jam)

| Anggota (Peran) | Tarif/Jam | M1 | M2 | M3 | M4 | Total | Kapasitas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Hanan (PM) | 75.000 | 40 | 0 | 0 | 16 | 56 | 40 |
| Haikal (DEV1) | 65.000 | 60 | 16 | 8 | 16 | 100 | 40 |
| Fharel (DEV2) | 65.000 | 16 | 48 | 24 | 16 | 104 | 40 |
| Fharel (QA) | 55.000 | 0 | 16 | 8 | 24 | 48 | 40 |
| Fazha (Content) | 50.000 | 8 | 0 | 0 | 0 | 8 | 20 |

Tabel 4 menunjukkan dua pelanggaran kapasitas. Moch Haikal Ramadhan (DEV1) memikul 60 jam pada Minggu 1, sedangkan Fharel Sapvela Dwipa (DEV2) memikul 48 jam pada Minggu 2. Keduanya melewati kapasitas 40 jam. Hanan Rizqullah (PM) tepat berada di kapasitas 40 jam pada Minggu 1, sehingga tidak boleh ditambah tugas lain.

Tindakan pemerataan memindahkan 20 jam pekerjaan Moch Haikal Ramadhan (DEV1) pada Minggu 1 ke Fharel Sapvela Dwipa (DEV2), lalu memindahkan 8 jam pekerjaan Fharel Sapvela Dwipa (DEV2) pada Minggu 2 ke Moch Haikal Ramadhan (DEV1). Kedua developer memiliki tarif yang sama, yaitu Rp 65.000 per jam, sehingga total biaya tenaga kerja tidak berubah. Tabel 5 menunjukkan hasilnya.

Tabel 5. Beban kerja per anggota setelah leveling (jam)

| Anggota (Peran) | Tarif/Jam | M1 | M2 | M3 | M4 | Total | Kapasitas |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Hanan (PM) | 75.000 | 40 | 0 | 0 | 16 | 56 | 40 |
| Haikal (DEV1) | 65.000 | 40 | 24 | 8 | 16 | 88 | 40 |
| Fharel (DEV2) | 65.000 | 36 | 40 | 24 | 16 | 116 | 40 |
| Fharel (QA) | 55.000 | 0 | 16 | 8 | 24 | 48 | 40 |
| Fazha (Content) | 50.000 | 8 | 0 | 0 | 0 | 8 | 20 |

Setelah pemerataan, tidak ada resource yang melewati kapasitas mingguan. Moch Haikal Ramadhan (DEV1) turun menjadi 40 jam pada Minggu 1, dan Fharel Sapvela Dwipa (DEV2) turun menjadi 40 jam pada Minggu 2. Pemerataan tidak mengubah durasi task, dependensi, maupun jalur kritis karena hanya memindahkan kepemilikan jam kerja antar\-developer dengan tarif yang sama. RAB pada Bagian 2 tetap memakai total jam paket kerja, sehingga biaya per paket kerja tidak berubah.

# <a id="_Toc246977052"></a>2. RENCANA DAN BASELINE BIAYA

## <a id="_Toc246977053"></a>2.1 Lembar Sumber Daya (Resource Sheet)

Resource sheet memakai lima resource Work untuk empat anggota dan empat pos biaya tipe Cost. Fharel Sapvela Dwipa memegang dua peran, yaitu Fullstack Developer 2 dan UI/UX Designer & QA, sehingga dicatat sebagai dua resource dengan tarif berbeda. Tarif kerja dihitung per jam dan per hari. Kapasitas 100% berarti delapan jam per hari, sedangkan kapasitas 50% berarti empat jam per hari untuk peran Content. Tabel 6 menjadi rujukan pembebanan pada ProjectLibre. Di berkas ProjectLibre, kolom Name memakai inisial PM, DEV1, DEV2, QA, dan OPS; nama asli beserta role disimpan pada kolom Group (RBS) supaya penugasan tetap terbaca tanpa memenuhi Gantt dengan nama panjang.

Tabel 6. Lembar sumber daya proyek SewaKampus

| Nama (Peran) | Tipe | Kapasitas | Standard Rate | Keterangan Pembebanan |
| --- | --- | --- | --- | --- |
| Hanan Rizqullah (PM) | Work | 100% | Rp 75.000 / jam (Rp 600.000 / hari) | Project Manager / Analyst; perencanaan, koordinasi, UAT, penutupan |
| Moch Haikal Ramadhan (DEV1) | Work | 100% | Rp 65.000 / jam (Rp 520.000 / hari) | Fullstack Developer 1; SSO, profil, katalog, deposit, review, deployment |
| Fharel Sapvela Dwipa (DEV2) | Work | 100% | Rp 65.000 / jam (Rp 520.000 / hari) | Fullstack Developer 2; KTM, kalender, booking, handover, audit |
| Fharel Sapvela Dwipa (QA) | Work | 100% | Rp 55.000 / jam (Rp 440.000 / hari) | UI/UX Designer & QA; desain, integration test, security check, UAT |
| Muhammad Fazha Nararya Nugraha (Content) | Work | 50% | Rp 50.000 / jam (Rp 400.000 / hari) | Content & Campus Ops; data kampus, kategori, barang contoh, review konten |
| Cloud & Tools | Cost | - | Rp 1.200.000 (Paket 1 bulan) | VPS, Keycloak, object storage, Sentry, uptime |
| Domain, SSL, Email | Cost | - | Rp 400.000 (Paket 1 tahun) | Domain, sertifikat, email transaksional |
| Perangkat Uji & Operasional | Cost | - | Rp 900.000 (Paket) | Perangkat uji, transport, operasional UAT |
| Contingency Reserve | Cost | - | Rp 3.000.000 (Cadangan) | Rework aturan deposit, handover, dan risiko lain |

Hanan Rizqullah (PM) memikul 56 jam, Moch Haikal Ramadhan (DEV1) 100 jam, Fharel Sapvela Dwipa 152 jam (104 jam DEV2 dan 48 jam QA), serta Muhammad Fazha Nararya Nugraha (Content) 8 jam. Total beban kerja 316 jam. Angka ini menjadi dasar biaya SDM dan pemeriksaan kapasitas pada subbab 1.6.

## <a id="_Toc246977054"></a>2.2 Estimasi Biaya Bottom\-Up per Paket Kerja

Estimasi biaya memakai pendekatan *bottom\-up*. Jam kerja setiap paket kerja dikalikan tarif peran, lalu dijumlahkan. Biaya non\-SDM ditambahkan di tingkat proyek karena tidak melekat pada satu paket kerja. Rumusnya: biaya paket = jumlah (jam peran × tarif peran).

Hasil perhitungan menghasilkan biaya SDM Rp 20.500.000 dari 316 jam kerja. Tabel 7 merangkum biaya per fase, dan Lampiran B memuat rincian 21 paket kerja beserta jam setiap peran.

Tabel 7. Rekapitulasi RAB per fase

| Kode | Fase | Biaya SDM | Biaya Non-SDM | Total | Bobot |
| --- | --- | --- | --- | --- | --- |
| 1.1 | Inisiasi dan Persiapan | Rp 1.780.000 | Rp 1.000.000 | Rp 2.780.000 | 10,69% |
| 1.2 | Identity dan KTM | Rp 3.120.000 | Rp 0 | Rp 3.120.000 | 12,00% |
| 1.3 | Katalog dan Ketersediaan | Rp 3.120.000 | Rp 0 | Rp 3.120.000 | 12,00% |
| 1.4 | Booking, Deposit, Handover, Review | Rp 3.640.000 | Rp 3.000.000 | Rp 6.640.000 | 25,54% |
| 1.5 | Pengujian dan Implementasi | Rp 6.440.000 | Rp 1.500.000 | Rp 7.940.000 | 30,54% |
| 1.6 | Manajemen Proyek | Rp 2.400.000 | Rp 0 | Rp 2.400.000 | 9,23% |
| TOTAL | BAC | Rp 20.500.000 | Rp 5.500.000 | Rp 26.000.000 | 100,00% |

Contoh perhitungan tiga paket kerja. WBS 1.4.3 (Serah Terima OUT/RETURN) memakai Fharel Sapvela Dwipa (DEV2) selama 24 jam dengan tarif Rp 65.000 per jam, sehingga biayanya Rp 1.560.000. WBS 1.5.3 (UAT) memakai Hanan Rizqullah 16 jam dan Fharel Sapvela Dwipa (QA) 16 jam, sehingga biayanya Rp 2.080.000. WBS 1.5.4 (Perbaikan dan Deployment) memakai Moch Haikal Ramadhan dan Fharel Sapvela Dwipa masing\-masing 16 jam, sehingga biayanya Rp 2.080.000.

Biaya tertinggi berada pada fase 1.5 (Pengujian dan Implementasi) sebesar Rp 7.940.000 atau 30,54% dari BAC. Fase 1.4 (Booking, Deposit, Handover, Review) menempati posisi kedua dengan Rp 6.640.000 atau 25,54% karena membawa contingency reserve Rp 3.000.000. Fase 1.2 dan 1.3 masing\-masing Rp 3.120.000 atau 12,00%. Gambar 3 menunjukkan komposisi tersebut secara visual.

![](Laporan\_Proyek\_Akhir\_SewaKampus\_Kelompok\-1\_files/image\_004.png)

*Gambar 3. Komposisi biaya per fase*

## <a id="_Toc246977055"></a>2.3 Komposisi RAB dan Contingency Reserve

BAC Rp 26.000.000 terdiri atas biaya SDM Rp 20.500.000, cloud dan domain Rp 1.600.000, perangkat uji dan operasional Rp 900.000, serta contingency reserve Rp 3.000.000. Tabel 8 menunjukkan porsi setiap komponen.

Tabel 8. Komposisi RAB SewaKampus

| Komponen | Nilai | Porsi | Keterangan |
| --- | --- | --- | --- |
| Biaya SDM (Work) | Rp 20.500.000 | 78,85% | 316 jam kerja, lima peran |
| Cloud, domain, dan email | Rp 1.600.000 | 6,15% | VPS, Keycloak, object storage, SSL |
| Perangkat uji dan operasional | Rp 900.000 | 3,46% | Perangkat, transport, konsumsi UAT |
| Contingency reserve | Rp 3.000.000 | 11,54% | Risiko R-01 dan rework |
| BAC | Rp 26.000.000 | 100,00% | Pagu anggaran proyek |

Contingency reserve Rp 3.000.000 adalah 11,54% dari BAC. Dana ini bukan pos bebas. Pencairannya harus melalui *change request* dan hanya untuk risiko yang sudah terdaftar, terutama R\-01 yang menyangkut aturan deposit dan serah terima. Jika R\-01 tidak terjadi, dana tetap menjadi bagian BAC dan tidak dihitung sebagai biaya aktual.

Struktur ini membuat RAB terhubung ke jadwal dan risiko. Biaya SDM mengikuti jam kerja pada WBS. Biaya cloud dan domain mengikuti kebutuhan *deployment*. Perangkat uji mengikuti kebutuhan UAT. Contingency mengikuti risiko yang sudah dinilai pada Bagian 3.

## <a id="_Toc246977056"></a>2.4 Baseline Biaya (Cost Baseline) dan Kurva S

Cost baseline membagi BAC ke empat minggu. Distribusi mengikuti waktu pelaksanaan paket kerja, ditambah cloud dan domain pada Minggu 1 dan 4, perangkat uji pada Minggu 1 agar siap sebelum UAT, serta contingency pada Minggu 3. Tabel 9 dan Gambar 4 menunjukkan *Planned Value* kumulatif.

Tabel 9. Baseline biaya mingguan dan Planned Value

| Minggu | Fokus Aktivitas WBS | PV Mingguan | PV Kumulatif | Kumulatif |
| --- | --- | --- | --- | --- |
| Minggu 1 | 1.1.1, 1.1.2, 1.1.3, 1.2.1, 1.2.2, 1.2.3, 1.3.1, 1.3.2, 1.3.3, 1.6.1–1.6.3 | Rp 10.040.000 | Rp 10.040.000 | 38,62% |
| Minggu 2 | 1.2.4, 1.4.1, 1.4.2, 1.5.2 | Rp 5.040.000 | Rp 15.080.000 | 58,00% |
| Minggu 3 | 1.4.3, 1.4.4, 1.5.1 | Rp 5.520.000 | Rp 20.600.000 | 79,23% |
| Minggu 4 | 1.5.3, 1.5.4, 1.5.5, 1.6.4 | Rp 5.400.000 | Rp 26.000.000 | 100,00% |
| Total |  | Rp 26.000.000 | Rp 26.000.000 | 100,00% |

![](Laporan\_Proyek\_Akhir\_SewaKampus\_Kelompok\-1\_files/image\_005.png)

*Gambar 4. Kurva S Planned Value proyek SewaKampus*

Kurva naik tajam pada Minggu 1 karena 12 paket kerja dimulai bersamaan dengan pengadaan cloud, domain, dan perangkat uji. PV Minggu 1 mencapai Rp 10.040.000 atau 38,62% dari BAC. Minggu 2 turun menjadi Rp 5.040.000 karena fokus pada audit log, *booking*, deposit, dan *security check*. Minggu 3 naik sedikit menjadi Rp 5.520.000 karena *contingency reserve* dicatat sebagai PV. Minggu 4 mencapai Rp 5.400.000 untuk UAT, perbaikan, dan *deployment*.

Bentuk *front\-loaded* ini wajar untuk *pilot* empat minggu yang menaruh fondasi dan pengadaan di awal. Konsekuensinya, pengendalian biaya harus ketat pada Minggu 1. Jika cloud atau domain terlambat dibeli, seluruh jadwal bergeser karena 1.1.2 menjadi pintu masuk bagi modul identity dan katalog.

# <a id="_Toc246977057"></a>3. MANAJEMEN RISIKO TERINTEGRASI

## <a id="_Toc246977058"></a>3.1 Register Risiko Proyek (Risk Register)

Penilaian memakai skala 1–5 untuk probabilitas (P) dan dampak (I). Skor risiko = P × I. Zona merah berarti skor ≥15, kuning 6–14, dan hijau ≤5. Lima risiko berikut dipilih karena paling relevan dengan MVP SewaKampus dan *open issues* pada dokumen Enterprise Architecture.

Tabel 10. Register risiko proyek SewaKampus

| ID | Deskripsi Risiko | P | I | Skor | Zona | Strategi | Tindakan Mitigasi Terintegrasi | Pemilik |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R-01 | Aturan deposit dan serah terima barang belum disepakati; perubahan aturan bisa membuat modul diulang. | 4 | 4 | 16 | Merah | Mitigasi + contingency | Kunci aturan deposit dan handover di hari 1–2, siapkan buffer 1 hari dan contingency Rp 1.500.000. | PM |
| R-02 | SSO Keycloak dan KTM fallback belum diuji dengan IdP kampus. | 3 | 4 | 12 | Kuning | Mitigasi | Uji OIDC PKCE dengan akun kampus, siapkan KTM fallback, dan uji peran di 1.5.2. | Developer 1 |
| R-03 | Katalog dan foto barang awal belum lengkap; kualitas data rendah. | 3 | 3 | 9 | Kuning | Mitigasi | Siapkan 20 barang contoh, panduan foto, dan review konten sebelum UAT. | Content & Campus Ops |
| R-04 | Penyalahgunaan akun dan penipuan sewa antar-mahasiswa. | 3 | 4 | 12 | Kuning | Mitigasi | Verifikasi KTM, review pemilik, audit log, dan pembatasan akun baru. | Developer 2 |
| R-05 | Adopsi mahasiswa rendah karena kebiasaan transaksi via WhatsApp. | 2 | 3 | 6 | Kuning | Mitigasi | Libatkan 5 mahasiswa sejak UAT, panduan singkat, dan demo di organisasi kampus. | Analis Kebutuhan |

R\-01 berada di zona merah dengan skor 16 karena aturan deposit dan serah terima belum disepakati, padahal modul *booking* dan *handover* bergantung pada aturan itu. R\-02 dan R\-04 berada di zona kuning dengan skor 12. R\-03 memiliki skor 9, sedangkan R\-05 memiliki skor 6. Tidak ada risiko di zona hijau.

## <a id="_Toc246977059"></a>3.2 Pemetaan Matriks Probabilitas × Dampak

Matriks berikut memetakan lima risiko ke sel probabilitas dan dampak. Warna menunjukkan zona prioritas. R\-01 berada di sel P=4 dan I=4. R\-02 dan R\-04 berbagi sel P=3 dan I=4. R\-03 berada di P=3 dan I=3, sedangkan R\-05 berada di P=2 dan I=3.

| P \\ I | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 5 |  |  |  |  |  |
| 4 |  |  |  | R-01 |  |
| 3 |  |  | R-03 | R-02 R-04 |  |
| 2 |  |  | R-05 |  |  |
| 1 |  |  |  |  |  |

Tabel 11. Matriks probabilitas dan dampak

Zona merah (skor ≥15) hanya memuat R\-01. Risiko ini wajib dipantau mingguan oleh Project Manager dan memiliki alokasi *contingency* dalam *baseline*. Zona kuning (skor 6–14) memuat R\-02, R\-03, R\-04, dan R\-05. Pemicu setiap risiko diperiksa sebelum fase konstruksi berakhir.

## <a id="_Toc246977060"></a>3.3 Integrasi Risiko ke Jadwal dan Biaya

R\-01 mendapat dua bentuk respons terintegrasi. Pada jadwal, 1.5.4 disiapkan sebagai dua hari perbaikan cacat, *deployment*, dan *buffer* risiko. Satu hari dari *buffer* itu dipakai jika modul deposit dan *handover* harus diulang. Pada biaya, *contingency reserve* Rp 3.000.000 dialokasikan di Minggu 3. Jika R\-01 terjadi, maksimal Rp 1.500.000 dipakai untuk *rework*, menyisakan Rp 1.500.000.

R\-02 direspons melalui uji SSO Keycloak dan KTM *fallback* di 1.5.2. R\-04 direspons dengan verifikasi KTM, audit log, dan pembatasan akun baru. R\-03 direspons dengan data katalog dan *review* konten sebelum UAT. R\-05 direspons dengan melibatkan lima mahasiswa sejak UAT 1.5.3 dan demo di organisasi kampus. Setiap respons memiliki pemilik dan bukti di *quality gate*.

Risk register diperbarui setiap rapat mingguan melalui kartu Trello 1.6.3. Jika skor risiko berubah, Project Manager memperbarui *contingency* dan mencatatnya di laporan mingguan. Perubahan yang memengaruhi *baseline* harus melewati prosedur pada Bagian 5.

# <a id="_Toc246977061"></a>4. MANAJEMEN KUALITAS

## <a id="_Toc246977062"></a>4.1 Standar Penerimaan Mutu per Paket Kerja Kritis (Quality Gates)

Paket kerja tidak diakui 100% selesai sebelum melewati *quality gate*. Progres 100% tanpa bukti gate tetap dihitung 0% untuk *Earned Value*. Lima gate berikut dipilih karena menyangkut aturan deposit, kualitas katalog, keamanan akun, dan penerimaan pengguna.

Tabel 12. Quality gate paket kerja kritis

| Kode WBS | Parameter Mutu | Ambang Batas Penerimaan | Metode Pengujian |
| --- | --- | --- | --- |
| 1.2.1 | SSO Keycloak dan sesi | OIDC Authorization Code + PKCE, 5 peran, sesi kedaluwarsa benar, KTM fallback tersedia. | Uji login 5 akun, cek token, logout, dan fallback KTM. |
| 1.3.2 | Kalender ketersediaan | 20 kasus tanggal, tidak ada double booking, tanggal terblokir sesuai status. | Automated test dan uji manual 5 barang. |
| 1.4.3 | Serah terima OUT/RETURN | 10 skenario handover, foto kondisi, catatan, dan deposit simulasi tercatat. | Uji alur OUT/RETURN dengan 3 pemilik dan 3 penyewa. |
| 1.5.2 | Keamanan dan peran | OWASP API Top 10 dasar, 20 akses tidak sah ditolak, audit log tercatat. | Uji akses negatif dan review log. |
| 1.5.3 | UAT core journey | 5 mahasiswa dan 1 admin menyelesaikan katalog sampai review, ≥80% task success, 0 cacat kritis. | Observasi tugas dan defect log. |

## <a id="_Toc246977063"></a>4.2 Alur Prosedur Kerja Pengendalian Mutu (Siklus PDCA)

•  Plan: tim menyusun *checklist* pengujian dan ambang penerimaan sebelum *coding* dimulai.

•  Do: developer mengimplementasikan fitur sesuai desain dan definisi kriteria.

•  Check: QA menjalankan gate, mencatat cacat, dan memeriksa bukti.

•  Act: developer memperbaiki cacat sebelum pekerjaan masuk UAT. Hanya paket kerja yang lulus gate yang dihitung sebagai *Earned Value*.

Setiap gate memiliki bukti yang dapat diperiksa. Gate 1.2.1 menyimpan hasil uji lima akun dan token. Gate 1.3.2 menyimpan 20 kasus tanggal. Gate 1.4.3 menyimpan 10 skenario *handover* dan foto kondisi. Gate 1.5.2 menyimpan hasil uji akses negatif dan audit log. Gate 1.5.3 menyimpan *defect log* dan *sign\-off* pengguna.

## <a id="_Toc246977064"></a>4.3 Hubungan Mutu, Biaya, dan Earned Value

Hubungan mutu dan EVM dibuat eksplisit. Misalnya, 1.4.3 baru dihitung 100% setelah 10 skenario *handover* lulus. Jika 1.4.3 baru selesai 70%, EV\-nya 70% dari biaya paket, bukan 100%. Aturan ini mencegah progres semu dan menjaga integritas *baseline*.

Biaya mutu terdiri atas biaya pencegahan dan biaya penilaian. Pencegahan muncul pada *review* desain, *checklist*, dan standar kode. Penilaian muncul pada unit test, integration test, *security check*, dan UAT. Biaya kegagalan ditekan dengan gate, bukan ditambal setelah *deployment*. Dengan cara ini, *contingency* tetap tersedia untuk risiko yang benar\-benar terjadi.

# <a id="_Toc246977065"></a>5. KENDALI PERUBAHAN DAN EVM

## <a id="_Toc246977066"></a>5.1 Simulasi Deviasi Akhir Minggu ke\-2

Pada akhir Minggu 2, tim memverifikasi aturan deposit dan serah terima. Aturan pengembalian deposit setelah barang kembali dan diverifikasi pemilik belum disepakati. R\-01 terjadi. Modul 1.4.2 dan 1.4.3 harus diulang sebagian dan mundur satu hari. Biaya *rework* diperkirakan Rp 1.500.000. *Buffer* satu hari di 1.5.4 dipakai, sehingga tanggal *sign\-off* tetap Hari ke\-20.

Planned Value sampai Minggu 2 adalah Rp 15.080.000. Nilai pekerjaan yang benar\-benar selesai (EV) Rp 14.200.000, sedangkan biaya aktual (AC) Rp 15.400.000. Selisih ini menjadi dasar perhitungan EVM pada subbab berikut.

## <a id="_Toc246977067"></a>5.2 Perhitungan Earned Value Management (EVM)

Tabel 13. Ringkasan perhitungan EVM akhir Minggu 2

| Indikator | Rumus | Nilai | Interpretasi |
| --- | --- | --- | --- |
| Schedule Variance (SV) | EV - PV | Rp -880.000 | Negatif, proyek tertinggal dari jadwal |
| Cost Variance (CV) | EV - AC | Rp -1.200.000 | Negatif, biaya aktual melebihi nilai pekerjaan |
| Schedule Performance Index (SPI) | EV / PV | 0,942 | Di bawah 1, pekerjaan lebih lambat |
| Cost Performance Index (CPI) | EV / AC | 0,922 | Di bawah 1, biaya lebih tinggi |
| Estimate at Completion (EAC) | BAC / CPI | Rp 28.197.183 | Proyeksi biaya akhir |
| Variance at Completion (VAC) | BAC - EAC | Rp -2.197.183 | Negatif, proyeksi melebihi BAC |

### <a id="_Toc246977068"></a>5.2.1 Schedule Variance (SV)

SV = EV \- PV = Rp 14.200.000 \- Rp 15.080.000 = Rp \-880.000. Nilai negatif berarti proyek tertinggal dari jadwal sebesar Rp 880.000.

### <a id="_Toc246977069"></a>5.2.2 Cost Variance (CV)

CV = EV \- AC = Rp 14.200.000 \- Rp 15.400.000 = Rp \-1.200.000. Nilai negatif berarti biaya aktual melebihi nilai pekerjaan yang selesai sebesar Rp 1.200.000.

### <a id="_Toc246977070"></a>5.2.3 Schedule Performance Index (SPI)

SPI = EV / PV = Rp 14.200.000 / Rp 15.080.000 = 0,942. Nilai di bawah 1 berarti pekerjaan lebih lambat dari rencana.

### <a id="_Toc246977071"></a>5.2.4 Cost Performance Index (CPI)

CPI = EV / AC = Rp 14.200.000 / Rp 15.400.000 = 0,922. Nilai di bawah 1 berarti biaya lebih tinggi dari nilai yang diperoleh.

### <a id="_Toc246977072"></a>5.2.5 Estimate at Completion (EAC)

EAC = BAC / CPI = Rp 26.000.000 / 0,922 = Rp 28.197.183. Proyeksi awal melebihi BAC sebesar Rp 2.197.183.

### <a id="_Toc246977073"></a>5.2.6 Variance at Completion (VAC)

VAC = BAC \- EAC = Rp 26.000.000 \- Rp 28.197.183 = Rp \-2.197.183. Nilai negatif berarti proyeksi biaya akhir di atas anggaran.

SPI 0,942 dan CPI 0,922 menunjukkan proyek tertinggal dan melebihi biaya. Nilai itu masih berada di dalam *contingency reserve* Rp 3.000.000. Setelah *change request*, proyeksi EAC dikembalikan ke BAC Rp 26.000.000 dengan memakai *buffer* satu hari dan *contingency* Rp 1.500.000.

## <a id="_Toc246977074"></a>5.3 Prosedur Kendali Perubahan Terpadu (Integrated Change Control)

Project Manager mengajukan *change request* resmi. Formulir memuat deskripsi perubahan, dampak jadwal, biaya, mutu, risiko, dan tindakan di ProjectLibre. Perubahan disetujui sebelum *baseline* diperbarui.

================================================================================  
                    FORMULIR PERUBAHAN RESMI (CHANGE REQUEST)  
================================================================================  
No. Dokumen       : CR\-SEWAKAMPUS\-001  
Tanggal           : Akhir Minggu ke\-2 (Hari ke\-10)  
Diajukan Oleh     : Project Manager  
Disetujui Oleh    : Sponsor / Dosen Pengampu  
\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-  
1\. DESKRIPSI PERUBAHAN:  
   Aturan deposit dan serah terima berubah: deposit dikembalikan setelah barang  
   kembali dan diverifikasi pemilik. Modul deposit dan handover perlu disesuaikan.  
  
2\. ANALISIS DAMPAK TERINTEGRASI:  
   a. Dampak Jadwal   : 1.4.2 dan 1.4.3 mundur 1 hari. Buffer 1 hari di 1.5.4  
                        dipakai. Tanggal sign\-off tetap Hari ke\-20.  
   b. Dampak Biaya    : Rework Rp 1.500.000 diambil dari contingency reserve.  
                        Sisa contingency Rp 1.500.000. Total BAC aman.  
   c. Dampak Mutu     : Quality gate 1.4.3 diulang dengan 10 skenario handover.  
   d. Dampak Risiko   : R\-01 turun dari Merah ke Kuning setelah aturan deposit  
                        dikunci.  
  
3\. TINDAKAN DI PROJECTLIBRE:  
   \- Tambahkan lag 1 hari pada 1.4.2.  
   \- Pertahankan baseline akhir.  
   \- Perbarui actual cost Rp 1.500.000 pada task contingency.  
   \- Simpan baseline baru setelah change request disetujui.  
================================================================================  


Dampak jadwal: 1.4.2 dan 1.4.3 mendapat *lag* satu hari, tetapi *buffer* di 1.5.4 menyerapnya. Tanggal *sign\-off* tetap Hari ke\-20. Dampak biaya: Rp 1.500.000 diambil dari *contingency*, sisa Rp 1.500.000. Dampak mutu: *quality gate* 1.4.3 diulang dengan 10 skenario *handover*. Dampak risiko: R\-01 turun dari merah ke kuning setelah aturan deposit dikunci.

## <a id="_Toc246977075"></a>5.4 Pembaruan Baseline

Keputusan akhir: *change request* disetujui dengan catatan bahwa aturan deposit dan serah terima harus dikunci sebelum *coding* 1.4.2 dimulai. *Baseline* lama tetap disimpan sebagai pembanding, dan *baseline* baru disimpan setelah persetujuan. Dengan cara ini, laporan EVM berikutnya memakai *baseline* baru, tetapi sejarah perubahan tetap dapat diaudit.

# <a id="_Toc246977076"></a>6. MANAJEMEN PELAKSANAAN: PROJECTLIBRE DAN TRELLO

## <a id="_Toc246977077"></a>6.1 Konfigurasi ProjectLibre

ProjectLibre menyimpan WBS, dependensi, durasi, sumber daya, dan critical path. Berkas yang dipakai adalah SewaKampus\_Gantt\_Final.xml, satu berkas MSPDI berisi 30 task, 9 resource, dan 29 assignment, yang sudah diimpor lalu disimpan sebagai ISP253\_PA\_Kelompok\-1\_SewaKampus.pod dengan Baseline 1. Tabel 14 merangkum konfigurasi proyek pada ProjectLibre.

Tabel 14. Konfigurasi proyek pada ProjectLibre

| Komponen | Konfigurasi |
| --- | --- |
| WBS | 1 summary proyek, 6 fase, 21 paket kerja, 2 milestone |
| Dependensi | Finish-to-start tanpa lag; buffer 1 hari pada 1.5.4 |
| Durasi | 20 hari kerja, 16 November–11 Desember 2026 |
| Sumber daya | 5 Work dan 4 Cost; 29 assignment; Name resource = inisial (PM, DEV1, DEV2, QA, OPS), nama dan role di kolom Group (RBS) |
| Leveling | Moch Haikal Ramadhan (DEV1) dan Fharel Sapvela Dwipa (DEV2) di bawah 40 jam per minggu |
| Baseline | Baseline 1 tersimpan di berkas .pod (1 Desember 2026); BAC Rp 26.000.000 |
| Jalur kritis | 11 aktivitas, 20 hari |
| Keluaran | ISP253_PA_Kelompok-1_SewaKampus.pod, SewaKampus_Gantt_Final.xml, Gantt Chart |
| Mata uang | Rp (IDR), 0 desimal |

Konfigurasi ini menghasilkan 30 task: satu summary proyek, enam summary fase, 21 paket kerja, dan dua milestone. Sebanyak 29 assignment menghubungkan task dengan lima tenaga kerja dan empat pos biaya. Berkas memakai mata uang Rupiah (Rp, 0 desimal) dan nama resource berupa inisial (PM, DEV1, DEV2, QA, OPS) dengan nama asli pada kolom Group (RBS). Setiap task yang dikerjakan dua orang memakai units sesuai porsi jamnya, sehingga total 316 jam dan biaya SDM Rp 20.500.000. Baseline 1 sudah tersimpan di dalam berkas .pod, sehingga EVM pada Bagian 5 memakai baseline yang sama.

Tampilan yang dipakai adalah Gantt Chart untuk jadwal, Task Sheet dan WBS untuk hierarki, Resource Sheet untuk sumber daya, Task Usage untuk distribusi jam, serta kolom Cost untuk biaya.

Resource leveling memindahkan 20 jam Moch Haikal Ramadhan (DEV1) pada Minggu 1 ke Fharel Sapvela Dwipa (DEV2) dan 8 jam Fharel Sapvela Dwipa (DEV2) pada Minggu 2 ke Moch Haikal Ramadhan (DEV1). Karena tarif kedua developer sama, biaya tidak berubah. Setelah leveling, tidak ada peran yang melebihi kapasitas 40 jam per minggu.

## <a id="_Toc246977078"></a>6.2 Trello: Board Sprint Empat Minggu

Trello dipakai untuk memantau kartu pekerjaan harian. Board memakai tujuh list, yaitu Backlog, Sprint 1 sampai Sprint 4, Review, dan Done. Setiap paket kerja menjadi satu kartu. Kartu berpindah ke Review setelah pekerjaan selesai dan ke Done setelah lulus quality gate. Board proyek ada di https://trello.com/b/S52XMkBA/sewakampus\-mvp\-pilot\-kelompok\-1 dan dipakai bersama empat anggota.

Tabel 15. Struktur list Trello

| List | Fungsi |
| --- | --- |
| Backlog | Seluruh paket kerja yang belum masuk sprint aktif |
| Sprint 1 | Fondasi, identity, katalog, dan manajemen proyek (Hari 1–5) |
| Sprint 2 | Audit log, booking, deposit, dan security check (Hari 6–10) |
| Sprint 3 | Handover, review, dan integration test (Hari 11–16) |
| Sprint 4 | UAT, perbaikan, deployment, dan serah terima (Hari 17–20) |
| Review | Kartu yang menunggu verifikasi quality gate |
| Done | Kartu yang sudah lulus gate dan dihitung sebagai EV |

Board memakai enam label: Kritis, Backend, Frontend, QA, PM, dan Konten. Label Kritis diberikan pada 11 kartu yang berada di jalur kritis. Setiap kartu memuat PIC, *due date*, dan *checklist* tiga butir. Tabel 16 merangkum sebaran kartu per sprint.

Tabel 16. Sebaran kartu Trello per sprint

| Sprint | Jumlah Kartu | Fokus |
| --- | --- | --- |
| Sprint 1 | 12 | Fondasi, identity, katalog, dan manajemen proyek |
| Sprint 2 | 4 | Audit log, booking, deposit, dan security check |
| Sprint 3 | 3 | Handover, review, dan integration test |
| Sprint 4 | 2 | UAT, perbaikan, deployment, dan serah terima |

Sprint 1 memuat 12 kartu karena fondasi, identity, katalog, dan manajemen proyek berjalan paralel. Sprint 2 memuat 4 kartu, Sprint 3 memuat 3 kartu, dan Sprint 4 memuat 2 kartu. Sebaran ini mengikuti jadwal, bukan dibuat rata. Sprint 1 yang padat justru menjadi peringatan dini untuk memantau beban Moch Haikal Ramadhan (DEV1) dan Fharel Sapvela Dwipa (DEV2). Status per 30 November 2026: 2 kartu selesai (Done), 11 kartu menunggu review, 4 kartu masih di Sprint 1, 2 kartu di Sprint 2, 0 kartu di Sprint 3, dan 2 kartu di Sprint 4. Perpindahan kartu mengikuti bukti implementasi di repositori aplikasi, bukan sekadar jadwal.

## <a id="_Toc246977079"></a>6.3 Traceability: WBS, ProjectLibre, Trello, dan Quality Gate

Setiap paket kerja memiliki rantai bukti yang sama. Kode WBS menjadi kunci di laporan, ProjectLibre, dan Trello. *Quality gate* menentukan kapan kartu boleh masuk Done. EV baru dihitung setelah gate lulus. Tabel 17 menunjukkan lima contoh paket kritis.

Tabel 17. Traceability paket kerja kritis

| WBS | ProjectLibre | Trello | Quality Gate | Aturan EV |
| --- | --- | --- | --- | --- |
| 1.2.1 | Task 1.2.1, durasi 2 hari | Sprint 1, label Kritis | Gate 1.2.1: login 5 peran, token, logout | 100% setelah gate lulus |
| 1.3.2 | Task 1.3.2, durasi 3 hari | Sprint 1, label Kritis | Gate 1.3.2: 20 kasus tanggal | 100% setelah gate lulus |
| 1.4.3 | Task 1.4.3, durasi 3 hari | Sprint 3, label Kritis | Gate 1.4.3: 10 skenario handover | 100% setelah gate lulus |
| 1.5.2 | Task 1.5.2, durasi 2 hari | Sprint 2, label QA | Gate 1.5.2: 20 akses negatif | 100% setelah gate lulus |
| 1.5.3 | Task 1.5.3, durasi 2 hari | Sprint 4, label Kritis | Gate 1.5.3: UAT 5 mahasiswa | 100% setelah sign-off |

Dengan rantai ini, satu paket kerja tidak bisa dianggap selesai hanya karena kartu Trello dipindah ke Done. Project Manager memeriksa bukti gate sebelum mengubah progres di ProjectLibre. Auditor dapat menelusuri satu kode WBS dari laporan sampai kartu dan *baseline*.

# <a id="_Toc246977080"></a>7. KESIMPULAN DAN BERKAS PROYEK

## <a id="_Toc246977081"></a>7.1 Kesimpulan

•  Integritas sistem: WBS enam fase, 21 paket kerja, dan dua milestone; jadwal 20 hari dengan jalur kritis yang jelas; BAC Rp 26.000.000; risiko R\-01 di zona merah; *quality gate* per paket kritis; EVM dan *change control* terhubung.

•  Jalur kritis berdurasi 20 hari melalui finalisasi *scope*, data kampus, katalog, kalender, *booking*, deposit, *handover*, *review*, integration test, UAT, dan *deployment*. Sepuluh aktivitas non\-kritis memiliki *float* 7 sampai 18 hari.

•  BAC Rp 26.000.000 terdiri atas tenaga kerja Rp 20.500.000, cloud/domain/perangkat Rp 2.500.000, serta *contingency* Rp 3.000.000. PV kumulatif Minggu 1–4: Rp 10.040.000; Rp 15.080.000; Rp 20.600.000; Rp 26.000.000.

•  Simulasi EVM akhir Minggu 2: SPI 0,942; CPI 0,922; EAC Rp 28.197.183. *Change request* CR\-SEWAKAMPUS\-001 memakai *buffer* dan *contingency* untuk mengembalikan proyeksi ke BAC tanpa mengubah tanggal *sign\-off*.

•  Lima risiko utama teridentifikasi. R\-01 (aturan deposit dan serah terima) menjadi prioritas karena berada di zona merah dan memengaruhi modul *booking*.

•  ProjectLibre menyimpan jadwal, resource leveling, dan Baseline 1 di berkas ISP253\_PA\_Kelompok\-1\_SewaKampus.pod. Trello menyimpan 21 kartu sprint dengan label, PIC, due date, dan checklist. Keduanya terhubung melalui kode WBS dan quality gate.

## <a id="_Toc246977082"></a>7.2 Berkas Proyek

Laporan ini dilengkapi berkas berikut:

•  Laporan akhir: dokumen ini dalam format PDF.

•  RAB: RAB\_SewaKampus.xlsx dengan sheet Ringkasan, RAB SDM, RAB Non SDM, Rekap Fase, Kurva S, dan Beban Peran.

•  ProjectLibre: ISP253\_PA\_Kelompok\-1\_SewaKampus.pod (disimpan 1 Desember 2026) dan SewaKampus\_Gantt\_Final.xml, memuat 30 task, 9 resource, 29 assignment, 316 jam, biaya SDM Rp 20.500.000, serta Baseline 1.

•  Trello: board https://trello.com/b/S52XMkBA/sewakampus\-mvp\-pilot\-kelompok\-1 berisi 21 kartu dengan label, PIC, due date, dan checklist; per 30 November 2026: 2 Done, 11 Review, 8 masih di sprint.

Seluruh berkas disimpan dalam satu folder proyek.

# <a id="_Toc246977083"></a>LAMPIRAN A. WBS DICTIONARY PAKET KERJA KRITIS

WBS Dictionary menjelaskan lima paket kerja yang paling memengaruhi mutu dan jadwal. Setiap entri memuat deskripsi, *deliverable*, kriteria penerimaan, PIC, estimasi, asumsi, dan risiko. Paket kerja lain mengikuti pola yang sama dan dapat dilihat pada Lampiran B.

Tabel 18. WBS Dictionary paket kerja kritis

| Kode | Nama | Deskripsi | Deliverable | Kriteria Penerimaan | PIC | Estimasi | Risiko |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1.2.1 | SSO Keycloak dan Sesi | Integrasi OIDC Authorization Code Flow dengan PKCE melalui Keycloak. Mencakup login, logout, sesi, pemetaan peran, dan KTM fallback untuk mahasiswa tanpa akun kampus. | Modul SSO, konfigurasi realm/client, dan dokumentasi integrasi. | Login 5 peran berhasil, token valid, logout menghapus sesi, KTM fallback tersedia, dan 20 akses tidak sah ditolak. | Moch Haikal Ramadhan (DEV1) | 16 jam. Developer 1 12 jam dan QA 4 jam. Teknik: analogous. | IdP kampus belum siap. Mitigasi: KTM fallback dan uji dengan akun lokal. |
| 1.3.2 | Kalender Ketersediaan | Kalender per barang dengan blokir tanggal, status sewa, dan pencegahan double booking. Data tanggal diambil dari booking dan tanggal serah terima. | Modul kalender ketersediaan dan aturan blokir tanggal. | 20 kasus tanggal lulus, tidak ada double booking, dan tanggal terblokir sesuai status. | Fharel Sapvela Dwipa (DEV2) | 24 jam. Developer 2 20 jam dan QA 4 jam. Teknik: bottom-up. | Aturan sewa berubah. Mitigasi: kunci aturan di awal dan uji ulang. |
| 1.4.3 | Serah Terima OUT/RETURN | Alur serah terima barang dari pemilik ke penyewa (OUT) dan pengembalian (RETURN), termasuk foto kondisi, catatan, dan status deposit. | Modul handover OUT/RETURN dan bukti serah terima. | 10 skenario handover lulus, foto kondisi tersimpan, catatan lengkap, dan deposit simulasi tercatat. | Fharel Sapvela Dwipa (DEV2) | 24 jam. Developer 2 20 jam dan QA 4 jam. Teknik: analogous. | Aturan deposit berubah. Mitigasi: contingency dan buffer 1 hari. |
| 1.5.2 | Security Check OWASP dan Uji Peran | Uji OWASP API Top 10 dasar, RBAC, akses negatif, dan audit log pada lingkungan staging. | Laporan keamanan dan daftar perbaikan. | 20 akses tidak sah ditolak, tidak ada temuan kritis, dan audit log tercatat. | Fharel Sapvela Dwipa (QA); Moch Haikal Ramadhan (DEV1) | 24 jam. QA 16 jam dan Developer 1 8 jam. Teknik: expert judgment. | Temuan kritis. Mitigasi: perbaikan sebelum UAT dan uji ulang. |
| 1.5.3 | UAT 5 Mahasiswa dan 1 Admin | UAT core journey dari katalog sampai review dengan 5 mahasiswa dan 1 admin. Observasi tugas, kuesioner singkat, dan defect log. | Laporan UAT, defect log, dan sign-off pengguna. | ≥80% task success, 0 cacat kritis, dan sign-off admin. | Hanan Rizqullah (PM); Fharel Sapvela Dwipa (QA) | 32 jam. PM 16 jam dan QA 16 jam. Teknik: bottom-up. | Jadwal bentrok. Mitigasi: dua sesi UAT. |

# <a id="_Toc246977084"></a>LAMPIRAN B. RAB RINCI PER PAKET KERJA

Tabel berikut memuat 21 paket kerja, jam setiap peran, total jam, dan total biaya. Angka ini menjadi dasar RAB SDM pada file Excel. Baris dengan latar merah muda berada di jalur kritis. Keterangan: Hanan = Hanan Rizqullah; Haikal = Moch Haikal Ramadhan; Fharel = Fharel Sapvela Dwipa; Fazha = Muhammad Fazha Nararya Nugraha.

Tabel 19. RAB rinci per paket kerja

| No | Kode | Paket Kerja | Hanan (PM) | Haikal (DEV1) | Fharel (DEV2) | Fharel (QA) | Fazha (Content) | Jam | Biaya |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.1.1 | Finalisasi Scope Pilot dan Backlog | 8 | 0 | 0 | 0 | 0 | 8 | Rp 600.000 |
| 2 | 1.1.2 | Setup Repo, CI/CD, dan Environment | 0 | 8 | 0 | 0 | 0 | 8 | Rp 520.000 |
| 3 | 1.1.3 | Penyiapan Data Kampus, Kategori, dan Barang Contoh | 0 | 4 | 0 | 0 | 8 | 12 | Rp 660.000 |
| 4 | 1.2.1 | Modul SSO Keycloak dan Sesi | 0 | 16 | 0 | 0 | 0 | 16 | Rp 1.040.000 |
| 5 | 1.2.2 | Modul KTM Fallback dan Verifikasi Admin | 0 | 0 | 16 | 0 | 0 | 16 | Rp 1.040.000 |
| 6 | 1.2.3 | Modul Profil dan Peran | 0 | 8 | 0 | 0 | 0 | 8 | Rp 520.000 |
| 7 | 1.2.4 | Audit Log dan MFA Admin | 0 | 0 | 8 | 0 | 0 | 8 | Rp 520.000 |
| 8 | 1.3.1 | Modul Katalog Barang dan Pencarian | 0 | 16 | 0 | 0 | 0 | 16 | Rp 1.040.000 |
| 9 | 1.3.2 | Modul Kalender Ketersediaan | 0 | 0 | 24 | 0 | 0 | 24 | Rp 1.560.000 |
| 10 | 1.3.3 | Modul Unggah Foto dan Detail Barang | 0 | 8 | 0 | 0 | 0 | 8 | Rp 520.000 |
| 11 | 1.4.1 | Modul Booking dan Persetujuan Pemilik | 0 | 0 | 16 | 0 | 0 | 16 | Rp 1.040.000 |
| 12 | 1.4.2 | Modul Deposit Simulasi | 0 | 8 | 0 | 0 | 0 | 8 | Rp 520.000 |
| 13 | 1.4.3 | Modul Serah Terima OUT/RETURN | 0 | 0 | 24 | 0 | 0 | 24 | Rp 1.560.000 |
| 14 | 1.4.4 | Modul Review dan Rating | 0 | 8 | 0 | 0 | 0 | 8 | Rp 520.000 |
| 15 | 1.5.1 | Unit dan Integration Test | 0 | 0 | 0 | 16 | 0 | 16 | Rp 880.000 |
| 16 | 1.5.2 | Security Check OWASP dan Uji Peran | 0 | 8 | 0 | 16 | 0 | 24 | Rp 1.400.000 |
| 17 | 1.5.3 | UAT 5 Mahasiswa dan 1 Admin | 16 | 0 | 0 | 16 | 0 | 32 | Rp 2.080.000 |
| 18 | 1.5.4 | Perbaikan Cacat, Deployment, dan Serah Terima | 0 | 16 | 16 | 0 | 0 | 32 | Rp 2.080.000 |
| 19 | 1.6.1 | Project Charter dan Rencana | 8 | 0 | 0 | 0 | 0 | 8 | Rp 600.000 |
| 20 | 1.6.2 | Monitoring dan Laporan Mingguan | 16 | 0 | 0 | 0 | 0 | 16 | Rp 1.200.000 |
| 21 | 1.6.3 | Pengelolaan Risiko dan Penutupan | 8 | 0 | 0 | 0 | 0 | 8 | Rp 600.000 |
|  |  | TOTAL BIAYA SDM |  |  |  |  |  | 316 | Rp 20.500.000 |

# <a id="_Toc246977085"></a>LAMPIRAN C. REGISTER KARTU TRELLO

Tabel berikut mencatat kartu Trello untuk 21 paket kerja. Setiap baris memuat list, kode WBS, nama kartu, label, PIC, *due date*, dan *checklist*. *Due date* mengikuti hari kerja pada Tabel 3.

Tabel 20. Register 21 kartu Trello

| No | List | Kartu | Label | PIC | Due Date | Checklist |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Sprint 1 | 1.1.1 Finalisasi Scope Pilot dan Backlog | Kritis, PM, Dokumen | Hanan Rizqullah | 16 November 2026 | Kunci daftar fitur MVP dan out-of-scope; Prioritaskan 21 paket kerja; Sign-off scope oleh sponsor |
| 2 | Sprint 1 | 1.1.2 Setup Repo, CI/CD, dan Environment | Backend, Setup | Moch Haikal Ramadhan | 17 November 2026 | Buat repo dan branch protection; Konfigurasi CI lint dan test; Siapkan staging dan variabel lingkungan |
| 3 | Sprint 1 | 1.1.3 Penyiapan Data Kampus, Kategori, dan Barang Contoh | Kritis, Konten, Setup | Muhammad Fazha Nararya Nugraha | 17 November 2026 | Kumpulkan 20 barang contoh; Isi kategori, deskripsi, dan harga sewa; Validasi foto dan data pemilik |
| 4 | Sprint 1 | 1.2.1 Modul SSO Keycloak dan Sesi | Backend, Modul | Moch Haikal Ramadhan | 19 November 2026 | Konfigurasi realm dan client OIDC; Implementasi Authorization Code + PKCE; Uji login, logout, dan sesi kedaluwarsa |
| 5 | Sprint 1 | 1.2.2 Modul KTM Fallback dan Verifikasi Admin | Backend, Modul | Fharel Sapvela Dwipa | 23 November 2026 | Buat formulir unggah KTM; Buat antrean verifikasi admin; Uji 10 pengajuan KTM |
| 6 | Sprint 1 | 1.2.3 Modul Profil dan Peran | Backend, Modul | Moch Haikal Ramadhan | 20 November 2026 | Buat halaman profil mahasiswa; Petakan lima peran; Uji akses per peran |
| 7 | Sprint 2 | 1.2.4 Audit Log dan MFA Admin | Backend, Modul | Fharel Sapvela Dwipa | 24 November 2026 | Catat aksi admin dan login; Aktifkan MFA untuk admin; Uji jejak audit |
| 8 | Sprint 1 | 1.3.1 Modul Katalog Barang dan Pencarian | Kritis, Frontend, Modul | Moch Haikal Ramadhan | 19 November 2026 | Buat grid katalog dan filter kategori; Implementasi pencarian kata kunci; Uji 20 barang contoh |
| 9 | Sprint 1 | 1.3.2 Modul Kalender Ketersediaan | Kritis, Backend, Modul | Fharel Sapvela Dwipa | 24 November 2026 | Tampilkan kalender per barang; Blokir tanggal dari booking aktif; Uji 20 kasus tanggal |
| 10 | Sprint 1 | 1.3.3 Modul Unggah Foto dan Detail Barang | Frontend, Modul | Moch Haikal Ramadhan | 20 November 2026 | Unggah hingga lima foto; Kompresi dan validasi ukuran; Buat halaman detail barang |
| 11 | Sprint 2 | 1.4.1 Modul Booking dan Persetujuan Pemilik | Kritis, Backend, Modul | Fharel Sapvela Dwipa | 26 November 2026 | Buat formulir tanggal sewa; Kirim permintaan ke pemilik; Sediakan aksi setujui dan tolak |
| 12 | Sprint 2 | 1.4.2 Modul Deposit Simulasi | Kritis, Backend, Modul | Moch Haikal Ramadhan | 27 November 2026 | Hitung deposit dari harga sewa; Catat status deposit; Uji pengembalian deposit |
| 13 | Sprint 3 | 1.4.3 Modul Serah Terima OUT/RETURN | Kritis, Backend, Modul | Fharel Sapvela Dwipa | 2 Desember 2026 | Buat formulir handover OUT; Buat formulir RETURN dengan foto kondisi; Uji 10 skenario handover |
| 14 | Sprint 3 | 1.4.4 Modul Review dan Rating | Kritis, Frontend, Modul | Moch Haikal Ramadhan | 3 Desember 2026 | Buat review setelah RETURN; Simpan rating 1–5 dan komentar; Sediakan moderasi review admin |
| 15 | Sprint 3 | 1.5.1 Unit dan Integration Test | Kritis, QA, Test | Fharel Sapvela Dwipa | 7 Desember 2026 | Jalankan unit test modul inti; Jalankan integration test alur booking; Catat dan tutup defect |
| 16 | Sprint 2 | 1.5.2 Security Check OWASP dan Uji Peran | QA, Test | Fharel Sapvela Dwipa | 26 November 2026 | Uji OWASP API Top 10 dasar; Uji 20 kasus akses negatif; Review audit log dan perbaikan |
| 17 | Sprint 4 | 1.5.3 UAT 5 Mahasiswa dan 1 Admin | Kritis, PM, Test | Hanan Rizqullah | 9 Desember 2026 | Siapkan skenario UAT; Jalankan lima sesi mahasiswa dan satu admin; Kumpulkan sign-off pengguna |
| 18 | Sprint 4 | 1.5.4 Perbaikan Cacat, Deployment, dan Serah Terima | Kritis, Backend, Deploy | Moch Haikal Ramadhan | 11 Desember 2026 | Perbaiki cacat prioritas; Deploy ke produksi; Serah terima dan dokumentasi |
| 19 | Sprint 1 | 1.6.1 Project Charter dan Rencana | PM, Dokumen | Hanan Rizqullah | 16 November 2026 | Susun project charter; Kunci baseline jadwal dan biaya; Distribusikan rencana ke tim |
| 20 | Sprint 1 | 1.6.2 Monitoring dan Laporan Mingguan | PM, Dokumen | Hanan Rizqullah | 18 November 2026 | Jalankan rapat mingguan; Perbarui progres dan EVM; Eskalasi hambatan |
| 21 | Sprint 1 | 1.6.3 Pengelolaan Risiko dan Penutupan | PM, Dokumen | Hanan Rizqullah | 17 November 2026 | Review risk register; Perbarui contingency; Arsipkan dokumen penutupan |

