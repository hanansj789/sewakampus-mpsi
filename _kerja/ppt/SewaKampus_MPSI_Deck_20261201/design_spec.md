<!-- ppt-master-schema: design-spec/v1 -->
# SewaKampus MPSI Deck - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | SewaKampus MPSI Deck |
| Canvas Format | PPT 16:9 (1280x720) |
| Page Count | 15 |
| Primary Language | id-ID |
| Target Audience | Dosen MPSI (Dr. Dedy Setiawan dkk) dan mahasiswa pada sidang proyek akhir, 10-15 menit; audiens sudah paham istilah WBS, CPM, EVM |
| Communication Intent | Melaporkan rencana manajemen proyek terintegrasi lebih dulu, lalu membuktikan bahwa angka jadwal, biaya, risiko, mutu, dan EVM saling konsisten dan setiap luaran wajib dosen benar-benar ada |
| Desired Audience Outcome | Dosen dapat menelusuri satu paket kerja dari WBS sampai quality gate dan angka EVM tanpa menemukan angka yang bertentangan, lalu menyatakan berkas proyek lengkap |
| Core Message / Ask / Action | SewaKampus direncanakan 20 hari kerja dengan BAC Rp 26.000.000, 11 aktivitas kritis, dan risiko R-01 dikendalikan lewat contingency serta buffer jadwal |
| Delivery Context | Presenter-led di ruang kelas dengan proyektor 16:9, 10-15 menit, satu presenter berganti-ganti; file juga menjadi lampiran sidang yang dibaca tanpa presenter |
| Artifact Afterlife | Lampiran sidang dan arsip kelompok: harus tetap terbaca saat dibuka sendiri setelah presentasi |
| Reading Mode | balanced |
| Content Strategy | balanced — laporan dirombak menjadi alur 14 halaman, seluruh substansi dan angka dipertahankan |
| Design Style | Editorial-premium: cover dan halaman section gelap hangat, halaman isi kertas gading, aksen tembaga, judul serif |
| AI Image Acquisition Path | not applicable |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | disabled — permintaan eksplisit pengguna: naskah dibuat terpisah sebagai dokumen Word |
| Custom Animations | disabled — default alur kerja |
| Narration Audio | disabled — default alur kerja |
| Created Date | 2026-12-01 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 x 720 |
| viewBox | `0 0 1280 720` |
| Margins | 72 px kiri/kanan, 56 px atas/bawah |
| Content Area | x 72-1208, y 96-664 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode Behavior**: Narrative report: buka dengan taruhan proyek (20 hari, Rp 26 juta), bangun argumen lewat lima pilar berurutan (jadwal, biaya, risiko, mutu, kendali), tutup dengan bukti tools dan satu tindakan berikutnya.
- **Visual style**: custom
- **Visual Style Behavior**: Editorial-premium. Halaman anchor memakai bidang gelap hangat dengan satu lengkung tembaga besar dan tipografi serif berukuran display; halaman isi memakai kertas gading, garis rambut tembaga, label huruf kapital ber-tracking lebar, tabel tanpa kotak penuh, dan satu aksen tembaga per halaman.
- **Theme**: Arsip proyek premium — seperti dokumen konsultan yang dijilid rapi, bukan dashboard
- **Tone**: Tenang, presisi, tanpa hype

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F7F2EA | Bidang utama halaman isi (kertas gading) |
| Secondary background | #141110 | Cover, halaman section, penutup (gelap hangat) |
| Primary | #8A3F1B | Judul, angka kunci, garis tegas |
| Accent | #C46A33 | Aksen tembaga: penanda, highlight data, garis aktif |
| Secondary accent | #D9A46B | Tint tembaga untuk bidang dan grafik pendukung |
| Body text | #2A2522 | Teks isi di halaman terang |
| Secondary text | #6B6058 | Anotasi, caption, sumber |
| Divider | #DED3C4 | Garis rambut, batas baris tabel |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Editorial serif, high contrast | Georgia | Georgia | serif |
| Body | Neutral humanist sans | Segoe UI | Segoe UI | sans-serif |
| Data | Lining figures, tegas | Segoe UI | Segoe UI | sans-serif |

