#!/usr/bin/env node
/**
 * look.mjs — QA hasil render sebelum dikirim (terinspirasi gerbang G0–G3 motionmaxxing).
 *
 *   node look.mjs final.mp4 [--expect 15] [--expect-audio] [--hold-max 1.4] [--freeze 0.5]
 *
 * Menghasilkan <nama>.look/sheet.jpg (contact sheet) + laporan:
 *   G0 render ada, durasi sesuai (±0.1 s), audio ada & tidak senyap (bila --expect-audio)
 *   G2 tidak ada frame hitam/kosong > 3 frame
 *   G3 tahan akhir (gambar diam di akhir) ≤ --hold-max detik
 *   INFO bagian beku (freeze) di tengah ≥ --freeze detik → "frame mati"? beri satu hal yang hidup
 * LIHAT sheet.jpg sendiri sebelum menyebut video selesai. Exit code 1 bila ada gerbang gagal.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const file = argv.find(a => !a.startsWith('--'));
const opt = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
if (!file) { console.error('Pakai: node look.mjs video.mp4 [--expect 15] [--expect-audio]'); process.exit(1); }

const run = args => new Promise(ok => {
  const p = spawn(args[0], args.slice(1)); let out = '', err = '';
  p.stdout.on('data', d => (out += d)); p.stderr.on('data', d => (err += d)); p.on('close', c => ok({ c, out, err }));
});
const probe = JSON.parse((await run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,r_frame_rate,width,height', '-of', 'json', file])).out);
const dur = +probe.format.duration;
const v = probe.streams.find(s => s.codec_type === 'video');
const hasAudio = probe.streams.some(s => s.codec_type === 'audio');
const [n, d] = v.r_frame_rate.split('/').map(Number); const fps = n / d;

const dir = file.replace(/\.[^.]+$/, '') + '.look'; fs.mkdirSync(dir, { recursive: true });
const cols = v.height > v.width ? 8 : 5, cells = cols * 3;
await run(['ffmpeg', '-y', '-v', 'error', '-i', file, '-vf', `fps=${(cells / dur).toFixed(4)},scale=${v.height > v.width ? 240 : 384}:-1,drawtext=text='%{pts\\:hms}':x=6:y=6:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.6,tile=${cols}x3`, '-frames:v', '1', path.join(dir, 'sheet.jpg')]);

const det = (await run(['ffmpeg', '-v', 'info', '-i', file, '-vf', `blackdetect=d=${(3 / fps).toFixed(3)}:pix_th=0.06,freezedetect=n=0.002:d=${opt('freeze', 0.5)}`, '-an', '-f', 'null', '-'])).err;
const blacks = [...det.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map(m => [+m[1], +m[2]]);
const fstarts = [...det.matchAll(/freeze_start: ([\d.]+)/g)].map(m => +m[1]);
const fends = [...det.matchAll(/freeze_end: ([\d.]+)/g)].map(m => +m[1]);
const freezes = fstarts.map((s, i) => [s, fends[i] ?? dur]);
const endHold = freezes.length && Math.abs(freezes[freezes.length - 1][1] - dur) < 0.05 ? dur - freezes[freezes.length - 1][0] : 0;

let audioPeak = null;
if (hasAudio) { const m = (await run(['ffmpeg', '-v', 'info', '-i', file, '-vn', '-af', 'volumedetect', '-f', 'null', '-'])).err.match(/max_volume: (-?[\d.]+)/); audioPeak = m ? +m[1] : null; }

const res = []; let fail = false;
const gate = (ok, name, msg) => { res.push(`${ok ? 'PASS' : 'FAIL'}  ${name}  ${msg}`); if (!ok) fail = true; };
const exp = opt('expect', null);
gate(!exp || Math.abs(dur - +exp) <= 0.1, 'G0 durasi', `${dur.toFixed(2)}s${exp ? ` (target ${exp}s)` : ''} · ${v.width}×${v.height} @${fps.toFixed(2)}fps`);
if (argv.includes('--expect-audio')) gate(hasAudio && audioPeak !== null && audioPeak > -60, 'G0 audio', hasAudio ? `peak ${audioPeak} dB` : 'tidak ada track audio');
gate(blacks.length === 0, 'G2 frame kosong', blacks.length ? blacks.map(([a, b]) => `${a.toFixed(2)}–${b.toFixed(2)}s`).join(', ') : 'tidak ada');
gate(endHold <= +opt('hold-max', 1.4), 'G3 tahan akhir', `${endHold.toFixed(2)}s (maks ${opt('hold-max', 1.4)}s)`);
const mids = freezes.filter(([a, b]) => Math.abs(b - dur) >= 0.05);
res.push(`INFO  bagian diam ≥${opt('freeze', 0.5)}s: ${mids.length ? mids.map(([a, b]) => `${a.toFixed(2)}–${b.toFixed(2)}s`).join(', ') : 'tidak ada'}`);
res.push(`SHEET ${path.join(dir, 'sheet.jpg')}  ← buka & nilai: satu fokus per frame, teks terbaca, zona aman, tidak ada slop`);
console.log(res.join('\n'));
fs.writeFileSync(path.join(dir, 'report.txt'), res.join('\n') + '\n');
process.exit(fail ? 1 : 0);
