// Экспорт 10 моделей мостов из three.js в glTF (.glb) — первый шаг сборки файла Blender.
//   node tools/blender/export-glb.mjs <папка>
// Модели строятся в Chromium (Playwright) теми же функциями, что и в игре; рядом пишется meta.json.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { launch } from '../browser.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(process.argv[2] || path.join(os.tmpdir(), 'mostostroy-glb'));
fs.mkdirSync(out, { recursive: true });

const { outputFiles } = await esbuild.build({
  entryPoints: [path.join(here, 'export-entry.js')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  write: false,
});
const browser = await launch();
const page = await browser.newPage();
page.on('pageerror', (e) => console.error('ERR', e.message));
await page.setContent('<!doctype html><meta charset="utf-8"><body></body>');
await page.addScriptTag({ content: outputFiles[0].text });
const files = await page.evaluate(() => window.exportBridges());
await browser.close();

const meta = [];
for (const f of files) {
  const name = `${String(f.index).padStart(2, '0')}-${f.id}.glb`;
  fs.writeFileSync(path.join(out, name), Buffer.from(f.glb, 'base64'));
  const { glb, ...rest } = f;
  meta.push({ ...rest, file: name });
  console.log(`✓ ${name} (${(Buffer.byteLength(f.glb, 'base64') / 1024).toFixed(0)} КБ)`);
}
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify(meta, null, 1));
