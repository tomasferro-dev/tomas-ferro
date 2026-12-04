// Regenera las capturas de los proyectos. Usa el Chrome ya instalado (no descarga navegadores).
//   node scripts/capture.mjs            -> sitios públicos
//   RONDA_URL=http://127.0.0.1:4000 node scripts/capture.mjs ronda
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';

const OUT = new URL('../public/shots/', import.meta.url).pathname.replace(/^\/([A-Z]:)/i, '$1');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function shot(url, name, { mobile = false, wait = 3500, before } = {}) {
  const ctx = await browser.newContext(
    mobile
      ? { viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
      : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
  );
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(wait);
    if (before) await before(page);
    await page.screenshot({ path: `${OUT}${name}.jpg`, type: 'jpeg', quality: 78 });
    console.log('ok', name);
  } catch (error) {
    console.log('falló', name, error.message.split('\n')[0]);
  } finally {
    await ctx.close();
  }
}

if (process.argv[2] === 'ronda') {
  const base = process.env.RONDA_URL ?? 'http://127.0.0.1:4000';
  const sim = spawn('node', ['--disable-warning=ExperimentalWarning', 'server/src/simulate.ts', '--minutes', '2', '--rate', '14'], {
    cwd: process.env.RONDA_DIR,
    env: { ...process.env, RONDA_URL: base },
    stdio: 'ignore',
  });
  await new Promise((r) => setTimeout(r, 75000));
  const enter = async (page) => {
    await page.locator('#nick').fill('Visitante');
    await page.getByRole('checkbox').click();
    await page.getByRole('button', { name: 'Entrar a la carta' }).click();
    await page.waitForTimeout(2500);
  };
  await shot(`${base}/e/demo`, 'ronda-carta', { mobile: true, before: enter });
  await shot(`${base}/pantalla`, 'ronda-pantalla', {
    before: async (page) => {
      const first = page.locator('a[href^="/pantalla/"], button').first();
      if (await first.count()) await first.click();
      await page.waitForTimeout(2000);
    },
  });
  const barLogin = async (page) => {
    const name = page.locator('input').first();
    if (await name.count()) await name.fill('Lu');
    for (const digit of '1111') await page.getByRole('button', { name: digit, exact: true }).click();
    const submit = page.getByRole('button', { name: 'Entrar', exact: true });
    if (await submit.isVisible().catch(() => false)) await submit.click({ timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(3500);
  };
  const adminLogin = async (page) => {
    await page.locator('input').first().fill('ronda');
    await page.locator('input').first().press('Enter');
    await page.waitForTimeout(6500);
  };
  await shot(`${base}/barra`, 'ronda-barra', { before: barLogin });
  await shot(`${base}/admin`, 'ronda-admin', { before: adminLogin });
  sim.kill();
} else {
  await shot('https://www.arenasperforaciones.com.ar/', 'arenas-perforaciones', { wait: 5000 });
  await shot('https://www.arenaselectrobombas.com.ar/', 'arenas-electrobombas', { wait: 5000 });
  await shot('https://www.arenaselectrobombas.com.ar/', 'arenas-electrobombas-movil', { mobile: true });
  await shot('https://roomly.com.ar/demo', 'roomly-demo');
  await shot('https://safeticket.com.ar/ayuda', 'safeticket-ayuda');
  await shot('https://safeticket.com.ar/registro', 'safeticket-registro');
}

await browser.close();
