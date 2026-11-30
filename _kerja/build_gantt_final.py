import re, os, shutil
import xml.etree.ElementTree as ET

BASE = r"PROYEK AKHIR/SewaKampus"
SRC = os.path.join(BASE, "04_ProjectLibre", "SewaKampus_ProjectLibre_Full.xml")
OUT = os.path.join(BASE, "04_ProjectLibre", "SewaKampus_Gantt_Final.xml")

NS = "http://schemas.microsoft.com/project"
ET.register_namespace("", NS)

MAP = {
    "1": ("PM", "Hanan Rizqullah (Project Manager)"),
    "2": ("DEV1", "Moch Haikal Ramadhan (Fullstack Developer 1)"),
    "3": ("DEV2", "Fharel Sapvela Dwipa (Fullstack Developer 2)"),
    "4": ("QA", "Fharel Sapvela Dwipa (UI/UX Designer & QA)"),
    "5": ("OPS", "Muhammad Fazha Nararya Nugraha (Content & Campus Ops)"),
}

tree = ET.parse(SRC)
root = tree.getroot()

def q(tag):
    return "{%s}%s" % (NS, tag)

# ---------- 1. currency -> Rupiah ----------
proj = root
cal = proj.find(q("CalendarUID"))
idx = list(proj).index(cal)
for tag, val in [("CurrencyDigits", "0"), ("CurrencySymbol", "Rp"), ("CurrencySymbolPosition", "0")]:
    if proj.find(q(tag)) is not None:
        proj.find(q(tag)).text = val
    else:
        el = ET.Element(q(tag))
        el.text = val
        proj.insert(idx, el)
        idx += 1

# ---------- 2. resources: name = initial, real name+role = RBS/group ----------
res_parent = proj.find(q("Resources"))
for res in list(res_parent):
    uid = res.findtext(q("UID")).strip()
    name_el = res.find(q("Name"))
    ini_el = res.find(q("Initials"))
    old_name = name_el.text

    if uid in MAP:
        code, rbs = MAP[uid]
        name_el.text = code
        if ini_el is not None:
            ini_el.text = code
        group_text = rbs
        notes_text = "RBS: %s | Kode resource: %s" % (rbs, code)
    else:
        group_text = "Biaya Non-SDM"
        notes_text = "Pos biaya non-SDM: %s" % old_name

    # rebuild children in MSPDI order
    order = ["UID", "ID", "Name", "Type", "IsNull", "Initials", "Code", "Group",
             "MaxUnits", "StandardRate", "StandardRateFormat", "OvertimeRate",
             "OvertimeRateFormat", "CostPerUse", "AccrueAt", "CalendarUID", "Notes"]
    vals = {}
    for child in list(res):
        tag = child.tag.split("}")[-1]
        vals[tag] = child.text

    vals["Group"] = group_text
    vals["Notes"] = notes_text

    for child in list(res):
        res.remove(child)
    for tag in order:
        if tag in vals and vals[tag] is not None:
            el = ET.SubElement(res, q(tag))
            el.text = vals[tag]
    # keep any leftover tags we did not list
    for tag, val in vals.items():
        if tag not in order and val is not None:
            el = ET.SubElement(res, q(tag))
            el.text = val

# ---------- 3. write ----------
tree.write(OUT, encoding="utf-8", xml_declaration=True)

# ---------- 4. report ----------
t = ET.parse(OUT)
r = t.getroot()
print("OUT:", OUT)
print("tasks:", len(r.find(q("Tasks"))))
print("resources:", len(r.find(q("Resources"))))
print("assignments:", len(r.find(q("Assignments"))))
print("currency:", r.findtext(q("CurrencySymbol")), r.findtext(q("CurrencyDigits")), r.findtext(q("CurrencySymbolPosition")))
for res in r.find(q("Resources")):
    print(" -", res.findtext(q("UID")), "|", res.findtext(q("Name")), "|", res.findtext(q("Group")))
