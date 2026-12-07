# Craft — standar gerak kelas dunia (disarikan)

Disarikan dan disatukan dari: LottieFiles **motion-design** (prinsip, tabel waktu, koreografi), **motionmaxxing**
(hukum yang diukur dari ~4.300 gerakan profesional, gerbang QA), **cinetic** (cerita, ritme, sambungan),
**huashu-art-motion** (bahasa kamera, enam cara gagal). Teks asli lengkap ada di `vendor/`. Bila aturan di sini bentrok
dengan modul lain, **file ini menang untuk video narasi**; untuk film peluncuran produk, `vendor/motionmaxxing` menang.

## 1. Sebelum menganimasikan apa pun
Jawab tiga hal (tiga pilar): **Rasa** apa yang dituju (tenang, mendesak, elegan, lucu)? **Cerita mikro** apa
(awal → aksi → resolusi)? **Kenapa dipercaya** (fisika, gerak sekunder)? Lalu tulis per beat:
`Beat N (mm:ss–mm:ss) — membuat penonton percaya ___ · benda di layar ___ · ia melakukan ___ · kamera ___ · teks ___`.
Beat yang tidak bisa diisi kalimat "percaya ___" dipotong.

## 2. Kepribadian gerak (pilih SATU per video)
| Arketipe | Durasi masuk | Easing anime.js | Overshoot | Cocok untuk |
|---|---|---|---|---|
| Premium | 600–900 ms | `outExpo`, `cubicBezier(.4,0,.2,1)` | 0% | brand, edukasi serius, korporat |
| Energetic | 250–450 ms | `outExpo`, `outQuint` | 10–25% | konten viral, hook, olahraga |
| Playful | 300–500 ms | `outBack(1.7)`, `spring({bounce:.4})` | 10–20% | anak, lucu, lifestyle |
| Calm | 800–1400 ms | `inOutSine`, `outQuart` | 0% | cerita, wellness, emosional |

Brand motion identity = 1 easing tanda tangan (80% gerak), 3 durasi (cepat / standar / lambat), 1 pola masuk.

## 3. Waktu & easing
- **Masuk melambat, keluar mempercepat.** Masuk `out*`, keluar `in*`, berpindah di layar `inOut*`. Linear hanya untuk
  ambient terus-menerus, progress bar, spinner.
- Median gerak profesional ≈ **10 frame (0,33 s)**; sebagian besar jarak tempuh di 4–8 frame pertama lalu ekor panjang.
- **Masuk 30–50% lebih lama dari keluar.** Jarak 2× → durasi ±1,3×; 4× → ±1,6×.
- **Datang dari kebesaran, bukan dari nol.** Logo/kata kunci masuk dari scale 2–3,5 → 1 sambil blur hilang (`slam`).
  Tidak ada yang tumbuh dari scale 0 kecuali partikel kecil.
- Maksimal **satu pegas (spring/back) yang kelihatan** per video. Data/angka tidak pernah overshoot.

## 4. Koreografi
- **Satu pahlawan per frame**, maksimal 3 elemen yang diperhatikan. Yang besar butuh yang kecil di sekitarnya.
- Aturan 1/3: dengan ≥3 elemen, paling banyak 1/3 yang bergerak bersamaan; tidak ada gerak > 1/3 layar tanpa keyframe.
- Stagger: mikro 20–40 ms (list), standar 50–100 ms (kartu), dramatis 100–200 ms (hero). **Total stagger < 500 ms.**
- Kata muncul seirama bicara: 2–4 frame antar-kata (hook cepat), 4–6 (judul), 8–12 (mengikuti VO).
- Tiga lapisan gerak: **primer** (yang diikuti mata) · **sekunder** (bayangan, ikon menyusul, garis bawah) ·
  **ambient** (glow, grid, grain, drift). Video "datar" = lapisan yang hilang.
- **Tidak ada frame mati.** Saat menahan untuk dibaca, tetap ada satu hal hidup (drift pelan, dorongan kamera 3–6%,
  glow bergeser). Jeda sengaja 0,6–1,5 s sebelum payoff boleh, dengan alasan.

