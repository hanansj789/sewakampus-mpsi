import docx, os

DOCX = r"PROYEK AKHIR/SewaKampus/01_Laporan/Laporan_Proyek_Akhir_SewaKampus_Kelompok-1.docx"
PDF = r"PROYEK AKHIR/SewaKampus/01_Laporan/Laporan_Proyek_Akhir_SewaKampus_Kelompok-1.pdf"

d = docx.Document(DOCX)

def setp(p, text):
    if not p.runs:
        p.add_run(text); return
    p.runs[0].text = text
    for r in p.runs[1:]:
        r.text = ""

P = d.paragraphs

setp(P[189], "ProjectLibre menyimpan WBS, dependensi, durasi, sumber daya, dan critical path. Berkas yang dipakai adalah SewaKampus_Gantt_Final.xml, satu berkas MSPDI berisi 30 task, 9 resource, dan 29 assignment, yang sudah diimpor lalu disimpan sebagai ISP253_PA_Kelompok-1_SewaKampus.pod dengan Baseline 1. Tabel 14 merangkum konfigurasi proyek pada ProjectLibre.")

setp(P[191], "Konfigurasi ini menghasilkan 30 task: satu summary proyek, enam summary fase, 21 paket kerja, dan dua milestone. Sebanyak 29 assignment menghubungkan task dengan lima tenaga kerja dan empat pos biaya. Berkas memakai mata uang Rupiah (Rp, 0 desimal) dan nama resource berupa inisial (PM, DEV1, DEV2, QA, OPS) dengan nama asli pada kolom Group (RBS). Setiap task yang dikerjakan dua orang memakai units sesuai porsi jamnya, sehingga total 316 jam dan biaya SDM Rp 20.500.000. Baseline 1 sudah tersimpan di dalam berkas .pod, sehingga EVM pada Bagian 5 memakai baseline yang sama.")

setp(P[211], "\u2022  ProjectLibre menyimpan jadwal, resource leveling, dan Baseline 1 di berkas ISP253_PA_Kelompok-1_SewaKampus.pod. Trello menyimpan 21 kartu sprint dengan label, PIC, due date, dan checklist. Keduanya terhubung melalui kode WBS dan quality gate.")

setp(P[216], "\u2022  ProjectLibre: ISP253_PA_Kelompok-1_SewaKampus.pod (disimpan 1 Desember 2026) dan SewaKampus_Gantt_Final.xml, memuat 30 task, 9 resource, 29 assignment, 316 jam, biaya SDM Rp 20.500.000, serta Baseline 1.")

t = d.tables[14]
for row in t.rows:
    k = row.cells[0].text.strip()
    if k == "Baseline":
        setp(row.cells[1].paragraphs[0], "Baseline 1 tersimpan di berkas .pod (1 Desember 2026); BAC Rp 26.000.000")
    elif k == "Keluaran":
        setp(row.cells[1].paragraphs[0], "ISP253_PA_Kelompok-1_SewaKampus.pod, SewaKampus_Gantt_Final.xml, Gantt Chart")

d.save(DOCX)
print("docx updated")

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
pages = doc.ComputeStatistics(2)
doc.Close(False)
word.Quit()
print("pdf exported, pages:", pages)
