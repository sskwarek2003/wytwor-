import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, plik, skrypt = '', szer = '1440', wys = '900'] = process.argv.slice(2);
const ms = (zmienna, domyslnie) => (process.env[zmienna] === undefined ? domyslnie : +process.env[zmienna]);
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'cdp-'))}`,
  '--hide-scrollbars', `--window-size=${szer},${wys}`, 'about:blank',
], { stdio: 'ignore' });

const czekaj = (t) => new Promise((r) => setTimeout(r, t));
let cel;
for (let i = 0; i < 50 && !cel; i++) {
  await czekaj(200);
  try { cel = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
}
const ws = new WebSocket(cel.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let nr = 0; const oczekujace = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (oczekujace.has(m.id)) { oczekujace.get(m.id)(m); oczekujace.delete(m.id); } });
const wyslij = (method, params = {}) => new Promise((r) => { const id = ++nr; oczekujace.set(id, r); ws.send(JSON.stringify({ id, method, params })); });

await wyslij('Emulation.setDeviceMetricsOverride', { width: +szer, height: +wys, deviceScaleFactor: 1, mobile: false });
await wyslij('Page.enable');
await wyslij('Page.navigate', { url });
await czekaj(ms('CZEKAJ', 2000));
if (skrypt) {
  const w = await wyslij('Runtime.evaluate', { expression: skrypt, awaitPromise: true, returnByValue: true });
  if (w.result?.exceptionDetails) console.error(w.result.exceptionDetails);
  else if (w.result?.result?.value !== undefined) console.log(w.result.result.value);
}
await czekaj(ms('PO', 1500));
const z = await wyslij('Page.captureScreenshot', { format: 'png' });
writeFileSync(plik, Buffer.from(z.result.data, 'base64'));
ws.close(); chrome.kill();
