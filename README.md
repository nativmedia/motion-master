# Motion Master

Panduan agen AI untuk merancang dan merender motion graphics dalam beberapa rasio layar.

**Mulai di sini**

Pilih rasio dan frame rate sebelum menyusun adegan. Coba render pendek untuk memeriksa tipografi dan area aman sebelum membuat versi final.

---

# Motion Master — studio motion graphics untuk AI agent

Satu skill yang membuat AI agent (Claude, dan agent lain yang mendukung Agent Skills) bisa membuat
**motion graphics kelas profesional dari kode**, lalu merendernya menjadi video siap posting.

- **Kinetic typography** sinkron dengan voice over (timestamp per kata)
- **Infografis & data**: angka berjalan format Indonesia, bar chart, grafik
- **Explainer SVG**: line drawing, morph bentuk, objek bergerak di jalur
- **Lower-third, caption karaoke, overlay transparan** (ProRes 4444) untuk ditumpuk di footage
- **Tiru animasi apa pun** dari situs/video/GIF, dicek frame demi frame
- **15 gaya MG kanonik** + 32 gaya media seni + 36 gaya seni (lewat modul)
- **Mixing audio otomatis**: VO −2 dB, SFX −18 dB, musik −20 dB yang naik saat VO jeda
- **QA otomatis**: contact sheet + gerbang durasi, frame kosong, tahan akhir

Formatnya 9:16, 16:9, 4:5, dan 1:1 pada 30 fps (atau fps lain). Render frame-akurat, jadi hasilnya sama di mesin mana pun.

## Isi
19 sumber digabung: mesin **anime.js v5** + metode dari reanimate, LottieFiles motion-design, motionmaxxing,
cinetic, mg-styles-15, huashu-art-motion, anidoodle, blender-skills, plus integrasi Manim, three.quarks,
postprocessing, Tweakpane, EffectCraft, librosa, WhisperX, Openverse, Remotion, dan FFmpeg. Lihat `references/modules.md`.

## Pasang
```bash
git clone https://github.com/nativmedia/motion-master.git
```
1. Tambahkan folder `motion-master` sebagai skill di agent kamu (Claude: unggah sebagai skill / taruh di folder skills).
2. Windows: `powershell -ExecutionPolicy Bypass -File motion-master\scripts\setup-windows.ps1 -Project D:\Video\proyek`
   (memasang Node.js, FFmpeg, Chrome, dan playwright-core; tambah `-Full` untuk subtitle AI, deteksi beat, Manim, Blender).
3. Uji dari folder proyek: `node <path>\motion-master\scripts\render.mjs <path>\motion-master\examples\demo-narasi.html --out demo.mp4`

Lalu minta agent kamu, misalnya: *"Buat video narasi 9:16 30 detik dari VO ini, gaya kinetic typography premium,
caption karaoke, musik naik saat jeda."*

## Kebutuhan
Node.js 18+, FFmpeg 6+, Google Chrome. Opsional: Python 3.10+ (librosa, faster-whisper/WhisperX, manim), Blender, Bun.

## Lisensi
Lapisan integrasi: lihat `LICENSE.md`. Komponen pihak ketiga tetap di bawah lisensi aslinya: lihat `THIRD_PARTY_NOTICES.md`.
