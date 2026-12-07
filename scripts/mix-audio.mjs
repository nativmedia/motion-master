#!/usr/bin/env node
/**
 * mix-audio.mjs — campur VO + musik + SFX ke video sesuai ATURAN AUDIO VIDEO NARASI:
 *   • tiap stem dinormalisasi berdasarkan MAX PEAK:  VO −2 dB · SFX −18 dB (semua rata) · musik −20 dB
 *   • ducking terbalik: saat VO diam ≥ 1 detik, musik naik +10 dB (−20 → −10 dB), ramp halus
 *
 *   node mix-audio.mjs --video film.mp4 --vo vo.wav --music bed.mp3 \
 *        --sfx whoosh.wav@2.65 --sfx pop.wav@7.5 --out final.mp4
 *
 * Opsi: --vo-peak -2  --sfx-peak -18  --music-peak -20  --boost 10  --gap 1  --ramp 0.3
 *       --silence -40 (ambang diam VO, dB)  --music-start 0  --fade-out 1.5  --no-limiter
 *       --audio-only out.wav (hanya hasil campuran, tanpa video)
 * Semua angka bisa diubah per proyek; defaultnya = aturan proyek VIDEO NARASI.
 */
import { spawn } from 'node:child_process';
import path from 'node:path';

const argv = process.argv.slice(2);
const one = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const many = n => argv.flatMap((a, i) => (a === '--' + n ? [argv[i + 1]] : []));
const has = n => argv.includes('--' + n);

const VIDEO = one('video'), VO = one('vo'), MUSIC = one('music');
const SFX = many('sfx').map(s => { const k = s.lastIndexOf('@'); return k > 0 ? { file: s.slice(0, k), at: +s.slice(k + 1) } : { file: s, at: 0 }; });
const OUT = path.resolve(one('out', one('audio-only') ? one('audio-only') : 'final.mp4'));
const AUDIO_ONLY = !!one('audio-only');
const P = { vo: +one('vo-peak', -2), sfx: +one('sfx-peak', -18), music: +one('music-peak', -20), boost: +one('boost', 10), gap: +one('gap', 1), ramp: +one('ramp', 0.3), silence: +one('silence', -40), musicStart: +one('music-start', 0), fadeOut: +one('fade-out', 1.5) };

if (!VO && !MUSIC && !SFX.length) { console.error('Butuh minimal satu dari --vo / --music / --sfx'); process.exit(1); }
if (!VIDEO && !AUDIO_ONLY) { console.error('Butuh --video (atau pakai --audio-only out.wav)'); process.exit(1); }

const run = (cmd, args) => new Promise((ok, bad) => {
  const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
  let out = '', err = '';
  p.stdout.on('data', d => (out += d)); p.stderr.on('data', d => (err += d));
  p.on('close', c => (c === 0 ? ok({ out, err }) : bad(new Error(`${cmd} gagal:\n${err.slice(-1500)}`))));
});
const duration = async f => +(await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])).out.trim();
const peak = async f => {
  const { err } = await run('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-map', '0:a:0', '-af', 'aresample=48000,aformat=channel_layouts=stereo,volumedetect', '-f', 'null', '-']);  // ukur SETELAH konversi stereo yang sama dengan mix
  const m = err.match(/max_volume:\s*(-?[\d.]+) dB/); if (!m) throw new Error('Tidak bisa mengukur peak: ' + f);
  return +m[1];
};
const silences = async (f, len) => {
  const { err } = await run('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-map', '0:a:0', '-af', `silencedetect=noise=${P.silence}dB:d=${P.gap}`, '-f', 'null', '-']);
  const out = []; let s = null;
  for (const line of err.split('\n')) {
    const a = line.match(/silence_start:\s*(-?[\d.]+)/); if (a) s = Math.max(0, +a[1]);
    const b = line.match(/silence_end:\s*([\d.]+)/); if (b && s !== null) { out.push([s, +b[1]]); s = null; }
  }
  if (s !== null) out.push([s, len]);
  return out;
};

