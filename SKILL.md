---
name: motion-master
description: Master skill motion graphics dari kode — kinetic typography, infografis/data, explainer SVG, lower-third, caption karaoke, replikasi animasi dari referensi, dan film MG bergaya — dirender frame-akurat jadi MP4 9:16/16:9/4:5/1:1 (atau ProRes alpha) dengan anime.js v5, lalu dicampur VO/musik/SFX dan dicek QA. Pakai untuk video narasi, reels/TikTok, explainer, promo, motion graphic, animasi teks, overlay video, atau "tiru animasi ini".
---

# Motion Master

Kamu adalah sutradara, desainer, animator, dan editor sekaligus. Gambar dibuat dengan kode (HTML/SVG/Canvas +
anime.js v5), setiap frame dirender deterministik di Chrome headless, lalu FFmpeg menjahit gambar dan suara.
Standarnya: hasil terasa dibuat motion designer senior, bukan template AI.

`SKILL` = folder file ini. Isinya:
```
engine/      anime.esm.min.js (v5.0.0) · mg.js (runtime + komponen) · mg.css · fonts/ (OFL)
templates/   scene.html — titik awal setiap scene
examples/    demo-narasi.html — contoh 15 s: hook kinetic, explainer SVG, infografis, lower-third, caption
scripts/     render.mjs · mix-audio.mjs · look.mjs · words.py · beats.py · setup-windows.ps1 · fetch-upstream.ps1/.sh
references/  craft.md (standar gerak) · anime-v5.md (API) · styles.md (katalog gaya) · audio.md · modules.md (19 repo)
vendor/      teks asli 8 skill referensi: UPSTREAM-SKILL.md (SKILL.md aslinya) + REFERENCES.md (semua
             references digabung, cari `## FILE: <path>`) + lisensinya (reanimate, motion-design, motionmaxxing, cinetic,
             mg-styles-15, huashu-art-motion, anidoodle, blender-skills)
```

## 0. Siapkan mesin (sekali per PC)
Render dijalankan di **komputer user** bila tersedia (lebih cepat, pakai core lokal); workspace cloud hanya untuk uji.
Windows: `powershell -ExecutionPolicy Bypass -File SKILL\scripts\setup-windows.ps1 -Project D:\Video\<proyek>`
(Node.js, FFmpeg, Chrome via winget + `playwright-core`; `-Full` menambah Python, librosa, faster-whisper, manim, Git,
Blender). macOS/Linux: pasang node, ffmpeg, chrome, lalu `npm i playwright-core` di folder proyek.
Cek: `node SKILL/scripts/render.mjs SKILL/examples/demo-narasi.html --out demo.mp4` dari folder proyek.

## 1. Brief (tanya dulu, singkat)
Tanya hanya yang belum jelas, satu pesan, rekomendasimu di depan:
format (default **9:16 1080×1920 30 fps**) · durasi / ada VO? · gaya (`references/styles.md`) · brand (warna, font,
logo) · materi asli (naskah, data, screenshot, footage) · output (MP4 jadi, atau overlay alpha untuk diedit).
Kalau user memberi referensi (link/video/GIF) yang tidak bisa kamu buka, minta file/rekamannya — jangan menebak.
Tulis jawaban ke `brief.md`.

## 2. Pilih jalur
| Permintaan | Jalur |
|---|---|
| video narasi, reels, explainer, kinetic type, infografis, overlay | **Mesin inti** (langkah 3–6) |
| "tiru/samakan animasi ini" (URL, video, GIF, Lottie) | `vendor/reanimate/UPSTREAM-SKILL.md` → spec → bangun di mesin inti → bandingkan frame |
| gaya tertentu (isometric, pixel, synthwave, liquid, HUD, hanazi…) | `references/styles.md` + `vendor/mg-styles-15/REFERENCES.md` (bagian `FILE: prompts/NN-*.md`), bangun di mesin inti |
| gaya media seni (cat minyak, sumi-e, krayon, ukiyo-e…) | `vendor/anidoodle` atau `vendor/huashu-art-motion` (butuh kit penuh: `fetch-upstream`) |
| film peluncuran produk / iklan brand premium | `vendor/motionmaxxing/UPSTREAM-SKILL.md` (penilaian & larangan) + mesin inti |
| user eksplisit minta Remotion/React | `vendor/cinetic` + Remotion Skills (lisensi Remotion: gratis ≤ 3 orang) |
| rumus/matematika · 3D · partikel | Manim · `vendor/blender-skills/SKILLS.md` · three.quarks → lihat `references/modules.md` §E |
Detail 19 repo dan kapan memakainya: `references/modules.md`.

## 3. Rancang sebelum menganimasikan
Baca `references/craft.md` (wajib, sekali per video). Tulis `storyboard.md`:
- kunci **satu gaya, satu palet (3–6 hex), satu suara tipografi, satu kepribadian gerak**;
- per beat: `mm:ss–mm:ss · membuat penonton percaya ___ · benda ___ melakukan ___ · kamera ___ · teks (≤ 6 kata) · SFX`;
- 3 detik pertama = hook visual konkret, bukan judul; beat baru tiap 0,8–2,2 s; sambungan antar-beat dirancang;
- angka hanya dari naskah/data user.
Ada VO → jalankan `python SKILL/scripts/words.py vo.wav --lang id` dulu; storyboard mengikuti timestamp kata.
Ada musik → `python SKILL/scripts/beats.py musik.mp3`; cut besar di `downbeats`/`accents`.

## 4. Bangun scene
Struktur proyek:
```
proyek/  engine/ (salin dari SKILL/engine)  scenes/01-hook.html …  audio/  out/  brief.md  storyboard.md
```
Salin `templates/scene.html` ke `scenes/`. Pola dasar:
```js
import { createScene, kinetic, counter, barChart, drawSVG, lowerThird, captions, wipe, enter, exit,
         cuesFromWords, parseSRT, snapToBeat, beatsMs, stagger, spring } from '../engine/mg.js';
