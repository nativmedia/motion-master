# Audio — VO, musik, SFX, sinkron

## 1. Aturan level (default proyek VIDEO NARASI)
Diukur dengan **max peak** per stem, setelah konversi stereo 48 kHz (sama seperti saat mixing):

| Stem | Peak target |
|---|---|
| VO | **−2 dB** |
| SFX (semua, rata) | **−18 dB** |
| Musik latar | **−20 dB** di bawah VO |
| Musik saat VO jeda ≥ 1 s | **−10 dB** (naik +10 dB, ramp 0,3 s) |

Semua otomatis di `scripts/mix-audio.mjs`. Ubah angka lewat flag (`--vo-peak`, `--sfx-peak`, `--music-peak`, `--boost`,
`--gap`, `--ramp`) bila klien punya standar lain. Limiter pengaman di −0,45 dBFS hanya bekerja bila jumlah stem
melewati batas. Script mencetak daftar jeda VO yang mengangkat musik — cek angka itu.

```bash
node scripts/mix-audio.mjs --video film.mp4 --vo vo.wav --music bed.mp3 \
     --sfx whoosh.wav@2.65 --sfx pop.wav@7.50 --out final.mp4
```

## 2. Sinkron gambar ↔ suara
- **Kata:** `python scripts/words.py vo.wav --lang id` → `vo.words.json` (+ `vo.srt`). Periksa ejaan nama/merek.
  Di scene: `captions(scene, cuesFromWords(words, { maxWords: 4 }))` dan kinetic per kata:
  `kinetic(scene, 'tiga kata ini', { cues: words.slice(i, i + 3).map(w => w.start * 1000) })`.
- **Beat:** `python scripts/beats.py musik.mp3` → `beats`, `downbeats`, `onsets`, `accents` (detik).
  Cut & slam di `downbeats`/`accents`; pop kecil di `onsets`. `snapToBeat(t, beatsMs(json))`.
- **SFX di momen visual:** transien SFX jatuh TEPAT di frame kejadian (frame impact/slam), bukan saat elemen mulai bergerak.
  Whoosh mulai ±150 ms sebelum puncak gerak. Hening sebentar (200–400 ms) sebelum hit besar membuat hit terasa.
- Sedikit SFX, kering, pelan. Hindari lonceng/koin/chime murahan dan whoosh di setiap transisi.

## 3. Sumber SFX & musik (Openverse)
API terbuka: `https://api.openverse.org/v1/audio/?q=whoosh&license_type=commercial&category=sound_effect`
(`category=music` untuk musik). Tiap hasil punya `license`, `license_version`, `creator`, `foreign_landing_url`,
`attribution`. **Untuk produk/konten komersial**: pakai filter `license_type=commercial`, hindari NC/ND,
simpan `attribution` di `credits.txt` proyek (CC BY wajib atribusi). CC0 paling aman.
Alternatif: library SFX milik user sendiri (cek dulu folder SFX lokal mereka), musik berlisensi (Epidemic, Artlist), atau
musik yang dibuat sendiri.

## 4. Ekspor
`render.mjs` → video tanpa suara (H.264 CRF 18). `mix-audio.mjs` → menyalin video (`-c:v copy`) + AAC 256 kbps.
Overlay transparan untuk editor: `render.mjs --alpha --out overlay.mov` (ProRes 4444) lalu susun di CapCut/Premiere/
DaVinci di atas footage.
