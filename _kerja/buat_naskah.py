import os, docx
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

OUT = r"D:/1. Kuliah 24/5. Semester 5/MPSI/PROYEK AKHIR/SewaKampus/05_PPT/Naskah_Presentasi_SewaKampus.docx"
os.makedirs(os.path.dirname(OUT), exist_ok=True)

d = docx.Document()
st = d.styles["Normal"]
st.font.name = "Calibri"
st.font.size = Pt(11)

h = d.add_heading("Naskah Presentasi SewaKampus", level=0)
p = d.add_paragraph("MPSI · Kelompok 1 · 15 slide · target 13–15 menit")
p.runs[0].italic = True

SLIDES = [
 ("01 · Cover", "45 detik",
  "Selamat pagi, kami Kelompok 1. Proyek yang kami rencanakan adalah SewaKampus, marketplace penyewaan barang antar-mahasiswa. Rencananya berjalan 20 hari kerja, dengan 21 paket kerja dan anggaran Rp 26 juta. Saya Hanan, dan hari ini saya akan menunjukkan bahwa rencana ini satu rantai: dari WBS sampai quality gate, bukan tumpukan dokumen terpisah."),
 ("02 · Peta presentasi", "40 detik",
  "Alurnya lima pilar. Pertama fondasi dan jadwal, kedua biaya, ketiga risiko, keempat mutu, kelima kendali perubahan dan EVM. Di akhir saya tunjukkan dua bukti kerja: berkas ProjectLibre dan board Trello. Setiap pilar menjawab satu pertanyaan yang biasanya ditanyakan dosen."),
 ("03 · Konteks dan ruang lingkup", "60 detik",
  "Masalahnya sederhana: sewa barang antar-mahasiswa masih lewat chat. Tidak ada kalender, tidak ada bukti kondisi barang, dan tidak ada jejak siapa menyetujui apa. Dari situ kami pilih lima fitur Must: listing, kalender ketersediaan, pengajuan dan persetujuan, foto kondisi serah terima, dan rating. Yang sengaja kami tolak: pembayaran nyata, pengiriman, multi-kampus, dan aplikasi mobile. Alasannya bukan malas, tapi 20 hari hanya cukup untuk lima fitur yang benar-benar selesai."),
 ("04 · WBS", "55 detik",
  "WBS kami tiga level. Satu proyek, enam fase, 21 paket kerja, dua milestone. Fase 1.1 inisiasi tiga paket, 1.2 identity empat paket, 1.3 katalog tiga, 1.4 booking sampai review empat, 1.5 pengujian dan implementasi empat, dan 1.6 manajemen proyek tiga. Aturan yang kami pegang: tidak ada pekerjaan di luar 21 paket ini, dan tidak ada paket tanpa pemilik."),
 ("05 · Jadwal dan jalur kritis", "70 detik",
  "Semua dependensi finish-to-start tanpa lag. Ada sebelas aktivitas di jalur kritis, mulai dari finalisasi scope sampai deployment, dan totalnya 20 hari. Sepuluh aktivitas lain punya float 5 sampai 15 hari, jadi boleh bergeser. Satu hal yang perlu diperhatikan: buffer satu hari kami taruh di 1.5.4, bukan disebar, supaya jelas dana dan waktu cadangan ada di mana."),
 ("06 · Gantt", "40 detik",
  "Ini bukan gambar konsep. Ini Gantt yang benar-benar tersimpan di ProjectLibre: 30 task, 9 resource, 29 assignment, dan sudah kami ekspor sebagai .pod dengan Baseline 1. Batangnya sama dengan tabel CPM di halaman sebelumnya, jadi tidak ada dua versi jadwal."),
 ("07 · Sumber daya dan leveling", "65 detik",
  "Resource sheet berisi lima tenaga kerja dan empat pos biaya. Nama resource di ProjectLibre memakai inisial, PM, DEV1, DEV2, QA, OPS, sedangkan nama asli dan role ada di kolom Group. Awalnya DEV1 memikul 60 jam di minggu pertama dan DEV2 48 jam di minggu kedua, dua-duanya di atas kapasitas 40 jam. Kami pindahkan 20 jam DEV1 ke DEV2, lalu 8 jam DEV2 ke DEV1. Tarif kedua developer sama, jadi biaya tidak berubah, tapi bebannya kembali 40 dan 40."),
 ("08 · RAB", "60 detik",
  "Biaya kami susun bottom-up: jam kerja dikali tarif per peran. Hasilnya Rp 20,5 juta biaya SDM, ditambah Rp 2,5 juta cloud dan alat, serta Rp 3 juta contingency, total Rp 26 juta. Dua fase terberat adalah pengujian Rp 7,94 juta dan booking Rp 6,64 juta, bersama-sama 56 persen anggaran. Itu wajar karena di situ semua modul bertemu."),
 ("09 · Kurva S", "45 detik",
  "Kurva S-nya mengikuti jadwal, bukan dibagi rata. Minggu pertama Rp 10,04 juta karena fondasi dan katalog jalan bersamaan. Minggu kedua Rp 15,08 juta kumulatif, minggu ketiga Rp 20,6 juta, dan minggu keempat Rp 26 juta. Angka inilah yang jadi PV saat kami menghitung deviasi."),
 ("10 · Risiko", "75 detik",
  "Ada lima risiko yang kami nilai dengan probabilitas kali dampak. Satu yang merah: R-01, aturan deposit dan serah terima belum disepakati, skornya 16. Ini bukan catatan di kertas: R-01 memengaruhi modul booking, jadi kami kunci aturannya sebelum coding, siapkan buffer satu hari di 1.5.4, dan alokasikan contingency. Empat risiko lain kuning: SSO dan KTM, kesiapan katalog, penyalahgunaan akun, dan adopsi mahasiswa."),
 ("11 · Mutu", "65 detik",
  "Selesai itu bukan perasaan. Setiap paket kritis punya ambang bukti. Login harus lolos lima akun dengan PKCE, kalender harus lolos 20 kasus tanggal tanpa double booking, handover harus lolos 10 skenario dengan foto kondisi, keamanan harus lolos OWASP dasar dan 20 akses negatif, dan UAT harus dituntaskan lima mahasiswa plus satu admin. Kalau gate gagal, kartu kembali ke sprint, bukan pindah ke Done. EV baru dihitung setelah gate lulus."),
 ("12 · Kendali perubahan dan EVM", "75 detik",
  "Di akhir minggu kedua kami simulasi deviasi. PV Rp 15,08 juta, EV Rp 14,20 juta, AC Rp 15,40 juta. Artinya SV minus Rp 880 ribu dan CV minus Rp 1,2 juta. SPI 0,942, CPI 0,922, jadi proyek lambat dan sedikit lebih mahal. EAC-nya Rp 28,19 juta, di atas BAC sekitar Rp 2,2 juta. Karena itu kami ajukan change request CR-001: buffer jadwal menyerap lag satu hari, dan Rp 1,5 juta diambil dari contingency. Setelah disetujui, baseline diperbarui dan baseline lama diarsipkan."),
 ("13 · Bukti tools", "55 detik",
  "Dua bukti terakhir. Di kiri, ProjectLibre: 30 task, 316 jam, Baseline 1, total Rp 26 juta. Di kanan, Trello: 21 kartu, empat member, dengan PIC, due date, dan checklist. Statusnya per 30 November: dua Done, sebelas Review, delapan masih di sprint. Tiga belas kartu yang sudah lewat pekerjaan checklist-nya 100 persen. Jadi kalau ditanya buktinya di mana, jawabannya dua berkas ini."),
 ("14 · Penutup", "40 detik",
  "Tiga hal yang saya minta diingat. Angka jadwal, biaya, dan EVM berasal dari satu baseline. Risiko merah punya dana dan buffer, bukan hanya catatan. Dan bukti tersimpan di .pod dan Trello, bukan di kepala kami. Langkah berikutnya jelas: UAT lima mahasiswa dan satu admin, lalu deploy produksi. Terima kasih, kami siap pertanyaan."),
 ("15 · Lampiran angka kunci", "25 detik",
  "Satu halaman terakhir berisi angka yang paling sering ditanya: 20 hari, 21 paket, 11 aktivitas kritis, 316 jam, 30 task, 29 assignment, Rp 20,5 juta biaya SDM, Rp 5,5 juta non-SDM, Rp 3 juta contingency, SPI 0,942, CPI 0,922, dan BAC Rp 26 juta. Sumbernya saya tulis di kaki halaman supaya bisa dicek."),
]