## 5. Sambungan antar-beat (join)
- Akhir beat N = awal beat N+1: objek yang sama berpindah/berubah jadi isi berikutnya, atau transisi mulai di A dan
  selesai di B. **Potong saat bergerak, bukan saat diam**; scene baru mulai sudah bergerak.
- Cross-fade antar-scene dan "semua keluar → layar kosong → semua masuk" = tanda amatir.
- Wipe warna penuh/circle wipe maksimal sekali per video dan harus punya alasan (pergantian bab).

## 6. Bahasa kamera (stage = kamera)
Kamera adalah tanda baca, bukan hiasan tiap kalimat. Bungkus konten dalam `<div class="cam">` lalu tween
`scale`/`x`/`y` div itu.
- Sedang dibaca atau objeknya sendiri bergerak → kamera **diam/drift**.
- Transisi → **dorong pelan** (scale 1 → 1,04–1,08 selama 2–4 s), **geser**, **tarik keluar**.
- Aksen (angka kunci, twist, punchline) → **snap/zoom cepat** 150–250 ms `outExpo`. Hitung jumlahnya; jarang.
- Ada pergi-pulang: setelah dorong masuk, tarik keluar atau cut ke ukuran berbeda. Jangan 3 beat berturut-turut zoom in.

## 7. Tipografi 9:16 (1080×1920)
| Kata di layar | Ukuran |
|---|---|
| 1–2 kata (hook) | 160–240 px (`mg-display` 168) |
| 3–4 kata | 110–150 px |
| 5–6 kata | 84–100 px (`mg-h1` 104) |
| kalimat pendek | 64–72 px (`mg-h2` 68) |
| caption | 64–80 px, tebal, outline hitam |
2–6 kata sekaligus, satu baris pernyataan pada satu waktu, maksimal 1 kata beraksen per pernyataan.
Zona aman 9:16: atas 220 · bawah 420 · kiri 60 · kanan 160 (tombol & caption TikTok/Reels). Tekan **S** di preview.

## 8. Larangan (hapus, jangan dibela)
1. **HUD palsu**: nama brand di pojok, timecode, "01 / INTRO", progress bar dekoratif, bracket sudut — kecuali gaya HUD
   memang dipilih.
2. **Slide deck**: judul kiri + konten kanan, header/body/footer, poin yang fade-in satu per satu, kartu kutipan di akhir.
3. **Statistik karangan.** Angka hanya dari naskah/data user. Angka contoh diberi label "contoh".
4. **Copy slogan**: "Bukan sekadar X. Ini Y.", tiga kata satu kalimat berturut-turut, "Unlock", "Masa depan ___".
5. **Estetika AI default**: gradasi ungu-biru, langit bintang ungu, neon cyan-ungu, kartu bulat dengan titik status,
   ikon emoji sebagai logo, maskot robot generik — kecuali brand memintanya.
6. **Ganti gaya tiap scene.** Satu video = satu gaya, satu palet (3–6 warna), satu suara tipografi.
7. **Akhir web-footer**: logo + tagline + tombol + URL ditahan lama. Tahan akhir ≤ 1,4 s.
8. **Menyatakan selesai tanpa melihat.** Selalu render, jalankan `look.mjs`, buka `sheet.jpg`, tonton sekali kecepatan normal.

Catatan video narasi: berbeda dengan film peluncuran (motionmaxxing), angka besar dan label kecil BOLEH bila angka itu
diucapkan VO dan berasal dari sumber nyata; kicker kecil boleh sebagai penanda bab, bukan di setiap beat.

## 9. Gerbang QA (`scripts/look.mjs`)
G0 durasi & audio sesuai · G2 tidak ada frame kosong > 3 frame · G3 tahan akhir ≤ 1,4 s · INFO bagian beku.
Lalu nilai dengan mata di `sheet.jpg`: G1 teks terbaca di HP (≥ 0,04 H) · G4 satu pahlawan per frame · zona aman.
Fail diperbaiki, tidak didebat.
