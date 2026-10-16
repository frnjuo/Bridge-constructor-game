// Общий запуск Chromium для инструментов (скриншоты, видео, иконки).
// Используется Playwright; WebGL в headless-режиме обеспечивает SwiftShader.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function loadPlaywright() {
  const candidates = ['playwright', '/opt/node22/lib/node_modules/playwright'];
  for (const c of candidates) {
    try {
      return require(c);
    } catch {
      /* следующий кандидат */
    }
  }
  throw new Error('Не найден Playwright. Установите: npm i -D playwright && npx playwright install chromium');
}

export async function launch() {
  const { chromium } = loadPlaywright();
  const opts = { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-vsync'] };
  if (process.env.CHROMIUM_PATH) opts.executablePath = process.env.CHROMIUM_PATH;
  return chromium.launch(opts);
}
