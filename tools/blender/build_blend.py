# Сборка файла Blender со всеми моделями мостов (без окружения) из .glb, выгруженных tools/blender/export-glb.mjs.
#   python build_blend.py <папка с .glb и meta.json> <файл .blend>
# Нужен модуль bpy 4.2 (pip install bpy==4.2.0, Python 3.11) или запуск внутри Blender:
#   blender -b -P build_blend.py -- <папка> <файл .blend>
import json
import os
import sys

import bpy  # noqa: I001 — bpy первым: он добавляет пути к модулям Blender
import addon_utils

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
src, dst = args[0], os.path.abspath(args[1])
with open(os.path.join(src, 'meta.json'), encoding='utf-8') as f:
    meta = json.load(f)

bpy.ops.wm.read_factory_settings(use_empty=True)
addon_utils.enable('io_scene_gltf2', default_set=True)
scene = bpy.context.scene
scene.name = 'Мостострой — мосты'
scene.unit_settings.system = 'METRIC'

top = bpy.data.collections.new('Мосты')
scene.collection.children.link(top)
COLS, DX, DY = 2, 190, 75  # сетка 2 × 5: шаг 190 м вдоль пролёта (X) и 75 м поперёк (Y)

for i, m in enumerate(meta):
    coll = bpy.data.collections.new(f"{m['index']:02d} {m['name']}")
    top.children.link(coll)
    bpy.context.view_layer.active_layer_collection = bpy.context.view_layer.layer_collection.children[top.name].children[coll.name]
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(src, m['file']))
    new = [o for o in bpy.data.objects if o not in before]
    for o in new:  # без интерфейса импортёр кладёт объекты в корень сцены — переносим в коллекцию модели
        for c in list(o.users_collection):
            c.objects.unlink(o)
        coll.objects.link(o)
    for o in new:
        if o.parent is not None:
            continue
        o.location.x += (i % COLS - (COLS - 1) / 2) * DX
        o.location.y -= (i // COLS) * DY
        o['Тип моста'] = m['full']
        o['Материал'] = m['material']
        o['Предел пролёта в игре'] = m['span']
        o['Отметка проезжей части, м'] = m['deck']
    for o in new:
        if o.type == 'EMPTY' and o.parent is not None:
            o.empty_display_type = 'ARROWS'  # ось вращения крыла разводного пролёта
            o.empty_display_size = 6

# текстуры — внутри файла
for img in bpy.data.images:
    if img.source == 'FILE' and not img.packed_file:
        img.pack()

# вид по умолчанию: цвета материалов, весь ряд в кадре
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type != 'VIEW_3D':
            continue
        for space in area.spaces:
            if space.type == 'VIEW_3D':
                space.shading.type = 'SOLID'
                space.shading.color_type = 'MATERIAL'
                space.clip_end = 5000
                r3d = space.region_3d
                r3d.view_location = (0, -((len(meta) - 1) // COLS) * DY / 2, 10)
                r3d.view_distance = 480

bpy.context.preferences.filepaths.save_version = 0  # без резервной копии .blend1
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True)
print('saved', dst, os.path.getsize(dst) // 1024, 'KB')