- **Title stack**: Georgia
- **Body stack**: Segoe UI
- **Data stack**: Segoe UI
- **Cover stack**: Georgia

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 44 |
| Subtitle | 30 |
| Annotation | 18 |
| Footnote | 15 |
| Lead | 28 |
| Display | 96 |
| Cover | 72 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: satu klaim besar di kiri atas, bukti angka di kanan atau di bawah, catatan kecil di kaki halaman
- **Composition tendency**: bidang asimetris 60/40 dengan satu elemen grafis besar (lengkung, angka, atau tabel) sebagai jangkar
- **Cross-page continuity**: label section kapital ber-tracking di kiri atas, nomor halaman kanan bawah, garis rambut tembaga di atas judul
- **Spacing posture**: variable — halaman anchor lapang, halaman tabel padat tapi bernapas
- **Spacing anchors**: margin 72 px, block gap 24 px, gutter 32 px, radius 6 px, body leading 34 px

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |
| tabler-outline/target | sasaran, ruang lingkup, kriteria penerimaan |
| tabler-outline/calendar-event | jadwal, milestone, sprint |
| tabler-outline/coins | biaya, RAB, contingency |
| tabler-outline/shield-check | risiko, keamanan, kendali |
| tabler-outline/clipboard-check | quality gate, pengujian |
| tabler-outline/chart-line | EVM, kurva S, indikator |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| gantt.png | 2160x1140 | 1.89 | Bukti Gantt chart rencana 20 hari dengan jalur kritis | Screenshot | Bidang lebar penuh di bawah judul, dibingkai garis rambut | no-crop | user | Existing | Laporan Gambar 2 | none | P06 primary evidence |
| aon.png | 3000x2040 | 1.47 | Bukti jaringan AON jalur kritis | Diagram | Setengah kanan halaman, latar terang | no-crop | user | Existing | Laporan Gambar 1 | none | P05 supporting evidence |
| trello.png | 1536x864 | 1.78 | Bukti board Trello 21 kartu dan statusnya | Screenshot | Kartu gambar miring kecil dengan bayangan tipis | adaptive | user | Existing | Board Trello 30 Nov 2026 | none | P13 evidence |
| projectlibre.png | 1024x768 | 1.33 | Bukti ProjectLibre: 30 task, resource, baseline | Screenshot | Kartu gambar miring kecil dengan bayangan tipis | adaptive | user | Existing | File .pod 1 Des 2026 | none | P13 evidence |

## IX. Content Outline

### Part 1: Taruhan dan Fondasi

#### Slide 01 - Cover

- **Audience move**: Belum tahu apa yang akan dinilai → langsung melihat skala proyek dalam tiga angka
- **Relationships**: identitas proyek, tiga angka skala, dan daftar tim sebagai satu blok pembuka
- **Composition**: Bidang gelap penuh, satu lengkung tembaga besar di kanan, judul serif besar di kiri bawah, tiga angka di kaki
- **Title**: SewaKampus
- **Core message**: Proyek ini kecil tapi lengkap: 20 hari, 21 paket kerja, Rp 26 juta
- **Content**: Judul; subjudul "Rencana Manajemen Proyek Terintegrasi"; tiga angka 20 hari / 21 paket / Rp 26 juta; tim Hanan Rizqullah, Moch Haikal Ramadhan, Fharel Sapvela Dwipa, Muhammad Fazha Nararya Nugraha; dosen Dr. Dedy Setiawan dkk; Universitas Jambi 2026

#### Slide 02 - Peta Presentasi

- **Audience move**: Belum tahu urutan → tahu lima pilar dan di mana bukti tools muncul
- **Relationships**: lima pilar berurutan 1-5, ditambah satu blok bukti di ujung
- **Composition**: Daftar bernomor besar di kiri, strip angka kunci di kanan bawah
- **Title**: Lima pilar, satu rantai bukti
- **Core message**: Setiap pilar menjawab satu pertanyaan dosen, dan semuanya bermuara di berkas proyek
- **Content**: 1 Fondasi & jadwal · 2 Biaya & baseline · 3 Risiko · 4 Mutu · 5 Kendali perubahan & EVM · bukti: ProjectLibre + Trello

#### Slide 03 - Konteks dan Ruang Lingkup

- **Audience move**: Tidak tahu masalah mitra → paham mengapa lima fitur ini yang dipilih
- **Relationships**: masalah → lima fitur Must → batas in/out scope
- **Composition**: Tiga kolom: masalah, fitur Must, di luar lingkup; satu kutipan masalah di atas
- **Title**: Yang masuk dan yang sengaja ditolak
- **Core message**: MVP dibatasi lima fitur agar 20 hari cukup untuk selesai, bukan setengah jadi
- **Content**: Masalah: sewa barang antar-mahasiswa masih lewat chat, tanpa kalender, tanpa bukti kondisi. Must: listing, kalender ketersediaan, persetujuan sewa, foto kondisi, rating. Out: pembayaran nyata, pengiriman, multi-kampus.

#### Slide 04 - WBS 3 Level

