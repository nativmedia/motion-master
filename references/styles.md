# Katalog gaya → resep anime.js

Satu video = satu gaya. Pilih dari tabel, lalu baca prompt lengkapnya untuk ciri khas yang dinilai
(`vendor/mg-styles-15/REFERENCES.md` → bagian `FILE: prompts/NN-*.md`, rubrik di bagian `FILE: rubric.md`).
Gaya media lukis/gambar (32) ada di `vendor/anidoodle/REFERENCES.md` (bagian `FILE: references/styles/INDEX.md`); 36 gaya seni + 9 tata bahasa
penjelasan ada di `vendor/huashu-art-motion/REFERENCES.md` (bagian `FILE: references/风格配方/INDEX.md` dan `FILE: references/09-视频动画语法.md`).

## 15 gaya MG kanonik (mg-styles-15)
| # | Gaya | Rute teknis di mesin inti | Kunci gerak |
|---|---|---|---|
| 01 | Flat vector | SVG + `drawSVG`, isian datang saat path menutup, long shadow | `outBack(1.6)` kecil, stagger 2–4 frame, squash & stretch pada pop |
| 02 | Line art | satu garis kontinu: `createDrawable` `draw: ['0 0','0 1']`, stroke konstan | `inOutQuart`, garis menggambar lalu jadi objek berikutnya (join) |
| 03 | Isometric 2.5D | SVG grid 2:1 (30°), 3 tona per material | bangunan naik dari tanah (scaleY 0→1 origin bawah), stagger grid `from:'center'` |
| 04 | 3D render | Blender (lihat `vendor/blender-skills/SKILLS.md`) → PNG seq/ProRes, tipografi di mg.js | kamera lambat, material lembut, DOF |
| 05 | Cel / line boil | 3 varian path per objek, ganti tiap 2 frame (`steps`), "on twos" | animasi 12 fps di 24/30 fps; `ease: steps(n)` |
| 06 | Collage / cut-out | gambar sobek (PNG) + bayangan, gerak patah | `steps(6)` posisi/rotasi, tempel-cabut, bayangan menyusul |
| 07 | Liquid | SVG blob + `feGaussianBlur`+`feColorMatrix` (gooey), `morphTo` | `inOutSine` panjang, tidak ada sudut tajam |
| 08 | Shape morph | `morphTo('#b')` berantai, satu bentuk jadi semua cerita | ritme 600–900 ms per morph, tahan 300 ms, `inOutQuint` |
| 09 | Bauhaus / geometris | lingkaran-persegi-segitiga, warna primer, grid | gerak rotasi 90°, slide lurus, `outExpo`, presisi |
| 10 | Synthwave / VHS / Y2K | grid perspektif, matahari bergaris, scanline, chromatic aberration (CSS `text-shadow` RGB) | `scrambleText`, glitch `steps`, jitter ber-seed |
| 12 | Aurora / glassmorphism | `.mg-glow` blur besar + panel `backdrop-filter` | drift lambat `inOutSine`, panel masuk blur→tajam |
| 18 | Hanazi / 花字 caption variety show | caption tebal warna-warni, outline ganda, stiker kata | `pop` + `slam`, goyang `rotate:[-6,4,0]`, emoji-free ikon |
| 19 | Sticker explainer | ilustrasi outline tebal + bayangan keras, latar kertas | pop `outBack`, panah menggambar, label masuk dari arah panah |
| 20 | Pixel / 8-bit | kanvas 120×120 di-scale integer, `image-rendering: pixelated` | `steps()` di semua gerak, posisi dibulatkan ke grid |
| 22 | HUD / FUI | garis tipis, monospace, bracket, angka berjalan | `scrambleText`, draw garis cepat, kedip `steps(2)` |

## Gaya narasi bawaan mg.js (paling sering dipakai untuk video narasi)
- **Kinetic typography:** `kinetic()` style `rise` (premium), `slam` (kata kunci), `pop` (playful), `blur` (tenang),
  `slide`, `type` (mesin ketik — hanya untuk input produk), `scramble` (teknologi/HUD).
- **Infografis & data:** `counter()` (format id-ID), `barChart()`; garis/area: SVG path + `createDrawable`; pie: stroke
  lingkaran `draw: ['0 0', '0 .42']`. Data tidak overshoot.
- **Explainer SVG:** `drawSVG()` (garis lalu isian), `morphTo`, `createMotionPath` untuk objek bergerak di jalur.
- **Overlay:** `lowerThird()`, `captions()` karaoke, render `--alpha` untuk ditumpuk di footage.

## Memilih tata bahasa penjelasan (dari huashu)
| Yang dijelaskan | Tata bahasa |
|---|---|
| mekanisme, sebab-akibat | whiteboard / 3b1b (garis menggambar, persamaan berubah bentuk) |
| angka & tren | grafik finansial (counter, bar, line, anotasi pada data) |
| pengalaman & cerita | storytime (satu benda konkret dipakai sepanjang video) |
| sejarah seni/era | resep gaya seni, satu era satu dunia |
| fakta populer | Kurzgesagt-like flat (karakter sederhana, warna kaya, parallax) |
| investigasi | papan Vox (foto/screenshot asli + label sobek + benang) |
Material asli (screenshot, foto, rekaman) selalu jadi gambar utama; kode yang menjelaskan, menandai, dan menggerakkan kamera.
