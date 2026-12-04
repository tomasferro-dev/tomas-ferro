// Prueba de humo en navegador real. Uso: BASE=http://localhost:3100 node scripts/smoke.mjs [carpeta-capturas]
import { chromium } from 'playwright-core';

const BASE = process.env.BASE ?? 'http://localhost:3100';
const out = process.argv[2];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let failed = 0;
const errors = [];

async function test(name, fn) {
  try { await fn(); console.log('ok  ', name); } catch (e) { failed++; console.log('FAIL', name, '-', e.message.split('\n')[0]); }
}
const assert = (value, message) => { if (!value) throw new Error(message); };

const context = await browser.newContext({ viewport: { width: 1280, height: 850 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await context.newPage();
page.on('console', (m) => m.type() === 'error' && errors.push(`${page.url()} ${m.text().slice(0, 200)}`));
page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`));
const open = async (path) => { await page.goto(BASE + path, { waitUntil: 'load' }); await page.waitForTimeout(700); };

await test('todas las rutas responden', async () => {
  const paths = ['', '/lab', '/uses', '/cv', '/guestbook', '/projects/safeticket', '/projects/roomly', '/projects/ronda', '/projects/arenas'];
  for (const lang of ['es', 'en']) for (const p of paths) {
    const r = await page.request.get(`${BASE}/${lang}${p}`);
    assert(r.status() === 200, `/${lang}${p} -> ${r.status()}`);
  }
  assert((await page.request.get(`${BASE}/es/nada`)).status() === 404, '404');
  for (const p of ['/api/health', '/api/profile', '/api/profile?format=md', '/api/status', '/sitemap.xml', '/robots.txt', '/es/opengraph-image', '/es/projects/ronda/opengraph-image', '/cv/CV_Tomas_Ferro_ES.pdf'])
    assert((await page.request.get(BASE + p)).status() === 200, p);
  assert((await page.request.get(`${BASE}/api/auth/signin`)).status() === 404, 'auth apagado');
});

await test('idioma conserva la ruta', async () => {
  await open('/es/projects/ronda');
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await page.waitForURL('**/en/projects/ronda');
  assert((await page.getAttribute('html', 'lang')) === 'en', 'lang');
});

await test('modo cliente, rayos X y tema persisten', async () => {
  await open('/es');
  await page.getByRole('button', { name: 'Cliente', exact: true }).click();
  assert(await page.getByText('Hago sitios y sistemas').isVisible(), 'texto cliente');
  await page.getByRole('button', { name: 'Más opciones' }).click();
  await page.getByRole('button', { name: /Modo arquitectura/ }).click();
  assert(await page.locator('.xray').first().isVisible(), 'xray');
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.getByRole('button', { name: 'Cambiar tema' }).click();
  await page.waitForTimeout(600);
  await page.reload();
  await page.waitForTimeout(700);
  const data = await page.evaluate(() => ({ ...document.documentElement.dataset }));
  assert(data.mode === 'client' && data.xray === 'on' && data.theme !== before, JSON.stringify(data));
  if (out) await page.screenshot({ path: `${out}/home-light-client.png` });
  await page.evaluate(() => localStorage.clear());
});

await test('paleta y filtro por tecnología', async () => {
  await open('/es');
  await page.keyboard.press('Control+k');
  await page.locator('[cmdk-input]').fill('PWA');
  await page.locator('[cmdk-item]', { hasText: /^PWA$/ }).click();
  await page.waitForTimeout(600);
  assert((await page.locator('#projects article').count()) === 1, 'filtro');
});

await test('copiar email y contexto', async () => {
  await open('/es');
  await page.getByRole('button', { name: 'Copiar email' }).first().click();
  assert((await page.evaluate(() => navigator.clipboard.readText())).includes('@'), 'email');
  await page.getByRole('button', { name: 'Copiar contexto para IA' }).first().click();
  assert((await page.evaluate(() => navigator.clipboard.readText())).startsWith('# Tom'), 'contexto');
});

await test('terminal', async () => {
  await open('/es');
  await page.keyboard.press('Backquote');
  const input = page.getByRole('textbox', { name: 'Comando' });
  await input.fill('whoami'); await input.press('Enter');
  assert(await page.getByRole('dialog', { name: 'Terminal' }).getByText('Mendoza').isVisible(), 'whoami');
  await input.fill('open roomly'); await input.press('Enter');
  await page.waitForURL('**/es/projects/roomly');
});

await test('QR: válido, usado y captura vencida', async () => {
  await open('/es/projects/safeticket');
  const scan = page.getByRole('button', { name: 'Escanear QR actual' });
  await scan.click(); await page.getByText('VÁLIDA').waitFor();
  await scan.click(); await page.getByText('YA USADA').waitFor();
  await page.getByRole('button', { name: 'Sacar captura' }).click();
  await page.getByRole('button', { name: /Usar captura/ }).click();
  await page.getByText('VENCIDA').waitFor();
});

await test('sobreventa y agente', async () => {
  await page.getByRole('button', { name: 'Abrir ventas' }).click();
  await page.getByText('sobreventa').last().waitFor();
  await open('/es/projects/roomly');
  await page.getByRole('button', { name: 'Consultar' }).click();
  await page.getByRole('button', { name: 'Reservar Standard' }).click();
  await page.getByRole('button', { name: 'Simular pago' }).click();
  await page.getByText('Reserva confirmada').waitFor();
});

await test('índice y decisiones en los casos', async () => {
  await open('/es/projects/roomly');
  assert((await page.locator('#decisions tbody tr').count()) === 3, 'decisiones');
  assert(await page.getByText('Mi compañero hizo la primera versión').isVisible(), 'rol');
  await open('/en/cv');
  assert(await page.getByRole('heading', { name: 'Tomás Emiliano Ferro' }).isVisible(), 'cv');
});

await test('visores en vivo cargan', async () => {
  await open('/es/projects/arenas');
  await page.getByRole('button', { name: 'Cargar sitio en vivo' }).click();
  await page.waitForTimeout(5000);
  const frame = page.frames().find((f) => f.url().includes('arenasperforaciones'));
  assert(frame && (await frame.locator('body').innerText()).length > 100, 'iframe Arenas');
  if (out) await page.locator('#viewer').screenshot({ path: `${out}/viewer-arenas.png` });
  await open('/es/projects/roomly');
  await page.getByRole('button', { name: 'Cargar sitio en vivo' }).click();
  await page.waitForTimeout(5000);
  const roomly = page.frames().find((f) => f.url().includes('roomly.com.ar'));
  assert(roomly && (await roomly.locator('body').innerText()).includes('Roomly') || (roomly && (await roomly.locator('body').innerText()).includes('Hotel')), 'iframe Roomly');
});

await test('imágenes sin roturas y sin desborde en celular', async () => {
  const mobile = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
  const m = await mobile.newPage();
  for (const p of ['/es', '/es/lab', '/es/uses', '/es/cv', '/es/guestbook', '/en/projects/safeticket', '/es/projects/roomly', '/es/projects/ronda', '/es/projects/arenas']) {
    await m.goto(BASE + p, { waitUntil: 'load' });
    for (let y = 0; y < 12000; y += 700) { await m.evaluate((v) => window.scrollTo(0, v), y); await m.waitForTimeout(40); }
    await m.waitForTimeout(500);
    const r = await m.evaluate(() => ({ over: document.documentElement.scrollWidth - window.innerWidth, broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src).map((i) => i.src) }));
    assert(r.over <= 1, `${p} desborda ${r.over}px`);
    assert(!r.broken.length, `${p} imágenes rotas ${r.broken}`);
    if (out && (p === '/es' || p === '/es/projects/ronda')) { await m.evaluate(() => window.scrollTo(0, 0)); await m.screenshot({ path: `${out}/mobile${p.replaceAll('/', '-')}.png` }); }
  }
  await mobile.close();
});

if (out) {
  await open('/es');
  await page.screenshot({ path: `${out}/home.png` });
  await page.screenshot({ path: `${out}/home-full.png`, fullPage: true });
  await open('/es/projects/safeticket');
  await page.screenshot({ path: `${out}/case.png`, fullPage: true });
}

await browser.close();
console.log(errors.length ? `\nErrores de consola (${errors.length}):\n${[...new Set(errors)].slice(0, 15).join('\n')}` : '\nSin errores de consola.');
process.exit(failed ? 1 : 0);