for title, dur, text in SLIDES:
    d.add_heading(title, level=1)
    p = d.add_paragraph()
    r = p.add_run("Durasi: " + dur)
    r.italic = True
    r.font.color.rgb = RGBColor(0x6B, 0x60, 0x58)
    d.add_paragraph(text)

d.add_heading("Antisipasi pertanyaan", level=1)
QA = [
 ("Kenapa 20 hari, bukan 30?", "Karena lima fitur Must sudah cukup untuk pilot; menambah hari berarti menambah biaya SDM sekitar Rp 520 ribu per hari per developer."),
 ("Kenapa contingency 3 juta?", "11,5 persen dari BAC, dan angka itu mengikuti risiko R-01 yang butuh rework aturan deposit dan handover."),
 ("Kalau UAT gagal?", "Gate 1.5.3 tidak lulus, kartu tetap di Review, EV tidak dihitung 100 persen, dan perbaikan diambil dari buffer 1.5.4 sebelum baseline baru disetujui."),
 ("Kenapa nama resource pakai inisial?", "Supaya Gantt terbaca; nama asli dan role tetap ada di kolom Group/RBS dan di resource sheet."),
]
for q, a in QA:
    p = d.add_paragraph()
    p.add_run(q + " ").bold = True
    p.add_run(a)

d.save(OUT)
print("saved", OUT, os.path.getsize(OUT))
