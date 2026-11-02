"""Вставляет векторные PDF экранов в лист макета и сохраняет один PDF-совместимый файл Illustrator (.ai).

python3 tools/ui-compose.py <board.pdf> <layout.json> <out.ai>
Координаты в layout.json — в CSS-пикселях от левого верхнего угла листа (1 px = 0,75 pt).
"""
import json
import sys

from pypdf import PdfReader, PdfWriter, Transformation

board_path, layout_path, out_path = sys.argv[1:4]
layout = json.load(open(layout_path, encoding="utf-8"))
PX = 0.75

writer = PdfWriter()
writer.append(board_path)
page = writer.pages[0]
H = float(page.mediabox.height)
for s in layout["screens"]:
    src = PdfReader(s["pdf"]).pages[0]
    sh = float(src.mediabox.height)
    tx, ty = s["x"] * PX, H - s["y"] * PX - sh
    page.merge_transformed_page(src, Transformation().translate(tx, ty))
writer.add_metadata({"/Title": "МОСТОСТРОЙ 5.0 — интерфейс", "/Subject": "UI-кит и экраны без 3D-сцены"})
writer.compress_identical_objects()
with open(out_path, "wb") as f:
    writer.write(f)
print(f"{out_path}: {len(layout['screens'])} экранов, {float(page.mediabox.width):.0f} × {H:.0f} pt")
