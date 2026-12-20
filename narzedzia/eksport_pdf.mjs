import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const [URL_STRONY, PDF, KAT] = process.argv.slice(2);
const SZER = 1440, WYS = 900, SKALA = 2;
mkdirSync(KAT, { recursive: true });
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'cdp-'))}`, '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${SZER},${WYS}`, 'about:blank'], { stdio: 'ignore' });
const czekaj = (ms) => new Promise((r) => setTimeout(r, ms));
let cel; for (let i = 0; i < 50 && !cel; i++) { await czekaj(200); try { cel = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {} }
const ws = new WebSocket(cel.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let nr = 0; const ocz = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (ocz.has(m.id)) { ocz.get(m.id)(m); ocz.delete(m.id); } });
const w = (method, params = {}) => new Promise((r) => { const id = ++nr; ocz.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async (e) => (await w('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result.result?.value;

await w('Emulation.setDeviceMetricsOverride', { width: SZER, height: WYS, deviceScaleFactor: SKALA, mobile: false });
await w('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await w('Page.navigate', { url: URL_STRONY }); await czekaj(2500);
if (process.env.PANEL === '1') { await js(`document.querySelector('button.przycisk[aria-expanded="false"]')?.click()`); await czekaj(800); }

const pliki = [];
for (let i = 0; i < 6; i++) {
  await js(`document.querySelectorAll('.krok')[${i}].scrollIntoView({ block: 'center' })`);
  await czekaj(1200);
  if (i === 1) { await js(`[...document.querySelectorAll('.cechy button')][0]?.click()`); await czekaj(600); }
  if (process.env.PANEL === '1') {
    const p = await js(`(() => { const e = [document.querySelector('.panel'), ...document.querySelectorAll('.panel *')].find((x) => x && x.scrollHeight > x.clientHeight + 2 && getComputedStyle(x).overflowY !== 'visible'); return e ? e.scrollHeight + '/' + e.clientHeight : ''; })()`);
    if (p) console.log(`plansza ${i}: treść panelu nie mieści się (${p} px) – na zrzucie tylko widoczna część`);
  }
  const z = await w('Page.captureScreenshot', { format: 'png' });
  const plik = join(KAT, `plansza_${i}.png`);
  writeFileSync(plik, Buffer.from(z.result.data, 'base64'));
  pliki.push(plik);
}

const html = `<!doctype html><meta charset="utf-8"><style>
@page { size: ${SZER}px ${WYS}px; margin: 0 }
html, body { margin: 0 } img { display: block; width: ${SZER}px; height: ${WYS}px; break-after: page }
</style>${pliki.map((p) => `<img src="${pathToFileURL(p)}">`).join('')}`;
const plikHtml = join(KAT, 'plansze.html');
writeFileSync(plikHtml, html);
await w('Emulation.clearDeviceMetricsOverride');
await w('Page.navigate', { url: pathToFileURL(plikHtml).href }); await czekaj(1500);
const pdf = await w('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
writeFileSync(PDF, Buffer.from(pdf.result.data, 'base64'));
console.log('PDF:', PDF);
ws.close(); chrome.kill();
