<!-- ppt-master-schema: spec-lock/v1 -->
# Execution Lock

## canvas
- viewBox: 0 0 1280 720
- format: PPT 16:9

## communication
- primary_language: id-ID
- audience: Dosen MPSI dan mahasiswa pada sidang proyek akhir 10-15 menit
- objective: Melaporkan rencana manajemen proyek terintegrasi dan membuktikan angka jadwal, biaya, risiko, mutu, serta EVM saling konsisten sehingga dosen menyatakan berkas proyek lengkap.
- core_message: SewaKampus direncanakan 20 hari kerja dengan BAC Rp 26.000.000, 11 aktivitas kritis, dan risiko R-01 dikendalikan lewat contingency serta buffer jadwal.
- consumption_mode: balanced

## mode
- mode: custom
- mode_behavior: Narrative report: buka dengan taruhan proyek, bangun lima pilar berurutan, tutup dengan bukti tools dan satu tindakan berikutnya.

## visual_style
- visual_style: custom
- visual_style_behavior: Editorial-premium: halaman anchor gelap hangat dengan lengkung tembaga dan judul serif display; halaman isi kertas gading dengan garis rambut, label kapital ber-tracking, tabel tanpa kotak penuh, dan satu aksen tembaga per halaman.

## colors
- background: #F7F2EA
- secondary_bg: #141110
- primary: #8A3F1B
- accent: #C46A33
- secondary_accent: #D9A46B
- body_text: #2A2522
- secondary_text: #6B6058
- divider: #DED3C4

## typography
- title_family: Georgia
- body_family: Segoe UI
- font_family: Segoe UI
- data_family: Segoe UI
- body: 24
- title: 44
- subtitle: 30
- annotation: 18
- footnote: 15
- lead: 28
- display: 96
- cover: 72
- cover_family: Georgia

## icons
- library: tabler-outline
- stroke_width: 2
- inventory: tabler-outline/target, tabler-outline/calendar-event, tabler-outline/coins, tabler-outline/shield-check, tabler-outline/clipboard-check, tabler-outline/chart-line

## images
- p05: images/aon.png | source=user | crop=no-crop
- p06: images/gantt.png | source=user | crop=no-crop
- p13a: images/projectlibre.png | source=user | crop=adaptive
- p13b: images/trello.png | source=user | crop=adaptive

## page_rhythm
- P01: anchor
- P02: breathing
- P03: dense
- P04: dense
- P05: dense
- P06: breathing
- P07: dense
- P08: dense
- P09: breathing
- P10: dense
- P11: dense
- P12: dense
- P13: breathing
- P14: anchor
- P15: dense

## pptx_structure
- mode: flat

## forbidden
- `mask`, `<style>`, `class`, external CSS, `<foreignObject>`, `textPath`, `@font-face`, `<animate*>`, `<set>`, `<script>` / event attributes, `<iframe>`
- HTML named entities in text; write typography as raw Unicode and escape XML reserved characters