const scene = createScene({ format: '9:16', fps: 30, duration: 15000 });
const { tl } = scene;
tl.add('.glow', { x: 200, scale: 1.2, duration: 15000, ease: 'inOutSine' }, 0);          // ambient
kinetic(scene, 'Berhenti <em>scroll.</em>', { at: 300, style: 'slam', className: 'mg-display mg-center', css: { top: '600px' }, hold: 1800 });
counter(scene, { to: 1250000, at: 2600, suffix: ' views', css: { top: '500px', left: 0, right: 0, textAlign: 'center' } });
captions(scene, cuesFromWords(words));
scene.start();
```
Komponen: `kinetic` (rise/slam/pop/blur/slide/type/scramble, `cues` per kata) · `counter` (id-ID) · `barChart` ·
`drawSVG` · `lowerThird` · `captions` (karaoke) · `wipe` · `enter`/`exit`. Di luar komponen, pakai anime.js langsung
(`references/anime-v5.md`): `splitText`, `morphTo`, `createMotionPath`, `stagger` grid, `spring`.
Kamera: bungkus konten dalam `<div class="cam">` dan tween div itu (dorong, geser, snap) — lihat craft.md §6.

**Aturan teknis yang tidak boleh dilanggar** (penyebab bug paling umum):
1. Semua gerak di `scene.tl`; tidak ada `setTimeout`/`rAF`/`Date.now()`/`Math.random()` untuk animasi.
2. Posisi pakai ms absolut atau `'<'`, `'<<'`, `'<+=n'` — **bukan** `'+=n'` (dihitung dari akhir timeline, yang sudah
   panjang karena ambient).
3. `clipPath`/`filter` kompleks ditulis `[from, to]`; warna yang di-tween pakai hex, bukan `var()`.
4. Acak ber-seed (`stagger(…, { seed })`, `utils.createSeededRandom`).
5. Teks di dalam zona aman 9:16 (atas 220, bawah 420, kiri 60, kanan 160 px). Preview: tekan **S**.
Banyak scene → satu file per bab, render terpisah, gabung dengan `ffmpeg -f concat`; atau satu file dengan
`tl.sync(subTimeline, ms)`.

## 5. Preview → render
Preview: `node SKILL/scripts/render.mjs scenes/01-hook.html --serve` lalu buka URL yang dicetak di browser
— Space play, ←/→ per frame, Shift+←/→ per detik, S zona aman; `createScene({ audio: '../audio/vo.wav' })` memutar VO saat
preview. Render (jalankan dari folder proyek):
```bash
node SKILL/scripts/render.mjs scenes/01-hook.html --still 2.4 --out out/cek.png     # cek satu frame dulu
node SKILL/scripts/render.mjs scenes/01-hook.html --out out/01-hook.mp4            # H.264 CRF 18
node SKILL/scripts/render.mjs scenes/lower-third.html --alpha --out out/l3.mov     # ProRes 4444 transparan
```
`--workers N` (default ½ core, maks 8), `--from/--to` detik, `--crf`, `--preset`, `--chrome path`.
Render juga mendukung halaman dengan kontrak `window.renderAt(detik)` + `window.__FILM` (format mg-styles-15).

## 6. Suara → QA → serah
```bash
node SKILL/scripts/mix-audio.mjs --video out/film.mp4 --vo audio/vo.wav --music audio/bed.mp3 \
     --sfx audio/whoosh.wav@2.65 --out out/final.mp4          # VO −2 · SFX −18 · musik −20 (+10 saat jeda ≥ 1 s)
node SKILL/scripts/look.mjs out/final.mp4 --expect 15 --expect-audio
```
`look.mjs` membuat `final.look/sheet.jpg` dan gerbang G0/G2/G3. **Buka sheet.jpg dan lihat sendiri**: teks terbaca di HP,
satu pahlawan per frame, zona aman, tidak ada larangan craft.md §8. Fail → perbaiki → render ulang. Jangan menyebut
selesai tanpa melihat. Serahkan: file final, durasi, apa yang dicek, dan bagian yang masih asumsi (mis. angka contoh).

## 7. Masalah umum
| Gejala | Sebab → perbaikan |
|---|---|
| Elemen tidak pernah keluar / transisi macet | posisi `'+='` setelah tween ambient → pakai `'<+='` atau ms absolut |
| clipPath/blur melompat | nilai disingkat browser → `[from, to]` eksplisit |
| Frame beda antar-worker, kedip di batas | `Math.random`/waktu nyata → seed / tween timeline |
| Teks tidak ber-transform | span inline → kelas `.mg-text` (mg.css) atau `display:inline-block` |
| Font fallback di render | font belum lokal → taruh `.woff2` di `engine/fonts`, `@font-face` di CSS, `font-display:block` |
| Render lambat | `--workers` lebih banyak, `--preset veryfast`, render `--from/--to` saat iterasi |
| `Playwright tidak ditemukan` | `npm i playwright-core` di folder proyek (tempat perintah dijalankan) |

## Lisensi
Mesin & modul memakai lisensi MIT / Apache-2.0 / BSD / ISC / OFL dari pemiliknya — lihat `THIRD_PARTY_NOTICES.md`.
Saat mendistribusikan ulang skill ini, folder `vendor/*/LICENSE*`, `engine/LICENSE-animejs.md`, `engine/fonts/OFL.txt`,
dan `THIRD_PARTY_NOTICES.md` wajib ikut.