- **Audience move**: Melihat proyek sebagai daftar tugas → melihatnya sebagai enam fase dengan 21 paket kerja terukur
- **Relationships**: satu proyek induk → enam fase → 21 paket kerja → dua milestone
- **Composition**: Tangga fase vertikal di kiri dengan jumlah paket, satu angka 21 besar di kanan
- **Title**: Enam fase, 21 paket kerja, dua milestone
- **Core message**: Dekomposisi 100 persen: setiap rupiah dan setiap hari punya pemilik paket kerja
- **Content**: 1.1 Inisiasi (3 paket) · 1.2 Identity & KTM (4) · 1.3 Katalog (3) · 1.4 Booking–Review (4) · 1.5 Pengujian & Implementasi (4) · 1.6 Manajemen Proyek (3); milestone sign-off Hari 20 dan penutupan proyek

#### Slide 05 - Jadwal dan Jalur Kritis

- **Audience move**: Tidak tahu mana yang menentukan tanggal → paham 11 aktivitas yang tidak boleh telat
- **Relationships**: rantai FS dari finalisasi scope ke deployment; buffer di 1.5.4
- **Composition**: Rantai kritis horizontal dengan simpul bernomor, gambar AON di kanan, tabel TF ringkas di kaki
- **Title**: Sebelas aktivitas yang menentukan Hari 20
- **Core message**: Jalur kritis berjalan 20 hari; satu hari telat di rantai ini menunda sign-off
- **Content**: FS tanpa lag, buffer 1 hari di 1.5.4; 10 aktivitas non-kritis dengan float 5-15 hari; Gambar AON laporan

#### Slide 06 - Gantt Chart

- **Audience move**: Percaya pada tabel → melihat bukti batang jadwal nyata
- **Relationships**: 30 baris task pada sumbu waktu 16 Nov-11 Des
- **Composition**: Gambar Gantt lebar penuh di bawah judul, caption sumber di kaki
- **Title**: Jadwal yang benar-benar tersimpan di ProjectLibre
- **Core message**: Batang jadwal, dependensi, dan milestone yang sama dengan tabel CPM
- **Content**: Screenshot Gantt dari laporan; caption "Sumber: SewaKampus_Gantt_Final.xml, 30 task"

#### Slide 07 - Sumber Daya dan Leveling

- **Audience move**: Takut beban menumpuk di satu orang → melihat dua developer kembali di bawah 40 jam
- **Relationships**: lima resource Work + empat Cost; dua pelanggaran kapasitas → dua tindakan pemindahan
- **Composition**: Tabel resource di kiri, grafik batang sebelum/sesudah di kanan
- **Title**: Dua developer, dua pelanggaran, dua pemindahan
- **Core message**: Leveling memindahkan 20 jam DEV1 dan 8 jam DEV2 tanpa mengubah biaya
- **Content**: PM 100% Rp 75.000/jam; DEV1 & DEV2 100% Rp 65.000/jam; QA Rp 55.000/jam; OPS 50% Rp 50.000/jam; sebelum 60/48 jam, sesudah 40/40 jam per minggu

#### Slide 08 - RAB Bottom-Up

- **Audience move**: Angka 26 juta terasa karangan → melihat asalnya per fase
- **Relationships**: enam fase → biaya SDM + non-SDM → BAC
- **Composition**: Bar horizontal per fase di kiri, kartu BAC di kanan dengan rincian
- **Title**: Rp 26 juta, dari enam fase
- **Core message**: 79 persen biaya ada di dua fase terberat: pengujian dan booking
- **Content**: 1.1 Rp 2,78 jt · 1.2 Rp 3,12 jt · 1.3 Rp 3,12 jt · 1.4 Rp 6,64 jt · 1.5 Rp 7,94 jt · 1.6 Rp 2,40 jt; SDM Rp 20,5 jt + non-SDM Rp 5,5 jt

#### Slide 09 - Kurva S

- **Audience move**: Tidak tahu kapan uang terpakai → melihat pola pengeluaran empat minggu
- **Relationships**: PV kumulatif per minggu 1-4 menuju BAC
- **Composition**: Grafik garis dengan area tembaga, empat titik berlabel, catatan EVM di kanan
- **Title**: Uang keluar mengikuti jadwal, bukan keinginan
- **Core message**: Setengah anggaran baru terpakai setelah minggu kedua, sesuai konsentrasi pekerjaan
- **Content**: PV kumulatif Rp 10,04 jt · 15,08 jt · 20,60 jt · 26,00 jt; PV mingguan 10,04 / 5,04 / 5,52 / 5,40 jt

#### Slide 10 - Risiko dan Matriks

