# Panduan Presentasi SewaKampus

Dokumen ini untuk dibaca sebelum tampil. Isinya cue per slide, kalimat yang enak diucapkan, dan jawaban untuk pertanyaan yang paling mungkin muncul.

## Pembuka yang bisa langsung dipakai

> Selamat pagi, Bapak dan Ibu. Kami dari Kelompok 1. Hari ini kami membawa rencana proyek SewaKampus. Semua angka di deck ini bisa dibuka di file proyeknya: RAB, ProjectLibre, dan Trello.

## Alur 12 menit

| Slide | Waktu | Satu kalimat inti |
|---|---:|---|
| 1 | 0:45 | 20 hari, 21 paket, Rp26 juta. |
| 2 | 0:40 | Empat bagian: apa, kapan, berapa, bagaimana. |
| 3 | 1:00 | Sewa barang masih lewat chat; kami batasi ke lima fitur. |
| 4 | 1:10 | WBS tiga level dan tiga milestone yang berurutan. |
| 5 | 1:10 | 20 hari, predecessor FS, 11 aktivitas kritis. |
| 6 | 1:00 | Lima Work, empat Material, tarif jelas. |
| 7 | 1:10 | Non-SDM Rp5,5 juta; Fixed Cost task Rp0 karena sudah di Material. |
| 8 | 1:00 | Total = baseline = BAC = Rp26 juta. |
| 9 | 0:50 | Uang keluar mengikuti jadwal. |
| 10 | 1:00 | Satu risiko merah, empat kuning. |
| 11 | 1:10 | 24 kartu; 2 Done, 11 Review, 11 Sprint. |
| 12 | 0:50 | Satu kode WBS, tiga tempat. |
| 13 | 0:50 | Perubahan lewat change request, bukan chat. |
| 14 | 0:30 | Rencana selesai, eksekusi tinggal disiplin. |

## Cue per slide

**Slide 1 — Pembuka.** Buka dengan tenang. Sebut tiga angka: 20 hari, 21 paket, Rp26 juta. Jangan langsung menjelaskan semuanya.

**Slide 2 — Alur.** Bilang: “Kami akan bercerita empat bagian.” Setelah itu langsung pindah. Jangan membaca daftar.

**Slide 3 — Konteks.** Mulai dari masalah yang relatable: “Sewa barang masih lewat chat.” Baru sebut lima fitur. Tutup dengan alasan lingkup: 20 hari harus selesai end-to-end.

**Slide 4 — WBS.** Tunjuk layar: “Ini 1.0, ini fase, ini paket kerja.” Sebut milestone berurutan: UAT, sign-off, deployment, penutupan. Tekankan tidak ada milestone yang melompati pekerjaan.

**Slide 5 — Jadwal.** Sebut 20 hari dan 16 November–11 Desember. Jelaskan predecessor dengan bahasa sehari-hari: “Task berikutnya menunggu yang sebelumnya selesai.” Sebut 11 aktivitas kritis dan buffer 1 hari.

**Slide 6 — Resource.** Sebut lima orang dan tarifnya. Lalu empat Material. Tutup dengan: “Nama asli di Name, role di Group.”

**Slide 7 — Fixed cost.** Ini slide yang paling sering ditanya. Bilang: “Non-SDM Rp5,5 juta, empat pos.” Saat menyebut Fixed Cost Rp0, langsung jelaskan: ProjectLibre 1.9.8 tidak punya tipe Cost; kalau diisi lagi, dobel.

**Slide 8 — Total dan BAC.** Pelan-pelan: “Total di ProjectLibre Rp26 juta. Baseline Rp26 juta. BAC di RAB Rp26 juta.” Diam sebentar setelah angka.

**Slide 9 — Kurva S.** Sebut PV mingguan: 10,04; 5,04; 5,52; 5,40. Lalu kumulatif Rp26 juta. Jelaskan minggu pertama berat karena pekerjaan fondasi paralel.

**Slide 10 — Risiko.** Sebut R-01 skor 16. Jelaskan respons: kunci aturan, buffer, contingency. Empat risiko kuning cukup disebut singkat.

**Slide 11 — Trello.** Sebut 24 kartu. Lalu 2 Done, 11 Review, 11 Sprint. Jelaskan Sprint 3 kosong karena pindah ke Review. Tutup: “13 kartu sudah 100%.”

**Slide 12 — Konsistensi.** Bilang: “Satu kode WBS dipakai di ProjectLibre, RAB, dan Trello.” Kalau satu berubah, tiga lainnya diperiksa.

**Slide 13 — Perubahan.** Ceritakan R-01 dan CR-001. Hasilnya tetap hari 20, sisa contingency Rp1,5 juta. Jangan masuk ke detail EVM kalau waktu mepet.

**Slide 14 — Penutup.** Ulangi tiga angka: 31 task, Rp26 juta, 24 kartu. Buka sesi tanya jawab.

## Jawaban untuk pertanyaan dosen

**Kenapa Fixed Cost task Rp0?**
Karena biaya non-SDM sudah dicatat lewat empat resource Material. ProjectLibre 1.9.8 tidak menyediakan tipe Cost. Kalau Fixed Cost diisi lagi, total menjadi dobel. Yang penting total, baseline, dan BAC tetap Rp26 juta.

**Kenapa cadangan Rp3 juta jadi Material, bukan Cost?**
Karena tipe Cost tidak ada di Resource Sheet versi desktop. Cadangan kami beri label “alokasi” supaya tetap terlihat beda dari paket cloud, domain, dan perangkat.

**Kenapa Sprint 3 kosong?**
Tiga kartunya sudah selesai dan pindah ke Review. Kosong di Sprint 3 berarti progres, bukan pekerjaan yang hilang. Board tetap 24 kartu.

**Kenapa resource-nya 9, bukan 5?**
Lima Work untuk orang, empat Material untuk biaya non-SDM. Jadi 9 resource, 30 assignment.

**Di mana bukti WBS 3 level?**
Di ProjectLibre, buka View > WBS: terlihat 1.0 → 1.1 → 1.1.1. Di Task Sheet, kolom WBS menunjukkan 1.0, 1.1, 1.1.1.

**Di mana cost di Resource Usage?**
Buka View > Resource Usage. Assignment Cloud, Domain, Perangkat, dan Cadangan menunjukkan biaya 600 ribu + 600 ribu, 400 ribu, 900 ribu, dan 3 juta.

**Kenapa impor XML bisa berbeda?**
ProjectLibre 1.9.8 mengimpor semua resource sebagai Work. Karena itu file final yang dipakai adalah `.pod`, yang tipe Material-nya sudah dirapikan. XML hanya berkas sumber.

**Apakah baseline ini realisasi?**
Bukan. Baseline adalah rencana. Realisasi baru dicatat saat eksekusi; karena itu Actual Cost masih Rp0.

## Kalimat transisi yang aman

- “Kalau jadwalnya sudah jelas, pertanyaan berikutnya: siapa yang mengerjakan?”
- “Setelah tahu siapa, kita masuk ke angka biayanya.”
- “Angkanya sudah sama. Sekarang bagaimana kita mengendalikannya?”
- “Rencana bagus tidak berarti apa-apa tanpa bukti progres.”
- “Itu rencananya. Kami siap masuk ke pertanyaan.”
