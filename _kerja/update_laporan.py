import docx, os, sys

DOCX = r"PROYEK AKHIR/SewaKampus/01_Laporan/Laporan_Proyek_Akhir_SewaKampus_Kelompok-1.docx"
PDF = r"PROYEK AKHIR/SewaKampus/01_Laporan/Laporan_Proyek_Akhir_SewaKampus_Kelompok-1.pdf"

d = docx.Document(DOCX)

def setp(p, text):
    if not p.runs:
        p.add_run(text)
        return
    p.runs[0].text = text
    for r in p.runs[1:]:
        r.text = ""

P = d.paragraphs

# 2.1 resource sheet: note about initial names + RBS
setp(P[113], P[113].text + " Di berkas ProjectLibre, kolom Name memakai inisial PM, DEV1, DEV2, QA, dan OPS; nama asli beserta role disimpan pada kolom Group (RBS) supaya penugasan tetap terbaca tanpa memenuhi Gantt dengan nama panjang.")

# 6.1 ProjectLibre
setp(P[189], "ProjectLibre menyimpan WBS, dependensi, durasi, sumber daya, dan critical path. Berkas yang dipakai adalah SewaKampus_Gantt_Final.xml, satu berkas MSPDI berisi 30 task, 9 resource, dan 29 assignment. Tabel 14 merangkum konfigurasi proyek pada ProjectLibre.")

setp(P[191], "Konfigurasi ini menghasilkan 30 task: satu summary proyek, enam summary fase, 21 paket kerja, dan dua milestone. Sebanyak 29 assignment menghubungkan task dengan lima tenaga kerja dan empat pos biaya. Berkas memakai mata uang Rupiah (Rp, 0 desimal) dan nama resource berupa inisial (PM, DEV1, DEV2, QA, OPS) dengan nama asli pada kolom Group (RBS). Baseline 1 disimpan setelah impor, resource, dan leveling disetujui, sehingga EVM pada Bagian 5 memakai baseline yang sama.")

# 6.2 Trello: URL + status
setp(P[195], P[195].text + " Board proyek ada di https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1 dan dipakai bersama empat anggota.")

setp(P[199], P[199].text + " Status per 30 November 2026: 2 kartu selesai (Done), 11 kartu menunggu review, 4 kartu masih di Sprint 1, 2 kartu di Sprint 2, 0 kartu di Sprint 3, dan 2 kartu di Sprint 4. Perpindahan kartu mengikuti bukti implementasi di repositori aplikasi, bukan sekadar jadwal.")

# 7.1 kesimpulan
setp(P[211], "\u2022  ProjectLibre menyimpan jadwal dan resource leveling; baseline disimpan sebagai Baseline 1 saat impor. Trello menyimpan 21 kartu sprint dengan label, PIC, due date, dan checklist. Keduanya terhubung melalui kode WBS dan quality gate.")

# 7.2 berkas proyek
setp(P[216], "\u2022  ProjectLibre: berkas SewaKampus_Gantt_Final.xml (MSPDI) dengan 30 task, 9 resource, 29 assignment, dan mata uang Rp; Baseline 1 disimpan setelah impor, lalu diekspor sebagai .pod.")
setp(P[217], "\u2022  Trello: board https://trello.com/b/S52XMkBA/sewakampus-mvp-pilot-kelompok-1 berisi 21 kartu dengan label, PIC, due date, dan checklist; per 30 November 2026: 2 Done, 11 Review, 8 masih di sprint.")

# Tabel 14
t = d.tables[14]
for row in t.rows:
    k = row.cells[0].text.strip()
    v = row.cells[1].text.strip()
    new = None
    if k == "Sumber daya":
        new = "5 Work dan 4 Cost; 29 assignment; Name resource = inisial (PM, DEV1, DEV2, QA, OPS), nama dan role di kolom Group (RBS)"
    elif k == "Baseline":
        new = "Baseline 1 disimpan saat impor; BAC Rp 26.000.000"
    elif k == "Keluaran":
        new = "SewaKampus_Gantt_Final.xml, Gantt Chart, dan laporan baseline"
    if new:
        setp(row.cells[1].paragraphs[0], new)

row = t.add_row()
setp(row.cells[0].paragraphs[0], "Mata uang")
setp(row.cells[1].paragraphs[0], "Rp (IDR), 0 desimal")

d.save(DOCX)
print("docx updated")

# PDF via Word COM: update fields/TOC then export
import win32com.client
word = win32com.client.Dispatch("Word.Application")
word.Visible = False
word.DisplayAlerts = 0
doc = word.Documents.Open(os.path.abspath(DOCX))
doc.Fields.Update()
for toc in doc.TablesOfContents:
    toc.Update()
doc.Repaginate()
doc.Save()
doc.SaveAs(os.path.abspath(PDF), FileFormat=17)
doc.Close(False)
word.Quit()
print("pdf exported:", os.path.getsize(PDF), "bytes")
