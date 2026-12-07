#!/usr/bin/env node
/**
 * render.mjs — render scene HTML (mg.js / window.__MG atau window.renderAt) jadi video, frame-akurat.
 *
 *   node render.mjs scene.html --out hasil.mp4
 *   node render.mjs scene.html --out overlay.mov --alpha        (ProRes 4444 transparan untuk editor)
 *   node render.mjs scene.html --out tes.mp4 --from 2 --to 5    (render sebagian, detik)
 *   node render.mjs scene.html --still 3.2 --out frame.png      (satu frame untuk dicek)
 *
 * Opsi: --workers N (default: jumlah core/2, maks 8) · --crf 18 · --preset veryfast|medium|slow
 *       --fps N (paksa) · --keep (simpan folder frame) · --chrome "path\to\chrome.exe"
 *
 * Kebutuhan: Node 18+, ffmpeg di PATH, paket `playwright` atau `playwright-core`
 * (Windows: pakai Google Chrome yang sudah terpasang, otomatis).
 */
import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const input = args.find(a => !a.startsWith('--') && /\.html?$/i.test(a));
if (!input) { console.error('Pakai: node render.mjs scene.html --out hasil.mp4 [--alpha] [--workers 4]'); process.exit(1); }

const ALPHA = !!flag('alpha', false);
const STILL = flag('still', null);
const out = path.resolve(flag('out', STILL ? 'frame.png' : ALPHA ? 'overlay.mov' : input.replace(/\.html?$/i, '.mp4')));
const WORKERS = Math.max(1, Math.min(+flag('workers', Math.max(1, Math.floor(os.cpus().length / 2))), 8));
const CRF = flag('crf', '18');
const PRESET = flag('preset', 'veryfast');
const KEEP = !!flag('keep', false);