const total = VIDEO ? await duration(VIDEO) : Math.max(VO ? await duration(VO) : 0, ...SFX.map(x => x.at + 1));
const inputs = [], chains = [], labels = [];
const report = [];

if (VO) {
  const pk = await peak(VO), g = P.vo - pk;
  inputs.push('-i', VO);
  const i = inputs.filter(x => x === '-i').length - 1;
  chains.push(`[${i}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${g.toFixed(2)}dB,apad=whole_dur=${total}[vo]`);
  labels.push('[vo]'); report.push(`VO     peak ${pk} dB → ${P.vo} dB (gain ${g.toFixed(2)} dB)`);
}

let gaps = [];
if (MUSIC) {
  const pk = await peak(MUSIC), g = P.music - pk;
  if (VO) {
    const voLen = await duration(VO);
    gaps = await silences(VO, voLen);
    if (total - voLen >= P.gap) gaps.push([voLen, total]);                 // setelah VO selesai
    gaps = gaps.filter(([a, b]) => b - a >= P.gap);
  } else gaps = [[0, total]];
  const r = P.ramp;
  // boost(t) dalam dB = max_i( B * clip(min((t-a)/r,(b-t)/r),0,1) )
  const terms = gaps.map(([a, b]) => `${P.boost}*clip(min((t-${a.toFixed(3)})/${r},(${b.toFixed(3)}-t)/${r}),0,1)`);
  const boost = terms.length ? terms.reduce((acc, t) => `max(${acc},${t})`) : '0';
  inputs.push('-stream_loop', '-1', '-i', MUSIC);
  const i = inputs.filter(x => x === '-i').length - 1;
  const fo = Math.max(0, total - P.fadeOut);
  chains.push(`[${i}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=start=${P.musicStart}:duration=${total},asetpts=N/SR/TB,volume='pow(10,(${g.toFixed(2)}+${boost})/20)':eval=frame,afade=t=out:st=${fo}:d=${P.fadeOut}[mu]`);
  labels.push('[mu]');
  report.push(`MUSIK  peak ${pk} dB → ${P.music} dB (gain ${g.toFixed(2)} dB); naik +${P.boost} dB di ${gaps.length} jeda VO ≥ ${P.gap}s:`);
  gaps.forEach(([a, b]) => report.push(`         ${a.toFixed(2)}s – ${b.toFixed(2)}s`));
}

for (const [k, s] of SFX.entries()) {
  const pk = await peak(s.file), g = P.sfx - pk;
  inputs.push('-i', s.file);
  const i = inputs.filter(x => x === '-i').length - 1;
  const ms = Math.round(s.at * 1000);
  chains.push(`[${i}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${g.toFixed(2)}dB,adelay=${ms}|${ms}[s${k}]`);
  labels.push(`[s${k}]`); report.push(`SFX    ${path.basename(s.file)} @${s.at}s  peak ${pk} dB → ${P.sfx} dB`);
}

const limiter = has('no-limiter') ? '' : ',alimiter=limit=0.95:level=false';
chains.push(`${labels.join('')}amix=inputs=${labels.length}:normalize=0:duration=longest,atrim=duration=${total}${limiter}[mix]`);
const filter = chains.join(';');

const vidIn = VIDEO && !AUDIO_ONLY ? ['-i', VIDEO] : [];
const vIdx = inputs.filter(x => x === '-i').length;
const args = ['-y', '-hide_banner', ...inputs, ...vidIn, '-filter_complex', filter];
if (AUDIO_ONLY) args.push('-map', '[mix]', OUT);
else args.push('-map', `${vIdx}:v:0`, '-map', '[mix]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', String(total), '-movflags', '+faststart', OUT);

console.log(report.join('\n'));
await run('ffmpeg', args);
console.log(`✔ ${OUT}`);
