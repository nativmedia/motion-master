# Modul — 19 repo dalam satu skill

Master skill = **mesin inti** (anime.js v5 + mg.js + render/mix/QA) + **modul** dari 18 repo referensi.
`vendor/<modul>/` = teks instruksi asli: `UPSTREAM-SKILL.md` (SKILL.md aslinya) + `REFERENCES.md` (semua berkas
references digabung; path di UPSTREAM-SKILL.md seperti `references/x.md` dicari sebagai `## FILE: references/x.md`)
+ lisensinya. Kode/script asli tidak dibundel.
"Kit penuh" = kode/aset besar yang belum dibundel; ambil saat perlu:
`scripts/fetch-upstream.ps1 -Dest D:\motion-upstream -Only <nama>`.

Prioritas bila instruksi bentrok: **permintaan user > SKILL.md master > references/craft.md > vendor/**.
Instruksi di vendor ditulis untuk pipeline masing-masing; ambil metode dan standarnya, jalankan di mesin inti kecuali
tabel di bawah bilang modul itu butuh kit sendiri.

## A. Mesin inti (dibundel, selalu dipakai)
| Repo | Peran | Di skill |
|---|---|---|
| **anime.js** v5 · juliangarnier/anime · MIT | mesin animasi: timeline, stagger, splitText, scrambleText, SVG draw/morph/motion path, spring | `engine/anime.esm.min.js`, `engine/mg.js`, `references/anime-v5.md` |
| **FFmpeg** · FFmpeg/FFmpeg · LGPL/GPL | encode H.264/ProRes 4444, mix audio, QA | dipanggil oleh `scripts/*.mjs` (dipasang via winget, tidak dibundel) |

## B. Tahap 1 — TIRU (bongkar & replikasi animasi apa pun)
| Repo | Kapan | Cara |
|---|---|---|
| **reanimate** · NiazMorshed2007 · MIT | user memberi URL situs / video / GIF / Lottie dan minta "bikin persis seperti ini" | Baca `vendor/reanimate/UPSTREAM-SKILL.md`. Alurnya: capture referensi → `spec.md` (per elemen: mulai, durasi, stagger, from→to, easing) → bangun di mg.js → render klip dengan fps & crop sama → bandingkan frame-by-frame sampai lolos. Script capture/compare-nya (`scripts/*.ts`) ada di kit penuh (`fetch-upstream -Only reanimate`) dan butuh **Bun** (`winget install Oven-sh.Bun`, lalu `bash scripts/setup.sh`). Tanpa Bun: ekstrak frame dengan `ffmpeg -i ref.mp4 -vf fps=30 ref/%04d.png`, baca frame, isi spec, render, bandingkan dengan sheet berdampingan. |

## C. Tahap 2 — GAYA (pilih bahasa visual)
| Repo | Isi | Cara |
|---|---|---|
| **mg-styles-15** · Vincentwei1021 · MIT | 15 gaya MG kanonik (flat vector, line art, isometric, 3D, cel boil, collage, liquid, morph, bauhaus, synthwave/Y2K, aurora glass, hanazi/花字, sticker explainer, pixel, HUD) + rubrik | `references/styles.md` (ringkas → teknik anime.js) · prompt lengkap & rubrik: `vendor/mg-styles-15/REFERENCES.md` (`FILE: prompts/NN-*.md`, `FILE: rubric.md`). Kontrak render mereka (`window.renderAt(t)`) didukung langsung oleh `render.mjs`. |
| **huashu-art-motion** · alchaincyf · MIT | 36 gaya seni + 9 tata bahasa video penjelasan (Kurzgesagt, Vox, 3b1b, whiteboard, grafik finansial, storytime…), bahasa kamera, enam cara gagal | `vendor/huashu-art-motion/UPSTREAM-SKILL.md` (Mandarin; README.id.md tersedia). Prinsip sudah diserap ke `craft.md` §6/§8. Engine & renderer Python-nya ada di kit penuh (`-Only huashu-art-motion`, butuh `uv`). |
| **anidoodle** · alexgreensh · Apache-2.0 | 32 gaya media gambar (krayon, cyanotype, sumi-e, risograph, ukiyo-e, rubber hose…), loop, doodle, explainer mesin | `vendor/anidoodle/UPSTREAM-SKILL.md` + `REFERENCES.md`. Gaya-gayanya dirender oleh engine TypeScript-nya → kit penuh (`-Only anidoodle`). Untuk loop/stiker sederhana cukup mg.js + SVG. |

## D. Tahap 3 — GERAK (standar animator profesional)
| Repo | Isi | Cara |
|---|---|---|
| **motion-design-skill** · LottieFiles · MIT | tiga pilar, 4 kepribadian, tabel durasi & easing, 12 prinsip Disney, koreografi, peta emosi→gerak | diserap ke `references/craft.md` §1–4; detail `vendor/motion-design/REFERENCES.md` |
| **motionmaxxing** · Tejashmakwana · Apache-2.0 | sutradara anti-"AI slop": ide milik brand, dunia, hukum gerak terukur, larangan, gerbang G0–G5 | diserap ke `craft.md` §3/§5/§8/§9 dan `scripts/look.mjs`. Untuk **film peluncuran produk / iklan brand** baca `vendor/motionmaxxing/UPSTREAM-SKILL.md` + `REFERENCES.md` (`FILE: references/judgment.md`, `FILE: references/slop.md`). Script `look.py`/`lint.mjs` aslinya ada di kit penuh. |
| **cinetic** · Leonxlnx · MIT | sutradara film launch premium dengan Remotion/React: cerita, ritme 0,8–2,2 s per beat, join, tipografi, sound | prinsip diserap ke `craft.md`. Jalur Remotion-nya → kit penuh (`-Only cinetic`), lihat bagian F. |

## E. Lapisan khusus (opsional)
| Repo | Kapan | Cara |
|---|---|---|
| **Manim** · ManimCommunity · MIT | rumus, grafik fungsi, pembuktian matematika ala 3Blue1Brown | `pip install manim` → render `manim -qh --fps 30 -r 1080,1920 scene.py Nama --transparent --format mov` → masukkan sebagai `<video>` overlay **atau** komposit di editor. Untuk persamaan sederhana cukup KaTeX/SVG + `drawSVG`. |
| **blender-skills** · EL4CTEO · MIT | objek/produk 3D, logo 3D, karakter, simulasi | `vendor/blender-skills/SKILLS.md` (28 skill, cari `## FILE: <nama>/SKILL.md`: scene-setup, animation, rendering, lighting-lookdev, pbr-materials, geometry-nodes, simulation, stylized-npr, video-editing…). Render PNG sequence/ProRes alpha dari Blender, lalu tipografi & UI di mg.js di atasnya. |
| **three.quarks** · Alchemist0823 · MIT | partikel (percikan, debu, api, konfeti) di Three.js | `npm i three three.quarks`; update sistem partikel dengan **delta tetap** `1/fps` dari `renderAt` (jangan pakai clock nyata). Alternatif ringan: partikel DOM/SVG + `stagger` ber-seed. |
| **react-postprocessing** · pmndrs · MIT | bloom, chromatic aberration, vignette, noise, DOF (React Three Fiber) | Untuk scene R3F. Di mesin inti tanpa React: CSS `filter`, `mix-blend-mode`, `.mg-grain`, `.mg-glow`, atau `postprocessing` (paket vanilla dari pmndrs) bila Three.js. |
| **Tweakpane** · cocopon · MIT | slider untuk menyetel nilai (easing, posisi, warna) saat preview | `npm i tweakpane`; hanya di mode preview (`if (!IS_RENDER)`), simpan nilai final ke kode sebelum render. |
| **EffectCraft** · storytold · MIT/Apache-2.0 | compositor Rust (layer, 308 efek, kamera 3D) — semacam After Effects terbuka | Opsional untuk finishing di luar kode; skill ini tidak bergantung padanya. |

## F. Tahap 4 — SUARA
| Repo | Kapan | Cara |
|---|---|---|
| **WhisperX** · m-bain · BSD-2 | caption karaoke & kinetic type yang pas per kata | `scripts/words.py vo.wav` → `vo.words.json` + `vo.srt` → `captions(scene, cuesFromWords(words))` |
| **librosa** · librosa · ISC | cut/hit tepat di ketukan musik | `scripts/beats.py musik.mp3` → `beatsMs()`, `snapToBeat()` |
| **Openverse** · API WordPress | cari SFX & musik berlisensi terbuka | `references/audio.md` §3 — **untuk konten komersial filter `license_type=commercial`** dan simpan atribusi |
| Aturan audio proyek | semua video narasi | `scripts/mix-audio.mjs` (VO −2 · SFX −18 · musik −20 · naik +10 saat jeda VO ≥ 1 s) |

## G. Tahap 5 — RILIS
| Repo | Kapan | Cara |
|---|---|---|
| **Remotion Skills** · remotion-dev/skills | user secara eksplisit mau proyek **Remotion/React** (atau membangun kit cinetic) | `npx skills add remotion-dev/skills`. ⚠ Remotion gratis untuk individu & tim ≤ 3 orang; perusahaan lebih besar butuh lisensi Remotion. Repo skill-nya tidak menyertakan file lisensi, jadi tidak dibundel di sini. Mesin inti (anime.js) tidak punya batasan ini. |
| **FFmpeg** | ekspor final | `render.mjs` (H.264 CRF 18 / ProRes 4444 alpha), `mix-audio.mjs`, `look.mjs`. Ekspor platform: 9:16 1080×1920 30 fps H.264 + AAC 256k, loudness bisa diukur `ffmpeg -af loudnorm=print_format=summary`. |

## Ringkas: apa yang perlu dipasang
- **Wajib (PC):** Node.js, FFmpeg, Chrome, `npm i playwright-core` → `scripts/setup-windows.ps1`.
- **Opsional:** Python + `librosa` / `faster-whisper` / `whisperx` / `manim`, Blender, Bun (reanimate), Git (kit penuh) →
  `setup-windows.ps1 -Full`.
- 8 repo skill sudah ada di dalam (`vendor/`) + mesin anime.js di `engine/` = 9 repo terbundel; 10 sisanya alat/pustaka/API.