/* ---------- server statis (module script tidak jalan dari file://) ---------- */
const file = path.resolve(input);
// akar server = folder induk tertinggi yang memuat scene + engine (naik sampai menemukan engine/mg.js atau 3 level)
let root = path.dirname(file);
for (let i = 0, d = root; i < 4; i++, d = path.dirname(d)) if (fs.existsSync(path.join(d, 'engine', 'mg.js'))) { root = d; break; }
if (!fs.existsSync(path.join(root, 'engine', 'mg.js'))) root = path.parse(file).root; // fallback: seluruh drive
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.webm': 'video/webm', '.srt': 'text/plain', '.vtt': 'text/vtt', '.glb': 'model/gltf-binary' };
const server = http.createServer(async (req, res) => {
  try {
    const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!p.startsWith(root)) { res.writeHead(403).end(); return; }
    const data = await fsp.readFile(p);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream', 'Access-Control-Allow-Origin': '*' });
    res.end(data);
  } catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const rel = path.relative(root, file).split(path.sep).map(encodeURIComponent).join('/');
const url = `http://127.0.0.1:${server.address().port}/${rel}?render=1${ALPHA ? '&alpha=1' : ''}`;

if (flag('serve', false)) {
  // mode preview: buka di browser, Space play, ←/→ per frame, S zona aman. Ctrl+C untuk berhenti.
  console.log(`Preview: http://127.0.0.1:${server.address().port}/${rel}`);
  await new Promise(() => {});
}

/* ---------- browser ---------- */
const require = createRequire(pathToFileURL(path.join(process.cwd(), 'x.js')));
let chromium;
for (const m of ['playwright', 'playwright-core']) {
  for (const load of [() => import(pathToFileURL(require.resolve(m)).href), () => import(m)]) {
    try { const mod = await load(); chromium = mod.chromium || (mod.default && mod.default.chromium); if (chromium) break; } catch {}
  }
  if (chromium) break;
}
if (!chromium) { console.error('Playwright tidak ditemukan. Jalankan: npm i playwright-core   (di folder proyek)'); process.exit(1); }

const chromePath = flag('chrome', null) || [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google\\Chrome\\Application\\chrome.exe'),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find(p => p && fs.existsSync(p));
const launchArgs = ['--font-render-hinting=none', '--disable-lcd-text', '--force-color-profile=srgb', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required'];
let browser;
try { browser = await chromium.launch({ executablePath: chromePath || undefined, args: launchArgs }); }
catch (e) { browser = await chromium.launch({ args: launchArgs }); }

async function openPage() {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('  [scene error]', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('  [console]', m.text()); });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => (window.__MG && window.__MG.started) || typeof window.renderAt === 'function', null, { timeout: 30000 });
  const info = await page.evaluate(async () => {
    if (window.__MG) { await window.__MG.ready; return { w: __MG.width, h: __MG.height, fps: __MG.fps, dur: __MG.duration, mode: 'mg' }; }
    const m = window.__FILM || {};
    return { w: m.width || innerWidth, h: m.height || innerHeight, fps: m.fps || 30, dur: (m.duration || 10) * 1000, mode: 'renderAt' };
  });
  await page.setViewportSize({ width: info.w, height: info.h });
  return { page, info };
}
const seek = (page, mode, t) => page.evaluate(([mode, t]) => mode === 'mg' ? window.__MG.seek(t) : window.renderAt(t / 1000), [mode, t]);

const first = await openPage();
const { info } = first;
const fps = +flag('fps', info.fps);
const total = Math.round((info.dur / 1000) * fps);
const fFrom = Math.max(0, Math.round(+flag('from', 0) * fps));
const fTo = Math.min(total, flag('to', null) ? Math.round(+flag('to') * fps) : total);
const shot = page => page.screenshot({ type: ALPHA || STILL ? 'png' : 'jpeg', quality: ALPHA || STILL ? undefined : 95, omitBackground: ALPHA, clip: { x: 0, y: 0, width: info.w, height: info.h } });

if (STILL) {
  await seek(first.page, info.mode, +STILL * 1000);
  await fsp.writeFile(out, await shot(first.page));
  console.log(`✔ still ${STILL}s → ${out}`);
  await browser.close(); server.close(); process.exit(0);
}

console.log(`▶ ${path.basename(file)}  ${info.w}×${info.h} @${fps}fps  frame ${fFrom}–${fTo - 1} (${((fTo - fFrom) / fps).toFixed(2)}s)  workers=${WORKERS}${ALPHA ? '  ALPHA' : ''}`);
const tmp = await fsp.mkdtemp(path.join(os.tmpdir(), 'mg-frames-'));
const ext = ALPHA ? 'png' : 'jpg';
const pages = [first];
for (let i = 1; i < WORKERS; i++) pages.push(await openPage());

const count = fTo - fFrom;
const chunk = Math.ceil(count / WORKERS);
let done = 0; const t0 = Date.now();
await Promise.all(pages.map(async ({ page }, w) => {
  const a = fFrom + w * chunk, b = Math.min(fTo, a + chunk);
  for (let f = a; f < b; f++) {
    await seek(page, info.mode, (f / fps) * 1000);
    await fsp.writeFile(path.join(tmp, `f_${String(f - fFrom).padStart(6, '0')}.${ext}`), await shot(page));
    if (++done % 15 === 0 || done === count) process.stdout.write(`\r  frame ${done}/${count}  ${(done / ((Date.now() - t0) / 1000)).toFixed(1)} fps   `);
  }
}));
console.log();
await browser.close(); server.close();

/* ---------- encode ---------- */
const enc = ALPHA
  ? ['-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le', '-vendor', 'apl0']
  : ['-c:v', 'libx264', '-preset', PRESET, '-crf', String(CRF), '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
const ff = ['-y', '-framerate', String(fps), '-i', path.join(tmp, `f_%06d.${ext}`), ...enc, '-r', String(fps), out];
await new Promise((ok, bad) => {
  const p = spawn('ffmpeg', ff, { stdio: ['ignore', 'ignore', 'pipe'] });
  let err = ''; p.stderr.on('data', d => (err += d));
  p.on('close', c => (c === 0 ? ok() : bad(new Error('ffmpeg gagal:\n' + err.slice(-1500)))));
});
if (!KEEP) await fsp.rm(tmp, { recursive: true, force: true }); else console.log('  frame disimpan di', tmp);
console.log(`✔ ${out}  (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