- **Audience move**: Risiko dianggap formalitas → melihat satu risiko merah yang benar-benar mengubah rencana
- **Relationships**: lima risiko pada skala P x I; R-01 memengaruhi booking dan deposit
- **Composition**: Matriks 5x5 berzona di kanan, daftar lima risiko di kiri, R-01 disorot
- **Title**: Satu risiko merah, empat kuning
- **Core message**: R-01 (aturan deposit dan serah terima) skor 16; contingency Rp 3 juta disiapkan untuk itu
- **Content**: R-01 16 merah; R-02 12; R-03 9; R-04 12; R-05 6; respons mitigasi + contingency + buffer 1 hari

#### Slide 11 - Quality Gate

- **Audience move**: "Selesai" terasa soal perasaan → melihat ambang bukti per paket kritis
- **Relationships**: lima paket kritis → parameter, ambang, metode uji
- **Composition**: Tabel lima baris di kiri, siklus PDCA sebagai rantai empat simpul di kanan
- **Title**: Selesai hanya kalau buktinya ada
- **Core message**: Setiap paket kritis punya angka ambang yang harus dilewati sebelum masuk perhitungan EV
- **Content**: 1.2.1 login 5 akun + PKCE · 1.3.2 20 kasus tanggal · 1.4.3 10 skenario handover · 1.5.2 OWASP + 20 akses negatif · 1.5.3 UAT 5 mahasiswa + 1 admin

#### Slide 12 - Kendali Perubahan dan EVM

- **Audience move**: Melihat rencana statis → melihat rencana yang diukur dan dikoreksi
- **Relationships**: deviasi minggu 2 → CR → dampak jadwal/biaya → pembaruan baseline
- **Composition**: Empat kartu metrik EVM di atas, alur CR horizontal di bawah
- **Title**: Minggu kedua meleset, dan itu terlihat
- **Core message**: SPI 0,942 dan CPI 0,922; CR memakai buffer dan contingency sehingga proyeksi kembali ke BAC
- **Content**: PV 15,08 · EV 14,20 · AC 15,40 · SV -0,88 · CV -1,20; EAC Rp 28.197.183; VAC -Rp 2.197.183; CR-SEWAKAMPUS-001

#### Slide 13 - Bukti Tools

- **Audience move**: Ragu rencana benar-benar dijalankan → melihat dua artefak hidup
- **Relationships**: ProjectLibre (jadwal, baseline) dan Trello (eksekusi kartu) berdampingan
- **Composition**: Dua kartu screenshot miring, angka kunci di antara keduanya
- **Title**: Rencana yang bisa dibuka, kerja yang bisa dilacak
- **Core message**: 30 task dan baseline di .pod; 21 kartu Trello dengan PIC, due date, dan checklist
- **Content**: ProjectLibre: 30 task, 9 resource, 29 assignment, 316 jam, Baseline 1, Rp 26 juta. Trello: 21 kartu, 4 member, 2 Done / 11 Review / 8 sprint, checklist 100 persen pada 13 kartu selesai

#### Slide 14 - Penutup

- **Audience move**: Sudah melihat banyak angka → membawa tiga kesimpulan dan satu langkah berikutnya
- **Relationships**: tiga kesimpulan → satu tindakan berikutnya
- **Composition**: Bidang gelap, tiga baris kesimpulan besar, satu baris tindakan
- **Title**: Rencananya terkendali; sisanya eksekusi
- **Core message**: Jadwal, biaya, dan risiko sudah terhubung; langkah berikutnya UAT dan deployment
- **Content**: Tiga kesimpulan (integritas angka, risiko punya dana, bukti tersimpan) + tindakan: UAT 5 mahasiswa dan 1 admin, lalu deploy

#### Slide 15 - Lampiran Angka Kunci

- **Audience move**: Sudah melihat cerita → punya satu halaman untuk mencatat angka saat tanya jawab
- **Relationships**: empat baris metrik (skala, jam, biaya, indikator) sebagai rujukan cepat
- **Composition**: Grid tiga kolom empat baris, angka besar di kiri tiap sel, catatan sumber di kaki
- **Title**: Angka kunci, satu halaman
- **Core message**: Semua angka yang mungkin ditanya ada di sini, dengan sumbernya
- **Content**: 20 hari · 21 paket · 11 kritis · 316 jam · 30 task · 29 assignment · Rp 20,5 jt SDM · Rp 5,5 jt non-SDM · Rp 3 jt contingency · SPI 0,942 · CPI 0,922 · BAC Rp 26 jt

## X. Speaker Notes Requirements

- **Generation**: disabled
