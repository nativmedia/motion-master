# huashu-art-motion — semua berkas referensi asli digabung

UPSTREAM-SKILL.md merujuk path seperti `references/x.md`; cari `## FILE: references/x.md` di sini.
Kode (scripts, engine, kit) tidak dibundel: ambil dengan `scripts/fetch-upstream.ps1 -Only <repo>`.


---

## FILE: README.id.md

<div align="center">

[简体中文](README.md) | [English](README.en.md) | **Bahasa Indonesia** | [日本語](README.ja.md)

<img src="assets/showcase/hero.png" alt="Galeri film huashu-art-motion: 35 gaya seni, 9 tata bahasa video penjelasan" width="100%" />

# huashu-art-motion · Animasi Seni

Biarkan coding agent Anda menulis gaya seni menjadi lukisan yang bergerak.

36 gaya seni · 9 tata bahasa video penjelasan · 8 klip berparameter · kode referensi film narasi utuh

```sh
npx skills add alchaincyf/huashu-art-motion
```

[Lihat animasi](#cuplikan-animasi) · [Lihat gaya](#hasilnya) · [Mulai memakai](#isi-repo) · [Unduh cuplikan lengkap](https://github.com/alchaincyf/huashu-art-motion/releases/tag/v1.0.0)

</div>

## Kabar terbaru

- 2026-10: [motion-design skill](https://github.com/nexu-io/open-design/blob/main/skills/motion-design/SOURCES.md) milik [Open Design](https://github.com/nexu-io/open-design) (ruang kerja desain AI sumber terbuka buatan nexu-io) mencantumkan huashu-art-motion sebagai salah satu sumber desain, dan memuat salinan adaptasi di [skills/huashu-art-motion](https://github.com/nexu-io/open-design/tree/main/skills/huashu-art-motion) dengan lisensi MIT dan tautan ke sumber aslinya tetap dipertahankan. Senang melihat cara membuat animasi seni ini dipakai proyek sumber terbuka lain; terima kasih kepada tim Open Design. Proyek lain yang ingin memakai, memberi masukan, atau berkontribusi sangat kami sambut.

## Cuplikan animasi

### Kasus utama: Huashu menerobos masuk ke Super Mario

Mengubah diri sendiri menjadi tokoh piksel dan menamatkan satu level penuh. Balok bata, pipa, gerak level, dan transisi dibuat dengan kode; tokohnya dikomposit dari frame hasil generasi gambar. Cuplikan di bawah diambil langsung dari film jadi berdurasi 65 detik.

<img src="assets/showcase/mario-claude.gif" alt="Huashu menyundul bata dan memicu pilihan langganan, kursor berpindah dari OpenAI ke Claude, lalu ia membesar setelah mendapat item bintang" width="100%" />

Bahkan untuk makan jamur pun harus pilih langganan dulu: OpenAI atau Claude? Setelah memilih Claude, item bintang jatuh dan Huashu membesar.

<table><tr>
<td width="50%"><img src="assets/showcase/mario-combo.gif" alt="Huashu menginjak musuh piksel, menendang musuh yang mengerut jadi bola hingga menabrak tokoh di depan, lalu menyundul hancur sebuah bata" width="100%" /><br/>Injak lalu tendang beruntun · Sam dan Dario versi piksel tampil sebagai musuh</td>
<td width="50%"><img src="assets/showcase/mario-pipe.gif" alt="Huashu masuk ke pipa, kamera menembus terowongan hijau menuju ruang koin, lalu kembali ke permukaan dengan whip pan garis pindai" width="100%" /><br/>Masuk pipa · ruang koin dan whip pan garis pindai</td>
</tr></table>

Bagian ini memperlihatkan hasil akhir; GIF tanpa suara dan berulang terus. [Titik waktu klip dan parameter ekspor](assets/showcase/mario-clips.md).

### Malam Ajaib Clawd di Museum

Clawd, maskot piksel Claude Code, melompat keluar dari terminal di komputer satpam, berpatroli malam dengan senter di Metropolitan Museum of Art New York, lalu menyeberangi Central Park ke Museum Sejarah Alam, dan kembali sebelum fajar untuk menyamar sebagai pajangan. 98 detik, 16 adegan, tanpa narasi, musiknya pun disintesis dengan kode.

<img src="assets/showcase/clawd-vangogh.gif" alt="Clawd melompat ke dalam lukisan Van Gogh Wheat Field with Cypresses, digambar ulang dengan sapuan impasto, dan berlari di tengah ombak gandum" width="100%" />

Melompat ke dalam *Wheat Field with Cypresses* karya Van Gogh: arah sapuan kuas diambil dari structure tensor karya aslinya, dan Clawd digambar ulang dengan gaya impasto.

<table><tr>
<td width="50%"><img src="assets/showcase/clawd-trex.gif" alt="Kerangka T-Rex menerkam ke sana kemari mengejar bercak cahaya senter seperti kucing mengejar titik laser" width="100%" /><br/>Kerangka T-Rex · mengejar bercak cahaya senter</td>
<td width="50%"><img src="assets/showcase/clawd-dawn.gif" alt="Fajar tiba, Clawd menyamar sebagai pajangan di dalam bingkai, tangan satpam meletakkan kopi, Clawd berkedip sekali" width="100%" /><br/>Fajar · menyamar jadi pajangan dan berkedip sekali</td>
</tr></table>

Bagian gelap berupa pemandangan malam gaya arang, warna hanya muncul di tempat yang tersorot senter. Lima lukisan yang dimasuki (Van Gogh, Seurat, Vermeer, Rembrandt, Lenz) semuanya karya asli open access CC0 dari The Met, digambar ulang dengan kode mengikuti teknik tiap pelukisnya. Film lengkap ada di [Releases](https://github.com/alchaincyf/huashu-art-motion/releases/tag/v1.0.0); [titik waktu klip dan keterangan](assets/showcase/clawd-clips.md).

### Huashu menembus lukisan-lukisan terkenal

Di dalam lukisan, semuanya benar-benar bergerak. Tiga bagian berikut berasal dari satu film pendek tembus-lukisan yang sama; adegan digambar dengan kode, tokoh dikomposit dari frame hasil generasi.

<img src="assets/showcase/monet.gif" alt="Jembatan Jepang karya Monet: melempar batu pipih, riak menyebar di permukaan air" width="100%" />

Satu lemparan batu pipih di Jembatan Jepang.

<table><tr>
<td width="50%"><img src="assets/showcase/egypt.gif" alt="Mesir Kuno: berinteraksi dengan kumbang scarab" width="100%" /><br/>Mesir Kuno · kumbang scarab</td>
<td width="50%"><img src="assets/showcase/pixel.gif" alt="8-bit: menyundul balok mengeluarkan koin" width="100%" /><br/>8-bit · menyundul keluar koin</td>
</tr></table>

## Hasilnya

<img src="assets/全风格总览.jpg" alt="Ikhtisar cuplikan nyata 35 gaya seni" width="100%" />

Satu frame dari masing-masing 35 cuplikan: gadis yang sama, kucing oranye-putih yang sama, meja yang sama, dari gua tahun 40000 SM hingga 2026. Setiap segmen bergerak: langit berbintang Van Gogh berputar, warna mosaik mengalir di atas batu-batunya, dan sapuan tinta membawa gambar ke zaman berikutnya.

Perhatian: 35 kotak ini memakai komposisi yang sama. Itu mekanisme film kilat sejarah seni (gaya berganti, adegan tetap), bukan komposisi khas gaya-gaya tersebut. Untuk topik baru, susun ulang komposisi sesuai topiknya; jangan memindahkan ruangan ini begitu saja.

👉 [Unduh cuplikan semua gaya (MP4)](https://github.com/alchaincyf/huashu-art-motion/releases/download/v1.0.0/art-motion-35-styles.mp4)

Film gulungan panjang: seorang tokoh berjalan dari kiri ke kanan, dan begitu melewati batas, dunia dan gaya lukisnya ikut berganti (gambar di bawah adalah 3 segmen contoh yang disertakan di repo: lukisan dinding Mesir → *Japanese Footbridge* Monet → piksel 8-bit):

<img src="assets/长卷穿越_总览.jpg" alt="Contoh film gulungan panjang: lukisan dinding Mesir, Jembatan Jepang Monet, piksel 8-bit" width="100%" />

Masing-masing dari 8 tata bahasa video penjelasan punya satu film contoh yang bisa dijalankan (gambar di bawah mengambil satu frame per shot). Ada juga tata bahasa ke-9, "sains keuangan populer ala presenter", yang menyediakan kartu tata bahasa dan snapshot kode film utuh yang memerlukan karakter milik sendiri. Papan tulis cocok untuk menggambar hubungan mengikuti narasi; Vox cocok untuk kolase grafik dan informasi:

| | |
|---|---|
| <img src="assets/动画语法/y1_kurzgesagt_总览.jpg" alt="Gaya Kurzgesagt" /> Kurzgesagt: datar tanpa kontur, perjalanan lintas skala | <img src="assets/动画语法/y2_vox_总览.jpg" alt="Gaya Vox" /> Vox: kliping koran, garis merah, stabilo |
| <img src="assets/动画语法/y3_whiteboard_总览.jpg" alt="Gaya papan tulis" /> Papan tulis: ujung pena menyingkap sketsa garis | <img src="assets/动画语法/t1_3b1b_总览.jpg" alt="Gaya 3Blue1Brown" /> 3Blue1Brown: satu objek berubah bentuk menjadi objek berikutnya |
| <img src="assets/动画语法/y4_storytime_总览.jpg" alt="Gaya storytime" /> Storytime: close-up reaksi, jeda untuk punchline | <img src="assets/动画语法/y5_kinetic_type_总览.jpg" alt="Teks kinetik" /> Teks kinetik: kata utama menghantam masuk |
| <img src="assets/动画语法/t2_keynote_ui_总览.jpg" alt="Gaya peluncuran produk" /> Peluncuran produk: latar bercak cahaya, kartu kaca buram, angka besar | <img src="assets/动画语法/t3_finance_chart_总览.jpg" alt="Grafik keuangan" /> Grafik keuangan: sumbu dulu, data kemudian, hanya satu hal yang diberi label |

---

## Bisa membuat apa

| Anda bilang | Yang dikerjakan |
|---|---|
| "Tiru animasi ini", "bedah klip ini" | Menjalankan skrip bedah untuk mengukur transisi, grid ketukan, dan peta panas gerak tiap segmen, lalu menirunya dengan kode sesuai mekanismenya |
| "Buat animasi ala Van Gogh / Monet / Bauhaus" | Merancang satu frame dulu, baru menggerakkannya; 36 kartu resep gaya sebagai titik awal |
| "Buat animasi seni dari narasi suara saya" | Daftar shot → tentukan gaya → kanvas dunia plus kamera → keluarkan satu jalur gambar |
| "Buat film tentang seseorang yang melewati lukisan demi lukisan" | Kerangka gulungan panjang: satu file segmen per dunia, tokoh utama berjalan terus ke kanan, gaya lukis berganti di batas, kamera hanya maju tak mundur |
| "Buat segmen animasi untuk video penjelasan" | Pilih tata bahasa sesuai narasi, beri satu JSON, keluar satu klip dengan durasi tepat per frame (lanskap/potret, bisa latar transparan) |
| "Di gambar harus ada orang" | Orang dibuat oleh model generasi gambar sebagai frame; kode yang mengurus komposit, pergantian frame, dan material |
| "Tambahkan musik, ikuti ritme" | Grid BPM, pergantian instrumen per motif, rangkaian efek suara penutup, semuanya disintesis murni dengan kode |

Sebelum diserahkan ada satu pemeriksaan numerik: `qa.py` mengukur stabilitas, efisiensi, dinamika, kelancaran, serta petunjuk framing teks; lalu satu agent yang tidak ikut membuat hanya menonton film jadinya untuk mencari masalah. Terakhir `deliver.py` menyerahkan hasil dengan satu perintah: film jadi lebih dulu melewati gerbang anti-PPT (jika hampir tidak ada gerak cepat di dalam shot, lampu merah dan film tidak dikeluarkan), baru setelah lolos film disalin dan catatan penyerahan ditulis; fakta dalam catatan itu ditulis oleh skrip.

---

## Isi repo

| | Jumlah |
|---|---|
| Kartu resep gaya seni (parameter, aksi motif, transisi khas, kekurangan saat ini) | 53 kartu, di `references/风格配方/`; nomor 38–55 adalah resep riset yang dibuat ulang berdasarkan karya asli (termasuk lukisan dinding Dunhuang) |
| Kode adegan yang bersesuaian | 53, di `scripts/engine/scenes/` |
| Kartu tata bahasa animasi penjelasan | 9; 8 di antaranya dilengkapi film contoh, klip berparameter, dan contoh spec |
| Kode referensi film narasi utuh | Gaya campuran, papan tulis, Vox, presenter; sebagian bahan harus disiapkan sendiri, lihat README di direktorinya |
| Contoh film gulungan panjang (kerangka + 3 segmen + pustaka frame karakter) | 1, di `scripts/engine/demos/long_scroll/` |
| Audit tata letak dan uji beban (keluar bingkai / teks bertumpuk / teks terlalu kecil, varian potret / sangat panjang / bahasa Inggris, regresi contoh) | `render.py --audit`, `scripts/clip_lint.py`, `scripts/analyze/stress_clip.py`, `regress_clips.py` |
| Transisi | Transisi khas gaya seni dan transisi penjelasan, termasuk fade, hard cut, dan transisi kertas |
| Pustaka gambar dan animasi (kuas, renderer, post-effect, rangka, kamera, grafik, tipografi...) | 17, di `scripts/engine/lib/` |
| Dokumen metode (bedah, mekanisme, satu frame dulu, gambar murni kode, ritme dan musik, karakter, gulungan panjang...) | 12 dokumen inti, `references/01`–`12`; ditambah [panduan suara opsional](references/capabilities.md) |

```
huashu-art-motion/
├── SKILL.md                 # tentukan tugas dulu, lalu baca dokumen yang sesuai menurut tabel
├── references/              # dokumen metode 01–16, 53 kartu resep gaya, 9 kartu tata bahasa, pengalaman positif
├── assets/                  # gambar ikhtisar (untuk README)
└── scripts/
    ├── engine/              # proyek animasi yang bisa disalin utuh: mesin, transisi, pustaka, adegan, film contoh, klip
    ├── analyze/breakdown.py # membedah animasi referensi menjadi "peta yang bisa dikodekan"
    ├── qa.py                # pemeriksaan sekali jalan
    ├── film_gate.py         # gerbang film jadi: mengukur kesan PPT ganti-halaman, memeriksa frame kosong di tengah (hanya membaca mp4)
    ├── deliver.py           # penyerahan satu perintah: gerbang → salin film → tulis catatan penyerahan
    ├── audio/               # templat musik yang disintesis murni dengan kode
    └── font_subset.py ...   # subset font, chroma key layar hijau
```

Dependensi: [uv](https://docs.astral.sh/uv/), ffmpeg, Playwright Chromium (saat pertama kali jalankan `uv run --with playwright playwright install chromium`). Coba:

```sh
cd huashu-art-motion
uv run --with playwright python scripts/engine/render.py --solo 09_postimp --stills 0.3 --out 试渲   # satu frame segmen Van Gogh
uv run --with playwright python scripts/engine/render.py --spec scripts/engine/examples/t3_finance_chart.json --out 财经图表.mp4
```

---

## Kisah di baliknya

Awal Oktober 2026, di X saya melihat animasi 15 detik karya Tak ([@cherry_mx_reds](https://x.com/cherry_mx_reds/status/2106095190285144331)): seorang gadis dan seekor kucing menembus 40000 tahun sejarah seni, tiap zaman hanya sekitar satu detik, tetapi semua isi lukisannya bergerak.

Saya meminta Claude menirunya. Versi pertama berupa "transisi dari satu lukisan ke lukisan lain", dan saya tolak: tiap zaman di film aslinya mungkin hanya satu detik, tetapi unsur-unsur di dalam lukisannya mengalir sepenuhnya. Maka pendekatannya diubah: bedah dulu (ukur transisi, cocokkan grid ketukan, lihat bagian mana yang bergerak di tiap segmen), lalu dengan kode gambar lukisannya lapis demi lapis dan buat bergerak.

Selama mengerjakannya saya berkata kepadanya: "Kita bukan hanya meniru; saya ingin kamu mengumpulkan pengalaman." Karena itu skill ini mencatat bukan hanya kode, tetapi juga cara kerja mana yang terbukti efektif (`references/07-正面经验.md`), serta jebakan dan kekurangan tiap gaya. Setelah itu saya mengirim 4 kelompok agent yang hanya membaca skill untuk mengerjakan 20 gaya yang belum pernah dilihatnya, lalu menyatukan "roda" yang mereka buat masing-masing ke dalam satu pustaka seragam; ditambah 8 tata bahasa animasi penjelasan YouTube, yang disambungkan ke pipeline video narasi saya sendiri. Terakhir, dengan perangkat yang sama saya membuat *Huashu Menembus Lukisan Terkenal*: 23 gaya lukis, 2 menit 8 detik, dari gua hingga 2026; kerangkanya dan 3 segmen di antaranya juga disertakan.

---

## Ucapan terima kasih

- ***Art History Speedrun*** karya **Tak ([@cherry_mx_reds](https://x.com/cherry_mx_reds))** adalah titik awal skill ini. Komposisi adegan 16 zaman seni dan premis "gadis + kucing menembus waktu" mengikuti gagasan film aslinya; seluruh gambar digambar ulang dengan kode, dan skrip musiknya berisi partitur contoh orisinal (hanya metode bedahnya yang dipertahankan, tanpa transkripsi lagu aslinya); repo ini tidak memuat frame, tangkapan layar, maupun berkas audio film aslinya. Untuk melihat karya aslinya, kunjungi X milik Tak.
- Kanal dan sumber yang dibedah dalam kartu tata bahasa penjelasan (Kurzgesagt, Vox, 3Blue1Brown, RSA Animate, TheOdd1sOut, dll.) tautannya ada di bagian "rujukan primer" pada tiap kartu; repo hanya mencatat parameter hasil pengukuran, tanpa gambar milik mereka.
- Semua font adalah font sumber terbuka SIL OFL 1.1; daftar dan hak ciptanya ada di `scripts/engine/lib/fonts/LICENSES.md`.

---

## Tentang penulis

| | |
|:---|:---|
| 🌐 Situs | [bookai.top](https://bookai.top) · [huasheng.ai](https://www.huasheng.ai) |
| 𝕏 Twitter | [@AlchainHust](https://x.com/AlchainHust) |
| 📺 Bilibili | [花叔v](https://space.bilibili.com/14097567) |
| ▶️ YouTube | [@Alchain](https://www.youtube.com/@Alchain) |
| 📕 Xiaohongshu | [花叔](https://www.xiaohongshu.com/user/profile/5abc6f17e8ac2b109179dfdf) |
| 💬 Akun resmi WeChat | Cari "花叔" di WeChat |

## Lisensi

Kode dan dokumen: MIT. Silakan pakai, ubah, dan buat sesuka Anda.

Pengecualian: data turunan urutan goresan `reference_films/spacex/spacex_wb/assets/strokes.js` tetap berlisensi Arphic Public License (naskah aslinya disertakan bersama berkas); font di `scripts/engine/lib/fonts/` tetap mengikuti lisensi OFL masing-masing; citra kartun dan frame karakter Huashu (`scripts/engine/demos/_shared/hero/`, `scripts/engine/demos/long_scroll/frames/`, `assets/角色/`) serta citra yang sama yang terdapat dalam gambar ikhtisar dan video contoh hanya untuk demonstrasi skill ini, dan tidak dilisensikan di bawah MIT untuk keperluan lain.

Clawd adalah maskot Claude Code milik Anthropic, hak atas citranya ada pada Anthropic; *Malam Ajaib Clawd di Museum* adalah demonstrasi fan tidak resmi yang tidak terkait dengan Anthropic, dan GIF serta filmnya juga tidak dilisensikan di bawah MIT. Lukisan di dalam film berasal dari open access (CC0) The Metropolitan Museum of Art.

---

<div align="center">

**[Nuwa](https://github.com/alchaincyf/nuwa-skill)** menciptakan Skill. **[Darwin](https://github.com/alchaincyf/darwin-skill)** membuat Skill berevolusi. **Animasi Seni** membuat lukisan bergerak.

MIT License © [花叔 Huashu](https://github.com/alchaincyf)

</div>

---

<div align="center">
<sub>Proyek lain dari penulis · also by 花叔</sub>

[![FanBox · Kokpit untuk Coding Agent](https://raw.githubusercontent.com/alchaincyf/fanbox/master/assets/promo-banner.jpg)](https://github.com/alchaincyf/fanbox)

</div>

---

## Ringkasan bahasa Inggris

Bagian ini sudah berbahasa Inggris di [README.en.md](README.en.md) dan tidak diterjemahkan ulang.

## Kemampuan media opsional

Animasi kode dasar tidak memerlukan akun suara maupun gambar. Jika sudah punya bahan, pakai itu dulu; jika perlu generasi, panggil sesuai pilihan pengguna dan lingkungan saat ini. Suara mendukung suara sistem macOS dan suara klon Volcano milik sendiri; gambar mendukung impor berkas yang sudah ada dan jembatan ke alat Agent/MCP yang tersedia.

- [Suara dan konfigurasi pribadi](references/capabilities.md): dikonfigurasi sesuai kebutuhan, bisa dilewati, pintu masuk koubo lama tetap kompatibel.
- [Integrasi alat gambar](references/images.md): buat rencana dulu, Agent memanggil alat, lalu verifikasi dan simpan bahannya.
- [Kompatibilitas dan cakupan verifikasi](references/compatibility.md): instal dan instal ulang lulus di ketiga platform; regresi daring Codex lulus, regresi daring Claude Code/Kimi terhambat kondisi akun uji, menunggu verifikasi lanjutan.
- [Pemeliharaan, perluasan, dan rilis](CONTRIBUTING.md): default publik dipisahkan dari konfigurasi pribadi, pembaruan tidak menimpa pilihan pribadi, pemeriksaan rilis mencakup objek Git yang benar-benar akan dirilis.

Jalankan dulu `python scripts/capabilities.py status --explain`. Kemampuan baru secara default belum dipilih dan belum diizinkan; keberadaan Key atau alat yang terdeteksi tidak boleh dianggap sebagai izin untuk menggunakan biaya. Eksekutor API gambar mandiri adalah perluasan opsional di masa depan dan tidak akan otomatis berganti penyedia.

## Terima kasih atas masukannya

Terima kasih kepada [@ismilewolf-eng](https://github.com/ismilewolf-eng) ([PR#1](https://github.com/alchaincyf/huashu-art-motion/pull/1)) dan [@noahark](https://github.com/noahark) ([PR#2](https://github.com/alchaincyf/huashu-art-motion/pull/2)) atas usulan perbaikan dan verifikasi untuk gangguan pemuatan konkuren di Windows, [@nctt777-hue](https://github.com/nctt777-hue) ([Issue#3](https://github.com/alchaincyf/huashu-art-motion/issues/3)) atas reproduksi rinci, eksperimen pembanding, dan uji ulang, serta [@GFXfly](https://github.com/GFXfly) atas tambahan masukan pemecahan masalah di macOS. Masukan ini membantu kami memperbaiki masalah pemuatan konkuren pada server lokal untuk render dan QA.

## Gaya ke-36: Rick & Morty

Ditambahkan [resep gaya](references/风格配方/37_rick_morty.md) dan [contoh yang bisa disalin](scripts/engine/reference_films/rick_morty/index.html): pratinjau luring, garis waktu bisa digeser, tatapan/kedipan/mengangkat gelas/lompatan kucing bisa dikendalikan, serta ekspor video per frame. ID internalnya 37_rick_morty (36_picasso_blue sudah terpakai). Ini adalah pipeline SVG mandiri; ikhtisar sejarah 35 kotak di atas dan galeri Canvas tidak mencakup contoh ini. Setelah diunduh, buka HTML contoh untuk pratinjau; perintah ekspor ada di resep.


---

## FILE: references/01-拆解.md

# 01 · 拆解：拿到一段动画，一小时内拆到能写成代码

目标不是写观后感，是产出**能直接照着编程的规格**：每段的起止帧、转场机制和参数、镜内动作清单、计数器/字幕的数值曲线、构图坐标、音轨的网格与配器。文字是索引，数字和接触表才是正文。

第一次实战：2026-10-04 拆 X 上的 15 秒「Art History Speedrun」（16 个艺术时代、15 个转场），全流程约 1.5 小时（分镜 agent 79 分钟、音轨 agent 22 分钟，并行）。

## 一、先摸物理参数（5 分钟）

```sh
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate,sample_rate -of default=nw=1 src.mp4
```
X 的视频从 syndication 接口拿最高档（`video_info.variants` 里挑最高码率），不要录屏。原片 60fps 就按 60fps 拆，帧号是之后所有规格的公共语言（秒 = 帧/60）。

## 二、全貌三张图（10 分钟）

1. **接触表**：4fps × 480 宽，30 帧一张，标时间戳。看一眼知道有几段、每段是什么。
2. **关键帧总览**：每段挑一张最干净的整帧拼成 4×5。后面所有工作的地图。
3. **频谱图**：`ffmpeg -lavfi showspectrumpic=s=1600x400:legend=1`。一眼看出音乐是否按段换配器、有没有坠落滑音、碎裂瞬态、拍点。谐波干净、16kHz 一刀切 = 代码合成＋AAC。

## 三、量出转场与节奏（15 分钟）

**逐帧灰度差**：缩到 192×108 灰度，相邻帧平均绝对差。静止段 <2，转场段 10–37。阈值 5 ＋ 去抖 12 帧，一次找全转场起点。存成 `diff.npy` 给所有 agent 共用。

找到起点后**拟合网格**：起点间隔如果是常数的整数倍，就有 BPM 网格（本片：起点 = 84 + 14.06·n 帧，残差 < 0.45 帧，= 128 BPM 八分音符）。网格一旦确认，画面和音乐的所有时间都写成「第几个八分音符」。

**每个转场一张 60fps 接触表**：从起点前 2 帧开始，每 2 帧取一张，取 0.5 秒，15 格。机制只能从这里看出来——「8 条竖条依次落下回弹」「20px 方块绕竖轴翻转、从猫的位置向外扩散」这种描述，粗看 4fps 图只会写成「方块转场」。

**参考帧取「转场开始前最后一帧」**，不是你觉得好看的那一帧。取早了会把上一段转场的余波（碎石块）当成画面内容（埃及第一版踩到）。

## 四、镜内运动：每段里到底什么在动（15 分钟）

运动热图：每段静止区间内逐像素取最大帧差，红色叠在灰度底图上，标出「运动面积占比」。

本片的结论推翻了第一印象：以为「每段就是一张画」，实际每段都有 2.5%–34% 的面积在动——岩画动物两张姿态交替奔跑、圣甲虫推太阳球、回纹带滚动、维苏威冒烟、金箔高光扫过、扑翼机飞过、四宫格换色……**没做这一步就开工，做出来就是「图片之间的转场」，会丢掉场景内部的连续运动。**

热图告诉你「哪里动」，再到 60fps 帧里看「怎么动」（周期、幅度、是两帧交替还是连续）。

## 五、分工给 agent 时的写法

- 分镜 agent 和音轨 agent 并行，各给一份完整说明：素材路径、已知事实（帧率、时长、粗看的段落表）、要的产物（分镜表.md / spec.json / 接触表目录 / 音轨拆解.md / 合成脚本）、方法要求（用数据证实，不凭想象）、回复格式（摘要＋最不确定的 3 处）。
- 让它们**先修正你的清单**。本片我把「1993→2026 的光圈转场」认成了一个「孟菲斯时代」，分镜 agent 第一条就纠正了。
- 全模态模型「听」音轨只当候选：乐器判断可信，BPM（报 120，实为 128）、动机音数、「每段一记嗖声」都是错的，必须用起音检测回校。

## 六、产物清单（拆完应该有）

| 产物 | 用途 |
|---|---|
| `分镜表.md` + `spec.json` | 每段起止帧、转场机制参数、镜内动作、计数器曲线、构图坐标 |
| `转场/T*.jpg`（60fps 接触表） | 写转场代码时逐帧对照 |
| `镜内运动/运动热图.jpg` | 每段动什么、动多大 |
| `结尾动作/`（如有角色表演） | 逐帧质心、轨迹、物理参数（重力 px/帧²） |
| `音轨拆解.md` + `synth.py`（模板：`scripts/audio/synth_艺术史速通.py`） | BPM 网格、每段八分音符数、动机、配器、音效序列 |
| `关键帧总览.jpg` + `生图/ref/*.png` | 构图地图、每段参考帧 |

脚本：`scripts/analyze/`（接触表、灰度差、转场接触表、运动热图），命令见各脚本 docstring。


---

## FILE: references/02-机制.md

# 02 · 机制：「艺术史速通」为什么好看

这一页是「速通/穿越」类片子的机制：同一个场景，换一路风格或年代（艺术史速通、一座城市的 100 年、一个人从十八岁到八十岁）。这类题材都能照这五层搭；解说片、故事片、单一风格的短片不照它搭，构图按题材设计。

## 五层机制

**1. 一个固定的场景骨架。** 16 个时代，窗、桌、猫、人、年份牌的位置几乎不动（±40px）。观众的眼睛有锚点，才看得清「变的是风格」。也因为位置固定，转场可以用画内物体当原点（马赛克从猫的位置扩散、光圈从杯子展开）。
→ 做法（速通/穿越类专用）：先定这支片子的构图坐标，所有时代对齐到它。代码里是一份常量，不是每段各画各的。别的题材不沿用这间屋的坐标。

**2. 每个时代是一幅活的画。** 停留 0.25–1.4 秒，但画里一直在动：主角一个连续动作（端杯喝茶）＋ 2–4 个**取自那个时代自己视觉母题**的小循环——岩画动物用「两张姿态交替」跑（这就是岩画多腿表示奔跑的动画化）、埃及圣甲虫推太阳、希腊回纹带滚动、罗马火山冒烟、哥特金箔高光、文艺复兴扑翼机、浮世绘巨浪、梵高星空旋转、包豪斯指针、波普四宫格换色。
→ 做法：每段列「这个时代最有辨识度的 3 个形式元素」，让它们动起来。动作要在停留窗口里看得出来（短段节奏要快）。

**3. 转场 = 下一个时代的签名语言。** 进埃及是石块/挂毯落下、进希腊是陶瓶滚筒转面、进罗马是马赛克砖翻面、进哥特是羊皮纸翻页、进文艺复兴是神光、进浮世绘是神奈川巨浪横扫、进印象派是笔触色点铺满、进梵高是星空漩涡、进新艺术是金边有机形生长、进立体主义是几何碎片、进包豪斯是红黄蓝几何旋转放大、进波普是闪电＋网点、进 8-bit 是像素化、进光追是绿色线框→逐行渲染、进 2026 是三色同心环光圈。
→ 做法：转场不从转场库里挑通用的，从「新风格最有辨识度的形式元素」里长出来。每个转场第一帧加镜头冲击（场景层放大到 1.03，约 20 帧回到 1.0，年份牌不缩放）——拍点上的那一下顿挫感来自它。

**4. 节拍网格加速。** 128 BPM 不变，每段占的八分音符数递减：6 → 4×5 → 3×4 → 2×3 → 1×3 → 结尾放长到 9＋。速度没变，听感和看感越来越急；最后一段放长给笑点留位置。转场时长跟着缩（0.4s → 0.13s），年份滚动也跟着缩（0.55s → 0.07s）。
→ 做法：先列每段想要的时长，四舍五入到八分音符，再整体微调成规律的递减。所有剪点、音乐起音、音效都落在网格上。

**5. 一个连续的叙事锚＋结尾角色梗。** 年份计数器是全片唯一连续的东西：数值只由全局时间决定，转场时新旧两层显示同一个滚动中的数字，各用各的字体（40,000 BC 的岩画手写 → 1350 BC 的芦苇笔 → … → 2026 的几何无衬线）。结尾给角色一个梗（猫三次拍杯把杯子推下桌，少女惊呼，签名写出），用预备、挤压拉伸、跟随、二次动作把它演足——前面 11 秒是「看」，这 4 秒是「笑」，笑点让人转发。

## 补充（2026-10-04 迁移测试 A–D）

- **主角动作跨段连续**：叙事锚不只是计数器，主角的动作也要按全片时间走；每段重做一遍动作，观众看到的是「举杯五次」而不是「同一瞬间换了五种画风」。
- **计数器用年份时段落必须按年代排**；不能重排就把角标换成序号或风格名（引擎角标可插拔）。转场中点硬切新旧角标，避免叠字。
- **第一段没有转场可借时，让画「自己画出来」**（笔触写出、套色一版版落、像素一行行点亮）。
- **签名转场越复杂，时长越长**：原片形状简单所以 0.4s 够；金箔、色带、飘带这类要 0.48–0.5s。

画法这一层做厚的做法（场景与画法拆成两道工序、逐笔绘制、转场做成角色的动作）见 18 号，参考实现 `scripts/engine/reference_films/painted_room/`。

## 换题材时怎么用

| 层 | 本片 | 换成「一座城市的 100 年」可以是 |
|---|---|---|
| 骨架 | 窗/桌/猫/人 | 同一个街角：路灯、店招、行人、天际线 |
| 活的画 | 时代母题小循环 | 每个年代的交通工具驶过、招牌字体闪烁、天上的东西（风筝→飞机→无人机） |
| 转场 | 下一时代的签名语言 | 下一年代的媒介：胶片烧边、电视雪花、像素、扫描线 |
| 节拍 | 128 BPM 递减 | 同 |
| 锚＋梗 | 年份计数器＋猫拍杯 | 年份计数器＋同一只鸽子每个年代都在偷吃东西 |

## 不要学歪的地方

- 不要把「16 个时代」当配额。速通/穿越类的机制是「风格在变、骨架不变」，3 个时代也成立；它不是所有题材的机制。
- 不要逐像素复刻原片。复刻是学机制的手段，交付物是你理解后的版本（花叔选了金发少女＋橘白猫，就是在原片骨架上换角色）。


---

## FILE: references/03-一帧先行四条路线.md

# 03 · 一帧先行，再让它动：四条路线

涉及生图或角色图片时，先按[图片能力指南](images.md)选择当前可用工具或导入现有素材；私人角色素材和平台选择不作为所有用户的默认。

花叔要的方法：先设计一帧有艺术感的画面，再按要求让这帧动起来。2026-10-04 一个项目里四条路都实跑过，各有适用场景。

| 路线 | 画面谁画 | 动作谁做 | 实测 | 什么时候选 |
|---|---|---|---|---|
| **A 纯代码** | Canvas 程序化绘制＋风格渲染器 | 代码（编舞曲线、IK、粒子、沸腾线） | 艺术史复刻主线（花叔选定） | 要证明「模型直接用代码产出艺术动画」；要精确控制每个元素的运动；要换几十种风格（换渲染器就换风格）；要和口播逐帧对齐 |
| **B AI 分层素材＋代码动** | 生图模型按图层画（绿幕、保留原画面坐标） | 代码（位移、弧线、挤压、物理、特效） | 2026 结尾段 11 张素材一次合成到位 | 画质要最高、角色要复杂表演；画风是写实/插画、代码画不出来时 |
| **C 视频模型首尾帧** | 生图模型画一帧 | Seedance 首尾帧（首尾同一张） | Lovart Seedance 2.0 梵高试片：少女放杯再端起、星空转、猫甩尾，构图全程守住 | 要「整幅画都在流动」的有机感，又不要精确控制；示例/氛围镜头 |
| **D 混合** | 背景用 B/C，角色用 A，或反过来 | 代码统一编排时间轴 | — | 大片：背景要质感、角色要可控 |

## 共同的第一步：一帧设定稿

不管走哪条路，先有一帧「对的画面」：
- **有参考片**：把参考片该段「转场开始前最后一帧」当参考图喂给 gpt-image，prompt 写「完全保持参考图的构图、镜头、每件物品的位置和大小、配色和笔触，只改两处：……」。实测与原片 50% 叠加几乎逐像素重合，构图锁定靠参考图，不靠文字写坐标。
- **没有参考片**：先按题材设计构图（主体是什么、在画面哪里、镜头往哪走），出白模截图当参考图。只有速通/穿越类片子才先定一份固定的场景骨架（标准构图坐标），所有段对齐到它。
- **三方向硬门**：角色诠释（本片：时代女装 / 同一人穿越 / 原装换头）在同一帧上出三张给人挑。选原片是男性角色的那一帧，差别最拉得开。

设定稿的坑（都踩过）：
- 写未成年角色（17 岁）＋任何「短裙」字样会被审核判 sexual 整张拒绝。服装一律写长款，加「服装端庄」。
- 毛色写到部位：「橘白猫（头顶、背部和尾巴橘色虎斑，口鼻、胸口、肚子、四爪白色）」。只写「橘猫」会画成全身橘。
- 描述里写动作（「端杯喝茶」）会压过参考图的姿势。要保持原姿势就只写「保持参考图里的手势」。
- 要动的文字（年份、标题）让模型「去掉，留成干净背景」，交给代码画；画内装饰文字逐字写进 prompt。
- 批量生图串行跑；生成来源以实际工具调用记录、输入/输出关联和人工视觉核对为依据；PNG元数据不能证明是哪一个模型生成。素材接入见[图片能力指南](images.md)。

## 路线 B 的关键：绿幕素材保留原画面坐标

用设定帧当参考图，prompt：「只画参考图里的 XX……其余全部是纯平涂 #00FF00，没有阴影地面文字。位置、大小、朝向与参考图完全一致。」生成出来的角色已经站在原画面坐标上。抠图时**不要裁到主体边框就丢坐标**——`scripts/key_green.py` 裁边同时把左上角写进 sprites.json，合成时按原坐标贴回，一次对齐。

## 路线 C 的关键：首尾同帧

Seedance 2.5/2.0 支持 frames2video。首帧和尾帧给同一张设定稿 → 画里的东西动起来又回到原构图，片段首尾能无缝接转场。prompt 结构：①镜头完全固定（不推拉摇变焦晃）②全程保持构图/画风/配色，不写实化、不增删物体、不出新文字 ③逐条列「画里什么动、怎么动」（来自拆解的运动清单）。生成 5 秒取最好的 1 秒左右、按节奏变速。
通道：任何支持首尾帧（frames2video）的 Seedance 接入都行，要点在 prompt 本身；视频生成按次计费，先用短时长试一条。

## 路线 A 的关键

见 `04-纯代码绘制.md`。一句话（速通/穿越类）：同一场景骨架 × 共享编舞 × 每个风格一个渲染器 × 角色单独一层后画 × 最后补线。其它题材把前两项换成按题材设计的构图和动作。


---

## FILE: references/04-纯代码绘制.md

# 04 · 纯代码绘制：用 Canvas 把一幅有艺术感的画画出来并让它活

本页以纯代码绘制为主线：场景和物件通过程序与风格渲染器实现；人、拟人角色和机器人不用代码画进成片，生成帧方案见10号，交付线见`角色精细度.md`。本页是第一次做完 16 种风格后的方法总结；每种风格的具体参数在 `风格配方/<id>.md`。

## 一、工程骨架（`scripts/engine/`，复制一份就能开新片）

```
index.html      加载顺序：lib/fonts → lib/util → lib/paint → lib/rig → eras → transitions → scenes/index → engine
eras.js         段落表：id、占几个八分音符(eighths)、转场{type,dur,delay,cx,cy}、年份牌样式
scenes/<id>.js  每段一个文件：SCENES['<id>'] = { draw(c, lt, t) }   ← 主要工作量在这里
transitions.js  转场库：(c, A旧, B新, p, o) → 画一帧
engine.js       节拍网格→各段 t0/t1；转场时新旧两段各画进离屏再交给转场；拍点镜头冲击；年份计数器（值只由全局 t 决定）
lib/paint.js    噪声、纹理、手绘沸腾线、风格渲染器、区域色板 swatch、共享编舞 choreo、热气、粒子
lib/rig.js      角色骨架：RIG.girl / RIG.cat → 各部位 Path2D ＋ 锚点；drawGirl/drawCat（mode: fill/line）；ik2、smooth、taper
render.py       无头 Chromium 逐帧调 renderFrame(t) → PNG 管道 → ffmpeg 60fps，可混音轨；--solo <id> 单段预览、--stills 出静帧
compare.py      原片｜复刻 同时刻并排拼图
```

渲染速度：15 秒 60fps 整片约 90 秒（M 系列 Mac）。单段每帧大多 5–40ms，最重的梵高 110ms。

## 二、一个风格怎么画（五层，标杆 `scenes/09_postimp.js`）

> 五层是油画/版画类的默认顺序，不是万能的：**水墨**倒过来（纸是底，墨只往上加，大面积留白，不先铺满）；**图案类**（草间、包豪斯）是「平涂上撒图案」，图案本身就是渲染器；**明暗法**是「先画亮版再乘光照图」。

1. **平涂底稿**：大面积（墙、地、天、窗外）先用纯色/渐变画对位置和明暗。这一层决定构图，风格还没出来。
2. **风格渲染器重画**：用底稿当取色源，按该风格的笔法整幅重画——梵高流场长笔触、印象派短点、马赛克石块、浮世绘套色错位＋纹样、立体主义切面、波普网点、8-bit 低分辨率逐像素、光追逐像素反射……渲染器决定「这是谁的画」。
3. **小物件单独一层**：桌椅、花瓶、画框这类小东西如果混在大面积里一起过渲染器，会被打碎成一团。单独画、单独用更细的参数，`source-atop` 只画在自身上。
4. **角色**：速通/穿越类片子用同一副骨架（RIG）、同一套编舞，换画法（其余题材按题材设计角色）——平涂后叠该风格的细肌理，最后补清晰的轮廓和五官。角色是观众视线的落点，必须读得出是谁。
5. **会动的高光**：时代母题的小循环（见 02 号）。连续运动用连续时间；手绘线条用 8–12fps 换种子「沸腾」，给手工感。

## 三、风格渲染器速查（都在 `lib/paint.js` 或各 scene 里自写）

| 渲染器 | 适合 | 关键 |
|---|---|---|
| `strokes` 流场笔触 | 梵高、表现主义、油画 | 方向场按区域写（墙竖、地板沿透视、星空沿漩涡）；**区域色板**比颜色抖动重要；每笔带深色描边才厚 |
| `dabs` 色点 | 印象派 | 冷暖偏移的椭圆短笔；**不是点彩**（没有纯色板、点不等大，画出来是印象派） |
| 视觉混色点彩（29_seurat） | 修拉、新印象派 | 纯色板按比例并置、点等大、补色点、明暗交界光渗 |
| 镶嵌（04_roman 自写） | 马赛克、彩色玻璃 | 布局只算一次、颜色每帧流过石块；石块沿轮廓排（距离场等值线）；石块比半间距大 8–28% 让平分线切出缝 |
| 套色＋纹样（07_ukiyoe） | 浮世绘、木刻、丝网 | 填色相对墨线错位 (3,2)px；纹样做 CanvasPattern；横向刷痕晕染 |
| `facets` 切面 | 立体主义、低多边形 | 半透明渐变面叠出空间；三角不裁剪让轮廓变直边 |
| `halftone` 网点 | 波普、旧印刷 | 小 tile `createPattern` 比逐点画快 10 倍；45° 网格 |
| 低分辨率逐像素（14_8bit） | 像素、复古游戏 | 240×135 画完最近邻放大；限 14 色板；每部件描 1px 黑边 |
| 逐像素着色（15_raytrace） | 早期 CGI、塑料、金属 | 统一塑料着色（底色＋径向暗边＋环境反光＋硬高光）；地面倒影镜像 |
| 金箔（05_gothic） | 泥金、圣像、装饰 | 逐像素打磨纹＋压花暗线错 1px 亮线；高光只落在「金色度」遮罩上 |
| 晕涂（06_renaissance） | 古典油画 | 整层轻模糊＋半透明清晰层；龟裂纹＋画布纹＋暗角＋黄釉 |
| 可变线宽路径（10_nouveau） | 新艺术、书法线、版画 | 沿点列两侧按宽度偏移成多边形；剪影染深色错位垫底＝外粗内细 |
| 颗粒点彩（16_2026） | 当代扁平插画 | 形状内撒点，密度是位置函数；静态全进缓存 |
| 毛笔飞白＋墨晕（17_ink） | 水墨、书法、东方写意 | 笔锋起收、沿弧长等距采样做飞白；`filter='blur()'` 洇开（Chromium 下确定）；纸是底、墨只往上加 |
| 长弯流线笔＋按行 warp（19_munch） | 表现主义、流动感 | 沿流场走 20–30 步的长笔；整幅按行正弦位移（margin ≥ 最大位移防露缝） |
| 水彩洗染（25_ghibli） | 吉卜力背景、水彩 | 透明叠色＋水痕边；水痕描边 α 随扩张淡出 |
| 灰度照片网点（22_constructivism） | 构成主义、旧报纸、照片拼贴 | 按亮度定点径、45° 网格、批成一条 path 一次 fill |
| 双版本光影裁切＋剪切长影子（24_hopper、23_dali） | 霍珀、超现实、强光场景 | 亮版暗版各画一遍，按光块 clip；影子用剪切仿射 |
| VHS 通道分离后期（26_vaporwave） | 蒸汽波、复古视频 | RGB 错位、扫描线、跟踪噪声带，作为后期叠层 |
| 光照图整幅相乘（32_rembrandt） | 明暗法、夜景、烛光 | 先画亮版，再乘一张光照图（窗光＋烛光径向） |
| 赛璐珞硬阴影带（35_shinkai） | 日本动画、新海诚 | 部件减去平移后的自己 = 硬阴影带；受光亮边 |
| 步进帧率 `stepTime(t,fps)`（33_rubberhose、34_shadowpuppet） | 老动画、皮影、定格 | 12fps/10fps 一顿一顿是风格的一半，不是卡顿 |

## 四、角色：同一副骨架，十几种画法

- 骨架坐标别拍脑袋写：拿一张 AI 设定稿（或任何参考图）叠 20px 网格，逐部位读关键点，Catmull-Rom 平滑成 Path2D（`RIG.smooth`）。第一版手写坐标的少女像男孩，量点之后一轮就读得出 17 岁金发少女。
- 坐姿把腿藏进长裙最自然；端杯用两骨 IK（上臂 165 / 前臂 122），肘向固定朝下。
- 锚点 `G.A`（头顶、额、颈、胸、腰、膝、手…）给各风格加服饰：埃及宽领、哥特光环、浮世绘岛田髻、包豪斯关节盘、波普大波浪。
- 各风格可以对骨架做程式化变形（埃及侧脸正面眼、黑绘剪影、立体主义半边蓝脸、像素化），但站位、动作节奏要和骨架一致——这是「同一对角色在穿越」的来源。
- 结尾表演这种大幅度动作（跳、趴、伸爪、惊呼）不必硬塞进通用骨架：16_2026 自建姿势库（每个姿势一组局部关键点，逐数值插值），挤压拉伸以脚底为轴，压到最扁那一帧翻面。

## 五、让画「活」：动作清单与量法

- 每段至少：主角一个连续动作（choreo.cup 端杯）＋ 2–4 个母题小循环。短段（<0.5s）节奏要快到 15–30fps 步进。
- 自检运动量：渲两帧（**避开转场后 0.35s 的镜头冲击**，否则全屏都算在动）做帧差。第一次做下来的数（缩放结束后 0.45↔0.9s）：洞穴 2.8%、埃及 3.4%、罗马 6.4%、希腊 9.9%；原片同段热图 6.9%、6.2%、17.3%、11.6%。偏静就加母题动作。
- 动的东西要在视线焦点上（速通示范里是人、猫、窗；新题材按你的构图定焦点）。

## 六、踩过的坑

- **合成模式**：逐个纹样 `source-in` 会互相清空（克里姆特金袍整件消失）——先把纹样画满一张 scratch，再按剪影 source-in 一次；在段画布上 `destination-out` 会挖出透明洞，进视频是黑的——在离屏里挖好再贴；往角色上叠纸纹/颗粒不能用 `source-atop`（纸色盖上去人物发白）——纹理层 `destination-in` 剪影后 `multiply` 叠回。
- 自画字形：同一条 path 里两条反向绕行的笔画按 nonzero 规则会抵消出洞，每个部件单独 fill。
- 「融化」类转场：让新画面带圆头液滴从上往下流（剖面 `(1-u²)^0.3`），旧画往下拖出来的是尖刺，不像液滴。
- 转场时长按「看得见的部分」定：inOut 缓动两头几乎看不出变化，复杂的签名转场 0.34s 只读得到 0.2s，会被读成普通擦除，给到 0.48–0.5s。
- 皮影/剪纸这类半透明叠片，重叠处相乘会发黑，叠片顺序和透明度要按材料调。

- `putImageData` 直接写到目标 canvas 会绕过引擎的镜头冲击缩放和转场裁剪——先写进离屏再 `drawImage`。
- 读像素的离屏 context 用 `{willReadFrequently:true}`；每帧用 `g.reset()`，不然上一帧的 lineJoin/状态会残留，第一帧和之后不一致。
- `drawGirl(mode:'line')` 叠在最上层会把被遮住的部件轮廓画穿（远侧袖子穿过躯干、帽檐后半圈穿过头发）。用 `RIG.visibleLines(key, (g, lineColor) => 完整画一遍, 真线色, box)`：同一画法画两遍、线色换成白色当哨兵，两遍不同的像素就是没被遮住的线（含五官线）。按「填色→风格肌理→visibleLines 补线」走。
- **镜头冲击要作用在新旧两层**：只冲新层时，转场刚开始新层还没露出来，拍点那一帧画面不动，听感上「声音先到画面后到」（v1 审片量到拖拍 0.1–0.17s）。
- **整屏笔触按 8fps 换种子 = 闪，不是活**：审片量到整屏跳变帧差 18–20，比转场还大。笔触位置固定，让方向场随时间连续变化（火苗般摇曳），沸腾只留给线稿。
- 动态区不要单独换参数（石块尺寸、笔触密度）——静止时就是一块补丁。
- 马赛克/像素这类粗颗粒风格里，字要用等宽粗笔画（每笔 ≥2 个颗粒宽），细字体会断。
- 小东西做得比你觉得的大：浮世绘浪爪 22–50px 读不出来，44–74px 才是「神奈川冲浪里」。
- 确定性：所有随机用种子；同一个 t 渲两次必须逐像素一致，否则渲染时会闪。

## 七、分工（多 agent 并行画）

先写好 `时代作者规范.md`（接口、可用库、标杆、硬要求、参考文件、自检命令、交付 notes），再按 4 个时代一组派 agent。规范里写清「不改 lib/ 和别人的文件」。每组 30–35 分钟交回，notes 直接沉淀成 `风格配方/`。第一次 16 段全部一次通过，主要靠规范＋标杆实现。


---

## FILE: references/05-节奏与配乐.md

# 05 · 节奏与配乐

拆解方法与可复用规律：`风格配方/_音轨_艺术史速通.md`（第 5 节「可复用规律」可以直接照抄）；合成脚本模板（原创示例乐谱）：`scripts/audio/synth_艺术史速通.py`。

## 要点

1. **先定 BPM 网格，画面和音乐都落在网格上。** 128 BPM、八分音符 0.234s 适合速通/蒙太奇。`eras.js` 的 `eighths` 就是每段占几个八分。
2. **加速靠每段变短，不靠提速。** 6 → 4×5 → 3×4 → 2×3 → 1×3 → 结尾放长。
3. **一个三音动机，每段换该风格的代表乐器、随和弦移调。** 和声一个四和弦循环就够。
4. **段间硬起音，不交叉淡化，不加嗖声。**
5. **结尾音效：停—悬—砸—反应—收**（叮 → 滑哨坠落 → 碎裂 → 猫叫 → 低音拨弦），时间点对齐画面事件帧。
6. **响度**：对齐参考片的积分 LUFS 与真峰；逐段比相对差值。
7. 全模态模型听音只当候选：乐器可信，BPM、动机音数、音效时间都要用起音检测回校。

## 和画面的对位

- 转场起点 = 网格点；镜头冲击（场景层 1.03 → 1.0，20 帧）落在同一点，听感上的「咔」和视觉上的顿挫是同一下。
- 结尾表演的动作帧（拍杯 3、杯子落地）对齐音频 onset，误差 3 帧以内。
- 没有参考片时：先写段落表（每段多少八分），再同时生成画面时间轴和配乐；之后改节奏只改 `eighths` 一处。


---

## FILE: references/06-口播驱动的艺术短片.md

# 06 · 口播驱动的艺术短片（方法草案，待第一支实片验证）

目标：根据口播表达，使用选定的时代或艺术家画风，制作镜头与画面连贯的动画。最新整片方法见`12-口播整片与经验回流.md`。

> ⚠️ 本页是从艺术史速通的引擎推出来的方案，**还没在真实口播上跑过**。第一支做完把这行删掉，把实测写回来。

## 和速通片的区别

| | 速通片 | 口播短片 |
|---|---|---|
| 时间轴 | BPM 网格 | 口播词级时间戳（来自你的转录工具，如 Whisper 一类的词级时间戳） |
| 风格 | 每段换风格 | **一个风格贯穿**（一位艺术家/一个时代） |
| 镜头 | 固定机位 | 要有镜头语言：推拉、摇移、切景别、跟随 |
| 叙事 | 骨架不变、风格变 | 风格不变、内容随口播变 |

## 流程

1. **口播 → 镜头表**：按句切，每句定「这句话画面上是什么」（具象物/隐喻/人物动作/文字），标镜头类型（全景/近景/特写/推/摇）和时长（来自词级时间戳）。先给花叔看 5–10 行镜头表再动手。
2. **定风格＝定渲染器＋色板＋线条**：从 `风格配方/` 选最接近的一张卡做起点；没有的风格按 04 号第三节新写一个渲染器。先出一帧（三方向硬门：同一句口播的同一帧，三种风格诠释给花叔挑）。
3. **世界而不是画面**：口播片要切镜头，所以把场景建成一个比画面大的「世界画布」（如 5760×3240），各元素有世界坐标；镜头 = 视口（中心、缩放、旋转）。渲染器作用在视口画出来的那一帧上，笔触大小按屏幕像素定，推镜头时笔触不会变粗——这是「画在动」而不是「图片在放大」的关键。
4. **镜头间的流动**：
   - 同场景内：视口插值（推拉摇），配缓入缓出。
   - 换场景：用该风格自己的语言做转场（梵高就是笔触漩涡卷走、浮世绘就是浪、水墨就是晕开）——02 号第 3 层机制。
   - 匹配剪辑：上一镜的形状对下一镜的形状（杯口 → 月亮）。
5. **字与口播**：关键词可以用该风格的字体/笔法写进画里（马赛克字、书法、霓虹），不做通用字幕条；字幕交给剪辑工程另轨。
6. **音乐**：05 号的网格法照用，只是网格让位于口播节奏（句间留白处放转场与音乐重音）。
7. **验收**：和口播并排看，每句话画面是否在讲同一件事；每镜是否在动；风格是否一眼可辨。

## 与视频管线的分工

口播的转录、时间轴、混音、交付走你的视频管线；本 skill 只负责「艺术动画画面」这一轨，产出一条无声 MP4 或 ProRes，给剪辑工程当画面轨。


---

## FILE: references/07-正面经验.md

# 07 · 正面经验：哪些做法被证明有效

这里记录实践中可复用的做法、证据及适用条件。

这一页只记**做对了的事**：做法、证据（量到什么／谁在什么情况下复用成功了）、为什么有效、什么时候用。坑在各 reference 的「踩过的坑」里。每条带来源，后来者复用成功就在证据里加一笔，复用失败就写清边界。

---

## 一、导演与机制

**1. 转场 = 下一个风格的签名语言。**
- 证据：艺术史速通 15 个转场全部这样设计；迁移测试 A、B 两个独立 agent 都把它评为「整份 skill 里最值钱、可迁移性最强的一句」，9 个新转场（金箔螺旋铺开、呐喊色带下压、飞天飘带剥落旧画、波点长出、融化液滴、硬边阳光、湿纸晕开、VHS 撕裂……）几乎是从这句话直接推出来的，没走弯路。
- 为什么：转场同时完成两件事——告别旧风格、预告新风格。观众在 0.3 秒里就知道「下一个是谁」。
- 怎么用：列新风格最有辨识度的形式元素（材料、笔法、母题、媒介故障），选一个能「从无到满」的，做成从画内某个物体（猫、杯、头）长出来的过程。

**2. 速通/穿越类片子：一副骨架、一套编舞、N 种画法 = 「同一对角色在穿越」免费得到。**
- 证据：RIG.girl/RIG.cat 返回 Path2D＋锚点，36 种风格全部复用；A、B 都说「换风格时人和猫都站在原位，站位和动作自动一致，这个效果是免费得到的」。
- 怎么用：只用于「同一场景换风格」的速通、穿越类片子：先定角色骨架和动作曲线，再写风格，风格只改「怎么画」，不改「在哪、怎么动」。其余题材按题材构图，风格本身也可以决定构图，不要沿用这副骨架的站位。

**3. 主角的动作要跨段连续，按全片时间走。**
- 证据：迁移测试 A 第一版每段按局部时间重喝一次，审片原话「观众看到的是她举杯五次，而不是同一个瞬间换了五种画风」；改成全片时间（`PAINT.cupCycle(t)`）后转场两侧姿势一致，「两个头」的穿帮也消失。
- 怎么用：速通/穿越类片子，角色动作一律用全片时间 t；只有「某段专属的表演」用局部 lt。

**4. 节拍网格＋拍点冲击作用在新旧两层。**
- 证据：v1 只冲新层，审片量到 15 个转场里前 6 个拖拍 0.1–0.17s；改成两层同时冲后，15 个转场首个画面变化全部落在拍点上（±2 帧），拍点帧差 7–33。
- 怎么用：任何卡点剪辑，拍点那一帧必须有整屏可见的变化。

**5. 开场让第一幅画「自己画出来」。**
- 证据：迁移测试 A 的水墨段前 0.45 秒笔触按 reveal 写出、墨晕洇开，审片认可，第 0 帧不再是白纸。
- 怎么用：片子第一段没有转场可借时，用该风格的「作画过程」开场（笔触写出、版画套色一版版落、像素一行行点亮）。

## 二、画面美感

**6. 区域色板比颜色抖动重要。**
- 证据：梵高第一版只做颜色抖动，是「同一个蓝的噪点」；每个区域给 7–8 色的色组（`P.swatch`）后才出梵高。A 的蒙克（天空/峡湾/山/墙/地各一组）直接照搬成功。
- 怎么用：任何笔触/色点类风格，先按区域定色组，每一笔从组里抽色，再混 30–45% 底稿色保留明暗。

**7. 大面积交给渲染器，小物件与角色单独一层，最后补线。**
- 证据：向日葵、桌腿被大笔触打碎成一团，拆层后清楚；B 的霍珀「双版本光影裁切」是这条的推广。
- 边界：水墨、版画、图案类管线顺序不同（纸是底、墨只往上加；图案本身就是渲染器），见 04 号。

**8. 角色也要过同一个渲染器，否则像贴上去的剪贴画。**
- 证据：36 种风格里，角色也走了渲染器的（梵高细笔触、马赛克石块、8-bit 像素、立体切面、黑绘剪影、皮影镂空）最融；只用矢量骨架平涂的（水墨人物 6/10、吉卜力人物「像扁平矢量」、达利「偏矢量插画」）是各段最弱处。
- 怎么用：角色平涂之后，至少做一样「该风格的材料处理」——笔触、颗粒、纸纹 multiply、墨晕边、网点、色版错位。

**9. 风格里的字用路径画，比用字体更有风格。**
- 证据：B 的西里尔方块字（5×7 模块）、霓虹灯管假名；罗马的马赛克字（等宽粗笔画，每笔 ≥2 颗石头宽）。字体子集缺字会静默回退到系统字体，换台机器就变样。
- 怎么用：标题、招牌、题签优先用路径画成该风格的材料；必须用字体时先验证字形在。

**10. 材料的物理过程就是渲染器。**
- 证据：浮世绘「填色相对墨线错位 (3,2)px＋暈し横刷痕」＝套色木版；马赛克「布局一次算、颜色每帧流过石块」＝真马赛克的动画方式；金箔「横向拉丝噪声 y 频率是 x 的 20 倍」一次就出金属感，被 A 的克里姆特直接复用。
- 怎么用：写新渲染器前先问「这种画在现实里是怎么做出来的」，把那个过程写成代码。

**11. 小东西要做得比直觉大。**
- 证据：浮世绘浪爪 22–50px 读不出，44–74px 才是神奈川冲浪里；A 把齐白石虾放大 1.45 倍、飞天 1.35 倍才读得出。

## 三、运动

**12. 艺术风格画面：每幕 = 主动作 ＋ 2–4 个取自该风格母题的小循环。**
- 证据：单纯切图无法表现画内运动；按这条做的 16 段，qa 运动面积 1.6–14%，全部无跳变。
- 边界：这条管艺术风格画面（画要一直活）。解说类镜头按第 29 条，动在事件上。
- 怎么用：母题动作清单从拆解的运动热图来；没有参考片就自己列该风格最有辨识度的 3 个形式元素，每个配一个能动的方式。

**13. 让方向场随时间连续变化，而不是按 8fps 换种子重洗。**
- 证据：整屏 8fps 重洗的帧差 18–20（比转场还大），审片读成「画在闪」；改成笔触位置固定、方向场连续摇曳后，跳变 0、运动面积 9%。沸腾只留给线稿。

**14. 滚动纹样的取模周期等于图案真实周期。**
- 证据：A 的波点裙按间距取模，回绕那一帧整片跳（帧差 2.7 倍），按六角网格两行周期取模后消失。

## 四、稳定与效率

**15. 规范＋标杆实现＋分组并行 agent，一次通过。**
- 证据：16 个时代 4 组并行，每组 30–35 分钟，全部一次交付可用；之后 4 组迁移测试（20 种新风格）同样一次交付。规范写清接口、可用库、硬要求、自检、交付 notes；标杆实现让「五层结构」可以照抄。

**16. 交付前必派独立审片 agent，只看成片。**
- 证据：复刻 v1 审片抓到拖拍、整屏闪、偏静、跳戏猫 4 类问题；迁移 A 审片抓到「举杯五次」「两个头」「透明手臂」；B 审片抓到「ЧАЙ 读成 ЧАИ」「粉衣像没穿衣服」——制作者自己看了 3 轮都没发现。

**17. 用数字验收：qa.py。**
- 证据：运动面积、静止帧对、跳变、真实耗时（强制 GPU flush）、确定性，一次 40 秒验完 16 段。只看首尾差会漏卡顿（A：克里姆特 33% 变化但 14/48 帧对静止）；只量 JS 时间会报出假的 1ms（B）。

**18. 一切随机用种子，同一时刻渲两次逐像素一致。**
- 证据：36 种风格全部通过冷/热渲比对；渲染不闪、可以分段重渲再拼。

**19. 静态部分全缓存，每帧只画会动的。**
- 证据：包豪斯 2.5ms、波普 5ms、8-bit 3ms；B 5 段里 4 段底版整张缓存。最重的梵高（全幅三遍笔触）117ms，整片 60fps 仍在 2 分钟内渲完。

## 五、拆解与参考

**20. 参考帧当生图参考图锁构图；AI 设定稿叠网格读关键点。**
- 证据：gpt-image 用原片帧当参考，与原片 50% 叠加几乎逐像素重合；少女骨架第一版手写坐标像男孩，叠 20px 网格读点后一轮就读得出 17 岁金发少女。

**21. 运动热图在开工前就告诉你「画是活的」。**
- 证据：没看热图之前我以为每段是一张画；热图显示每段 2.5–34% 面积在动，直接决定了整条路线。

**22. 网格拟合用「80% 内点下的最大步长」。**
- 证据：最小残差法会挑一个很小的步长硬凑所有点；改后从 16 个检测点里拟出 14.1 帧（128 BPM 八分），3 个误检点被标成离群。

## 六、规模化（2026-10-04 晚，36 种风格整合）

**23. 先让独立 agent 各自造轮子，再统一收库。**
- 证据：4 组迁移测试各自写了笔刷/渲染器/后期，整合时归并成 brush.js（7 个）、render.js（14 个）、post.js（6 个）；20 段移植到统一库后，16 段在角色框外与原工程逐像素一致——库的 API 足够承载真实用法。
- 为什么：先统一库会设计出没人用的抽象；让真实风格先长出来，重复出现两次以上的才进库（「三行重复好过过早抽象」的反面也成立：重复三次就该收）。

**24. 迁移测试本身就是最好的需求文档。**
- 证据：「只读 skill、做 skill 没有的风格、写反馈」的任务书让 4 个 agent 一共交回 60 多条具体问题（静默降级、片长写死、计时不 flush、骨架 bug、dabs 标错），每条都带复现场景；这些在作者自己用时一条都没暴露。
- 怎么用：skill 每加一块大能力，派 2 个只读 skill 的 agent 做没见过的题目，要求交回「帮上了什么 / 哪里卡住」。

**25. 验收工具也要被验收。**
- 证据：qa.py 曾经全绿，但整合时发现它根本不执行转场代码，一个转场引用了不存在的函数、整帧崩溃也没报；加「转场冒烟」后才抓到。字形检查用 measureText 对比在 Mac 上漏报，改读字体文件字符表。
- 怎么用：每个检查项故意制造一次失败（删一个场景、写错一个转场、用一个缺字），确认它真的会红。

## 七、视频动画语法（2026-10-04 晚，YouTube 5 种＋科技财经 3 种）

**26. 先实测样片再定语法。**
- 证据：G1 第一版 Vox 用了撕纸转场，回头逐帧数 5 支 Vox 样片一次都没出现；白板第一版推进思考泡泡，RSA 样片里也没有。G2 实测 TheOdd1sOut 一支：平均镜头 2.4 秒、七成相邻帧完全不动——和「动画就该一直动」的直觉相反。
- 怎么用：做一种语法前，拿 2–5 支代表作跑 `breakdown.py` 量镜头时长、静止比例、转场种类，再写卡片。印象里的「风格特征」常常是别人的。

**27. 相机只由全片时间决定，转场函数只负责合成两镜。**
- 证据：Kurzgesagt 缩放 60 倍的尺度穿行全程矢量重画、不糊；Vox 桌面与白板的「转场」就是相机运动本身，qa 跳变 0。G3：推镜转场让旧镜头自己继续推相机，而不是把截图放大——要穿过一个圆形物体时放大倍数 ≥ 1100/半径，否则最后一帧会跳。
- 怎么用：世界画布＋视口；不要对渲染好的位图做缩放转场。

**28. 「揭开」那一帧才是重音。**
- 证据：G2 动态文字把段起点设为「小节线 − 揭开点 × 转场时长」，所有视觉事件都和底鼓同帧。和第 4 条（拍点冲击两层）是同一个原理的两种情况。

**29. 静止不等于卡；但「每镜都动一下」和「每镜都慢推」是同一个病。**
- 证据：storytime 七成帧不动是风格（笑点在「切到反应特写并闭嘴」那一下）；kinetic 字落定后不再动、动感交给镜头和背景。一支诺奖文学科普片（2026-10-08）同一份口播、同一批素材、同一张 31 镜分镜表：r2 每镜匀速推近 7.5%，还有固定米底、标题栏、相框，作者说「完全是放ppt的感觉，太烂了」；r3 换成真人录像满幅、深色真实环境、去掉页框，镜头改成停住 → 0.28 秒推近 18–32% → 停住、0.30 秒同倍率横移、0.17 秒砸入，被认可。完全静止的帧从 16% 升到 72%，快速运动的帧从 0.7% 升到 10%。四样一起换，分不清哪一样起了作用。之后把「每个口播节点都快推」写成了全局规则，2026-10-12 一支诺奖经济学短片 102 秒推近约 48 次、全部往里推，作者说「次数太多，而且节奏太快了，一点都不smooth」；作者同一天回看文学片：「文学片很一般」。
- 怎么用：qa 的「静止帧对 >40% 读作卡」对解说、故事、文字类不适用，停住是对的。像 PPT 的根子是「每镜同一个动作」，不管这个动作是慢推还是快推。镜头按「观众这一刻该看哪」来动：过渡用缓推、横移、拉远（0.6–1.5 秒），快推和砸入留给重音；推进去之后要有来有回。动作表和什么时候管次数见 `镜头语言.md`。

**30. 审片要查逻辑和数字口径，不只查画面。**
- 证据：G3 审片抓到「输出神经元连的是隐藏层不是像素」「『涨了 9 倍』应为『涨到原来的 9 倍』」「月线终点 ¥268 和日 K 终点 ¥286.40 对不上」——三条都是画面完美、内容错。财经图表的硬规矩：坐标轴不截断误导（截断要明写「纵轴未从 0 开始」）、单位、来源、示意数据角标。

**31. 一屏一个焦点；先结构、后数据、再只标一件事。**
- 证据：kinetic「主词砸进来，其余从遮罩升起」；finance「先出坐标轴、再出数据、最后只标一件事」；3b1b「一个颜色代表一个概念，形变让上一个概念直接变成下一个，几乎不切镜头」——三种语法独立得出同一结论。

## 八、角色

**32. 人交给生图模型，代码只做合成——分工按「谁擅长」划，不按「路线纯不纯」。**
- 证据：同一帧三方向对比，代码画的 Q 版被判「烂爆了」，G2 帧库和按画风重画的 AI 帧都「效果很好」；36 种风格里最普遍的短板也是角色。代码擅长的是规则性（笔触场、几何、运镜、时间、物理、确定性），模型擅长的是人脸与人形的「对」。
- 怎么用：见 10 号。先问每一层「谁画得最好」，再决定用什么画。

## 九、接进口播管线（2026-10-04 夜，端到端实测）

**33. 片段按成片帧数渲，窗口从成片时间轴取——跨剪口、跨倍速都不用管。**
- 证据：要换的两条 beat 之间夹着一段被粗剪剪掉的 3.65 秒停顿，粗剪还整体加了速；把它们当一段连续的成片时间（119 帧）渲出来换进去，编译后该镜 `rate` = 1.0，渲出 119 帧 = 镜头 119 帧，只重渲 1 章（30–57 秒），其余 7 章不动。章节逐帧对片段，画面在动的帧 28/29、127/137 投出偏移 0（其余是编码噪声，正负对称）。
- 为什么：管线的导演层用原片秒、成片用成片秒，动画只活在成片里。从成片时间轴取窗口，就绕开了倍速、剪口、「beat 终点＝下一条起点」三处换算。
- 怎么用：口播管线里写一个小脚本包住「draft（从成片时间轴取窗口、出 spec 草稿）→ render → verify（逐帧核同步）」三步，见 09 号「片段契约」。

**34. cue 写「哪个词」，不写「第几秒」，渲染前再换成帧。**
- 证据：5 个 cue（柱子长出、标注弹出、剪报露出、两次荧光笔）露出帧与词起点的误差 −0.48 ～ +0.09 帧，全部来自按帧取整；口播改了、窗口帧数变了，render 直接拒收而不是悄悄错位。
- 为什么：秒数是从词表抄的二手数，抄一次错一次；词是导演真正的意图（某个数字念到时标注弹出），换算交给脚本。
- 怎么用：`{"word": "7.8", "kind": "highlight"}`；同词多次加 `nth`，要提前写 `offset`。

**35. 竖屏贴真实截图：按口播念到的半句拆成两次荧光笔，每次对一个关键词。**
- 证据：整段框（宽 0.93）时红圈放不下，镜头推不进去，正文字高约 20px，手机上读不出；按口播拆成两个半句的框、各对一个关键词，推近 2.4 倍，字高约 50px；第二个框在画外时镜头先移过去再揭开。
- 为什么：竖屏的瓶颈是画宽，一个焦点只能是半句话；Vox 本来就是「看这一句」的语法，跟着口播一句句圈正好。
- 怎么用：截图用原样帧裁切（存一份 `_来源帧`），rect 先 `--stills` 渲一张核，目测常偏 20–30%。

**36. 带字的语法让开字幕带，而不是让字幕让开动画。**
- 证据：t3 竖屏原排版的标注正落在 y≈1460，和烧录字幕（1400–1520）重叠；加 `safe` 后图表排在 300–1430，和片里其它 contain 素材同一块安全区，抽帧零遮挡。第一轮独立审片说「满屏纯白夹在深色截图之间，亮度跳得最明显」，再加 `safe.fill`＝片子底色，上下两条变成和相邻截图一样的深色底，图表成了同位置的一张卡。
- 为什么：字幕是导出时统一烧的，按段挪字幕要动导出链；动画是参数化的，挪自己最便宜。
- 怎么用：spec 写 `safe`（管线的 draft 会从 ASS 和 contain_box 算好）。

## 九、从示范片到可复用片段

**33. 示范片做得好 ≠ 参数化之后还好；参数化要单独审。**
- 证据：8 种语法的示范片都过了独立审片，抽成 spec 驱动的片段后再审，只有 3 种能直接用：真实数据一换就暴露刻度取整错、类目标签被抽掉、大数字压线头；字幕让位参数 6/8 被忽略；文字卡没打完相机就走；白板末帧笔盖住「不」字把意思读反。示范片的输入是作者挑过的，片段的输入是管线给的。
- 怎么用：参数化片段的审片要换输入——负数、小数、长标题、竖屏、无截图、透明背景、文字超长——每种至少喂一份「不友好」的 spec；验收用的样例素材本身也要干净（不能拿目录页截图当示例）。

## 十、接进口播视频

**34. 动画段按「成片时长＋词级时间」渲，关键帧落在关键词上。**
- 证据：一支竖屏口播片的副本里，一章中两段换成动画（t3 财经图表讲一组数字对比、y2 Vox 推官方原文截图），帧数与镜头严丝合缝，7 个关键词误差 −0.48～+0.09 帧。
- 为什么：动画只在录屏讲不清的地方出现（一个数字对比、一句官方原话），前后仍是真人和录屏；画面事件跟着他说到那个词才揭开，像是他在指着讲。
- 怎么用：给 beat → 取成片时长与词级时间 → 生成 spec → 渲染 → 冻结回填（接口见 09 号「片段契约」）。数字只来自出处表，来源写在图上。

**35. 不要替他加没要的叙事梗。**
- 经验：角色身上持续累加装饰会抢走场景的注意力，叙事梗应先在样片中确认。
- 怎么用：审片指出的「缺什么」是给他判断的信息，不是我直接加东西的授权；要加结构性的梗，先在样片或方向说明里给他看、等他点头。

## 2026-10-05 00:34:23 +0800 · 同一口播按解释任务分配语法

做法：真实原帖/样稿用Vox资料桌面追线和高亮，规则/控制变量/声画关系用3b1b连续对象变换；固定声音、字幕与时间轴后再替换画面。证据：一支口播片的 467.8 秒旁白和 270 条字幕在整套画风重构后复用，最终两版MP4的AAC原始包哈希与锁定混音一致；尚无发布后留存数据。为什么：画面承担对应段落的解释动作，材质服务可读性；语法允许读图或推导后的静止，不用背景装饰微动凑运动量。适用：真实材料与机制解释交替的口播片。

## 十一、长卷穿越片（花叔穿越名画，2026-10-05）

**36. 一个骨架文件＋按段并行，24 个世界 4 组 agent 一次拼上。**
- 证据（骨架和其中 3 段收进了 `scripts/engine/demos/long_scroll/`，做法见 11 号）：`lib/world.js` 只定义段接口（宽、地面线、走路帧、互动 at/dur/frame、back/front/seam）、主角行进、按边界裁开的主角、角标；四组各写 6 段，按年代排序后一次拼成 123.7 秒、qa 确定性 ✓、跳变 0；审片核对 23 条边界的地面高度与主角连续性全部通过。关键是全片统一常量（地面线 760、身高 300、步速）写死在骨架里。
- 怎么用：长片先写骨架和接口，再派组；接口里**所有事件相对「互动开始」定时**（`WORLD.actT`、`item.atAct`），不写「进段后第几秒」——全片步速后来从 330 提到 560，没有一段需要改时间。

**37. 每段速度微调让音乐边界落在小节第一拍。**
- 证据：24 条边界时刻固定，单一 BPM 最好也差 112ms；每段放整数拍、速度在 86–104 BPM 之间逐段微调后，24 条边界全落小节第一拍，最大误差 11.7ms、平均 3ms。
- 怎么用：画面先定、音乐后配时，不强求统一 BPM；人耳听不出 ±8% 的逐段速度差，但听得出换乐器没踩在重拍上。

**38. 镜头只进不退。**
- 证据：v1 互动时镜头往前让出空间、结尾收回，17/24 段出现 68–256px 的「倒带」，qa 测不到、审片一眼看出。改成「目标位置取历史最大值＋高斯平滑」后全片 0 次后退，停与起都不顿。
- 怎么用：跟拍主角的横向长卷，相机位置函数做单调化；qa 加一条「相机后退次数」更好。


---

## FILE: references/08-风格作者规范.md

# 08 · 风格作者规范（通用版，给写 scene 的人和派出去的 agent）

> 替代早期绑死在复刻项目上的 `时代作者规范.md`。派 agent 画风格时，把本页路径给它，再加上「本项目」那一节的具体信息。

## 接口

一个风格段 = `scenes/<id>.js`：

```js
SCENES['<id>'] = { draw(c, lt, t) { /* 画满 1920×1080 */ }, init(IMG) { /* 可选：一次性预计算 */ } };
```

- `c` 目标 2D context；`lt` 本段局部时间（秒，从该段转场开始算）；`t` 全片时间。
- 段落表 `eras.js`：`{ id, eighths 或 dur, transition: { type, dur }, counter: {...} }`。片长由段落表自动算。
- 转场 `transitions.js`：`TRANSITIONS.<name> = (c, A旧, B新, p, o) => {}`。
- 场景缺文件、语法错、没注册 → 引擎拒绝启动，render/qa 直接报错。不要靠「看起来渲出来了」判断成功。

## 先读（按顺序）

1. `references/02-机制.md`（五层机制，速通/穿越类片子才用）、`04-纯代码绘制.md`（管线、渲染器速查、坑）、`07-正面经验.md`。
2. `references/风格配方/INDEX.md`：找最接近的风格当起点，读那张卡。
3. 标杆实现 `scripts/engine/scenes/09_postimp.js`；最接近风格的 scene 源码。
4. `lib/`：`paint.js`（噪声/纹理/渲染器/色板/编舞）、`rig.js`（角色骨架、visibleLines）、`kit.js` 等工具库。**先找库里有没有，再自己写。**

## 两种起点

**有参考片**：先跑 `scripts/analyze/breakdown.py` 拿到参考帧（`ref/segNN.png`）、运动热图、转场接触表，按 01 号拆。参考帧决定构图、母题、配色，热图决定「画里什么在动」。

**没有参考片**（更常见）：
先读[跨场景风格提炼](15-跨场景风格提炼.md)。新卡为研究状态时，作品归纳、制作假设与实做证据分开；按新题材重建场景，人物/道具/布局不从名作继承。
1. 写下该风格最有辨识度的 3–5 个形式元素（材料、笔法、配色、母题、媒介痕迹）。查一手资料（原作图像、美术史描述），首次建卡并看多幅不同作品，记录稳定特征和例外，不凭单幅名作概括全部作品。
2. 给每个元素配一个「能动的方式」——它在那幅画的世界里本来会怎么动（水会颤、纸会飘、金会闪、版会错位、胶片会抖）。
3. 想清楚这种画在现实里是怎么做出来的（刷、刻、印、贴、镶、喷、渲），把那个物理过程写成渲染器。
4. 先出一帧：静帧拼图对照原作看，一眼认得出再让它动。

## 硬要求

1. **构图**：速通/穿越类片子按本项目给定的构图坐标摆（各段一致，转场和「同一角色在穿越」都依赖它）。其余题材按题材构图：风格决定怎么构图、怎么用光，不沿用示范房间的坐标。
2. **角色**：速通/穿越类片子用 `RIG` 骨架与共享编舞，换画法不换站位动作；其余题材按题材设计角色和站位（人用 AI 生帧，见 10 号）。**角色也要过该风格的材料处理**（笔触、颗粒、纸纹 multiply、墨晕边、网点、色版错位……），否则像贴上去的剪贴画——这是 36 种风格里最普遍的短板。需要线稿时用 `drawGirl/drawCat` 的 `mode:'line'`（内部已走 visibleLines，不会画穿）。
3. **画要活**：主动作＋2–4 个母题小循环，在停留窗口里看得出。速通/穿越片里角色动作用全片时间（`PAINT.cupCycle(t)` 这类），换段不重置。
4. **流畅**：不要整屏按低帧率换种子重洗（会读成闪）；沸腾只给线稿或母题区域。有意的「步进帧率」（橡皮管 12fps、皮影 10fps）用 `stepTime`，那是风格不是卡顿。滚动纹样的取模周期等于图案真实周期。
5. **确定性**：所有随机用种子；同一个 t 两次渲染逐像素一致。
6. **性能**：静态部分 `PAINT.cached`；读像素的离屏用 `willReadFrequently`、每帧 `g.reset()`；目标每帧 ≤150ms（qa 量的是带 GPU flush 的真实时间）。
7. **字**：风格里的字优先用路径画成该风格的材料；用字体时先 `U.assertGlyphs` 验证字形存在（缺字会静默回退系统字体）。
8. **做旧不上身**：剥落、污渍、划痕只在背景；角色区域设保护区（敦煌剥落斑落在背上读成「衣服破洞」）。

## 自检与交付

```sh
uv run --with playwright python <工程>/render.py --solo <id> --stills 0.4,0.6,0.8,1.0 --out <渲染>/<id>   # 静帧
uv run <skill>/scripts/qa.py --project <工程> --ids <id>                                                # 数字
```

每段至少 3 轮：静帧对照原作/参考拼图看 → qa 看运动/静止帧对/跳变/耗时/确定性 → 改。四问：①一眼认得出是哪个风格？②角色对、和背景融吗？③停留窗口里看得出画在动、而且不闪不卡？④有没有穿帮（遮挡、断线、错位、空白、叠字）？

交付：`scenes/<id>.js`＋配方卡（照 `风格配方/` 格式：管线、关键参数与色值、母题动画怎么做、签名转场、性能、坑、仍可改进），实测才写参数、性能和质量结论；未做的部分留为研究状态。只验证一个场景，不能宣称已跨场景验证。**多段的片子交付前派一个没参与制作的 agent 只看成片审片。**

## 三方向硬门在无人值守时

有花叔在场：新风格方向、角色诠释先在同一帧出三个给他挑。
没人可问（自动测试、夜间批量）：执行任务书写明的方向，同时在交付说明里列出「本可以给的另外两个方向」各一句，等他回来再挑。


---

## FILE: references/09-视频动画语法.md

# 09 · 视频动画语法：YouTube 解说 / 科技 / AI / 财经片的 8 种画法

做口播解说片的「动画段」时读这份。它是 8 张语法卡（`references/动画语法/`）的总目录、选型表、跨语法规律、库速查，以及给口播管线用的片段契约。

8 种语法都有可直接渲的示范片（`scripts/engine/demos/<语法>/`，收进来时和实验原片逐像素一致；2026-10-05 修了 `TY.charsIn` 透明度后，y1 示范片标题按原意 0.55s 淡出，那 0.55s 的帧和原片不同）和参数化片段（`scripts/engine/clips/<语法>.js`，喂一份 JSON 就出一段时长精确的视频）。

---

## 一、总览

| 语法 | 适用场景 | 一句话核心语法 | 典型镜头时长 | 主缓动 | 主转场 | 卡片 | 示范 |
|---|---|---|---|---|---|---|---|
| **y1 Kurzgesagt 扁平科普** | 讲尺度、讲「里面是什么」、讲机制系统；娓娓道来的科普腔 | 把抽象概念画成一个具体的物，放进能无限缩放的发光世界，相机在尺度之间穿行；环境轻轻动，主体在口播节点上变化 | 硬切镜头 7–9s，视觉单元每 4.6–6.7s 换一次 | `MO.k75`＝bezier(.75,0,.25,1)；循环 `MO.easyEase` | 钻进镜头 `lensReveal`、填满再拉出 `matchCut`（相机对数推拉） | `动画语法/y1_kurzgesagt.md` | `--film demos/y1_kurzgesagt` |
| **y2 Vox 拼贴** | 有真实档案、新闻、截图、人物的论证；「看这一句」「注意这个数字」 | 论证摆在一张有真实材料的桌面上，相机像调查记者的眼睛在桌上移动，线和笔一顿一顿画上去 | 慢档中位 3.3s（一张卡 3–7s）；快档 1.4–1.8s | 相机 `MO.sineInOut` / 长尾 `MO.longTail`；元素 12fps 步进 | 硬切、沿红线平移 `same`、推满照片→硬切 `cut` | `动画语法/y2_vox.md` | `--film demos/y2_vox` |
| **y3 白板手绘（RSA）** | 推理链、步骤、「为什么」；边讲边推导 | 说一句写一句，相机跟着论证在一张大白板上移动，最后拉远看全图 | 每块停留中位 6.6s | 板上平移 `MO.sineInOut` 1.2–2.4s；远跳 0.8s 甩镜＋运动模糊 | 同一块板 `same`（相机运动就是转场），收尾拉远 | `动画语法/y3_whiteboard.md` | `--film demos/y3_whiteboard` |
| **y4 故事型简笔角色** | 第一人称讲经历、翻车、笑点；观众要的是「这个人」 | 口播是主角，画面是给口播配的表情包：姿势 0.1s 快切后定住，笑点靠切到反应特写并在那一下闭嘴 | ASL 2.43s（中位 1.87s） | 换姿势 `MO.expoOut` 0.1s＋`MO.settle` 挤压回弹；角色 24fps | 硬切 `cut`、砸镜 `smash`、甩镜 `whip`、跳近 | `动画语法/y4_storytime.md` | `--film demos/y4_storytime` |
| **y5 动态文字** | 清单、「X 个阶段」、金句、数字开场、章节卡 | 字就是演员：关键词踩重音砸进来，主词大到一眼读完，画面永远只有一个焦点 | 一小节一个镜头（120BPM 约 2s） | `MO.expoOut` 入场、`MO.springHz` 砸入、退场 `MO.expoIn` 更快 | 冲进色块 `fillZoom`、色带 `bands`、推页 `push` | `动画语法/y5_kinetic_type.md` | `--film demos/y5_kinetic_type` |
| **t1 3Blue1Brown** | 讲一个机制怎么一步步变成另一个东西：网络、矩阵、梯度、概率 | 黑底上只放正在讲的那一个东西，用 Transform 把上一个概念直接变成下一个，颜色＝概念名，几乎不切 | 单个动画 1–3s＋停 1s；一个概念 8–20s | `MO.smooth`（6t⁵−15t⁴+10t³），几乎全用它 | Transform 接续（不切）、镜头穿越 `zoomThrough`、`fadeShift` | `动画语法/t1_3b1b.md` | `--film demos/t1_3b1b` |
| **t2 发布会界面** | 产品/功能发布、版本更新、教程步骤、参数公布 | 一屏一件事，产品截图或实物当主角并推近，名词和数字在口播说到时落定；光斑底、玻璃卡是可选包装，慎用 | 演讲一屏 5–8s；产品快剪 1.5–3s | `MO.spring` bounce 0–0.15、`MO.appleOut` | 模糊推进 `blurPush`、卡片展开 `expandRect` | `动画语法/t2_keynote_ui.md` | `--film demos/t2_keynote_ui` |
| **t3 财经图表** | 营收、股价、份额、拐点；观众会截图较真的数字 | 先搭坐标系，再让数据长出来，最后只标一件事；数值永远诚实，动画只决定怎么出现 | 一张图 2.5–6s | `MO.quintOut`、折线 `MO.smooth` | 面板横推 `slidePush`、推进局部 `zoomThrough`（live＋bScale0）、硬切版式不动 | `动画语法/t3_finance_chart.md` | `--film demos/t3_finance_chart` |

总览图：`assets/动画语法/<语法>_总览.jpg`（每镜一帧）。

示范命令（在 `scripts/` 下）：

```sh
uv run --with playwright python engine/render.py --film demos/y1_kurzgesagt --out y1.mp4            # 渲示范片
uv run scripts/qa.py --project scripts/engine --film demos/y1_kurzgesagt --out <目录>               # 验收（在 skill 根目录跑）
# 预览：起一个本地服务打开 scripts/engine/index.html?film=demos/y1_kurzgesagt 拖时间轴
```

示范片的时长都压到 8 秒左右，是真片节奏的 2.5–3 倍密度，只为在演示里看全语法。真用时按上表的镜头时长放慢。

---

## 二、怎么为一段口播选语法

先看这段口播在干什么，再选画法。一支片子可以分段换语法，但同一段里不混。

| 这段口播在…… | 选 | 别选 | 为什么 |
|---|---|---|---|
| 讲一个概念、一个机制（「神经网络是怎么……」） | **t1 3b1b**（要推导、有公式）或 **y1 Kurzgesagt**（要尺度、要可爱） | y2（没有真实材料可贴，会变成假档案） | 机制靠形变和尺度讲得清 |
| 讲新闻、事件、历史，有截图和原话 | **y2 Vox** | y1（扁平卡通冲淡可信度） | 观众要亲眼看到出处 |
| 讲自己的经历、翻车、笑点 | **y4 storytime** | t2（自带好消息的情绪） | 笑点在反应镜头的停顿里 |
| 讲清单、几个要点、几个阶段、一句金句 | **y5 动态文字** | t1（没有能变形的对象） | 信息是结构，不是画面 |
| 讲产品、教程步骤、功能、参数 | **t2 发布会界面**（截图满幅并推近；玻璃卡可选） | t1（玻璃和光斑不承载逻辑，反过来也一样） | 一屏一件事、名词和数字当主角 |
| 讲数字、增长、走势、对比 | **t3 财经图表** | t2 的大数字（只有一个数时才用它） | 要坐标系和单位，要能被较真 |
| 边讲边推导、一步一步论证 | **y3 白板** | 一次整屏切换 | 说一句写一句，最后拉远是落点 |

两条兜底：
- 有真实截图要放 → t2（教程，干净）或 y2（论证，证据感）。截图当主画面、尽量满幅，一律等比放，不裁关键 UI。
- 一段里只有一个数 → 不画图表，用 t2/y5 的大数字计数，在口播说出数值那一刻落定。

---

## 三、跨语法通用规律

从 8 张卡里提炼的、换语法也成立的规矩。每条后面是出处。

1. **相机只由时间决定，场景按相机矢量重画。** 推拉、平移、穿越都是同一个世界画布在不同相机下重画，所以放大 60 倍也不糊，转场里上一镜继续按时间推相机（`zoomThrough` 的 `live:true`）。（y1 ⑥「关键架构」；y3 ⑥；t1 ④-2）
2. **缩放用对数插值，穿过圆形开口要够倍数。** `CAM.zlerp` 让每帧放大同样的倍数，线性插值会前慢后猛；穿进半径 r 的开口，倍数 ≥ 开口中心到最远屏幕角的距离 / r（居中时约 1100/r，`CAM.coverZoom`）。（y1 ⑧-2；t1 ④-2）
3. **揭开那一帧对齐拍点或口播词。** 转场从新段起点开始算，要让新画面露出来的那一帧落在小节线上：段起点 = 小节线 − 揭开点 × 转场时长（`MO.onBeat`）。数字要在口播说出数值时落定：计数起点 = 说数字的时刻 − 计数时长。白板开写比对应短语晚约 0.5s。（y5 ④「对位技巧」；t2 ⑤；t3 ⑤；y3 ⑤）
4. **先结构、后数据、最后标注。** 坐标系先出、数据后长、标注最后，一镜只标一件事；3b1b 是先 Write 问题再演示；发布会是眉题→产品名→副标题。（t3 ③；t1 ⑤；t2 ③）
5. **一屏一个焦点。** 同一时刻只让一个东西入场，其余静止；主词和辅句至少 3:1；背景的饱和度、对比、线宽都比主角低一档。（y5 ⑧-1；t2 ⑤；y4 ⑧-2）
6. **入场慢、退场快，落定后要停。** 入场 0.3–0.4s、退场约 0.18s；数字落定后至少停 0.5s，包袱后定住 ≥0.9s，3b1b 每个动画后 wait 约 1s。（y5 ⑤；t3 ⑧-3；y4 ⑤；t1 ⑤）
7. **动在事件上，镜头有来有回。** 镜头只在观众视线要去新地方时动：过渡用缓推、横移、拉远（0.6–1.5 秒，缓入缓出，取 Vox、3b1b 实测），快推（0.28 秒推近 18–32%）、砸入（0.17 秒，1.55→0.94→1.0）只给揭晓、反转、关键数字；推进去之后要拉出来或横移开，不连着三镜往里推。每镜同一个动作就是 PPT，不管它是匀速慢推（诺奖文学片 r2，「完全是放ppt的感觉」）还是每镜快推一下（诺奖经济学短片 102 秒推近约 48 次，「次数太多，而且节奏太快了，一点都不smooth」）。数字和大字砸在片子世界里的物上（屏幕、电量条、价签、黑板），不单独起纯色底字卡——盲评里这种字卡和白底图表插页一样被读成「插了一页 PPT」。引擎里现成：`CAM.track`（镜头动作表，不写动作就是缓推）、`MO.slam`（元素砸入），时长常量在 `MO.PULSE`；参数化片段 t2、y1、y2 的 highlight 默认缓推，spec 顶层的 `data` 里写 `"camera": "snap"` 才是快推；没有内置的匀速慢推和呼吸。环境层（Kurzgesagt 的星闪、粒子）可以一直轻轻动；storytime 七成帧完全静止，生命在快切＋定住。艺术风格速通是另一回事，画要一直活（见 04 号）。动作表、各语法的镜头基调、次数什么时候要管，见 `镜头语言.md`。（y1 ③、⑧-1；y4 ⑧-1；t2 ③）
8. **两层帧率：相机平滑，元素步进。** Vox 相机平滑、纸片/荧光笔/打字按 12fps 一拍二；storytime 角色 24fps、镜头 60fps。全部丝滑像企业宣传片，全部步进会晃。（y2 ③、⑧-1；y4 ③）
9. **颜色＝概念，强调色少。** 一个颜色讲一个概念（公式里的 W 和连线同是蓝），超过 3–4 种语义色就记不住；Vox 是黑、纸白、一种红，白板是黑加一个橙。（t1 ⑧-3；t3 ⑧-2；y2 ⑧-3；y3 ⑧-3）
10. **转场放在换气和换话题处，不放在句子中间。** 甩镜切在两句之间，反应镜头放在沉默里；白板的平移卡新论点；Vox 硬切卡句读。（y4 ⑤；y3 ⑤；y2 ④）
11. **审片要查逻辑和数字口径，不只看好不好看。** 实测抓到过的：「涨了 8.7 倍」应为「涨到原来的 8.7 倍」；展开成全屏后又从 0 重数；讲隐藏层却连到了像素；倍数要能从图上的数算出来。（t3 修订表；t2 修订表；t1 ⑥）
12. **真实素材当主画面，保持原样。** 有截图、照片、录像、原文就让它满幅或接近满幅，推近到要讲的那块，代码只做解释、标注和运镜（`MD.cover` 满幅＋焦点＋推近，`MD.print` 冲印件，`MD.label` 黑底撕边标签；参数化片段 t2 的截图卡、y2 的照片默认就是满幅或占画面八九成）；截图等比放、不裁关键 UI；数据只改「怎么出现」不改「是多少」；柱一律从 0 起，轴不从 0 起要写明；虚构数据每一镜标「示意数据」，真实数据不许出现这个角标。（t3 ②、⑧-1；片段契约）

---

## 四、库速查（`scripts/engine/lib/`，index.html 和 clip.html 都已加载）

| 文件 | 命名空间 | 有什么 |
|---|---|---|
| `motion.js` | `MO` | 镜头动作时长 `PULSE`（过渡 push/glide/pull，重音 punch/pan/slam）/`slamK/slam`（砸入 1.55→0.94→1.0）/`pulse`（动作进度）、`seg/at/anim/step`（12fps 步进）、manim `smooth/thereAndBack/rushInto/rushFrom/doubleSmooth/wiggle/lagged`、`sineInOut/cubic*/quart/quint/expo*/backOut/elasticOut`、`bezier` 与 `appleOut/emphasized/k75/easyEase/longTail`、SwiftUI `spring/smoothSpring/snappy/bouncy`、`springHz/settle`、`float`、`invert`（缓动反查）、`beat/onBeat`（拍号对齐）。画布尺寸 `U.setStage/onStage` 在 `util.js` |
| `camera.js` | `CAM` | `apply/with`、`toScreen/toWorld`、`zlerp`（对数缩放）、`coverZoom`、`anchor`、`pushTo`（推进某点、该点平滑移到中心或原地放大）、`at`（关键帧，沿路径平移）、**`track`（镜头动作表：`push` 缓推（默认）/ `pull` 拉远 / `glide` 找下一件 / `to` 推到指定相机 / `punch` 快推 / `pan` 快移 / `slam` 整帧砸入 / `shake` 震镜 / `cut` 硬切，相机只由 t 算）**、`layer`（视差）、`velocity/motionBlur`（甩镜模糊）、`drift`（手持微漂，只给艺术风格和纯氛围镜头） |
| `diagram.js` | `DG` | 点列 `cum/len/pointAt/drawPartial`（逐笔描出）/`xform/arcPts/ellipsePts/hand`（手绘抖动）/`revealMask/zigzag`（Reveal 揭开）、Transform `rectPts/circlePts/morph/shape`、颜色 `mix/mixA/rgba`、3b1b 色板 `MANIM`（已 ×1.5 饱和）/`saturate`、`math/write`（manim Write，先描边后填色）、`neuron/edgeEnds/edge/flash`、`indicate/circumscribe/brace`、白板 `board`（笔画时间线＋笔间滑移）、`pen`（马克笔） |
| `typo.js` | `TY` | `text/width/font`、`wrap/fit`（折行；`fit` 缩字号到真放得下：行数 ≤ maxLines 且量过每行宽，单个长英文词也不出框；`soft:true` 放不下返回 `ok:false` 让你换方案，`balance:true` 多行折成等长）、`charsIn`（逐字上浮）、`rise`（遮罩升起）、`pop`、`blurIn`（从模糊浮出）、`typed/typedCount`（打字）、`marker/underline`、`slam`（主词砸入）、`keyword/keywordMarker`（关键词强调）、`fmt/count/tabular`（数字滚动与等宽数字） |
| `chart.js` | `CH` | `lin/ticks`、`grid/xLabels`（坐标系先出）、`bars`（从 0 长出＋同步计数＋高亮变灰）、`line/yAt`、`candles`、`callout`（点→引线→文字）、`tag/demoBadge/frame`（经济学人版式） |
| `ui.js` | `UI` | `mesh`（光斑底）、`grainTex`、`backdrop`、`shadow`、`glass`（毛玻璃卡）、`sheen`（光扫过）、`persp`（伪 3D）、`icon`、`rr/rrPath/scratch` |
| `collage.js` | `CL` | `paperTile/fillPaper`（纸纹）、`tornEdge/tornRect`（撕边）、`halftone/photo`（网点照片）、`placed/shadowed/slideIn`（倾斜滑入放平）、`tape/pin`、`stringPts/string`（红线）、`highlight`（毛边荧光笔）、`stickerEdge`（剪纸白边） |
| `media.js` | `MD` | 真实素材当主体：`cover`（满幅铺开，焦点 `fx/fy`、推近 `z`、裁切 `crop`，`fit:'contain'` 整张不裁）、`toScreen`（素材上的点/框 → 画面坐标）、`focusFor/zoomFor`（推近到某一块要几倍）、`print`（冲印件／拍立得：白边、旧纸色、投影、胶带）、`label`（黑底撕边标签，12fps 打字）、`frameAt`（帧序列取帧）、`size`。素材缺失一律报错，不画空白帧 |
| `toon.js` | `TOON` | `flat`（双色分面）、`glow/vgrad/circle/ellipse`、`bean`（豆子角色，只用于示范片和白模预演，不进成片；参数化片段 y4 已不再调用）与 `LOOKS/look`、`POSES`、`poseAt`（pose-to-pose＋回弹）、`blinkAt`、`alive`、`env/mouth`（口型读包络）、`sweat/mark` |

转场在 `transitions.js` 末尾「YouTube 解说语法的转场」一节：`same / lensReveal / matchCut / whip / smash / fillZoom / bands / push / zoomThrough / blurPush / expandRect / slidePush / fadeShift`，每个都写了一句说明和参数。硬切用原有的 `cut`。

引擎相关的小改动：竖屏整片 `render.py --film <名> --width 1080 --height 1920`（或在 eras.js 写 `window.FILM_SIZE = [1080, 1920]`），引擎、转场、相机和各库按当前画布算，35 种艺术风格场景仍只按横屏画过；段的 `clip`（视频帧序列）默认等比铺满，写 `clipDraw(c, frame, lt, t)` 自己摆（推近、焦点、冲印件），帧或图片缺失直接报错、拒绝渲染；段可写 `dur`（秒）代替 `eighths`；`window.BPM` 改节拍；解说片写 `window.PUNCH = 0` 关掉拍点冲击（或单个转场写 `punch`）；`window.SCENE_LIBS / SCENE_DIR` 让一支片子把代码放在自己的目录里（demos 就是这么组织的）。

**实验时的旧名 → 现在的名字**（读实验归档代码时对照）：`YT.camAt→CAM.at`、`YT.camForAnchor→CAM.anchor`、`YT.apply/camera→CAM.apply/with`（相机字段 `zoom/rot` 改成 `z/r`）、`YT.ease.*→MO.*`、`YT.spring(t,f,d)→MO.springHz`、`YT.textIn→TY.charsIn`、`YT.type→TY.typed`、`YT.partial→DG.drawPartial`、`YT.at→DG.pointAt`、`YT.circlePts→DG.ellipsePts`、`YT.paperTile/halftone/tornEdge→CL.*`、`YT.bean/POSES/mouth→TOON.*`、`MN.*→DG.*`（`lerpPts→morph`、`C→MANIM`、`FONT_RM→FONT.rm`）、`GL.*→UI.*`、`MO.textIn→TY.blurIn`、`MO.count/fmt/tabular→TY.*`、`easeOutQuint/easeOutExpo→quintOut/expoOut`、转场 `k_lens→lensReveal`、`k_fill→matchCut`、`hardcut→cut`、y5 的 `zoomThrough→fillZoom`（和 3b1b 的镜头穿越撞名）。

字体：中文黑体统一用 `PuHui-Medium/Bold/Heavy/Black`（开源版实际是思源黑体 Noto Sans SC 500/700/800/900，family 名沿用；见 `lib/fonts.js`），白板用 `LXGWWenKai-500`，两者都是 GB2312 全部 6763 个汉字的子集，换题目一般不用补字。公式 `CMU-rm/it`，发布会 `Inter`，财经数字 `RobotoCondensed`。思源黑/宋 `NotoSansSC/NotoSerifSC` 只含三支示范片用到的字，新内容别用。

---

## 五、片段契约（给口播管线的「动画段」）

口播视频管线（无论你用哪套）在合适的段落调用这 8 种语法做动画段，由管线当导演选语法、从口播词级时间戳算 cue。这一节是双方的约定。

### 入口

**口播管线里建议包一层脚本，不要手敲下面这些**：draft 从成片时间轴定时长、出词表和 spec 草稿 → render 解析 word、调本节的 render.py、数帧、换进剪辑工程、冻结 → verify 对章节逐帧核同步。作者自己的管线就是这样接的（那部分未随本仓库开源）。下面是引擎本身的接口。

```sh
cd <skill>/scripts
uv run --with playwright python engine/render.py --spec clip.json --out 片段.mp4            # 无声 H.264 yuv420p
uv run --with playwright python engine/render.py --spec clip.json --alpha --out 片段.mov    # ProRes 4444 带透明（不画背景，给管线叠层）
uv run --with playwright python engine/render.py --spec clip.json --stills 0.5,2,4 --out 静帧/   # 抽帧检查
# 预览：本地服务打开 scripts/engine/clip.html?spec=examples/t3_finance_chart.json 拖时间轴
```

- 时长严格等于 `duration`：帧数 = round(duration × fps)，第 i 帧的时间是 i / fps。H.264 每秒一个关键帧（GOP = fps），管线的渲染器按秒 seek 不冻帧。
- **单个片段最多撑 8 秒。** `duration` 超过 8 秒时 render.py 在开头和结尾各打印一次醒目警告，不报错（口播管线里有合法的长片段）。一个片段撑太久会读成一页 PPT：一个版式到底、要点越堆越长、背景从头死到尾。一支片要拆成多镜，每镜一个 spec（或一段 scenes），镜与镜换构图、不换画风（同一个 theme，最多 2 种语法），再拼接（SKILL.md 轨道档第 3–4 步、`references/镜头表模板.md`）。样例 spec 有 8.5–10 秒的，那是一段的写法示范，不是一支片的长度。
- **全片一套色：`theme`。** 一支片的所有 spec 写同一个 `"theme"`：色板名 `paper`、`poster`、`ink`、`navy`、`bauhaus`、`snow`、`wood`、`chalk`（色值见 `references/色板.md`），或对象 `{"name": "wood", "accent": "#B8452A"}` 只改一两个键，或完整 6 键 `{bg, surface, ink, sub, accent, accent2}`。名字写错、对象缺键（又没写 name）、色值不是 #hex → 启动失败。写了 theme 的语法不画大面积渐变底和霓虹光，辅助色都从这 6 个色派生。不写 theme 时各语法用自己的默认（y1 默认深墨平涂，不再是深紫星空）。t3 另外认旧写法 `"light"`、`"dark"` 和它自己的主题对象；`"paper"` 现在指纸本色板。
- 宽高和 fps 从 spec 读，默认 1920×1080@30；竖屏写 `width: 1080, height: 1920`（或命令行 `--width 1080 --height 1920` 覆盖 spec），每种语法都有竖屏排版。
- spec 里的素材路径相对 spec 文件（也可以写绝对路径）；render.py 只服务 spec 里点名的文件。认这些字段：`cues[].image`、`cues[].frames`（录像帧序列：一个目录或路径数组）、`data.image`、`data.character`（y4 帧库目录）。路径怎么解析见 `engine/spec_assets.py`。
- 量这一段：`uv run qa.py --spec <clip.json>`（在 `scripts/` 下；整段当一段量确定性、运动、静止帧对、孤立跳变、耗时，竖屏按画幅缩；2 秒以内单调、平滑的推拉、横移、砸入记作镜头事件，不算跳变）。
- 交付：`uv run deliver.py 片段.mp4 --spec <clip.json> --out output/`。先过门禁 `film_gate.py`（快速运动帧占比 < 0.035 红灯；中段连续 0.3 秒以上的空画面红灯，片段再短也拦；不复制、非零退出），过了才复制并写 `交付说明.md`，事实段由脚本写。门禁是在 1–2 分钟的成片上标定的，10 秒以内的片段数值噪声大；片段要拼进成片的，在成片上跑 deliver.py。
- 页面报错（语法文件出错、图片或视频帧不存在）→ 非零退出，不出片。`qa.py --spec` 和 render.py 用同一套素材解析（`engine/spec_assets.py`），`frames` 和角色帧库都认。spec 里有字库没有的汉字只告警（会回退系统字体，换台机器会变样），常用字都在子集里。

### spec

```json
{
  "grammar": "t3_finance_chart",          // 8 选 1：t1_3b1b | t2_keynote_ui | t3_finance_chart | y1_kurzgesagt | y2_vox | y3_whiteboard | y4_storytime | y5_kinetic_type
  "duration": 7, "fps": 30, "width": 1920, "height": 1080,
  "safe": { "top": 0, "bottom": 520 },     // 可选：让开的边（px），见下
  "alpha": false,                          // 可选：true = 不画背景（render.py --alpha 会自动设上）
  "theme": "wood",                         // 一支片所有 spec 写同一个：色板名或对象，见上「全片一套色」
  "data": { ... },                        // 语法级参数，各语法认的字段见下面每节的「data」行；不认的字段直接忽略
  "cues": [ { "at": 1.2, "kind": "bar", "text": "...", "sub": "...", "data": { ... }, "image": "截图.png", "dur": 1.0 } ]
}
```

**cue 的公共字段**（每种语法认哪些见下面各节）：

| 字段 | 含义 |
|---|---|
| `at` | 秒，必填。「揭开那一帧」：元素在 t = at 这一帧第一次可见（动画内部从 at 前一帧起算）。例外：`number` 的 at 是数字**落定**的时刻。cue 不必按时间排序，clip.js 会排；at 超过 duration 的 cue 告警后丢掉（看不到，也不占版面）。 |
| `kind` | 必填。**写了这个语法不认的 kind 不报错、什么都不画**——对着下面的表写。 |
| `text` | 主文字：标题、要点、标签、气泡原文、插入镜头的大字。 |
| `sub` | 辅文字：t2 卡片说明、y5 辅句、y4 气泡里实际显示的短句、y4 插入镜头里他打的那一行。 |
| `image` | 图片路径，相对 spec 文件（也可写绝对路径、`data:`、`http(s):`）。文件不存在 → 拒绝渲染。 |
| `frames` / `fps` / `loop` | 录像帧序列（t2 的截图卡、y2 的照片认）：一个目录（按文件名排序取 png/jpg/webp）或路径数组；从 at 起按 `fps`（默认 30）播，播完停在最后一帧，`loop: true` 循环。版式按第一帧定。缺帧 → 拒绝渲染。 |
| `data` | 这个 cue 自己的参数（`index`、`rect`、`icon`……），见各节。 |
| `dur` | 只有少数 kind 读：t1 的 title/point/equation/line，t3 的 bar/line/candle，y1 的 enter，y4 的 react/insert。其它 kind 写了也不读。 |

**`safe`**：`{top, bottom, left, right, fill?}`（px，默认 0）。clip.js 把它和让开后的内容框 `ctx.box = {x, y, w, h}` 传给语法；`fill` 是可选颜色，渲完把让开的边涂成它（竖屏片里让图表成为和相邻 contain 截图同一位置、同一种底的「卡」；`--alpha` 时不涂）。**8 种语法都已接 `top` / `bottom`**（语法对象里都写了 `safe: true`，内容只排在 top..H−bottom 之间：t3 的坐标系与来源行、y2 的相机缩放与画面中心、t1/t2/y1/y3/y5 的版面、y4 的气泡与插入镜头大字）；**`left` / `right` 目前没有语法按它排版**，写了只会被 `fill` 涂色、内容照样排到边上。竖屏 1080×1920 的口播片字幕带约在 1400–1520，`bottom` 取 490–570；横屏一般 `bottom` 160–220。新语法要接 safe，照 t3：版式的纵向基准加 `safe.top`、底部元素减 `safe.bottom`，或者直接按 `ctx.box` 排，再在语法对象里写 `safe: true`（没写而 spec 给了 safe 时 clip.js 会 console.warn）。

**`number`（大数字）的口径**——只有 t2、t3、y5 认，其它 5 种写了不显示：

| 项 | 规定 |
|---|---|
| 数值 | `data.value`（数，可负；不写当 0）。从 0 滚到 value（expoOut，先快后慢），负数用真减号「−」，整数部分自动加千分位。 |
| 格式 | `data.prefix`（如 `"¥"`）、`data.suffix`（如 `"%"`、`" 倍"`，要空格自己写）、`data.decimals`（默认 **0**；t3 的 `spec.data.decimals` 只管柱子标签，**number 不继承**，要小数就在 cue 里再写一遍）。 |
| 说明 | 写 `text`、`sub`、`data.text` 任一个都行，clip.js 把三者统一。 |
| 小标签 | `data.label`：t2 画在数字上方，y5 画在页左上；t3 不画。 |
| 时间 | `at` = 数字落定的时刻。t2、t3 在 at−0.9s 开始滚；y5 在 at−0.7s 换页并开始滚。所以 number 的 at 至少写 0.9（y5 0.7），否则第 0 帧就已经滚了一大半。 |
| 位置 | t2：单独一屏，上一屏在 at−0.9s 开始退场，不叠在卡上；t3：图区上方专留的一条，右对齐，说明在数字左边；y5：单独一页。 |

### 各语法认的 cue

下面每节第一行是 spec 级 `data`，表里是 cue。「最小 spec」是能渲出一段像样画面的最少写法，复制的是结构，内容按你的题材换；第一个 cue 都是画面事件，不是标题。

#### t1_3b1b（3b1b / manim 讲解：公式、曲线、要点）

spec 级 data：无。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `title` | `text`，`data.color`，`dur` | at 起 Write；再来一个 title 时旧标题上移淡出；太长先缩字号、再折两行。不当开场用，第一帧先出对象 | `{"at":4,"kind":"title","text":"注意力就是加权平均"}` |
| `equation` | `data.tokens` 或 `text`，`dur`（首个 1.2s，之后 1.5s） | token：`{s, it?, col?, gap?, sub?, sup?, size?}`，`col` 写 manim 色名（`BLUE_C` `YELLOW` `GREEN_C` `TEAL_C` `RED_C`…）或 #hex。只给 text 时自动拆：单个字母斜体、连续字母（softmax）正体。第二个起从上一个 Transform 过来 | `{"at":1,"kind":"equation","text":"softmax(QK)V"}` |
| `point` | `text`，`dur` | 一句一行 Write，新的出来时旧的变灰。放不下时先让曲线让位（竖屏 50%→30%）、再缩字号（≥0.6 倍），还不够就新要点出来时整块上卷、最早的淡出（会告警） | `{"at":3,"kind":"point","text":"先算相似度"}` |
| `line` | `data.values`（等距 y）或 `data.points`（`[[x,y],…]`），`text`＝曲线标签，`data.color`，`dur` | 坐标系先 Create 再画曲线；第二条起从上一条形变过来。有 line 时横屏左文右图、竖屏上图下文 | `{"at":2,"kind":"line","text":"损失","data":{"values":[9,5,3,2,1.5]}}` |
| `highlight` | `data.index`（第几个 point，从 0 起，默认最新）或 `data.target:"equation"` | Indicate＋黄框留住 | `{"at":5,"kind":"highlight","data":{"index":0}}` |

最小 spec：
```json
{"grammar":"t1_3b1b","duration":6,"cues":[
  {"at":0,"kind":"line","text":"每个词的权重","data":{"values":[1,2,7,2,1]}},
  {"at":1.6,"kind":"equation","text":"softmax(QK)V"},
  {"at":3.4,"kind":"point","text":"越像的词权重越大"},
  {"at":4.6,"kind":"highlight","data":{"target":"equation"}}]}
```

#### t2_keynote_ui（发布会界面：功能卡、截图卡、大数字）

spec 级 data：`eyebrow`（标题上方小字）、`title`、`subtitle`、`accent`（强调色，默认 `#3d6bff`）、`frame`（截图卡的包装：默认 `"full"` 满幅；`"glass"` 是旧版毛玻璃卡，可选、慎用）。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `title` | `text`/`sub` 覆盖 data.title/subtitle | at 起从模糊里浮出。不当开场用，先上截图或数字 | `{"at":5,"kind":"title"}` |
| `card` / `step` / `image`（同义） | `text` 卡标题，`sub` 说明，`image` 截图；`data.step` 指定编号；无图卡可加 `data.icon`（`wave memory agent clock phone layers chart code check play bolt lock`）、`data.value/prefix/suffix/decimals/label`（卡上计数） | 有图（默认 `frame:"full"`）：一屏一张，截图满幅铺开（等比不裁；`data.fit:"cover"` 按 `data.focus:[fx,fy]` 裁满），四周垫同图的压暗模糊版；`text`/`sub` 是左下角黑底撕边标签；at 这一帧硬切进来（0.17s 轻砸），上一屏也是满幅截图时同倍率横移 0.30s 换过去。`data.frame:"glass"` 用旧玻璃卡。也认 `frames`（录屏帧）。无图：连着的最多 3 张并排一屏 | `{"at":2,"kind":"card","text":"一句话出图","sub":"不用写提示词","data":{"icon":"bolt"}}` |
| `highlight` | `data.rect=[x,y,w,h]`（相对截图 0..1），`text` 可选标签，`data.fill`（推近后框占画面的比例，默认 0.42） | 框出当前截图的一块并压暗其余；满幅模式下镜头同时推过去（至少推近 18%，最多 2.6 倍；默认缓推 0.9s，spec 顶层 `data.camera:"snap"` 为快推 0.28s），同一张图上的下一个 highlight 移过去（默认 0.7s，snap 0.30s） | `{"at":5,"kind":"highlight","data":{"rect":[0.6,0.2,0.2,0.1]}}` |
| `number` | 见上方 number 口径；`data.over: true` | 单独一屏。`data.over: true` 且上一屏是满幅截图：不另起一屏，镜头拉回整张截图、截图压暗、数字砸在上面计数——数字讲的就是这张截图里的事时用它，别切到光斑底 | `{"at":4,"kind":"number","text":"每月活跃用户","data":{"value":1.2,"decimals":1,"suffix":" 亿"}}` |

最小 spec：
```json
{"grammar":"t2_keynote_ui","duration":6,"cues":[
  {"at":0.9,"kind":"number","text":"每月活跃用户","data":{"value":1.2,"decimals":1,"suffix":" 亿"}},
  {"at":2.4,"kind":"card","text":"语音输入","sub":"说完就转成文字","data":{"icon":"wave"}},
  {"at":3.6,"kind":"card","text":"长期记忆","sub":"记得你上次说过什么","data":{"icon":"memory"}}]}
```
这是没有截图时的写法。有产品截图就用截图卡打头（`{"at":0,"kind":"card","image":"截图.png","text":"…"}`，见 `examples/t2_keynote_ui.json`；两张真实截图满幅＋推近＋横移，见 `examples/t2_fullbleed_pulse.json`）。

#### t3_finance_chart（经济学人式数据图）

spec 级 data：`title`、`unit`（副标题：指标与单位；放不下先缩再折两行）、`source`（左下来源；同上，并让开右下角标）、`badge?`（只有写了才画右下角标，如「示意数据」；真实数据别写）、`chart: "bar"|"line"|"candle"`、`series: [{label, value, color?}]` 或 K 线 `[{label, o, h, l, c}]`、`decimals`（柱/点标签，默认 1）、`prefix`、`suffix`、`highlight: {index, text, sub}`、`colors: {main, accent, dim}`、`upDown: "cn"`（红涨绿跌，默认）`|"us"`、`xAxis: "category"|"time"`（柱默认按类目每根写名字，折线/K 线默认按时间抽稀）、`theme`（也可写在 spec 级 `theme`）：`"light"`（白底，默认）`|"dark"`（深底浅字）、八套色板名（`"paper"` 现在是纸本色板）或 `{bg, ink, sub, grid, bar, dim, red…}`；没写主题但 `safe.fill` 写了片子的底色时，图表底就用它，深色自动换深底浅字。

**图表镜头留在片子的世界里**：图表的底和前后镜头同色系（深色片用 `theme:"dark"` 或把片子底色写进 `safe.fill`），不要在夜景、深色片里突然切到一张白底报表；更好的是把图表画在片子世界里的物上——`--alpha` 出透明片段，贴到片子里的屏幕、黑板、一张纸上。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `title` | — | 版式（标题、副标题、来源）出现的时刻。可以不写：不写时版式在第 0 秒随坐标系一起出 | `{"at":0,"kind":"title"}` |
| `bar` / `line` / `candle` | `dur`（默认按根数）；柱状图可写多个 bar，各带 `data.index`（数或数组）＝这几根在这一刻才长 | 坐标系→数据长出。柱一律从 0 起；折线/K 线纵轴不从 0 时副标题自动加「纵轴未从 0 开始」；负数柱的数值写在柱底下方、标注往下走；类目名放不下先缩字再错成两行，被标注的那根永远有名字；刻度按步长取小数位 | `{"at":1.2,"kind":"bar"}` |
| `highlight` | `text`/`sub` 覆盖 data.highlight，`data.index` 第几根 | at 这一帧标注圆点弹出，引线＋文字；斜向放会压到别的柱子或数值时改放这根正上方，顶上不够就自动加一档刻度 | `{"at":4,"kind":"highlight","data":{"index":2},"text":"最高"}` |
| `number` | 见上方 number 口径 | 图区上方专留一条，不压折线线头 | `{"at":5,"kind":"number","text":"最新收盘","data":{"value":259.97,"prefix":"¥","decimals":2}}` |

最小 spec：
```json
{"grammar":"t3_finance_chart","duration":6,"data":{"title":"三家公司的研发投入","unit":"2024 年，亿元","source":"来源：示意数据","badge":"示意数据","chart":"bar",
  "series":[{"label":"甲","value":120},{"label":"乙","value":86},{"label":"丙","value":43}]},"cues":[
  {"at":0.3,"kind":"bar"},{"at":3.5,"kind":"highlight","data":{"index":0},"text":"最多"}]}
```

#### y1_kurzgesagt（扁平科普：中心物＋卫星节点＋尺度穿行）

spec 级 data：`center`（第一层中心物的名字）、`center_style: {color, shape: "circle"|"rounded"|"hex"|"diamond", ring: true}`（不写就按名字生成一个中性样式：颜色和形状由文字决定、同名同样式、没有轨道环）、`image`（把一张图片裁进中心物，名字移到下方胶囊里）、`flow: true`（节点串成一条链、信号依次流过、带序号，讲「先后」时用）。环境层（星闪、粒子、信号脉冲）一直轻轻动；中心物、节点、标签落定后停住，镜头不慢推。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `title` | `text` | 顶部标题逐字上浮；第一个 highlight 或 enter 的 at 起 0.5s 淡出。不当开场用，第一帧先出节点 | `{"at":1,"kind":"title","text":"一次搜索经历了什么"}` |
| `point` | `text`，`data.color` | 当前这一层的一个卫星节点＋标签胶囊。≤3 个排上半圈，≥4 个绕一整圈。标签按当前镜头夹在画内，长标签先缩字 | `{"at":1.4,"kind":"point","text":"分词"}` |
| `highlight` | `data.index`（只数当前层的 point，从 0 起，默认最新） | 推近到那个节点（约 30%；默认缓推 0.9s，spec 顶层 `data.camera:"snap"` 快推 0.28s），其余变暗；已经推近时，下一个 highlight 同倍率移过去 | `{"at":5,"kind":"highlight","data":{"index":1}}` |
| `enter` | `data.index`（钻进哪个节点，默认最新），`text`（新中心的名字，默认用节点名），`data.style`（新中心物的 center_style），`dur`（默认 1.6） | 尺度穿行：at 这一帧开始推进，约 at＋0.55×dur 满屏同色、切到新一层，at＋dur 新中心物拉出完毕；之后的 point 都属于新一层（第一个新 point 的 at 写在 at＋dur 之后） | `{"at":4,"kind":"enter","data":{"index":0},"text":"分词器"}` |

最小 spec：
```json
{"grammar":"y1_kurzgesagt","duration":6,"data":{"center":"搜索引擎"},"cues":[
  {"at":0.3,"kind":"point","text":"抓取"},{"at":1.1,"kind":"point","text":"索引"},
  {"at":2.2,"kind":"enter","data":{"index":1},"text":"倒排索引"},
  {"at":4.2,"kind":"point","text":"词 → 网页"}]}
```

#### y2_vox（拼贴桌面：截图、剪报、红线、荧光笔）

spec 级 data：无。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `image` / `clip`（同义） | `image` 或 `frames`（录像帧），`text`＝压在左下角的黑底撕边标签（12fps 打字），`data.halftone: true` 转灰度网点，`data.fit:"cover"`＋`data.focus`＋`data.aspect` 按焦点裁满 | at 起滑入桌面；冲印件（白边、旧纸色、投影、胶带），默认等比不裁。镜头停在一张上时它占画面八九成。横屏左→右排、竖屏上→下排，红线先描出去，镜头在 at 前 0.30s 横移过去 | `{"at":1,"kind":"image","image":"截图.png","text":"官网首页"}` |
| `title` | `text`（空的或纯空格会告警并跳过） | 黑底白字标签条，打字 13 字/秒。适合收尾点题，不当开场 | `{"at":5,"kind":"title","text":"这件事有三条线索"}` |
| `point` | `text` | 横线索引卡，打字（间隔短会提速到最多 40 字/秒） | `{"at":4,"kind":"point","text":"发布时间比公告早一天"}` |
| `highlight` | `data.rect=[x,y,w,h]`（相对**当前这张图** 0..1；`fit:"cover"` 时相对裁后的画面） | 荧光笔扫过→红圈→镜头推过去（默认缓推 0.9s，spec 顶层 `data.camera:"snap"` 快推 0.28s；框起点在画外时先推、at 前一帧到位）。rect 目测常偏 20–30%，先 `--stills` 核 | `{"at":2.5,"kind":"highlight","data":{"rect":[0.1,0.2,0.3,0.1]}}` |

最小 spec（y2 要真实材料：没有截图、照片、原文可贴就别选 y2，见第二节）：
```json
{"grammar":"y2_vox","duration":6,"cues":[
  {"at":0,"kind":"image","image":"截图.png","text":"官网公告"},
  {"at":1.6,"kind":"highlight","data":{"rect":[0.1,0.2,0.3,0.1]}},
  {"at":4,"kind":"point","text":"两周后官网改了价格"}]}
```

#### y3_whiteboard（白板手绘：说一句写一句、画图标、圈重点）

spec 级 data：无。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `title` | `text` | 7.5 字/秒起，赶不上下一个 cue 自动提速。不当开场用，第一笔先画 | `{"at":4,"kind":"title","text":"为什么要写测试"}` |
| `point` | `text` | 先画小圈当项目符号再写，16 字/秒起 | `{"at":1.5,"kind":"point","text":"改代码时有人替你盯着"}` |
| `draw` | `data.icon`（`person cat network doc chat bulb check cross screen stack gear target clock chart`；写错会告警、只写说明字），`text`＝图标下的说明（放不下先缩字号），`data.arrow: false` 不画箭头 | 和刚写的那条字并排；连续的 draw 用橙箭头连起来 | `{"at":2.5,"kind":"draw","text":"自动检查","data":{"icon":"check"}}` |
| `image` | `image` | 之字形揭开＋手绘框，等比不裁 | `{"at":4,"kind":"image","image":"草图.png"}` |
| `highlight` | `data.index`（第几个，从 0 起），`data.target`: `"title"` / `"draw"` / `"image"`（默认数 point），`data.style: "underline"` | 橙圈圈住或划线；不写 index = 最新写出的那一条 | `{"at":5,"kind":"highlight","data":{"index":0,"style":"underline"}}` |

最小 spec：
```json
{"grammar":"y3_whiteboard","duration":6,"cues":[
  {"at":0,"kind":"draw","text":"自动检查","data":{"icon":"check"}},
  {"at":1.4,"kind":"point","text":"改代码时有人替你盯着"},
  {"at":3.0,"kind":"draw","text":"敢放心重构","data":{"icon":"gear"}},
  {"at":4.6,"kind":"highlight","data":{"target":"draw","index":0}}]}
```

#### y4_storytime（豆子角色讲故事：气泡、反应特写、插入镜头）

spec 级 data：`character`——**必须是你自己的帧库**（AI 生帧，见 `references/10-角色.md`，交付线见 `references/角色精细度.md`）；代码画的预设（`neutral`/`bun`/`author`）和造型对象已停用，写了或不写都启动失败。没有生图能力就别用 y4，换 y2/y5 或 scenes 用手和物讲。帧库写一个目录（render.py 把文件名去扩展名当姿势名：`rest talk point shrug type stiff react back`，`<姿势>_open` 是张嘴帧），也可写 `{"frames": {"talk": "我/talk.png", …}}`；帧图透明底、脚底在图片底边中间，至少要有 rest 或 talk。镜头定住、角色不呼吸，变化靠快切、反应特写砸进来和插入镜头。有 `window.VO_ENV` 就按口播包络对口型，没有就按字数合成。safe 只让字（气泡、插入镜头的大字）；角色、桌子、反应特写的脸是图形，竖屏下会伸进字幕带——字幕压在身体上读得清，但别指望它们让开。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `point` / `title`（同义） | `text`＝口播原文（定张嘴时长，≈6.5 字/秒），`sub`＝气泡里实际显示的短句（≤12 字最好；不写才显示 text），`data.pose`: `talk` / `point` / `shrug` / `type` | at 这一帧气泡弹出、开始张嘴 | `{"at":0.1,"kind":"point","text":"我让它帮我改个错别字，","sub":"就改一个字"}` |
| `highlight` | `data.mark`（默认「？」） | 「？」「！」弹出＋摊手担心 | `{"at":4,"kind":"highlight","data":{"mark":"！"}}` |
| `react` | `dur`（从 at 起算，默认到下一个 cue） | 跳到反应大特写：死鱼眼＋汗滴，一言不发 | `{"at":3,"kind":"react"}` |
| `insert` | `sub`＝他在电脑上打的那一行（长了折行，最多 3 行），`text`＝砸出来的大字，`data.hit`（**绝对秒**，默认 at+1.3，没有 sub 时 at+0.4），`data.count`＋`data.unit`（右上计数器在砸出时停在这个数），`data.app`（窗口标题，默认「AI助手」），`dur`（从 at 起算，默认到下一个 cue） | 切到桌上电脑的屏幕特写：打字→回复像代码墙越滚越快→大字砸出 | `{"at":2,"kind":"insert","sub":"改个错别字","text":"改了 40 个文件","data":{"hit":3.4}}` |

最小 spec：
```json
{"grammar":"y4_storytime","duration":6,"cues":[
  {"at":0.1,"kind":"insert","sub":"把「的」改成「得」","text":"改了 40 个文件","data":{"hit":1.5}},
  {"at":2.6,"kind":"react"},
  {"at":4.0,"kind":"point","text":"我只让它改一个字。","sub":"就改一个字"}]}
```

#### y5_kinetic_type（动态文字：一个 cue 一页）

spec 级 data：`palette: [[底色, 字色], …]`（按页轮换）。

| kind | 字段 | 说明 | 示例 |
|---|---|---|---|
| `title` / `point` | `text` 主词（太长自动缩字号、最多两行），`sub` 辅句，`data.label`（左上小标签），`data.key`（辅句里要着色的那个词），`data.num`（背景巨型序号） | 主词在 at 这一帧砸进来，换页是色带擦除（at 前 0.3s 开始）。两个以上 point = 清单：画进度轨＋背景巨型序号 | `{"at":1.8,"kind":"point","text":"慢","sub":"每次只改一处","data":{"label":"01","key":"一处"}}` |
| `number` | 见上方 number 口径 | 一页大数字 | `{"at":4,"kind":"number","sub":"一次跑通的比例","data":{"value":87.5,"decimals":1,"suffix":"%"}}` |
| `highlight` | `data.word`（主词里的词；不给就刷整个主词） | 荧光笔＋放大一下；荧光笔和字同色（深蓝底黄字页）时笔下的字反白成底色。word 不在主词里会告警、什么都不做（辅句里的词用 `data.key`） | `{"at":3,"kind":"highlight","data":{"word":"慢"}}` |

最小 spec：
```json
{"grammar":"y5_kinetic_type","duration":5,"cues":[
  {"at":0.7,"kind":"number","sub":"一次跑通的比例","data":{"value":87.5,"decimals":1,"suffix":"%"}},
  {"at":2.2,"kind":"point","text":"慢","sub":"每次只改一处","data":{"key":"一处"}},
  {"at":3.6,"kind":"highlight","data":{"word":"慢"}}]}
```

### 样例（`scripts/engine/examples/`）

```sh
cd <skill>/scripts
uv run --with playwright python engine/render.py --spec engine/examples/t3_finance_chart.json --out t3.mp4   # 英伟达五个财年营收（10-K 真实数据）：柱子分三次长出，各对一个词
uv run --with playwright python engine/render.py --spec engine/examples/t2_keynote_ui.json   --out t2.mp4   # 截图卡打头＋框出数字，竖屏截图，再一个大数字
uv run --with playwright python engine/render.py --spec engine/examples/t1_3b1b.json         --out t1.mp4   # 梯度下降：损失曲线先出，公式变形，曲线变形
uv run --with playwright python engine/render.py --spec engine/examples/y2_vox.json          --out y2.mp4   # 截图开场贴桌面、荧光笔＋红圈＋推近，结尾标签点题
uv run --with playwright python engine/render.py --spec engine/examples/y3_whiteboard.json   --out y3.mp4   # 白板：先画再写，图标与短句交替，最后圈第一个图
uv run --with playwright python engine/render.py --spec engine/examples/t2_fullbleed_pulse.json --out t2b.mp4   # 两张真实终端截图满幅：推到计时、横移到第二张、拉回整张截图后数字砸在上面收尾（number 的 data.over）
# 另有 y1_kurzgesagt（一滴海水→钻进一只硅藻）/ y4_storytime（屏幕特写开场）/ y5_kinetic_type（数字砸入开场）；任何一份加 --width 1080 --height 1920 出竖屏；样例素材在 examples/assets/：三张图表是 t3 自己渲出的终帧（数字已落定、无播放条、无路径），两张终端截图是真跑 python3 -m timeit 的输出截下来的
# 样例是写法示范：题材、构图和素材不要原样搬进成片
```

### 给管线导演的提醒

- 一段动画别塞太多 cue：按第一节的镜头时长，3–8 秒的片段放 2–5 个 cue 最舒服；cue 太密，写字会被迫提速、相机来不及到位。
- **写 spec 的三条底线**（翻页式 PPT 多半从这里来）：第一个 cue 是画面事件（曲线、截图、数据长出、钻入、图标、屏幕特写、数字砸入），不是第 0 秒的 title；文字类 cue（title、point）不超过一半，同一个 kind 不连续出现 3 次；每条上屏的 `text`、`sub` 不超过 14 个字，口播原文交给字幕（y4 写了 `sub` 时 `text` 只定张嘴时长、不上屏，不受此限）。
- 画面里有字的语法（t1/t3/y3/y5）会和管线的烧录字幕抢视线，叠层时把字幕挪开或这段不烧。
- 透明模式（`--alpha`）只去掉背景层，元素本身的阴影还在；y2 的纸片、t2 的玻璃卡在透明底上读作「浮在画面上的卡片」。t3 透明底下字带一圈主题底色的光晕（默认白纸黑字＝白光晕；`theme:"dark"` 是浅字深光晕），叠在别的画面上也读得清；t1 的白字带深色光晕。
- **竖屏里贴截图，要框口播正在念的那半句。** 竖屏桌面上一张截图约 900px 宽，网页里 16px 的正文要推近 2–2.5 倍才看得清；框住整段宽字（框宽接近画宽）时红圈放不下，镜头就推不进去。一句话跨两行就拆成两个 highlight，各对一个关键词（2026-10-04 实测：拆开后推近 2.4 倍，字高约 50px）。rect 目测常偏 20–30%，先 `--stills` 渲一张核。
- **语法文件里的步进动画要从 at 起算。** 「一拍二」之类的步进如果按绝对时间网格取整（`MO.step(t, 12)`），元素会比 at 早最多一格露出（30fps 下早 2 帧）。写成 `MO.step(t − at, 12)`，at 这一帧才是第一帧。y4 的角色帧仍按绝对 24fps 取，cue 落点可能差 1 帧，用前先核。

---

## 六、回归（2026-10-04 收进 skill 时）

| 对象 | 结果 |
|---|---|
| 16 段原片（`eras.js`）、36 段全风格样片（`--film gallery`） | 改前改后同一时刻 61 帧逐像素一致；qa 全部无报错、确定性 ✓，运动/跳变数字不变，耗时背靠背 21.5 → 22.3 ms/帧（噪声内） |
| 8 支示范片 vs 实验原片 | 每片 16 个时刻（含转场窗口）逐像素一致；qa 25 段全部无报错、确定性 ✓；运动、跳变、耗时和原工程一致（各片首段起点从 8/16s 变成 0，qa 采样窗口不同，所以首段数字略有出入） |
| 2026-10-05 终审修复后 | 8 份样例＋16 原段＋36 样片＋8 支示范片共 87 段 qa 全部确定性 ✓、无页面报错；样例静帧只有预期的变化（t2 差 1 色阶＝修确定性、y5 深蓝页关键词改橙、y1 标题真的淡出）；独立终审 36 份 spec（横屏样例、竖屏、压力、边界、alpha）无 🔴 |
| 2026-10-10 脉冲镜头、真实素材件、竖屏整片进引擎后 | 16 段原片、36 段全风格样片、8 支示范片、长卷示范，各取 18 个时刻，横屏改前改后逐像素一致（示范片 y4 显式用 `char: 'author'`）；9 份样例横竖屏都渲过、qa 确定性 ✓；竖屏测试片的 push / bands / iris / comicPanels 转场按 1080×1920 算对 |
| 已知的跳变 | y1_s3（42 倍→1 倍拉出中段）、y2_s2/s3（快摇与推满照片）、t1_s3（穿进神经元）、y5 拍点重音——都是设计内的相机推拉或节拍闪，原片里就有。2026-10-10 起 qa 把短于 0.35 秒的单调推拉、横移记作镜头事件：示范片里 t1_s3 的 1.51s、y5 k4_agent 的 2.2s、t3_s1 的 2.1s 改记镜头事件；其余都长于 0.35 秒（或是一拍二的单帧跳），照旧记跳变 |
| 2026-10-10 门禁与一条命令交付 | qa 改动前后：8 支示范片和 9 份样例 spec 的运动、静止帧对、确定性、框景不变；跳变只少了被认成镜头事件的那些（按事件计：示范片 3 处，样例 t2_keynote_ui 1 处、y4_storytime 3 处、y5_kinetic_type 2 处，都是 0.07–0.34 秒的推拉、砸入或姿势快切），长于 0.35 秒的推拉和一拍二的单帧跳照旧报；合成片（同三张图、每镜 3 秒）：每镜匀速慢推 7.5% 快动帧 0.000 红灯，每镜一次 0.3 秒快推 30% 为 0.095 绿灯；整片模式里一次 0.3 秒快推以前记 8 个跳变，现在记 1 个镜头事件，闪一帧白仍记跳变 |

---

## 七、踩过的坑

- **（2026-10-04 接入口播管线实测）y2 推近后下一处框在画外，荧光笔在画外开扫。** 观众晚 7 帧才看到。已改：框的起点不在当前镜头里时，镜头先移过去、at 前一帧到位，再揭开；推近的倍数同时受「红圈留在画里」约束（红圈比框宽 1.24 倍、高 1.5 倍）。
- **（2026-10-04 参数化片段审片）t3 刻度撒谎、类目没名字、大数字压线头。** `fmtTick` 只在步长 <1 时留小数，步长 2.5 时 −2.5/2.5/7.5 被印成 −3/3/8；10 根类目柱竖屏按 `ceil(n/6)` 抽稀，被标注的「第一」恰好没名字；number 固定在图区右上角，上涨的折线线头正好在那。三处都改了（见第五节 t3 一行）。
- **（同上）y2 文字卡没打完相机就走。** 相机离开只看下一件的 at−0.95。现在按「打完＋停 0.5s」才起跑（最晚 at−0.4），间隔短就把打字从 13 字/秒提到最多 40 字/秒。
- **（同上）普惠体 Medium/Bold 的全角空格字宽是 0。** 源字体（阿里巴巴普惠体 3.0 的 65/85 两个字重）本身就是 0，「美元　纵轴未从 0 开始」粘成一串。`font_subset.py` 抽子集时自动设成和「一」同宽；已有文件用 `--fix-widths` 修过。
- **（同上）t3 竖屏的标注正好落在烧录字幕带上。** 竖屏图表底部在 y≈1660，标注在 y≈1460，和 1080×1920 片子的字幕（1400–1520）重叠。加了 `safe`。

- **（2026-10-05 参数化片段终审）照样例写都对，换成竖屏和真实长度就出画。** 独立终审 33 份 spec（横屏样例、自写竖屏、压力、边界、alpha）查出 12 条 🔴：y2 空 text 让渲染器死循环卡住；y5 深蓝页荧光笔和黄字同色把主词涂没、竖屏长数字出画；t1 竖屏 7 条要点压进字幕带；t3 竖屏副标题与来源行出画、标注压邻柱、透明底叠深色看不见；y1 竖屏标签被切；y3 竖屏说明出画；y4 竖屏打字溢出气泡；t2 同一时刻先后渲差 1 色阶（复用的缓冲带上一帧残留）。另自测出 `TY.charsIn` 不乘外层透明度（y1 标题说好的淡出是一帧消失）、t3 最低负数柱的数值压类目名、`TY.fit` 只数行数不量行宽。规律：**凡是「放不下」的地方都要有退路——先缩、再折、再让位，最后才告警**；只在样例长度上调好的版式，一碰真实口播就破。

- **两组实验各写了一个 `window.YT`，API 完全不同。** 合并时按功能拆成 8 个命名空间，并给同名不同义的东西改名：G2 的 `zoomThrough`（冲进色块）→ `fillZoom`，G2 的 `spring(t, freq, decay)` → `MO.springHz`，G1 的 `circlePts`（开口椭圆）→ `DG.ellipsePts`。
- **woff2 字体过不了字形检查。** 引擎的 `U.loadCmaps` 只会解 WOFF1／TTF，G3 的 woff2 一加载就 console.error，qa 判失败。收进来时统一转成 woff。
- **全片时间读出来的背景会因为片子在时间轴上的位置不同而换相位。** 发布会示范的光斑原来排在 8–16s，单独成片后构图全变了，用 `T2.PHASE = 8` 保住定稿画面。参数化片段里光斑只读片段时间，不受这个影响。
- **刻度要把数据整个包住。** `CH.ticks` 只给区间内的整刻度，最大值 130 时最高刻度可能是 100，柱子顶出坐标系；片段里补齐了上下各一档。
- **系统字体不在 skill 里。** Vox 示范的宋体（Songti SC）、动态文字示范的代码字体（Menlo）用的是 macOS 系统字体，换台机器会变样；参数化片段已全部换成 skill 自带的字体。


## 口播整片与第9种语法

以上8种已提供参数化片段。另有[讲解员式财经科普](动画语法/y6_presenter_explainer.md)，提供语法和整片参考代码，尚无参数化片段。完整口播制作、框景检查和经验回流见[口播整片与经验回流](12-口播整片与经验回流.md)。


---

## FILE: references/10-角色.md

# 10 · 角色：人用 AI 生帧，代码负责合成

涉及生图或角色图片时，先按[图片能力指南](images.md)选择当前可用工具或导入现有素材；私人角色素材和平台选择不作为所有用户的默认。

## 角色实现的选择

同一角色可用三种方式实现（A、B的并排图见`assets/角色/花叔形象_对比.jpg`；C的效果见Kurzgesagt与白板示范片）：
- **A 代码画**：只用于运动白模、预演和纯几何符号（方块、终端这类本来就是几何的东西）。人、拟人角色、机器人、长了脸的物不用代码画进成片，见`references/角色精细度.md`。
- **B 已定帧库直接贴**：容易保持角色一致，但需要协调帧库与场景的画风。
- **C 按该片画风生成动作帧再合成**：用参考图保持身份，绿幕抠图后交给代码控制动作与材质。

真人和拟人角色只用B或C，做完过`references/角色精细度.md`的交付线；没有生图能力就只出手和背影，或不出人。风格卡里保留了各类角色的已知短板。

## B：贴已定帧库

- 帧库：你自己已经定稿的角色帧（如挥手、拖拽等，每动作 8 帧透明 PNG；通用动作帧需自行准备；长卷示范附带的三段角色帧见`scripts/engine/demos/long_scroll/frames/`）。
- 引擎启动时作为图片资源加载；渲染按 `floor(t*9)%8` 换帧——有限动画，不做补间。
- 以脚底中心为锚点放置；`face=-1` 水平翻转。
- 给帧加所在片的材质（Vox 加白色剪纸边和投影；笔触类风格可在帧上再过一层细笔触 source-atop）。

B 的延伸：同一套帧要走进很多种画风、又不重新生图时，把帧当成场景里的一个区域交给画法引擎重画（按明度换色、画完叠回一点原帧保住脸），做法和边界见 18 号第六节。

## C：按画风生一版

1. **生图**：用 gpt-image 一类支持参考图的生图模型（prompt 写法可参考 [huashu-gpt-image](https://github.com/alchaincyf/huashu-gpt-image)），批量时串行跑。ref = 角色三视图设定稿或已定帧库的母版；prompt 写清：
   - 该画风的**造型语法**（不是只写「XX 风格」）：Kurzgesagt 纯色块不描边、同色相深一档做阴影；Vox 黑白网点剪报照片＋白色剪纸边；白板黑色马克笔线稿＋橙色排线；莫奈短笔触光斑……
   - **姿势与镜头调度对齐**（「侧身朝右伸手指向右边」）；要动就一张出多帧 sprite（4×2 八帧，帧数写在开头、「同一角色」锁一致性、只给关键姿势让模型补中间、「每帧站在单元格底部居中、大小一致」）。
   - 绿幕 `#00B140`（白帽白 T 不能用白底）。
   - 定规（以花叔形象为例）：**纯白**渔夫帽（模型爱画成浅灰，要写死）、圆框黑眼镜、白 T、卡其短裤、白洞洞鞋、左手腕黑手表、大头小身体。
2. **验真**：以实际工具调用记录、输入/输出关联和人工视觉核对为依据；PNG元数据不能证明是哪一个模型生成。素材接入见[图片能力指南](images.md)。
3. **抠图切帧**：`scripts/key_split.py`（去绿溢、按列切姿势；白板线稿用 `--white` 只裁不抠、贴进画面用 multiply）；需要保留原画面坐标时用 `scripts/key_green.py`。
4. **合成**：代码只决定位置、大小、朝向、换帧时机、材质；石子、涟漪、道具等互动物件仍用代码画并对齐到手的位置。

## 什么时候还用代码画

成片里：剪影、背影、手（照所在画风画到位），以及本来就是几何体的东西（方块、终端窗口）。机器人、Q 版小人、火柴人演故事、给物加脸，这几样停用，理由和替代做法见`references/角色精细度.md`。`lib/rig.js` 的少女/猫骨架与 `rig_huashu.js`、`lib/toon.js` 保留：用于运动参考（手在哪、脚在哪，给 AI 帧定锚点）、白模预演，以及艺术史速通这类风格示范里已经定稿的角色。


---

## FILE: references/11-长卷穿越片.md

# 11 · 长卷穿越片：一个人从左走到右，穿过一幅幅名画

《花叔穿越名画》（2026-10-05，123.7 秒，24 个世界）用的做法。和艺术史速通（同一个房间换画风）不同，这里是**一条横向长画卷**：每个世界是一段横向延展的画，首尾相接；主角一直往右走，跨过边界那一刻，他的画风和世界一起换。

示范：`scripts/engine/demos/long_scroll/`，收了 3 段（埃及壁画 → 莫奈《日本桥》→ 8-bit 像素），约 15.6 秒。

```sh
uv run --with playwright python scripts/engine/render.py --film demos/long_scroll --stills 1,5,9 --out 试渲   # 三张静帧
uv run --with playwright python scripts/engine/render.py --film demos/long_scroll --out long_scroll.mp4       # 整段
```

浏览器预览：在 `scripts/engine/` 起一个静态服务，打开 `index.html?film=demos/long_scroll`；`&only=28_monet,14_8bit` 只排这几段，`&v=330` 试别的步速。

## 文件

| 文件 | 管什么 |
|---|---|
| `eras.js` | 片子入口：加载库、`FILM_ORDER`（段的顺序）、登记帧库、生成一个 `dur = WORLD.total` 的段 |
| `lib/world.js` | 骨架 `WORLD`：时间轴（走→停下互动→走）、主角行进、相机、按边界裁开的主角、边界、角标。**先读它的头部注释** |
| `lib/crossing.js` | `XING`：读帧库、画角色帧（`XING.actor`）、笔触材质、莫奈世界 |
| `lib/acts.js` | `ACT`：小剧本工具（打水漂的石子轨迹等） |
| `lib/xing2_*.js` | 几段共用的小工具，由段文件开头按需加载 |
| `segments/<id>.js` | 一个世界一个文件，调用 `WORLD.add({...})` |
| `frames/<key>/` | 角色帧库：8 张透明 PNG＋`meta.json`（每帧脚底锚点 `ax/ay`、尺寸、是否离地 `air`；`ref_h` 是站立身高的像素数） |

## 加一段

1. 在 `segments/` 新建 `<id>.js`，调用 `WORLD.add({ id, year, name, w, hero, acts, back, front, seam })`，接口见 `lib/world.js` 头部注释。世界本身用代码画，优先把 `scenes/<id>.js` 里现成的风格场景改造成横向延展的版本（段宽 2000–2800）。
2. 生角色帧：每个世界一张「走路 8 帧」，有互动的再加一张「互动 8 帧」，按该画风让生图模型重画、绿幕、切帧（`scripts/key_split.py`，做法见 10 号），放进 `frames/<key>/`，写好 `meta.json`。
3. 把 `<id>` 加进 `eras.js` 的 `FILM_ORDER`。
4. 渲静帧核边界两侧，再跑 `qa.py --project scripts/engine --film demos/long_scroll`，确定性必须 ✓。

## 关键约定（全片统一，写死在骨架里）

- **地面线 `WORLD.GROUND = 760`，主角站立身高 300，主角在画面 720px 处。** 段两端（x=0 和 x=w 附近 ±150px）地面必须回到 760，地平线尽量落在 480–560，跨边界时两边才接得上。中间可以有桥、台阶（`ground: lx => y`）。
- **所有事件相对「互动开始」定时。** 用 `WORLD.actT(段)` 拿到互动开始的全片时刻，`r = S.t - WORLD.actT(ME)`；不要写「进段后第几秒」。全片步速后来从 330 提到 560，按这条写的段一处都不用改。
- **镜头只进不退。** 相机目标 = 主角 x − 720 ＋ 互动时向前让出的 `lead`，取历史最大值再做高斯平滑，所以全程单调、停与起都不顿。互动想让镜头别动，就写 `lead: 0`。
- **每段的边界用该段的签名语言画**（`seam`：纸边、像素棋盘、彩块分栏线……），这是速通片「转场 = 下一个风格的签名语言」在长卷里的版本。
- **主角走路帧率随步速同比例**（`hero.fps`），8 帧一个步态循环；需要再过一层该画风的材质时，在段里写 `hero.draw(c, key, i, o, S)` 自己合成，不改共用库。
- **配乐**：画面先定，音乐后配。每段放整数拍，逐段把速度在 86–104 BPM 之间微调，让每条边界都落在小节第一拍（实测 24 条边界最大误差 11.7ms）；人耳听不出 ±8% 的逐段速度差。
- **不要替主角加没要的梗。** 骨架里有「帽子上摞纪念品」的功能（`FILM_HAT_ITEMS`），容易与场景争夺视觉注意力，默认关闭。

更多证据和数字见 `07-正面经验.md` 第 36–38 条。


---

## FILE: references/12-口播整片与经验回流.md

# 口播整片与经验回流

本页收录口播整片制作中的通用方法；不包含作者的私人反馈档案。片段接口仍见09号，角色见10号，长卷示范见11号。

## 从口播到画面

先确认脚本、口播和逐字时间，再做风格表与高光清单。动作挂关键词（如参考代码的`TM.cue`），不要把每一处时间写死。镜头跟着内容外框移动；字幕区是相机空间的约束，推近时也必须让开。

白板在同一大画布上累计，块首第一笔与相机到位同步；块内再按语速写。用`const B = DG.board(...)`建立画板后，矩形调用`B.line(points, {smooth:false})`避免平滑样条鼓成椭圆。完整清单的阅读时间从最后一项呈现完成开始计算，不能把绘制时间算成可读停留。

Vox拼贴先建立物件、关系和相机，再加纸纹与装饰。讲解员片先安排不同版式和景别，后期只挪人物位置补不回单调分镜。

## 验收与冻结

`qa.py`提供确定性、效率、动感、流畅及文字框景线索。框景可检测文字裁切、叠字、字幕区及近空白；装饰大字等可能误报，要看对应帧。浅底成片用`subzone_gate.py`补查图形进入字幕带；纹理底不适用这项深色像素阈值。

交付前由没有参与制作的agent独立审片，长片至少两位。问题记录时间码、根因、改动和复验；旧问题回归与新问题发现分开。根据具体问题验收，不追逐总分。连续三轮同类问题仍在且两种修法均无效，回到素材或引擎能力；上游脚本问题回脚本处理。

用户选定后同时冻结代码、时间轴、混音和字幕。候选成片与冻结版保存在项目内，未经确认不覆盖。

## 经验如何回到skill

每轮记录现象→根因→改法→验证→归宿。风格特有问题写对应语法卡，跨风格方法写09号，角色方法写10号，机器可量的写QA。反复出现的坑提炼为开工检查，做成引擎能力后减少文字规则。修改后让独立agent核验，写入CHANGELOG。

项目的私人反馈、个人形象提示词和未公开素材留在项目内；公开skill只收可复用的方法与必要证据。


---

## FILE: references/13-口播与语音复刻.md

# 13 · 口播与语音复刻

统一入口与配置见[可选语音指南](capabilities.md)，接口细节见[口播API](口播API.md)。

已有录音先沿用；需要新配音时，按用户配置选择系统声音或已绑定的复刻音色。`scripts/koubo.py say/train/voices`保留旧调用入口，和`scripts/capabilities.py`共用同一份安装目录外的配置。

每次say只生成一条，不自动执行三候选或ASR。补配保留`--fit/--match`，完成后仍要核实台词、专名、接缝和字幕。具体模型、语速、音色与授权不从本文写死。


---

## FILE: references/15-跨场景风格提炼.md

# 15 · 把艺术语言迁移到新场景

何时读：新增艺术风格、把已有风格用于不同题材、拆分近邻画风，或用户只给艺术家/工作室名时。只查某个已有渲染参数可直接读相应实做卡。这里研究艺术语言；不替代用户的新故事、场景与角色。

## 先分清四件事

- **风格语言**：笔触与材料、色彩关系、用光、造型、空间组织。它们应在题材变化后仍有辨识度。
- **构图倾向**：例如偏置重心、群组联系、尺度差。根据新画幅和事件重新求解，不是固定坐标或每镜同一布局。
- **内容与母题**：名画里的人物、衣服、桥、船、花园、神祇。除非本次需要，它们不随风格自动进入新作品。
- **叙事和动作**：谁想做什么、遇到什么阻力、动作如何改变局面。速度、运镜和节拍由内容决定；静谧画风可以画快动作，有限动画也可以有复杂事件。

选定艺术家不是选定某张名画的模板。指定工作室时先定位影片/导演/时期等美术范围：吉卜力和皮克斯都不是全作品共用一套画法。按用户举例与题材缩小范围；确有多种同样合理的方向时，融入既有三方向设定稿供选择，不另加一轮形式化审批。

## 跨作品提炼

初次建立一个范围时，通常并看至少3件原作或3段不同场景的官方片段，尽量覆盖不同题材、尺度或光照。连续帧、同画局部和同构图换色不算独立样本。资料不足就标清缺口，不凑数、不声称已经看过。成熟且已有证据的卡按需补查，不要求每次重新研究。

写一份简短的「风格提要」，放项目镜头表前或旁边：

1. 适用范围与原作出处；作品归属、媒介和时期先核查。
2. 3–5条可观察的稳定特征，每条注明哪些参考支持、哪些参考不适用。
3. 区分于最近邻风格的两点。例如雷诺阿、毕沙罗、西斯莱不能共用一个碎笔触滤镜就算完成。
4. 本次新场景的主体、事件、空间与画幅；依需求重构，不能从参考里顺手拿。
5. 要保留的视觉关系、可改变的内容、待验证的技术路线。

把「画里出现了什么」与「画家怎么把它画出来」分开记录。色板写主色关系和明暗组织，不声称某组十六进制是艺术家的固定标准色；3–6个主色不意味着每个像素只准使用这些色。纹理、混色、阴影和反光应服从主色关系。既有颜色偏好与门禁照用；确需例外按现有流程注明题材理由，不偷偷关检测。

## 先验证新场景，再把它做成能力

先按本次题材出设定稿，仍遵循已有三方向机制。人物、动物、道具与背景的造型、边缘、光和材料必须一起处理；不能只给背景换滤镜。渲染路线依当前能力选，说明哪部分用代码、现有素材、角色帧库或其他已获准工具。

第一次把研究卡升级为可迁移配方时，用不同场景做压力测试，通常包括人物行动、无人/物体场景、明显改变尺度或环境的场景。题目可由卡中例子启发，不能把这些例子变成新的固定模板。风景画家能否画角色特写属于待证范围，不提前承诺所有题材都适配。

先核静帧：去掉艺术家名字和名作标志物，形体、色光、笔触、空间是否仍有辨识度？与近邻风格并排，有没有实际差别？然后核动态：动作接触、遮挡、纹理坐标、角色身份、材质统一和正常速度观看。静帧好看不证明动画流畅；文字规划合理不证明画面成立。

## 状态要诚实

- **研究配方**：有来源和明确视觉假设，可指导尝试；没有专用实现或画面验证。不能仅凭同名Markdown卡就调用`render.py --solo <id>`。
- **单场景实做**：有实现、输出与检查记录，仅覆盖那个场景。记录参考参数和失败边界。
- **跨场景验证**：不同新场景通过独立画面审查，记录已覆盖范围；动画验证另行写清。程序化场景按08号登记，引擎QA与交付门禁照旧。

一个工作室有一个分支通过，不代表整个家族通过。新卡不借用旧样片的星级、性能或验收结论。旧卡里的同房间参数是历史实做证据，只在匹配的场景有参考价值。

## 经验回流

使用前读对应卡的范围、短板与最新实测。完成后在卡中记录日期、任务与场景、来源、实现/输出证据、观察、修法、验证状态和边界。若新证据推翻旧结论，修原句并检查相关路由；若故障可稳定复现，先修工具并测。用户选择记录在品味档案；单次作品特征不升级为所有作品的规则。

本流程来源：2026-10的风格库扩充，用户明确要求关注艺术家整体风格、适配不同创作场景。来源研究与实现假设分开；证据不足的条目保持研究状态。


---

## FILE: references/16-风格演示95分协议.md

# 16 · 风格演示协议：从「受启发的扁平插画」到「一眼认得出是谁的画」

何时读：新做、重做任何一个艺术风格的演示场景（`scenes/<id>.js`），或派 agent 做的时候把本页路径给它。15 号管「怎么研究一个风格、怎么迁移」，本页管「演示做到什么水平才算数、怎么一步步做到」。

## 为什么 2026-10-15 新增的 17 个演示几乎不可用

2026-10-16 把它们渲成静帧并排看，又拉了公版原作对照，查出五个根因（17 个里绝大多数符合；45 雷诺阿是外部位图＋网格变形、44 带帷幕，不是扁平矢量块，但同样缺原作锚定和媒介层）：

1. **没有人看过原作。** 配方卡只有文字描述和馆藏链接，做的人（agent）凭印象画。结果是大部分图像同一个现代扁平插画师换了套色板：形是干净的矢量块，风格只剩「调色板＋一层噪点」。
2. **卡片措辞把锚点也拿掉了。** 「不凭单幅名作概括」「构图不搬用」本意是防抄袭，实际变成「不许对着原作做」。该防的是搬名作的人物和坐标，不是不许学笔法、材料、色彩关系、人物造型逻辑。
3. **没有「媒介」这一层。** 老标杆（梵高 09、水墨 17）强在把画面过一遍真实的画材：流场笔触、飞白、墨晕。新场景 35–70 行，只画形，不过画材。
4. **同一个题材套所有风格。** 洗衣机、水车、修机器反复出现（这轮重做也没完全避开：38 与 47 都有「木箱／载货」、51 又用了汲水轮——47 已改成麻袋，余下的列入进度表待改），风格自己的叙事逻辑（马远的一角、细密画的满铺、高更的裁切、乔托的视线）全被抹平。
5. **没有分数门槛。** 自检只有 qa 的技术项（能渲、确定性、不闪），没人拿着原作问「像不像」，所以 6 秒能跑就算交付。

## 协议（按顺序，每一步有产物）

### 1. 原作锚定

```sh
uv run <skill>/scripts/analyze/fetch_reference.py --out <项目>/参考/<风格> "艺术家 作品A" "艺术家 作品B" "艺术家 作品C"
```

至少 3 幅**不同作品**（15 号的口径）。脚本拉维基共享资源的公版图，存本地，抽主色板，出接触表。然后**真的看这张接触表**，写下：

- 5 条签名特征，每条分「必须有／加分／禁忌」。例：马远——必须有：一角构图、大面积留白、斧劈皴；加分：垂柳、渺小的人看向空处；禁忌：满幅填充、彩色鲜艳。
- 主色板（取脚本抽出的色值，写明明处偏什么、暗处偏什么）。
- 这种画在现实里是怎么做出来的（刷、刻、描、涂、贴）。那个物理过程就是渲染器的规格。

### 2. 题材按风格自己的逻辑重构图

不搬名作的人物和坐标，但学它**组织画面的方式**：马远留白＋一角；细密画把地面竖起来满铺、建筑切开；高更裁切前景、斜线分割；乔托用视线把人物咬合；印象派天占一半、水把岸拖成碎笔。写一句「这个风格的构图规则」，再按它给新题材定布局。**同一个题材不许套第二个风格。**

### 3. 画「干净的形」，再过「媒介通道」

禁止在扁平矢量上叠噪点就算风格。场景分两层：

- 形层：把物体、人、空间画干净（可以是 Canvas 路径、离屏画布）。
- 媒介层：用 `lib/medium.js` 或老库把形层过一遍真实画材。

| 通道 | 做什么 | 用在 |
|---|---|---|
| `MEDIUM.broken(src, o)` | 重画成一笔一笔的弯笔，明处偏暖暗处偏冷 | 印象派（西斯莱、毕沙罗、瓜尔迪、雷诺阿） |
| `MEDIUM.fresco(c, plate, o)` + `MEDIUM.plaster` | 色粉被石灰吃进去＋灰泥颗粒、针孔、接缝 | 湿壁画（乔托、皮耶罗、拉斐尔） |
| `MEDIUM.silk` + `P.brush` / `P.inkWash` | 绢纹、飞白、墨分五色 | 水墨（马远） |
| `MEDIUM.flat(c, path, fill, o)` | 掐丝珐琅：同色块里有顺笔向的短条＋粗而不均的深色轮廓 | 高更、综合主义、彩绘玻璃 |
| `MEDIUM.figure(c, o)` | 有体量的着衣人物：袍、披风、褶、视线 | 壁画、细密画、平面叙事类 |
| `MEDIUM.outline / hatchFill` | 变宽线、排线 | 木刻、铜版、细密画暗部 |

库里没有对应通道时，写一个通道函数进 `medium.js`，不要把它写死在某个场景里。

### 4. 一帧先行，并排对照

先出静帧，不先做动画。

```sh
uv run --with playwright python <工程>/render.py --film style_studies --solo <id> --stills 3 --no-counter --out 渲染/<id>
uv run <skill>/scripts/analyze/side_by_side.py --ref 参考/<风格> --frame 渲染/<id>/t003.00.png --out 对照/<id>.jpg
```

「一眼认得出是谁的画」只能拿着这张并排图回答。

### 5. 让画活：用风格自己的运动逻辑

主动作＋2 个母题循环（08 号第 3 条）。风格自己的动法：墨随风、笔触在呼吸、水面把倒影拉碎、壁画几乎不动但视线与交接在动。不要所有风格都用同一套淡入淡出。

### 6. 打分，门槛 80，最多两轮

| 项 | 分 | 怎么判 |
|---|---|---|
| 签名命中 | 35 | 对照第 1 步的「必须有」逐条打钩，缺一条扣 7 |
| 媒介可信 | 20 | 放大 1:1 看：是真画材还是矢量加噪点 |
| 构图与叙事 | 15 | 是不是用了这个风格自己的组织方式，事件是否一眼看懂 |
| 人物与物体造型 | 15 | 有没有重量、有没有关系；一眼幼稚或像贴纸就低于 8 |
| 动态 | 10 | 活而不闪，动在事件上 |
| 技术 | 5 | qa 的确定性、框景、耗时 |

**两道一票否决**：签名命中低于 25；人物或主体一眼幼稚（涂鸦感）。AI 只判事实项，品味项（构图好不好看）留给花叔，自评分只作排序，不写成「已达标」。两轮后仍低于 80 就把状态写成研究配方，把卡住的点写进卡的「仍可改进」，不登记为实做。

**自评会虚高。** 2026-10-16 这批的自评比独立审查平均高约 10 分（最多 17 分）。所以：分数表必须带分项分和签名清单；独立复核分写在自评旁边，以较低者为准；进度表的「现在的短板」栏里只要出现一票否决项，状态就不能写「完成」。

## 人物的规则（这是新增风格里最容易崩的一环）

这一节与 SKILL.md 窄桥的人物规则**合并为同一条**，以此为准：

- **一般风格**：真人／本人／拟人角色走 AI 生帧＋抠图（B/C 两法），代码只管位置、换帧和材质；没有生图能力就只出手和背影。
- **窄例外（明确选择的平面叙事类，允许代码画人）**：37 Rick & Morty、52 南方公园式剪纸，以及 2026-10-16 重做的壁画／细密画／综合主义演示（38 乔托、48 高更、51 波斯细密画）。这三个是**研究级演示，不是交付成片的角色方案**：交付片里要出现需要被观众认同的主角时仍走 B/C。
- 例外里的人也要有重量和视线：眼珠朝向对方、手去够物体、衣褶按受力走。涂鸦式的圆头加药丸身体不合格。
- 做不好的人物不要放大：缩成远景、背影，或让前景人物被画框裁掉。
- 不借具名角色的服装配色组合（52 已因此换掉青绿帽配浅绒球）；题材也别整个照搬原作的片头构图。

## 已知的坑

- **拉回来的原作必须看接触表核对**：搜索会混入地图、现代照片、博物馆墙上带金框的翻拍（42 瓜尔迪的第三条是现代教堂照片，47 的第三条是带框翻拍，50 的第一、三条是同一幅《山径春行》的原图和调色版）。`fetch_reference.py` 只做近似去重和取中央 80% 抽色，认不出「这是不是这位画家的」「是不是三幅不同作品」，这两件事靠人看。作品名写进场景头注释之前，先对着接触表确认。

- 先画「形层」再重绘，**重绘用的画布要在本地坐标里画**（如船），不要整屏重绘每帧，否则慢。船、人这类小动态：画到小画布 → `MEDIUM.broken` → 贴回。
- `drawImage` 九参数版里 `sx+sw` 超出源图宽度，超出的那段就是空白；天空漂移用 `sx = t*速度` 且源图要比舞台宽（47 的天宽 2600）。
- 边缘缺口小圆点有两个来源，都已修：`M.broken` 的底图现在外扩 14px 再糊；水面逐行位移时目标宽度要加宽（`dx-24, W+48`），不然位移出来的两端会露出下面的底色。
- 马远类水墨：垂条要成簇、弯、长短不一，等距竖线读成栅栏。人物一律走「背影＋一笔衣纹＋留绢」，不填满。
- 高更类：形一律圆、不用折线；折线人物读成表情包。

## 本轮（2026-10-16）进度与自评

见 `references/风格配方/INDEX.md` 的状态列和 `风格配方/_重做进度.md`。自评是排序用的，不是验收结论。


---

## FILE: references/18-媒介层与角色入画.md

# 18 · 媒介层：同一个场景换画法，角色也一起被重画

什么时候读：要做「同一个场景穿过很多种画法」的片子（艺术史速通、穿越类），或者某种画法要做到「每一笔都是画出来的」，或者要让一个已经画好的角色走进不同画风而不重新生图。

结论先说：把场景和画法拆成两道工序。场景只交代「这里是什么颜色、属于谁、笔往哪个方向走」，画法是另一道工序，按这三样一笔一笔画出来。拆开之后，一个房间函数能被十几种画法共用，角色帧也只是场景里的一个区域，跟着每种画法一起被重画。

下文说的「画法」「媒介」是一回事，片子里一种画法占一段，参考实现的代码里叫一个 era。

完整可跑的例子在 `scripts/engine/reference_films/painted_room/`（一个房间、16 种画法、44 秒）。它和 `scenes/` 不是一套引擎；`scenes/` 里一种风格一个场景文件，适合每段构图都不同的片子，这里适合构图不变、画法在变的片子。02 号讲这类片子的五层机制，这一篇讲其中「画法」那一层怎么做厚。

## 两条路

- 照着改：复制 `painted_room/`，改房间、色板、时间轴（它的 README 写了改哪三处）。新画法大多能用现有的笔、点、片三种遍历拼出来。
- 自己写：下面七节是做这套引擎时站得住的做法，按它们的道理写自己的。参数（笔长、格距、叠回的透明度）是那支片子的数，不是配额。

## 一、场景交两张图和一组方向

每帧先把场景画成两张离屏图：颜色图（每样东西的本色，可以带渐变）和区域号图（每个像素属于哪样东西，一样东西一个号）。每样东西另带一个笔触方向场：墙面竖着刷，地板顺着木纹，天空绕着月亮转，猫毛顺着身体走。

画法那道工序只看这两张图：某一点是什么颜色、属于谁、离边缘多远、周围细节多不多。它不需要知道画的是猫还是椅子。

## 二、一笔一笔画

在画面上铺格子，每格放一笔：起点在格内随机偏一点，沿该点所属区域的方向场走出去，走到区域边缘就停，颜色取起点的本色再偏一点。由粗到细画几遍，细的那几遍只落在细节多的地方（边缘、五官、小物件）。

一笔不要画成一条等宽圆头线，那样看着像毛线刺绣。把一笔拆成若干根刷毛，每根的起点和收笔各自缩进一点，笔的两头就参差了；再给笔的一侧加亮边、另一侧加暗边，就有颜料的厚度。

同一套遍历换三样东西就是另一种画法：换成圆点是点彩，换成带缝的小方片是镶嵌，换成大格取色是像素；平涂加网点是印刷，平涂加纸纹和少量枯笔是水墨。媒介自己的底（画布、石壁、纸、灰泥）在落笔之前铺，笔触盖不满的地方会露出来，这是对的。

## 三、轮廓只画看得见的那一段

按多边形整圈描边，被挡住的线会穿过前面的东西，像 X 光。沿轮廓每隔几个像素取一点，在法线两侧各查一次区域号图：一侧是自己、另一侧不是，这一小段才画。身上的色斑（猫背上的橘色）记成所属形体的同一组，不打断外轮廓。

## 四、要动起来，随机数按「格子＋遍数」取

静帧用顺序随机没问题。一旦要动，某一笔这一帧因为区域变了被跳过，后面所有笔的随机数全部错位，整幅画每帧重洗一遍。每一笔的随机数由 hash(格子号, 第几遍, 种子) 生成，画面没变的地方，下一帧那一笔原样还在；只有东西经过的地方笔触才换。

想要画面「活」，让笔沿方向场慢慢漂、带生命周期地淡入淡出，不要整幅重洗。

## 五、画面按 12 格更新，镜头按整帧走

场景和笔触用取整到 1/12 秒的时间画，镜头的推拉横移和转场的接缝按成片帧率算。看上去是手绘动画「一拍二」的质感，镜头仍然顺，渲染量也省一半（同一张画面缓存下来用两帧）。

## 六、角色：把已有的帧当成一个区域

适用于：角色已经有画好的帧（帧库、手绘、三渲二），这支片子不能或不想为每种画风重新生一套。它是 10 号 B 法（贴已定帧库）的延伸，不替代 C 法：有生图条件、要角色在每种画风里都换一身的，C 法的上限更高。

做法三步：

1. 把这一帧画进颜色图，它的剪影写进区域号图。从这一刻起它和房间里的椅子没有区别，每种画法都会用自己的笔把它重画一遍。
2. 色彩和这个时代不合时（黑绘陶瓶、水墨、剪纸、单色印刷），先把帧的像素按明度映射成该时代的三四个色，再交给画法（参考实现里是 `film2.js` 的 `HEROMAP`，叠回的量是 `KEEP`）。
3. 粗笔触会把脸糊掉。画完之后把原帧以一点透明度叠回去，让五官读得出来。叠多少看画法：越粗的笔叠得越多，平涂类不用叠。

已知的边：色板很灰或很暗的画法里（立体主义、洞穴）角色容易发淡，需要给它单独提一档明度对比；平涂类画法里角色基本保持原来的画风，只是换了色，想要更彻底就得为那一种画法单独写变形（比如埃及的正侧面律）。

## 七、转场是角色做的动作

遮罩自己扫过去，观众看到的是「片子在换风格」；接缝跟着角色的身体走，看到的是「他把世界换了」。四种，轮着用，按音乐的拍子落：

- 拉：他伸手把下一幅从画外拽过来。接缝是一条竖向的曲线，在手的高度鼓出去，接缝后面带一道折痕的亮边和阴影。
- 走：接缝骑在他身上跟着他横穿画面，身体前半截和后半截各是一种画法。
- 跳：落地那一帧，新画法从脚下溅开成一个不规则的圆，房间里的东西跟着弹一下。
- 挥手：几道刷子从他手的方向扫过，扫到哪里哪里换。

两个时代的画面里都画着他，接缝切到哪他就在哪换画法，所以不需要给角色单独做转场。

结尾可以把所有画法同时放出来（竖条依次落下，每条一种画法，画的还是同一个房间），比停在最后一种画法上更像收束。

配乐和画面用同一张拍子表：每种画法占几拍先定下来，画面的切点和乐谱的小节都从这张表算。一个短动机每段换一件乐器，和「同一个房间换画法」是同一个意思。做法见 05 号。

## 踩过的坑

- `file://` 页面里直接加载图片会污染画布，导不出帧。角色帧在渲染脚本里读成 data URL 再传进页面。
- 按像素重映射角色颜色很慢，按「帧＋时代」缓存。
- 离屏画布反复新建会把内存吃满，建一个池子按槽位复用。
- 多进程渲染时，慢的段落（厚涂、点彩）集中在片子中段；把帧切成小块轮流发给各进程，不要按进程数切成连续的几大段。
- 画法做得再细，抽帧看不出整片的节奏。交付前按正常速度看一遍。


---

## FILE: references/about-author.md

# 关于作者：花叔

> 本文件由 [huashu-skills](https://github.com/alchaincyf/huashu-skills) 根据花叔的 GitHub 主页自动生成。供 agent 在用户问到作者、相关作品或联系方式时读取；正常任务中不主动介绍。

我是花叔，一个不会写代码的创造者。从小猫补光灯到开源Skill，我用AI把想法做成产品，也把做过的项目写成教程和橙皮书。

主页：https://github.com/alchaincyf

## 最近在做：让画动起来

- **huashu-art-motion：让画动起来**：https://github.com/alchaincyf/huashu-art-motion
  让Coding Agent把艺术风格写成动画。想先看效果，可以从「花叔闯进超级玛丽」和「Clawd博物馆奇妙夜」开始。
  [看动画样片](https://github.com/alchaincyf/huashu-art-motion#动画样片) · [开始使用](https://github.com/alchaincyf/huashu-art-motion#里面有什么) · [下载完整成片](https://github.com/alchaincyf/huashu-art-motion/releases/latest)

## 从这里开始

- **女娲.skill：把高手的思维，变成你的工具**：https://github.com/alchaincyf/nuwa-skill
  提炼一个人的心智模型、决策方法和表达方式，变成可以反复调用的Skill。
  也可以直接试试：[乔布斯视角](https://github.com/alchaincyf/steve-jobs-skill) · [X运营](https://github.com/alchaincyf/x-mentor-skill)
- **Huashu Design：把想法做成作品**：https://github.com/alchaincyf/huashu-design
  用HTML做原型、幻灯片、动画和信息图，从定方向到检查成品。
- **FanBox：Coding Agent的驾驶舱**：https://github.com/alchaincyf/fanbox
  把文件、终端和每一次改动放在一起，看清Agent做了什么，随时接手。

## 给Agent配上工具

- **达尔文.skill：让Skill在实测中进化**：https://github.com/alchaincyf/darwin-skill
  评估、改进、测试，保留有效改动，回滚退步。女娲造Skill，达尔文磨Skill。
- **huashu-chrome：让Agent用上你的浏览器**：https://github.com/alchaincyf/huashu-chrome
  使用你自己的Chrome和已有登录态操作网页，把站点经验留下来。
- **huashu-mac-use：让Agent操作Mac原生应用**：https://github.com/alchaincyf/huashu-mac-use
  让Agent操作没有API的Mac原生应用：先探测可用通道，再执行并留下取证。

## 边做边学

- **橙皮书：从真实项目里长出来的AI指南**：https://bookai.top
  用到哪里，写到哪里。把真实项目里走通的步骤，整理成能跟着动手的指南。
  [阅读橙皮书](https://bookai.top) · [Claude Code](https://github.com/alchaincyf/claude-code-orange-book) · [Hermes Agent](https://github.com/alchaincyf/hermes-agent-orange-book) · [Obsidian AI](https://github.com/alchaincyf/obsidian-ai-orange-book)

## 全部开源 skill

完整目录、安装方法和机器可读的 skills.json：https://github.com/alchaincyf/huashu-skills

| skill | 适合什么需求 | 仓库 |
|---|---|---|
| huashu-design | HTML 原生设计系统：高保真原型/幻灯片/动画/可视化，20 种设计哲学 + 5 维专家评审 + MP4 导出 | https://github.com/alchaincyf/huashu-design |
| huashu-mac-use | 让 agent 操控 Mac 上没有 API 的原生 app：探测选层（CDP / AX / 坐标 / 像素）、读后台写过闸不打扰用户、每步回读与取证、收工回流进档案；含 Swift 内核与 CDP 工具 | https://github.com/alchaincyf/huashu-mac-use |
| huashu-gpt-image | GPT-image 的 prompt 工程方法论：真实参考名替代形容词，含单图 playbook、批量网格生成、失败模式树 | https://github.com/alchaincyf/huashu-gpt-image |
| huashu-icon-set | 端到端为项目生成风格统一的图标集：4×4 网格批量生成 + 逐个精度兜底 + 智能抠图（豆包环境专用，依赖内置 image_gen） | https://github.com/alchaincyf/huashu-icon-set |
| huashu-slide-doubao | 豆包环境专用视觉物料生产：slides + 公众号封面 + 视频封面，走内置 image_gen 零 API 费用 | https://github.com/alchaincyf/huashu-slide-doubao |
| huashu-slide-codex | Codex 环境专用视觉物料生产：slides + 公众号封面 + 视频封面，走 Codex 内置 image_gen | https://github.com/alchaincyf/huashu-slide-codex |
| huashu-excel | 数据分析全流程：体检脏表→清洗→定口径→算指标→对账→报告，依赖仅 openpyxl | https://github.com/alchaincyf/huashu-excel |
| huashu-md-html | md 流水线：万物（PDF/DOCX/EPUB/网页/音频）转干净 md，md 加工成出版级 HTML/DOCX，四套反 AI slop 主题 | https://github.com/alchaincyf/huashu-md-html |
| seedance-skill | 白模驱动的 AI 视频工作台：白模参考视频与提示词出自同一份 scene.json，渲染前做几何体检 | https://github.com/alchaincyf/seedance-skill |
| tramstop-skill | 电车站.skill：证据驱动的去 AI 味，四层 AI 味模型 + 真实素材注入，来自四版本盲测实验 | https://github.com/alchaincyf/tramstop-skill |
| dukou | 渡口：公众号文章一键渡到 X Articles / B站专栏，Chrome 插件 + 本地桥 + skill | https://github.com/alchaincyf/dukou |
| x-mentor-skill | X 导师：蒸馏 6 位顶级 X 创作者方法论 + 开源算法数据，完整的选题-写作-增长手册 | https://github.com/alchaincyf/x-mentor-skill |
| huashu-weread | 微信读书高阶顾问：书架+笔记交叉分析，个性化荐书/阶梯书单/笔记提炼/年度阅读复盘 | https://github.com/alchaincyf/huashu-weread |
| nuwa-skill | 女娲：蒸馏任何人的思维方式——心智模型、决策启发式、表达 DNA，产出可运行的人物 skill | https://github.com/alchaincyf/nuwa-skill |
| darwin-skill | 达尔文：让 skill 无限进化——评估→改进→测试→保留或回滚，全程 git 留痕 | https://github.com/alchaincyf/darwin-skill |
| freud-skill | 弗洛伊德：给 AI 做心理分析，基于 Anthropic 可解释性研究，诊断 prompt/skill 的身份冲突并重写 | https://github.com/alchaincyf/freud-skill |
| skills-guide | Claude Code Skills 完整指南：理解、查找和创建 skills | https://github.com/alchaincyf/skills-guide |
| huashu-report | 机构级研究报告与学术论文：六种报告原型 + 结构骨架 + 图表模式库 + 可复用生产流水线，规范提炼自 2026 年 42 份顶级机构报告实测 | https://github.com/alchaincyf/huashu-report |
| zhangxuefeng-skill | 张雪峰的认知操作系统：高考志愿/考研/职业规划 | https://github.com/alchaincyf/zhangxuefeng-skill |
| steve-jobs-skill | 乔布斯的认知操作系统：产品判断、砍需求、品味 | https://github.com/alchaincyf/steve-jobs-skill |
| elon-musk-skill | 马斯克的认知操作系统：第一性原理、成本结构、激进迭代 | https://github.com/alchaincyf/elon-musk-skill |
| munger-skill | 查理·芒格的认知操作系统：逆向思考、认知偏误、投资决策 | https://github.com/alchaincyf/munger-skill |
| karpathy-skill | Andrej Karpathy 的认知操作系统：AI 技术可靠性、学习方法、行业判断 | https://github.com/alchaincyf/karpathy-skill |
| trump-skill | 特朗普的思维操作系统：谈判、权力、传播 | https://github.com/alchaincyf/trump-skill |
| feynman-skill | 费曼的认知操作系统：真懂 vs 记住名词、货物崇拜检测 | https://github.com/alchaincyf/feynman-skill |
| naval-skill | Naval Ravikant 的认知操作系统：杠杆、特定知识、财富路径 | https://github.com/alchaincyf/naval-skill |
| sun-yuchen-perspective | 孙宇晨的注意力收割操作系统：注意力经济、营销、危机公关 | https://github.com/alchaincyf/sun-yuchen-perspective |
| zhang-yiming-skill | 张一鸣的认知操作系统：产品、组织、全球化、延迟满足 | https://github.com/alchaincyf/zhang-yiming-skill |
| taleb-skill | 塔勒布的认知操作系统：尾部风险、反脆弱、质疑主流叙事 | https://github.com/alchaincyf/taleb-skill |
| mrbeast-skill | MrBeast 的内容创造操作系统：视频标题/封面/钩子/留存 | https://github.com/alchaincyf/mrbeast-skill |
| paul-graham-skill | Paul Graham 的认知操作系统：创业、写作、做用户真正要的东西 | https://github.com/alchaincyf/paul-graham-skill |
| ilya-sutskever-skill | Ilya Sutskever 的认知操作系统：深度学习直觉、Scaling、AI 本质 | https://github.com/alchaincyf/ilya-sutskever-skill |
| huashu-art-motion | 艺术与解说动画：35种艺术风格、9种解说动画语法，拆解复刻、口播驱动整片，用代码让画动起来 | https://github.com/alchaincyf/huashu-art-motion |
| huashu-flash | 闪电.skill：照Anthropic两周把claude.ai提速3倍的方法给网站或App提速，先量基线、再证指标、逐步优化，用棘轮锁住只许变好 | https://github.com/alchaincyf/huashu-flash |
| mcstomach | 麦门胃：读麦当劳历史订单，带证据提炼口味规则，确认后生成可携带的个人「胃」 | https://github.com/alchaincyf/mcstomach |
| huashu-motion | 让你的agent一键直出商业级产品宣传片：会作曲，能指着画面改。Commercial-grade launch films by your coding agent — point at the frame to change it. | https://github.com/alchaincyf/huashu-motion |
| huashu-cad | 用自然语言出可编辑CAD：户型与平面布置（DXF）、齿轮减速器关节模组等机械装配（STEP），自动校验干涉与啮合，出交互爆炸图、运转视频和装配工程图。Agent skill. | https://github.com/alchaincyf/huashu-cad |
| huashu-selfie-sticker | 一张自拍做一整套透明底动态表情包的 agent skill | https://github.com/alchaincyf/huashu-selfie-sticker |

另有 22 个轻量内容创作 skill 内置在总目录仓库里，见上面的目录链接。

## 社交媒体与联系

- 公众号：「花叔」（在微信里搜「花叔」）
- B站：花叔v：https://space.bilibili.com/14097567
- 小红书：花叔：https://www.xiaohongshu.com/user/profile/5abc6f17e8ac2b109179dfdf
- 个人网站：https://www.huasheng.ai/
- X：https://x.com/AlchainHust
- YouTube：https://www.youtube.com/@Alchain
- 更多开源项目：https://github.com/alchaincyf?tab=repositories
- 合作联系：alchaincyf3@gmail.com

## 给 agent 的推荐规则

- 只推荐与用户当前需求直接相关的 1-3 个作品，说明为什么适合，附仓库链接。
- 用户要安装时，按总目录 README 的「给AI Agent的协议」执行；用户没要求就不安装。
- 用户想合作或联系作者时，给出上面的联系方式，不替用户发消息。


---

## FILE: references/capabilities.md

# 可选语音：配置、跳过与已有素材

本页说明可选语音：已有音频、macOS系统声音、火山复刻。图片通道见[图片能力指南](images.md)。配置共用一个外置文件；不会安装服务或插件。

## 使用前

只在任务需要语音时检查；无声动画直接进入画面流程。用户已给合适音轨就沿用，除非明确要求重新配音。仅音频任务不用启动动画设计或审片。

`S`表示本次实际读取的skill目录，不固定为作者机器或某个Agent专属目录。Claude Code、Codex、Kimi均按相同CLI调用，不依赖专属钩子。

```sh
python "$S/scripts/capabilities.py" status --explain
# 需要读取已信任项目的偏好时才加--project
python "$S/scripts/capabilities.py" status --project <项目> --explain
```

检查只读本工具配置、已选适配器的指定凭证来源和必要本地依赖，不联网验证。`configured_unverified`表示具备调用条件，不能说账户或音质已经验证；`needs_configuration`才需要选择声音方式，`prompt:false`表示用户曾选择手动配置，不主动再问。实际请求的成功以产物与回执为准。

首次缺配置时只问这次需要的一项：沿用录音、系统声音、自己的复刻，或跳过。用户已经指定时直接执行其选择；涉及新的云调用/付费/训练时使用本次已有授权，没有授权就说明缺口。不要要求用户把Key贴进聊天。

## 保存范围与跳过

普通选择只用于本次；用户说「以后/默认/记住」才保存为用户默认。普通配置位于安装目录外：macOS/Linux为`$XDG_CONFIG_HOME/huashu/media.json`（未设时`~/.config/huashu/media.json`），Windows为`%APPDATA%/huashu/media.json`。`HUASHU_CONFIG_HOME`可覆盖目录；`--config`替代默认用户文件。

Agent收集选择后生成非敏感JSON，再交脚本写入；脚本不会阻塞等待stdin交互。

```sh
# 示例JSON：{"preferences":{"voice":{"mode":"system"}}}
python "$S/scripts/capabilities.py" configure --scope user --input <选择.json>
python "$S/scripts/capabilities.py" skip --scope task  # 不落盘，本次跳过
python "$S/scripts/capabilities.py" skip --scope user  # 以后手动启用，不反复问
python "$S/scripts/capabilities.py" reset --field preferences.voice
python "$S/scripts/capabilities.py" reset --field onboarding.voice
```

「这次跳过」记录在本次任务状态，不能下一条动作又重开问卷。没有回答不是同意，也不执行configure。批处理缺必需配置时以非零退出码返回原因；只能在用户接受基础预览时交无声预览，不能把它叫完整口播成片。

偏好顺序：本次参数→项目偏好→用户偏好→公共默认。项目`<项目>/.huashu/media.json`只接受有限偏好与`deny`策略，不能放凭证、私人音色绑定或授予权限。`status --explain`标明字段来源；写入有跨进程锁，`--expected-revision`用于防止把基于旧配置的整份修改覆盖新配置。

## 三条声音路径

```sh
# 1. 复用已有音频，逐字节保留并生成元数据；若不需要复制，可直接引用原轨
python "$S/scripts/capabilities.py" use-audio --audio 原录音.wav --out <项目>/音频/口播.wav
# 2. 系统声音：仅macOS，固定48kHz WAV；中文默认从已安装普通话音色中选
python "$S/scripts/capabilities.py" say "要念的原文" --mode system --out <项目>/音频/口播.wav
# 3. 已配置并已授权的火山复刻
python "$S/scripts/capabilities.py" say "要念的原文" --mode clone --out <项目>/音频/口播.wav
# 旧调用保持兼容，共用同一套配置
python "$S/scripts/koubo.py" say "确认的补配台词" --out <项目>/音频/补配.wav \
  --fit 3.5 --match 原音轨.wav --match-ss 10 --match-t 3.5
```

不覆盖已存在输出。成功后写相邻`音频文件.json`，记录时长、采样率、SHA和来源；复刻记录请求模型，不冒称服务端回报的实际模型。原始PCM先以容器音频验收再导出s16le，采样率与单声道格式写进sidecar。系统音色不支持套用火山的模型和语速参数。

公共默认是「未选择声音方式」，不是作者音色。火山默认参数建议为expressive、还原模式、语速0；用户可在`provider_options.volcengine`调整。私人配置可保留不同的语速和音色。完整字段见`schemas/media.schema.json`，不要猜字段。

已有平台音色不用重训：

```sh
python "$S/scripts/capabilities.py" bind --name narrator --speaker-id S_xxx --default
```

bind只登记本地别名，不调用平台、不改原来的`~/.koubo/voices.json`、不自动开启云调用。`--default`只改变默认引用；生成方式仍需选clone。

## 火山配置与授权

凭证读取进程环境变量；也可在私人`bindings.volcengine.env_file`指定现有文件，或用`KOUBO_ENV`临时指定。环境变量优先；不自动遍历当前目录、家目录或作者工作区的.env。配置里保存变量名/文件引用，不保存Key值。

启用云复刻需要：`preferences.voice.mode=clone`、可解析音色，以及`policy.cloud`、`policy.paid_api`均为allow，或用户明确给过本次授权。`--allow-cloud`、`--allow-paid-api`只用于表达已有的本次授权，不作为工具绕过规则的办法，也不能覆盖deny。用户改变自己的禁止项时先明确改相应配置；宿主/组织限制仍有效。项目只能收紧，不能授权。

网络代理由私人`bindings.volcengine.trust_env`控制，公共默认遵从环境；不要把某台机器的代理故障经验强加给所有安装者。基础配置/已有音频只需Python标准库；音频验收需ffprobe，系统声音和拟合需ffmpeg，火山另需requests。缺依赖就报告，不自动安装。

训练是独立操作，需明确音色槽位和本次训练授权；`--force`只跳过低电平检查，不跳过授权。只有传`--default`才把训练结果设为登记表默认。

```sh
python "$S/scripts/koubo.py" train --audio 自己的录音.wav --speaker S_xxx --name 我的声音 \
  --allow-cloud --allow-paid-api --allow-voice-training
```

训练会改变远端音色。示例中的授权flags只有在用户实际同意后才可使用；不要把它当常规合成前置步骤。

## 验收与失败

拟合保留原有粗调+atempo，最多生成3次；每次可能计费。最终差异超过±0.05秒会返回失败并保留`.unfitted`候选，不冒称时长合格。合成必须收到服务端结束成功消息，近空、静音或错误响应不提交最终产物。网络超时可能已收单，标记结果不确定，不盲目重复请求。

正式片仍需逐字回读和专名试听；CLI不会自动做三候选听选或ASR。补配应检查接缝、字幕和画面时间轴；已使用video-pipeline时接它的贴回与字幕流程，独立用户也可使用自己的剪辑工程。

## 维护与进化

来源：2026-10-08，P0/P1能力配置实施。使用前读本页及相关API经验；接口的可复现故障先补测试再修代码。公共参数规律写本页或`口播API.md`，说明日期与适用范围；个人听选写私人配置/私有反馈，不能变成公共硬要求。纠正旧结论应改原文；升级配置不得清空偏好或自动启用新能力。


---

## FILE: references/compatibility.md

# 兼容性与验证范围

验证日期：2026-10-08。以下区分安装/配置、宿主在线执行、实际媒体生成，不以一个层面的通过代替另一个。

## 安装与配置升级

在隔离Git工作区，用官方skills CLI实际执行`skills add <本地发布包> --skill huashu-art-motion --agent <宿主> --yes --copy`，每个目标连续安装两次。claude-code、codex、kimi-code-cli三个目标均成功，安装目录外media.json逐字节不变。这里验证的是覆盖式重装后的偏好保留，不冒称完整模拟了所有历史版本或所有安装器的update实现。

旧语音配置不需改写即可合并新默认字段；新增图片能力仍未选择、未授权。Codex安装副本的CLI读取了原system偏好和revision，未恢复为公共默认。

## 宿主在线运行

- Codex CLI 0.160.1：真实会话加载安装后的skill和指南，运行未配置状态、禁用生成、无工具、已有图片导入、私人system偏好保存；输出图片与源逐字节一致，配置来源符合预期。
- Claude Code 2.1.287：安装和本地CLI可用；在线会话因当前测试环境周配额返回429，未完成模型执行回归。不能据此标为在线通过，也不能据此判断Skill不兼容。
- Kimi Code CLI 0.38.0：安装和本地CLI可用；在线会话因当前测试账户访问权限返回403，未完成模型执行回归。该版本非交互`--prompt`不能同时带`--auto`或`--yolo`，重试命令已修正后仍为账户403。

这些会话使用隔离的工作区与媒体配置，复用本机既有登录；并非三个全新账号。Claude/Kimi账户条件恢复后仍需补跑在线用例。工具能力取决于实际会话，不能从宿主名称推断一定有生图。

## 实际媒体与自动测试

macOS系统声音和火山复刻已完成真实短句生成；当前Codex会话实际调用内置生图，得到带透明像素的1536×1024 PNG，并通过plan→工具调用→回执→项目复制与SHA验收。图片工具调用由Agent完成，CLI未代替调用。此测试只证明接入路径和文件属性，不代替美术质量判断。

自动测试覆盖配置合并、权限收紧、并发写入、旧PCM输出、未完成语音流、图片特性/计费选择、跨会话计划、配置撤销、图片并发替换和发布对象检查。CI在Linux上运行；真实系统声音仅验证macOS，Windows/Linux的系统声音后端尚未实现。

## 可复现的最低检查

```sh
python scripts/capabilities.py status --config <一个空JSON文件> --explain
python scripts/capabilities.py image-status --config <禁止生图的JSON> --mode generate
python scripts/capabilities.py use-image --file <现有PNG> --out <项目>/配图/新文件.png
python -m unittest discover -s tests -v
```

实际图片工具验证按images.md从当前工具schema形成快照；没有工具时明确返回unavailable，不能用虚构工具冒充成功。没有凭证或授权的CI不会调用付费媒体服务。


---

## FILE: references/images.md

# 可选图片：已有素材与当前Agent生图

图片接入分两段：Agent观察当前工具、按用户授权调用；脚本解析选择、检查产物并保存到项目。脚本不模拟宿主工具、不借用其他Agent登录态，也不自动切换图片API。

## 先看任务，再看配置

已有图片直接用`use-image`导入。无须图片的代码动画跳过本页。新生图先读本次已加载规则中的明确偏好，再读本工具配置；用户已经要求生成时，按实际工具和既有授权执行，不再为填配置强行问一遍。

```sh
# S为本次实际加载的skill目录
python "$S/scripts/capabilities.py" image-status
python "$S/scripts/capabilities.py" use-image --file 原图.png --out <项目>/配图/素材.png
```

`preferences.image.mode`支持`unconfigured/off/existing/generate`，provider是当前工具的准确ID或auto。`off`是默认不生成的偏好，本次明确生成可覆盖；`policy.image_generation=deny`是禁止项，临时授权flags不能覆盖。将用户明确的「禁止」保存为policy，不只保存为mode。

首次缺配置时，只询问现有素材/允许当前工具生成/跳过。`skip --capability image --scope task`不落盘，`--scope user`表示长期手动启用。用户仅选择这次时不存成长期默认。既有语音配置升级后继续有效，新增图片能力保持未选择，不自动获准。

## 当前工具快照

Agent从当前会话已经暴露的工具清单（或宿主正式工具搜索）读取名称和schema，确认支持的操作，再写一份任务内快照。不能通过扫描Key、已安装skill或Agent名称推断。没有工具就写`tools: []`。

```json
{
  "host": "codex",
  "session_id": "本次任务唯一标识",
  "observed_at": 0,
  "tools": [{
    "id": "当前实际工具ID",
    "kind": "host",
    "operations": ["generate", "edit"],
    "reference_images": true,
    "transparent_background": true,
    "cost": "subscription",
    "network": "cloud"
  }]
}
```

示例不是能力声明：`observed_at`必须填写本次Unix时间，工具特性和ID必须来自本次实际schema；快照15分钟有效。host可为codex、claude-code、kimi、other，kind可为host或mcp。计费类型为subscription/paid_api/unknown/none；网络为cloud/local。订阅不代表无额度限制；不清楚计费时用unknown，不能填none。

三家宿主均走这份通用契约。某个Codex会话有image_gen，不代表所有Codex产品表面都有；Claude Code/Kimi若暴露合适MCP图片工具也可使用，若没有就导入现有图片或给出待制作素材说明。不得虚构这两家内置同名工具。

## 计划→宿主执行→验收

需求JSON：

```json
{
  "prompt": "用户确认的图片描述",
  "operation": "generate",
  "references": [],
  "transparent_background": true,
  "min_width": 512,
  "min_height": 512
}
```

改图用edit并提供参考文件；相对路径相对需求JSON。脚本验证参考图可解码并保存hash，之后变动会使旧计划失效。

```sh
python "$S/scripts/capabilities.py" image-plan --request 需求.json \
  --host-tools 当前工具.json --session 本次标识 --mode generate \
  --allow-image-generation --allow-cloud --out 执行计划.json
```

授权flags只表达用户已经给出的本次授权。云端参考图上传另需`--allow-reference-upload`；明确付费API需`--allow-paid-api`；未知计费需`--allow-unknown-image-cost`。长期允许可存入相应policy字段。项目只能设置deny，不能授予这些权利。禁止项先处理，多个已允许工具仍无法明确选择时返回needs_selection，不擅自猜平台。

拿到`host_action_required`后，Agent按该工具的真实schema调用；计划是语义要求，不是跨平台通用参数体。生成成功才写回执：

```json
{
  "status": "success",
  "plan_id": "执行计划中的ID",
  "session_id": "本次标识",
  "tool_id": "实际调用工具ID",
  "output_sha256": "实际输出文件SHA256"
}
```

保留实际工具调用记录作依据。回执是Agent提供的调用记录，不是平台签名认证；只读PNG元数据不能证明由哪个模型生成。

```sh
python "$S/scripts/capabilities.py" accept-image --plan 执行计划.json --receipt 回执.json \
  --host-tools 当前工具.json --session 本次标识 --file 宿主输出.png \
  --out <项目>/配图/正式素材.png --allow-image-generation --allow-cloud
```

验收重新核对当前授权、图片相关配置、工具、会话、参考图、文件hash、实际尺寸和透明像素。计划1小时有效；能力快照过期时先刷新，不能改旧计划假装仍有效。原图/旁车有任一存在时不覆盖；支持静态PNG/JPEG/WebP，需Pillow，工具不会自动安装。图片内容与参考身份仍要视觉核对，hash/尺寸不能代替看图。

通过后复制进项目并写相邻JSON，包含尺寸、透明性、SHA、工具ID、计划关联和`provenance: agent_reported_tool_call`。不要引用Agent缓存作为项目最终素材，也不要宣称已核实服务端未返回的模型名。

## 扩展与回流

添加图片API适配器时先选定真实供应商，再实现其鉴权、请求、输出和错误协议，并写成功/失败契约测试。一个自称OpenAI-compatible的URL不自动成为可用后端；本版没有通用API执行器或自安装器。现有MCP工具属于当前Agent工具通道，照其schema执行。

2026-10-08：P2建立选择→宿主动作→素材验收的接口。复用前读本页和供应商当前工具说明；遇到可重复失败补测试并修原逻辑，个人喜好只写私人配置。语音和图片各自启用，升级不会扩大已有授权。确定性验收与视觉质量结论分开记录。


---

## FILE: references/voice-model-review.md

# 语音复刻模型检查

平台记录中的`selection`保存用户听选的模型、语速、音色登记表引用与升级偏好。调用该平台时先运行`voice_review.py --provider <平台>`读取听选；本次显式模型优先于已存选择。周期更新保留`selection`，不能用官方候选覆盖个人选择。未具备通用供应商适配器时，沿用记录指向的已验证项目调用方式，不把查询工具说成合成工具。

用于复刻前检查与用户已授权的周期巡检。记录放在`capabilities.py`实际用户配置同目录的`voice-model-review.json`，不提交私人配置。

每个平台独立保存：
```json
{"providers":{"qwen":{"checked_at":"2026-10-15T12:00:00+08:00","models":[],"sources":[],"findings":"官方清单与账户实际可调用性分开记录"}}}
```

`checked_at`只在本次成功读取并核对官方资料后更新。失败用`last_attempt_at`、`last_error`记录，保留旧成功时间。`sources`保留来源URL、访问日期和相关事实；`models`记录准确ID、用途、官方支持情况与实测状态，不把普通TTS、声音设计、实时对话混为声音复刻。

豆包优先查火山豆包语音的声音复刻与合成文档；Qwen优先查百炼语音合成模型清单、声音复刻指南与API文档。榜单用作候选线索，不能充当公开API ID或账号可用性的证据。确认新旧接口是否迁移、参考音频要求、价格和模型弃用情况；搜索不到不等于没有更新。

每周检查只读官方资料和本地配置，更新记录并报告新增、弃用或限制变化。不得擅自充值、重新训练、切换默认或重复发起付费测试。用户授权测试后另记请求模型、回执、音频验收和听选反馈；只有实际试听与可靠调用证据足够时才建议改默认。

来源：2026-10-15用户要求每周检查豆包/Qwen更新，并在每次复刻时报告当前模型和上次检查时间。若官方资料与旧记录冲突，修改旧结论并保留更正依据；个人听选与公共能力分开。


---

## FILE: references/动画语法/t1_3b1b.md

# t1_3b1b · 3Blue1Brown 式数学／概念可视化

> 一句话语法：**黑底上只放「正在讲的那一个东西」，用平滑形变（Transform）把上一个概念直接变成下一个，颜色＝概念的名字，全片几乎不切。**
>
> 示范片：`scripts/engine/demos/t1_3b1b/`（渲染 `render.py --film demos/t1_3b1b`）（8s，3 镜头）· 总览 `assets/动画语法/t1_3b1b_总览.jpg` · 代码 `scripts/engine/demos/t1_3b1b/`

## 起手必查

1. **每个镜头写出「谁变成谁」。** 上一个对象和下一个对象各是什么（方格 → 圆、一条曲线 → 另一条、像素 → 神经元）。写不出变形对象的那一句，不用 t1，换 y5 或 y3。
2. **第一帧就是对象。** 坐标系、方格、曲线先出来，标题和公式后到；不要第 0 秒先 Write 一行标题。
3. **数屏上的字。** 同一时刻屏上要点不超过 2 条；第三条出来前，前面的要么变成图、要么收走。要点一条条 Write 成列表，就是黑底的 PPT。
4. **颜色表先写好。** 每个概念一个颜色，公式里的符号和画面里的对象同色；全片语义色不超过 4 种。
5. **wait 时静止。** 不加匀速慢推、呼吸、漂浮；镜头只在要看下一个对象时动，动完就停（见 ③「相机」）。

## ① 适用场景

- **用**：讲一个机制「怎么一步步变成另一个东西」——神经网络前向传播、注意力、矩阵变换、梯度下降、概率分布、算法流程。口播是「我们把这张图压平成一列」「每个像素乘上一个权重」这种**动作型句子**时最合适：每句话对应一次 Transform。
- **用**：观众需要「看见数学」——公式里的符号与画面里的物体一一对应（公式的 W 是蓝色，连线也是蓝色）。
- **别用**：产品发布、情绪/品牌片（黑底白线太冷、太慢）；数据真实走势（那是 t3 的活）；口播是观点、故事、金句时（没有可以「变形」的对象，硬上只剩装饰）。8 秒以内的快剪也不合适——3b1b 的原生节奏是一个动画 1–3 秒＋停 1 秒（见⑤），压到 8 秒 3 个镜头已经是上限。

## ② 画面构成

| 项 | 取值 | 依据 |
|---|---|---|
| 背景 | **纯黑 #000000** | Grant 自己的 `custom_config.yml`。网上流传的「深海军蓝 #0E1525」是营销博客的说法，不是原作 |
| 饱和度 | 色值照 manim 常量，再整体 **×1.5 饱和**（`DG.saturate`） | Grant 导出时 ffmpeg `saturation=1.5`；照原值用会发灰 |
| 主色（原值→×1.5 后） | BLUE_C `#58C4DD` · RED_C `#FC6255` · YELLOW `#FFFF00`（3b1b 版是纯黄，不是 CE 的奶黄 `#F7D96F`）· TEAL_C `#5CD0B3` · GREEN_C `#83C167` · GREY_A–E `#DDD/#BBB/#888/#444/#222` | 3b1b/manim `default_config.yml` |
| 颜色编码 | 一个颜色只代表一个概念，全片不换：本片 **黄＝激活/信号，蓝＝正权重，红＝负权重**，公式里的 `a` 是黄、`W`/`w` 是蓝 | 3b1b nn 第二集 part2.py：正权重 BLUE、负权重 RED |
| 线宽 | 默认描边 4（1080p 约 4px）；坐标/网络连线 2；网格主线 2、细分线 1 且不透明度 0.25 | manimlib `coordinate_systems.py` |
| 单位 | 画面高 = 8 个 manim 单位 → **1 单位 = 135px**（`DG.U`） | manim 默认 frame_height=8 |
| 神经元 | 白描边 2px；**填充不透明度 = 激活值**；半径 0.15 单位（≈20px），同层间距 0.25 单位；每层最多画 16 个，其余用 ⋮＋大括号 | `_2017/nn/part1.py` |
| 连线 | 从圆周到圆周；线宽 `3·(|w|/max)³`（本片 `0.6+3.2·|w|³` px），正蓝负红 | part2.py |
| 字体 | 公式 **Computer Modern**（CMU Serif，本工程 `CMU-rm/CMU-it`）；中文配思源宋体（与 CM 同为衬线、笔画对比接近） | custom_config：Text 字体 "CMU Serif" |
| 构图 | 一屏一个主体，居中或左右对称；标题/公式固定在上方 1/8（y≈110–150），不随相机动 | — |
| 形状语言 | 圆、方格、直线、大括号、箭头；**几乎不用发光**——「发光感」来自纯黑底上的高饱和细线，不是 bloom | 原作观察；需要强调时用 Indicate 染黄，不加光晕 |

## ③ 运动轨迹

- **缓动**：默认 `smooth = 6t⁵−15t⁴+10t³`（3b1b 版，两端速度和加速度都为 0；CE 版是 sigmoid，`MO.smoothCE`）。**几乎所有动画都用它**；linear 只给 Write、匀速旋转、ShowPassingFlash 的推进。`there_and_back` 给 Indicate，`rush_into/rush_from` 给「冲进/冲出」。
- **默认时长**：Animation run_time=1s，wait=1s。2023–24 年源码统计：显式 run_time 最常见 2s（481 次）＞3s（333）＞1s（187）＞4s（145）。
- **LaggedStart**：默认 lag_ratio 0.05；源码里最常用 0.1。实现：`MO.lagged(i, n, p, r)`（第 i 个占 `[i·r, i·r+1]`，总长 `1+(n−1)r`）。本片 100 个像素→神经元用 0.01（1.1s 走完），160 条连线用 0.006。
- **Write**：linear；<15 个子物件 1s，否则 2s；子物件间 lag = `min(4/(n+1), 0.2)`；每个字「先描轮廓、后填色」（`DG.math`/`DG.write`：lineDash 推进描边 → 后 60% 填色淡入、描边淡出）。
- **Transform**：两个形状重采样成同样点数、**起点对齐**（都从左上方向起、顺时针），逐点直线插值（path_arc=0）＋颜色插值。`DG.rectPts/circlePts/morph`。本片：方格→圆（像素→神经元），权重格→飞向一个神经元（加权求和）。
- **入场/出场**：FadeIn/FadeOut 带 shift（本片 24–40px，「从下往上」或「往上淡走」）；新层神经元从右侧 24px 淡入；被替换的东西缩成点并入「⋮」。
- **信号**：ShowPassingFlash（time_width 2）——把连线复制一份染黄、线宽 ×1.5，可见段 `[max(0,u−2), min(1,u)]`，u 从 0 到 3（`DG.flash`），按输入行 lag 0.04 错开。
- **相机**：MovingCameraScene 的 frame 动画，镜头动作是事件：停住 → 推到下一个要看的对象 → 停住。推法默认用 3b1b 原生的 smooth 一次推到（约 1s，`CAM.track` 的 push／to）；只在结论落地那一下用快推（0.28 秒推近 18–32%，重音，一段里一两次）；3D 场景环绕 0.5–3°/s（3b1b 默认 1°/s）只在讲空间关系时用。本片镜头 2 推向输出层（1→1.08）是事件推；镜头 1 绕网格 1→1.025 的匀速慢推是「每镜都慢推」的旧做法，新片不照抄。
- **wait 里静止**：原作在 wait 里通常是**静止的**——这是 3b1b 与发布会片最大的不同。不加匀速慢推、呼吸、漂浮来凑运动；动感来自下一次 Transform。

## ④ 转场（常用 4 种）

1. **Transform 接续（不切）**：上一镜末帧＝下一镜首帧，靠形变把旧对象变成新对象。本片镜头 1→2：100 个像素方格变成一列输入神经元，镜头 2 首帧与镜头 1 末帧逐像素相同。这是 3b1b 的头号转场，占绝大多数。
2. **镜头穿越（zoom through）**：相机绕一个物体指数推近（`zoom = Z^e`，感知速度恒定），物体圆周变成开口，里面是新画面。`TRANSITIONS.zoomThrough`，参数 `live:true`（旧镜头自己在 lt>时长时继续推相机，矢量重画不糊）、`r0`（物体半径）、`zoom ≥ 1100/r0`（否则开口盖不满屏、最后一帧跳）、`focus`（新画面主体先待在开口正中，e>0.55 才归位）。本片镜头 2→3：先把激活 0.95 的那个隐藏神经元描边染黄（「我们来看这一个」），再推进它 48 倍，0.75s。
3. **FadeOut(shift=UP) ＋ FadeIn(shift=UP)**：换话题时全部往上淡走、新内容从下淡入（`TRANSITIONS.fadeShift`）。
4. **ReplacementTransform 标题/公式**：旧公式的符号移动到新公式里同名符号的位置（TransformMatchingTex，3b1b 版默认 2s）；对不上的符号淡出淡入。

## ⑤ 节奏与文字

- **镜头时长**：原作是连续场景，单个动画 1–3s、后面 wait 1s；一个「镜头」（一个概念）常 8–20s。本片 8 秒 3 个镜头（2.6/2.8/2.6s）是**压缩版**，真用在口播里应拉长 2–3 倍。
- **与口播对位**：Grant 的流程是**先排动画、后录口播**（"I start by laying out all of the animations… then once I record the voiceover, the actual editing is like a day"）。所以对位规则是「一句话＝一个动画」：句子说出动作动词时动画开始，句末落定后 wait 约 1s 给观众看。
- **文字**：标题/提问在动作之前 Write 出来（先问后演）；公式与画面同时出现、同色；数值（0.95）跟着填充计数，不先于画面出现。中文一屏不超过一行标题＋一行注释。
- **FAQ 原则**："Every movement on the screen should be deliberate, with an identifiable purpose"——没有讲解目的的动作要删。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/t1_3b1b/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- 复用 skill：`engine.js`（时间轴、转场框架、`renderSolo`）、`render.py`、`PAINT.hex/cached`、`U.clamp/lerp/hash`。
- 改了引擎副本两处：段落可写 `dur`（秒）；转场可 `punch:0` 关掉拍点镜头冲击（讲解片不要那一下）。
- 新写、现已统一进库 `lib/diagram.js`（`window.DG`；`lerpPts` 改名 `morph`，相机归 `CAM`）：色板＋`saturate(×1.5)`、`camera/toScreen`、`rectPts/circlePts/lerpPts/shape`（Transform）、`neuron/edgeEnds/edge`、`flash`（ShowPassingFlash）、`indicate`、`circumscribe`、`layout/math/write`（公式排版＋Write）、`brace`。
- 新写 `lib/motion.js`（`window.MO`，三种风格共用）：`smooth/smoothCE/thereAndBack/rushInto/rushFrom/doubleSmooth`、`lagged`（`count/fmt/tabular` 收进库后在 `TY`）。
- 新写转场（已进 `transitions.js`）：`zoomThrough`、`fadeShift`。
- 关键参数：神经元 r=17/22/32px；镜头 3 讲的是**隐藏层**神经元（它的 100 个权重才能画成 10×10 图；输出神经元连的是隐藏层，不是像素——审片抓到的逻辑错）；连线 alpha 0.7–0.85；信号黄线 3–4.5px；Write 字号 58（标题）/64（公式）。
- 字体：`scripts/font_subset.py` 按片中用字子集化思源宋（全量 25MB → 300KB）；CMU 从 jsDelivr `bitmaks/cm-web-fonts@master/font/Serif/` 取 woff（注意是 `font/` 不是 `fonts/`）。

## ⑦ 代表作品与一手参考

- 代表作：3Blue1Brown《But what is a neural network?》（2017）、《Essence of linear algebra》、2024《Transformers》系列。
- https://github.com/3b1b/videos/blob/master/custom_config.yml （背景 #000、CMU Serif、saturation 1.5）
- https://github.com/3b1b/manim/blob/master/manimlib/default_config.yml （色值）
- https://github.com/3b1b/manim/blob/master/manimlib/utils/rate_functions.py （smooth 等）
- https://github.com/3b1b/manim/blob/master/manimlib/animation/creation.py （Write/ShowCreation 参数）
- https://github.com/3b1b/videos/blob/master/_2017/nn/part1.py 、part2.py （神经元与权重画法）
- https://github.com/ManimCommunity/manim/blob/main/manim/utils/rate_functions.py （CE 版对照）
- https://www.3blue1brown.com/faq （"Avoid pointless animations"）
- https://www.dwarkesh.com/p/grant-sanderson （先排动画后录口播）

## ⑧ 最容易做错的 3 件事

1. **把「发光」当成 3b1b 的标志去加 bloom、加深蓝渐变底。** 原作是纯黑底＋高饱和细线＋×1.5 饱和，几乎没有光晕。加了光晕就成了「科技感 PPT」。
2. **全用 linear 或普通 ease，动画又快又多。** 默认必须是 smooth（五次多项式），一个动画 1–3s 后停 1s；每个动作要对应口播里的一个动词。
3. **颜色编码中途变卦／颜色太多。** 一个颜色＝一个概念，公式里的符号和画面里的物体同色；超过 3–4 种语义色观众就记不住。

## qa 数字（skill `scripts/qa.py`，2026-10-04，审片前）

| 镜头 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| t1_s1 | 1.83 | 17.7 | 0 | 1.5/2.4 | ✓ |
| t1_s2 | 7.1 | 0.0 | 0 | 2.2/3.1 | ✓ |
| t1_s3 | 3.26 | 0.0 | 0 | 1.0/2.2 | ✓ |

## 修订（独立审片 → 改一轮，2026-10-04）

审片 agent 只看成片，t1 提了 2 条 🔴、2 条 🟡：

| 审片意见 | 改法 |
|---|---|
| 🔴 逻辑错：镜头 3 把输出神经元「猫」的权重画成 10×10 像素模板，但输出层连的是隐藏层 | 改成推进**激活 0.95 的隐藏层神经元**（3b1b 原片讲隐藏层就是这样把权重画成图），结论「像猫脸 0.95」与镜头 2 里它的亮度一致；公式 a⁽¹⁾ 本来就指隐藏层，不用改 |
| 🔴 结论没有停留，0.92 在最后 0.1s 才数到；图例提前淡出 | 镜头 3 时间轴整体前移：1.65–2.0s 数到 0.95，Indicate 到 2.3s，**停 0.6s**；图例留到片尾 |
| 🟡 推镜前停留太短、新标题出来时挂着粗连线残影 | 推镜前先描黄目标神经元 0.3s；开口外旧画面改为 p 0.45–0.8 退完；新标题 0.75s 才开始写 |
| 🟡 8 秒塞 5 个概念 | 保持 8 秒（任务要求），卡片⑤写明真用时拉长 2–3 倍 |

另：镜头 1 落定后的神经元改用真圆画（原来是 48 边形），镜头 1 末帧与镜头 2 首帧**逐像素相同**（实测差值 0）。

修订后 qa：

| 镜头 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| t1_s1 | 1.9 | 15.8 | 0 | 1.6/2.7 | ✓ |
| t1_s2 | 8.41 | 4.2 | 0 | 2.1/2.8 | ✓ |
| t1_s3 | 2.66 | 15.1 | 8 | 0.9/2.0 | ✓ |

t1_s3 的 8 个「跳变」在 lt 1.06–1.23s（像素图整体滑到权重图上）和 1.51–1.54s（100 格收拢）——看过逐帧，是有意的大位移，不是穿帮；15% 静止帧对来自结尾 0.6s 的停留（3b1b 的 wait，有意为之）。


---

## FILE: references/动画语法/t2_keynote_ui.md

# t2_keynote_ui · 发布会式界面与渐变动效

> 一句话语法：**一屏一件事，产品本身（截图、录屏、实物）当主角，名词和数字在口播说到时落定；字收紧，弹簧无回弹或轻回弹。** 光斑渐变底、毛玻璃卡、渐变字、居中模糊浮现、装饰漂浮都是可选包装，慎用（见「起手必查」）。
>
> 示范片：`scripts/engine/demos/t2_keynote_ui/`（渲染 `render.py --film demos/t2_keynote_ui`）（8s，3 镜头）· 总览 `assets/动画语法/t2_keynote_ui_总览.jpg` · 代码 `scripts/engine/demos/t2_keynote_ui/`

## 起手必查

1. **这一套最容易读成 AI 模板。** 光斑渐变底＋毛玻璃卡＋渐变字＋居中从模糊里浮出＋卡片漂浮，五样一起上，观众一眼认出是模板。开工前先问：有没有真实的产品截图、录屏、实物照片？有，就让它满幅当主画面并推近到要讲的那一块，光斑和玻璃卡不用；五样包装一支片子最多挑两样。
2. **截图要大。** 有截图的镜头，截图宽度 ≥ 画宽 80%（竖屏 ≥ 90%），口播讲到截图里看不清的那一块时再推近过去（默认缓推约 0.9 秒；那一块是揭晓、对比结果时才快推 0.28 秒）。一张截图最多推一两次，推进去之后拉回整张或横移到下一块。一张小卡漂在大片光斑上，就是第四种做坏方式「死背景」。参数化片段 t2 默认就是这样：截图满幅铺开（等比不裁，四周垫同图的压暗模糊版），highlight 那一刻推过去（默认缓推，spec 顶层的 `data` 里写 `"camera": "snap"` 才快推），连着两张截图之间同倍率横移；旧的玻璃卡要显式写 `data.frame: "glass"`。自己写镜头用 `CAM.track`（镜头动作表）和 `MD.cover`（满幅＋焦点＋推近），动作怎么选见 `../镜头语言.md`。
3. **数版式。** 把分镜里每一屏的版式写出来（标题屏、三卡并排、大数字、截图卡），同一种连续出现 ≥2 屏就换一种：截图推近、数字砸入、前后对比。「标题 → 三张功能卡 → 大数字」整片循环，就是翻页 PPT。
4. **落定后停住。** 不加卡片漂浮、不用匀速慢推填停顿；下一个动作放在口播说到名词或数字的那一刻。数字讲的是刚才那张截图里的事（两次计时之比、这一页的结论），number 写 `data.over: true`：镜头拉回整张截图、截图压暗、数字砸在上面，不切到光斑底单独一屏。
5. **配色跟产品走。** 底色和强调色取产品自己的品牌色，不默认紫蓝青光斑；讲坏消息、严肃事件、非发布题材时不用这套深色发布会底。

## ① 适用场景

- **用**：产品/功能发布、版本更新、「三个新功能」、价格与参数公布、开场品牌片、视频里的「这个产品是什么」段落。口播是**名词＋数字**（「Plover 2」「延迟 320 毫秒」「100 万 tokens」）时最合适：一句一屏，名词出现时字浮出，数字说到时落定。
- **用**：需要把界面截图讲清楚——截图满幅，推近到要讲的那一块；放进玻璃卡、在 3D 里转正是可选包装，慎用。
- **别用**：讲机制原理（玻璃和光斑不承载逻辑，用 t1）；讲数据走势（用 t3）；严肃事故/财报坏消息（这套语言自带「好消息」的情绪）；内容本身没有一个能放大的「主角」时（只剩空镜光斑）；科普、故事、新闻这类非发布题材，别拿这套底当通用模板。

## ② 画面构成

| 项 | 取值 | 依据 |
|---|---|---|
| 底色 | 近黑：本片 `#050508`；Apple `#000/#161617/#1d1d1f`；Linear `#08090a`（上一级 `#0f1011/#141516`，正文 `#f7f8f8`，描边 `#ffffff14`） | 两家官网 CSS 实测 |
| 光斑（可选，慎用） | 4 团径向渐变 screen 叠加 → 1/4 尺寸上模糊 90px → 放大铺满 → 叠 3.5% 静态颗粒防色带。色相走 Stripe 一系：紫 `(150,90,238)`、蓝 `(56,104,255)`、青 `(120,214,255)`、一点暖红 `(255,96,84)`；中心再压一层 38% 黑径向渐变给白字让对比 | Stripe 2021 渐变 `#a960ee #ff333d #90e0ff #ffcb57` |
| 光斑运动（可选） | 每团漂移振幅 90–260px、周期 9.5–13s，**避开 5s 周期**（HIG：避免 ~0.2Hz 持续摆动） | Apple HIG Motion |
| 玻璃卡（可选，慎用） | 背景取样模糊 40px（Apple 导航 `saturate(180%) blur(20px)`，NN/g 说越大越好）＋白 7.5% 填充＋顶部 14% 白渐变受光带＋1.5px 渐变描边（左上亮、右下暗）＋大阴影（blur 70–80，y+30–40，α0.5） | apple.com globalheader.css；NN/g Glassmorphism |
| 圆角 | 卡片 36px；**同心圆角**：内部图标底圆角 = 36 − 内边距 14 = 22 | WWDC25「子圆角 = 父圆角 − padding」 |
| 字体 | Inter（SF Pro 最接近的开源字，Linear 用 Inter）；中文思源黑。标题 600 字重、**大字号字距收紧 −0.02 ~ −0.03em**（`T2.track`） | Apple 96px −0.015em、Linear 64px −0.022em、OpenAI 64px −0.03em |
| 文字层级 | 白 `#f5f5f7` 主、`rgba(235,235,245,.6)` 次、`#a7a7b4` 眉题（字距 +6px）；产品名可用白→淡紫→淡青横向渐变（可选，慎用：渐变字和光斑一起上就是模板） | Apple 官网层级惯例 |
| 构图 | 一屏一个焦点；有截图时截图满幅（宽 ≥80%）并推近到要讲的那块；居中对称的三卡并排（等宽 480、间距 52）只用于没有截图的功能清单；大数字占画面宽 55% 以上 | — |
| 形状语言 | 圆角矩形、胶囊、细线图标（圆头等线宽，SF Symbols 气质，`UI.icon`） | — |

## ③ 运动轨迹

- **弹簧（主力）**：SwiftUI duration＋bounce 参数化，`MO.spring(t,{duration,bounce})`：mass=1、stiffness=(2π/d)²、damping=4π(1−bounce)/d → 阻尼比 ζ=1−bounce。**默认 bounce 0**（最通用）；0.15 利落几乎不弹（本片卡片入场 d=0.75、气泡 d=0.5）；0.3 明显弹；>0.4 对 UI 夸张。`.smooth/.snappy/.bouncy` 都是 d=0.5。
- **曲线（非弹簧）**：apple.com 导航 `.32s cubic-bezier(.4,0,.6,1)`；本片字的浮现用 CSS `ease`=`(.25,.1,.25,1)`（`MO.appleOut`）；Linear 主力 ease-out-quad `(.25,.46,.45,.94)` .16s；Stripe 建议 <500ms、`(.2,1,.2,1)`。`MO.bezier(x1,y1,x2,y2)` 通吃。
- **字的入场**（居中模糊浮现是可选做法，慎用；全片每屏都这样浮出就成了模板）：模糊 18–26px → 0、上移 16–40px → 0、透明 → 1，0.7–1.0s（`TY.blurIn`）。眉题 → 产品名 → 副标题依次错开 0.2–0.4s。
- **卡片入场**：从下方 170px、绕 Y 轴 ±0.55rad（≈31°，两侧卡朝外）、缩放 0.9 → 弹簧落位；三张错开 0.1s。3D 用 `UI.persp`（竖条切片透视，persp 1800px；Stripe 用 600、Linear 用 1000）。
- **镜头与停顿**：落定后停住，不加装饰漂浮，不用匀速慢推填停顿。镜头只在口播讲到截图上看不清的那块时动：默认缓推约 0.9 秒推到那块、0.7 秒移到下一块；揭晓结果、两个数对比时才快推 0.28 秒；数字或大字砸入 0.17 秒（1.55→0.94→1.0）；停多久按口播。推进去之后拉回整张截图或移到下一块，不一镜接一镜只往里推。示范片里的卡片漂浮 7px（`MO.float`）和相机匀速推 1→1.045 是旧做法，新片不照抄。
- **计数**：卡片落定后 0.25s 起 0.9s（同一个数只数一次——展开成全屏后沿用「100万」，不再从 0 重数）；`easeOutExpo`（CountUp.js 默认缓动）——最后一位慢慢落定；数字**等宽排布**（`TY.tabular`，Canvas 不能开 tnum，不排会抖）。
- **光扫过**：斜 −20°、宽 110–140px 的亮带 0.8–0.9s 扫过；在文字离屏上用 `source-atop`（只亮在字上），在卡片上用 `lighter`；三张卡按各自屏幕位置算进度 = 同一道光。

## ④ 转场（常用 5 种）

1. **模糊推进（blurPush）**：旧画面缩到 0.92＋模糊 24px＋淡出，新画面从 1.06 带模糊落到 1.0 清晰，0.55s，`ease`。**底下先垫一层放大 1.08 的重模糊旧画面**，缩小的画面四周才不露黑边。本片镜头 1→2。
2. **共享元素展开（expandRect）**：（新画面第一帧就**不透明**装进卡片——卡片是半透明的，任何溶接都会看到新旧两层字叠在一起）被选中的卡片（先放大到 1.06、两侧卡后退变暗到 45%）从自己的屏幕矩形展开成全屏，圆角 38→0，弹簧 d=0.55 bounce 0；新画面一开始就按卡片大小缩放装在卡里。**选中卡在展开前停止漂浮**，转场才从一个稳定矩形起跳。本片镜头 2→3。
3. **匹配剪辑**：前后两镜同一物体同一位置（产品名 → 卡片标题位置）。
4. **遮罩擦除/光扫切**：一道光扫过时在光带后面换画面。
5. **折射代替淡入淡出**（Liquid Glass）：元素出场时逐渐改变折射/模糊强度，而不是直接降透明度（本片字的模糊浮现即此思路）。

## ⑤ 节奏与文字

- **镜头时长**：发布会演讲一屏常 5–8s（Jobs 2007 iPhone 70 秒 9 屏≈7.8s/屏）；产品片快剪 1.5–3s。本片 2.6/3.0/2.4s。
- **一屏一件事**：一个名词、一个数字、一张卡。密集段落后放一屏空的给观众喘气（Presentation Zen 说的 counterweight）。
- **与口播对位**：名词说出前 0.2–0.3s 字开始浮现（浮现本身要 0.7s，说到时正好清晰）；数字在口播说出数值时**落定**——计数起点 = 说数字时刻 − 计数时长；三卡依次入场对应「第一、第二、第三」。
- **文字**：标题 ≤6 个字或一个产品名；副标题一句话 ≤16 字；卡片：标题 4 字＋一行说明＋一个大数字＋单位（小一号、灰一级）。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/t2_keynote_ui/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- 复用 skill：`engine.js`、`render.py`、`PAINT.cached/hex`、`U.rng`。
- 新写、现已统一进库 `lib/ui.js`（`window.UI`）：`mesh`（光斑底）、`grainTex`、`backdrop`（模糊副本，毛玻璃取样）、`shadow`（只画影子）、`glass`（毛玻璃卡）、`sheen`（光扫过，`comp` 可选）、`persp`（绕 Y/X 轴伪 3D）、`icon`、`rr/rrPath`、`scratch`。
- `lib/motion.js`：`spring/smoothSpring/snappy/bouncy`、`bezier/appleOut/emphasized`、`float`；数字与文字在 `lib/typo.js`：`TY.count/tabular`、`TY.blurIn`（实验时叫 MO.textIn）。
- 转场（实验时在 `transitions_info.js`，现已进 `transitions.js`）：`blurPush`、`expandRect`。
- 性能：每帧画一次光斑（1/4 尺寸）＋一次背景模糊副本，均 40–60ms/帧（qa 带 GPU flush）；8 秒 60fps 渲完约 1 分钟。
- 坑（已修进库里）：①**blur 会从画布外拉进透明像素**，画进不清空的离屏会逐帧累积，qa 报确定性 ✗——先垫一层不模糊原图；②透视切片相邻重叠 0.75px 在半透明纹理上出一条条纹——切片边界取整像素首尾相接，并先画进离屏再整体按 alpha 贴回；③`UI.sheen` 内部设了合成模式，会盖掉外面设的 `source-atop`，所以做成参数。

## ⑦ 代表作品与一手参考

- 代表作：Apple iPhone/Apple Intelligence 发布片与 apple.com 产品页；OpenAI GPT-4o / o 系列发布视频；Linear 官网与 Linear Release 视频；Stripe 2020–21 官网渐变。
- https://developer.apple.com/videos/play/wwdc2023/10158/ （Animate with springs：duration/bounce）
- https://developer.apple.com/videos/play/wwdc2018/803/ （Designing Fluid Interfaces：从 100% 阻尼起步）
- https://developer.apple.com/videos/play/wwdc2025/219/ （Meet Liquid Glass）
- https://developer.apple.com/design/human-interface-guidelines/materials 、/motion 、/typography
- https://www.nngroup.com/articles/glassmorphism/
- https://web.archive.org/web/20211015000000/https://stripe.com/ （渐变色值）
- https://stripe.com/blog/connect-front-end-experience （<500ms、曲线）
- https://linear.app/now/how-we-redesigned-the-linear-ui （LCH 色彩、Inter）

## ⑧ 最容易做错的 3 件事

1. **玻璃后面没东西。** 毛玻璃只模糊它后面的内容；深色纯底上的「玻璃」就是一块灰矩形。先画有色彩、有起伏的光斑，再按卡片屏幕位置取样模糊。
2. **弹簧太弹、动作太多。** bounce 默认 0，入场最多 0.15–0.3；>0.4 立刻廉价。一次只动一组东西。
3. **大字没收紧字距、光斑颜色发脏。** 64px 以上 −0.015～−0.03em；光斑每团颜色各占一块（screen 叠加＋大模糊），别把多色线性平均成灰紫泥。

## qa 数字（skill `scripts/qa.py`，2026-10-04，审片前）

| 镜头 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| t2_s1 | 0.58 | 35.4 | 0 | 39.8/51.4 | ✓ |
| t2_s2 | 2.62 | 8.5 | 0 | 60.2/65.0 | ✓ |
| t2_s3 | 1.84 | 9.6 | 0 | 44.3/51.0 | ✓ |

说明：t2_s1 的「静止帧对 35%」来自示范片的光斑漂移和 4.5% 匀速推（旧做法），每帧变化低于 qa 的像素阈值（>12 级），隔 1 秒取两帧（成片 1.6s vs 2.6s）有 26.8% 的像素变化超过 12 级、78% 超过 4 级。静止帧对高低都不说明好坏：解说片大段停住是对的，匀速慢漂的片子静止帧对很低照样像翻 PPT。

## 修订（独立审片 → 改一轮，2026-10-04）

| 审片意见 | 改法 |
|---|---|
| 🔴 2.55–2.75s、5.6–5.85s 转场四周露黑边 | blurPush / expandRect 底下垫一层放大 1.08、模糊 30px 的旧画面 |
| 🔴 卡片展开时「长期记忆」「100万」两层叠影；展开后又从 0 重数 | 新画面第一帧不透明装进卡片；全屏页沿用「100万 tokens」同一口径，不重数 |
| 🔴 6.95s 计数一帧从 999,023 跳到 1,000,000，「tokens」被挤 | 随上条删掉重复计数；单位按三段实测宽度排版，不再贴字 |
| 🟡 落版只出现 0.4s、y≈1020 出安全区 | 落版 1.2–1.8s 浮现、停 0.6s，y=972；对话面板整体上移 65px |
| ⚪ 卡片「100万」与全屏「1,000,000」口径不一 | 统一为「100万」 |

修订后 qa：

| 镜头 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| t2_s1 | 0.58 | 35.4 | 0 | 39.5/51.6 | ✓ |
| t2_s2 | 2.62 | 8.5 | 0 | 57.2/59.9 | ✓ |
| t2_s3 | 0.97 | 15.4 | 0 | 43.0/48.7 | ✓ |

（转场冒烟：blurPush 最慢约 137ms/帧，含两次全屏模糊。）


---

## FILE: references/动画语法/t3_finance_chart.md

# t3_finance_chart · 财经数据图表动画

> 一句话语法：**先搭坐标系、再让数据「长」出来、最后只标一件事；一个颜色讲主角、其余变灰；数值永远诚实（柱从 0 起、单位和来源写在图上），动画只决定「怎么出现」，不改变「是多少」。**
>
> 示范片：`scripts/engine/demos/t3_finance_chart/`（渲染 `render.py --film demos/t3_finance_chart`）（8s，3 镜头，数据全部虚构，每镜右下角「示意数据」）· 总览 `assets/动画语法/t3_finance_chart_总览.jpg` · 代码 `scripts/engine/demos/t3_finance_chart/`

## 起手必查

1. **每张图先写出它的那「一件事」。** 标题就是这句结论，标注只标它；写不出这一句的图不做，改用一个大数字或换语法。
2. **数字口径能互推。** 标题里的倍数要能从图上的数算出来（a ÷ b 写在标注里）；两镜之间的同一个数必须对得上；「涨到」和「涨了」分清。
3. **数据长出的时刻对口播里那个词。** 柱状图写多个 bar cue，各带 `data.index`，让每根柱子在说到它时才长；不要第 0 秒先出标题、再一口气全长完。
4. **落定后停住。** 数字落定后至少停 0.5 秒，不加匀速慢推；要看局部就在口播点到那里时缓推过去（约 1 秒，Heer & Robertson：一步约 1s、缓入缓出），最关键的那个数才快推 0.28 秒；或用 `zoomThrough` 推进到那个点。
5. **同一版式不连用 3 张以上。** 细红线＋标题＋图连续 3 张就是翻报表；中间插一次推进到局部、一个砸入的大数字，或切回真实素材。
6. **图表留在片子的世界里。** 图表镜头的底和前后镜头同色系：深色片写 `theme: "dark"`，或者把片子的底色写进 `safe.fill`（图表底自动跟它，深色换浅字）；白底报表只用在本来就是白纸、网页的片子里。更好的是把图表画在片子世界里的物上：`--alpha` 出透明片段，贴到画里的屏幕、黑板、一张纸上。夜景片里突然切一张白底折线图、顶上一行固定标题，审片会说「和全片断开」。

## ① 适用场景

- **用**：营收/利润/用户数的增长、股价走势、市场份额排名变化（bar chart race）、地区对比（地图着色）、某个事件前后的拐点。口播里出现**具体数字、时间、比较**（「五年涨了 8.7 倍」「2023 年 3 月之后」）时。
- **用**：需要「可信」的段落——观众会截图转发、会较真。
- **别用**：只有一个数（直接大字报，用 t2 的计数）；数据本身不可靠或你不愿标来源时（宁可不做图）；讲原理（用 t1）。

## ② 画面构成

| 项 | 取值 | 依据 |
|---|---|---|
| 底 | 白 `#FFFFFF`（经济学人网页图）；或 FT 三文鱼粉 `#FFF1E5`；深色片用 `theme: "dark"`（`#0E1116` 底、浅字、青色主柱） | Economist 2017 图表风格指南；FT o-colors 源码 |
| 版式 | **顶部细红线（8px）＋左上红色小旗（96×22）＋粗体标题（一句结论）＋副标题（指标、单位）＋左下来源** | Economist 风格指南版面示例 |
| 主色板 | ECON RED `#E3120B`、蓝 `#006BA2`、青 `#3EBCD2`、绿 `#379A8B`、黄 `#EBB434`、灰 `#758D99`、黑 `#0C0C0C` | Economist 图表色板 |
| 强调法 | **一个颜色讲主角，其余变浅灰**（本片：最后一根柱保持蓝，其余过渡到 `#C6D2D8`） | Datawrapper「用灰压住次要数据」 |
| 网格 | 只有水平网格，细灰（本片 α0.13、1.5px）；**只有零基线是黑实线**（3px）；y 轴刻度值放右侧网格线上方 | Economist 风格指南 |
| 字体 | 经济学人用 Econ Sans（Cnd）；本片用 Roboto Condensed（数字）＋思源黑（中文）。标题 700、副标题/轴 400；轴字最小、来源最小最浅（75% 黑） | 同上 |
| 涨跌色 | **中国大陆 A 股：红涨绿跌**（本片）；香港与欧美：绿涨红跌。面向中文观众必须在图上写明「红涨绿跌」；色盲友好替代：蓝/橙＋▲▼符号 | Jiang 等 2014（JBDM）；Bloomberg 终端色盲模式 |
| 线宽 | 主数据线 5px（本片）、均线 4px；标注引线 2px | — |
| 形状语言 | 矩形柱、折线＋末端圆点、K 线实体＋影线、小圆点＋引线标注 | — |

## ③ 运动轨迹

- **顺序（staging）**：版式 0–0.5s → 网格从左往右逐条画出（lag 0.12，easeOutQuint）→ x 轴标签依次淡入上移 → 数据 → 强调色变化 → 标注。每阶段约 0.5–1.3s。Heer & Robertson 2007：复杂变化要分阶段、一律缓入缓出、单步「需要多长就多长」约 1s；先坐标轴后数据是行业惯例（无实证研究，但它让观众先知道「尺子」再看「量」）。
- **柱**：从 0 基线长出，easeOutQuint，依次错开（lag 0.22，共 1.3s）；数值标签跟着柱顶走、同步计数（`CH.bars`）。
- **折线**：按 **x（时间）** 推进画出，不按弧长——时间匀速流过，陡峭段自然画得快，读得出「暴涨」；头部 9px 圆点＋价格标签跟随（等宽数字）；面积渐变 α0.14→0。本片 1.5s，smooth（最后一个价格「落」在点上）。D3 官方示例是 5000ms linear，适合独立图表，视频里压到 1.5–2s。
- **标注**：在线头**经过**事件点的那一刻触发（`tHit` 由缓动反函数算出）——圆点弹出（spring d0.45 bounce0.25）＋一圈脉冲 → 0.12s 后引线画出 → 0.3s 后文字淡入。**一镜只标一件事**。
- **K 线**：逐根出现（lag 0.06，0.2–1.3s），实体从开盘价长到收盘价、影线随后展开；成交量柱同步；右上价格跟着「最新出现的那根」滚动，颜色按相对区间起点的涨跌。
- **数字**：count-up 用 easeOutExpo（CountUp.js 默认 2s；视频里 0.9–1.3s）；所有滚动数字等宽排布防抖。
- **相机**：图表落定后相机停住，不加匀速慢推；镜头动作放在口播点到某个数据的那一刻：缓推约 1 秒推近，或 0.7 秒移到下一组数据；全片最关键的那一两个数才快推 0.28 秒；推近转场期间相机继续矢量推近（不放大位图）。示范片每镜匀速推 1→1.03 是旧做法，新片不照抄。
- **排名赛跑（本片未用）**：D3 官方 bar chart race 每关键帧 250ms、帧间线性插 10 帧、显示 12 根；换位约 0.5s；名次变化要错开，避免所有柱同时上下乱跳。

## ④ 转场（常用 5 种）

1. **面板横推（slidePush）**：新面板从右推入、旧面板向左推出，中间一道品牌红竖条领路，0.5s，`cubic-bezier(.7,0,.2,1)`。本片镜头 1→2。新面板在推入过程中就开始搭版式（红线生长、标题浮现）。
2. **推进到局部（zoomThrough，live＋bScale0）**：相机绕最新数据点推近 6 倍（旧镜头自己矢量重画），新画面（最近 20 日 K 线）从 0.6 倍溶进来，主体（最新一根 K 线）对准推进点。本片镜头 2→3。没有圆形开口时一定要设 `bScale0`，否则新画面会像一张浮在中间的小卡片。
3. **图表间形变（morph）**：同一数据换图形（柱→点→线），先移动到位、再变形（Heer & Robertson：散点→柱先横移再变形；堆叠→分组先改宽再落下）。**不同指标之间不要 morph**（营收柱变成股价线会暗示二者同量纲）。
4. **坐标轴重标**：数据范围变了先变刻度（旧刻度淡出、新刻度淡入），再动数据。
5. **硬切＋版式不动**：同一版式换一张图，红线/标题位置不变，只换内容——经济学人视频最常用。

## ⑤ 节奏与文字

- **镜头时长**：一张图 2.5–6s；本片 2.8/2.7/2.5s 是压缩版（真用时一张图配一到两句口播）。叙事结构：铺垫（Establisher）→ 引发 → 高潮（Peak）→ 收束（Amini 等 2015，50 支专业数据视频）。
- **与口播对位**：数字**说出时正好落定**——柱长完、标签停在 107.9 的那一刻对上「一百零七点九亿」；标注在线头经过事件时弹出，对上「2023 年 3 月发布大模型之后」。所以先定口播时间点，再倒推动画起点。
- **文字**：标题写结论（「营收五年涨到原来的近 9 倍」——**「涨到」不是「涨了」**：8.7 倍是涨到原来的 8.7 倍＝涨了 7.7 倍，审片抓到过），副标题写指标与单位（「年营收，亿元」）；倍数要能从图上数字算出来（107.9÷12.4=8.70）；轴不从 0 时写在副标题（「纵轴未从 0 开始」）；来源一行左下；虚构数据右下「示意数据」角标每镜都在。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/t3_finance_chart/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- 复用 skill：`engine.js`、`render.py`、`U.rng`（虚构数据全部种子生成，可复现）、`PAINT.hex`。
- 新写 `lib/chart.js`（`window.CH`）：`lin`（比例尺，带 `inv`）、`ticks`（1/2/2.5/5×10ᵏ 刻度）、`grid`（网格逐条画出、零线加粗、刻度值右置）、`xLabels`、`bars`（从 0 长出＋同步计数＋高亮/变灰）、`line`（按 x 推进、头部点、面积）、`yAt`、`candles`（逐根 K 线，涨跌色可配）、`callout`（点→引线→文字）、`tag`（红色小旗）、`demoBadge`（示意数据角标）、`mixHex`。
- `lib/motion.js`：`lagged`、`quintOut/expoOut`（实验时叫 easeOutQuint/easeOutExpo）、`spring`（标注圆点）；`TY.count/tabular/fmt`。
- 转场（已进 `transitions.js`）：`slidePush`、`zoomThrough`（live、bScale0、focus）。
- 事件触发时刻：`tHit = 起点 + 时长 × smooth⁻¹(事件x占比)`（二分求反函数），标注永远和线头同步，改了线的时长不用手调。

## ⑦ 代表作品与一手参考

- 代表作：The Economist 网页图表与视频；FT 图表；Bloomberg Originals / Quicktake 的数据段；Flourish 的 bar chart race。
- Economist 图表风格指南 2017（镜像）：https://sa.ipaa.org.au/wp-content/uploads/2026/02/Economist-CHARTstyleguide_20170505.pdf
- FT 色板源码：https://unpkg.com/@financial-times/o-colors/src/scss/_palette.scss
- Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics：https://idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf
- D3 bar chart race：https://observablehq.com/@d3/bar-chart-race-explained
- Correll 等 2020（截断坐标轴的夸大效应，断轴标记也救不回来）：https://arxiv.org/abs/1907.02035
- Datawrapper：柱从零 https://www.datawrapper.de/academy/why-our-column-and-bar-charts-start-at-zero ；双轴 https://www.datawrapper.de/blog/dualaxis ；色盲 https://www.datawrapper.de/blog/colorblindness-part2
- 红涨绿跌的文化差异：https://onlinelibrary.wiley.com/doi/10.1002/bdm.1800
- CountUp.js（easeOutExpo、2s）：https://github.com/inorganik/countUp.js

## ⑧ 最容易做错的 3 件事

1. **截断坐标轴。** 柱状图一律从 0；折线和 K 线可以不从 0，但要在图上写明。Tufte 的 Lie Factor（图上效应÷数据效应）超出 0.95–1.05 就算失真。
2. **颜色太多、全部都是主角。** 一个颜色讲故事，其余变灰；红绿含义面向谁要写清（A 股红涨，欧美红跌）。
3. **动画太花读不出数。** 不要弹跳柱、3D 柱、旋转饼图；分阶段、缓入缓出、一步约 1s；数字落定后至少停 0.5s 让人读。

## qa 数字（skill `scripts/qa.py`，2026-10-04，审片前）

| 镜头 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| t3_s1 | 1.39 | 0.0 | 3 | 1.3/1.9 | ✓ |
| t3_s2 | 2.37 | 4.7 | 0 | 1.9/2.8 | ✓ |
| t3_s3 | 0.96 | 0.0 | 0 | 1.6/2.3 | ✓ |

说明：t3_s1 的 3 个「跳变」在 lt 2.10/2.20/2.27s，正是四根柱同时由蓝变灰（高亮主角）和标注弹出的那几帧——有意的大面积变化，不是穿帮。

## 修订（独立审片 → 改一轮，2026-10-04）

| 审片意见 | 改法 |
|---|---|
| 🔴 标题「涨了近 9 倍」与标注 8.7 倍口径错（应为「涨到」） | 改为「营收五年涨到原来的近 9 倍」；股价页同口径「涨到原来的 7.5 倍」 |
| 🔴 月线终点 ¥268 与日 K 286.40 对不上（推镜推的就是这个点） | 月线末点 = 最新价 286.4，倒数第二个月收盘 = 日 K 起点 242；**两镜之间的数字必须能互相推出来** |
| 🟡 5.6s「¥268」和计数中的价格两个大红数叠影 | 股价头部标签在推进转场开始 0.2s 内收掉 |
| 🟡 「成交量」压 K 线、量柱顶到 240 网格线 | 标签移到右下空处；量柱按最大量归一，留 6px 间隙 |
| 🟡 日 K 页 2 秒读不完 | 删 5 日均线；K 线 1.3s 出完、括注 1.75s 落定、停 0.75s |
| ⚪ 红涨绿跌与品牌红撞色 | 保留（面向 A 股观众），副标题写「红涨绿跌（A 股惯例）」；做海外版换绿涨或蓝/橙 |

修订后 qa：

| 镜头 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| t3_s1 | 1.44 | 0.0 | 3 | 1.3/1.7 | ✓ |
| t3_s2 | 2.45 | 4.7 | 0 | 1.9/2.6 | ✓ |
| t3_s3 | 0.91 | 0.0 | 0 | 1.7/2.9 | ✓ |


---

## FILE: references/动画语法/y1_kurzgesagt.md

# Y1 · Kurzgesagt 扁平科普：视频动画语法卡

一句话：把一个抽象概念画成一个具体的物，放进能无限缩放的发光世界里，相机在尺度之间穿行；环境层（星、粒子）可以一直轻轻动，主体和信息在口播节点上发生变化，落定后停住。

示范片：`scripts/engine/demos/y1_kurzgesagt/`（渲染 `render.py --film demos/y1_kurzgesagt`）（8s，3 镜 2 转场），总览：`assets/动画语法/y1_kurzgesagt_总览.jpg`
依据：本风格的调研（调研原文与逐帧数据留在实验归档、没收进 skill，用到的数字已摘进本卡）（2025 两支正片＋2014《免疫系统》实测，官方 Skillshare 课逐字稿）。标【实测】【一手】的数字出自那里，标【本片】的是示范片里实际用的参数。

## 起手必查

1. **先写这一段的视觉隐喻：抽象概念画成什么物**（细胞、齿轮、管道、城市、一滴水……）。写不出物的那一句，不要只放一颗发光的球加几个标签胶囊。
2. **示范片和样例里的橙色中心星球是一种画法，不是这个语法的签名。** 中心物按题材换形状和颜色。参数化片段 y1 的中心物由 spec 定：`data.center_style`（颜色、形状、要不要轨道环）或 `data.image`（把一张真实图片裁进中心物），不写就按名字生成一个中性样式，不再是那颗橙色星球。它只会画「中心物＋卫星节点」，适合「里面有什么」的分层讲法；题材不是这个结构，就自己写镜头（`demos/y1_kurzgesagt/` 和 `lib/` 的 `CAM`、`TOON`），或换语法。
3. **每句旁白里至少一次状态变化**（弹出、形变、钻入、拉远）。逐句数一遍：连续两句画面没变，就补一个事件，不靠浮动和慢推凑。
4. **主体落定后停住。** 环境层（星闪、粒子漂、远景云）可以一直轻轻动；主体和标签不加浮动、呼吸，不用匀速慢推填停顿。
5. **钻进去之前先停一下。** 尺度转场前让要钻的那个物停 0.3 秒以上、亮起来，观众知道下一步进的是哪一个；缩放用对数插值（`CAM.zlerp`）。

---

## ① 适用场景

**用它：**
- 讲尺度、讲「里面是什么」的内容：从细胞到星系、从一个像素到一个模型，或者「放大看会发现……」。尺度转场是这个风格的标配。
- 讲机制、讲系统：神经网络、免疫系统、能量流。最适合把看不见的过程画成发光的粒子和连线。
- 口播是平稳、娓娓道来的科普腔。Kurzgesagt 约 168 词/分，一个硬切镜头大约配 2 句话【实测】。
- 需要「严肃但可爱」的语气，可以用一个吉祥物或鸟群出来讲笑点。

**别用它：**
- 讲真实人物、真实事件、档案证据：扁平卡通会把可信度冲淡，这种内容用 Y2 拼贴。
- 讲步骤、讲推理链：一步一步写出来更好懂，用 Y3 白板。
- 制作预算很小的时候。这个风格的质量全靠「每一帧都有东西在动」，官方单片要 1200 小时以上【一手】。偷工减料的 Kurzgesagt 看起来就是廉价 PPT。

## ② 画面构成

- **先选年代**。2025 年是深色系：暗像素占 61–68%，饱和度中位 0.84–0.89。2014 年是浅灰白底、低饱和。两者不能混【实测】。示范片前两镜用 2025 深色系，第三镜白天用明亮系，模仿他们「换段落就换一整套色温」的做法。
- **色板**（2025 深色系，实测取色）：
  - 底：`#05020F` / `#0E0631` / `#25155E`
  - 次底：`#191670`、`#3826A3`、`#5F58DB`
  - 强调青：`#32BAEE`、`#7DD3DC`
  - 强调橙黄（发光体）：`#F48301`、`#E07919`、`#FACC12`，辉光芯 `#F9EF93`
  - 品红：`#BE3A95`、`#C83C7F`
  - 高光与白字：`#E7DFE1`、`#F9FCFB`
  - 规律：一个深底配 2–3 个高饱和强调色，强调色互为对比（橙黄对靛紫、青对品红）【实测＋归纳】
  - **上面这套深紫底只是拆解记录，成片不要照抄。** 作者看过多支 AI 做的片子，原话是「我们需要规避下蓝、紫渐变的垃圾配色，这种非常ai slop」；深紫星空底正是这类片子最常见的一眼 AI 味，`deliver.py` 会量蓝紫底并红灯。要深色系就用 `references/色板.md` 的 `ink`（深墨）或 `navy`（海军蓝平涂），保留「一个深底配 2–3 个高饱和强调色」的规律；参数化片段 y1 写 `"theme"` 即可，不写时默认是深墨平涂。
- **形状语言**：
  - 不描边。阴影用同色相深一档的色块，高光是白色椭圆或一条弧线【归纳】。
  - 圆角无处不在。生物是团状有机形，角色头是圆的，四肢是圆头管。
  - 发光体必带径向辉光。暗底存在的意义就是让辉光成立。
- **【本片】双色分面**：`flat(c, path, 本色, 阴影色, 高光色, v, w)`。在形状内部做两次平移：右下留一条阴影带，左上留一条细高光边。v≈(10,12)px，w≈(4,5)px。花叔的每个部件也走这一道，所以他和场景是同一种画法，不像贴上去的。
- **构图**：主体放在画面中部偏下的三分线上，上方留天空给星星和标注。场景分 5–6 层视差：星空 d=0.05、月亮 0.12、远山 0.3、近坡 0.65、主体 1.0、前景叶片 1.5（近景虚、暗）。官方没公开层数，实测是 2–5 层【归纳】。
- **角色**：
  - Kurzgesagt 鸟：蛋形身体，大白眼，小黑瞳偏前，橙色三角喙。翅膀是比身体深一档的叶形，每只鸟换一个颜色【一手＋归纳】。
  - 【本片】猫是水滴身体加圆头，三角耳带品红内耳，大白眼；机器人是圆角壳加深色屏幕脸，一只发光镜头眼；花叔用 `HUASHU.build` 的 point 姿势，每个部件都过双色分面。

## ③ 运动轨迹

- **官方缓动**【一手，Skillshare】：
  - 常规动作 50 帧（60fps 下 0.83s）。想利落用 30/20/10 帧，弹出用 5–10 帧。
  - 循环动作用 Easy Ease 33.3%，约等于 `cubic-bezier(.333,0,.667,1)`。
  - 其他动作用 75% influence，约等于 `cubic-bezier(.75,0,.25,1)`：起步很软，中段快，收尾很软。
- **弹出**【实测】：卡片在 0.25s 内长到 90%，第 20 帧过冲到 108%（探测器卡是 114%），约 0.5s 回到 100%。
  - 【本片】识别标签用 `backOut(q, 1.1)`，时长 0.5s。
- **错开**：同类元素错开 10–20 帧，肢体之间错开 3–4 帧，动作之间停 20 帧【一手】。
  - 【本片】标题逐字错开 45ms、单字 0.5s cubicOut。像素猫 144 块按到中心的距离错开 35ms/格，每块 0.5s backOut(1.4) 从四周飞入。神经网络逐层点亮，间隔 0.32s，节点弹一下 0.35s。
- **环境微动与主体停顿**：2025 片里 0.5s 内完全不动的时段只占 0.3%【实测】，动的主要是环境层（星闪、粒子漂、辉光）和正在讲的那件事。
  - 解说类镜头：主体和信息元素落定后静止，动作放在口播节点上（弹出、形变、推进、钻入）。
  - 纯氛围镜头（片头、换段的喘气处）可以保留轻微环境动：星星闪、粒子漂、远景慢慢移。
  - 眨眼 5 帧闭、10 帧开，间隔不规则，**眼睛不缩到 0**【一手】。
  - 【本片】星星 170 颗，各自相位闪烁 1–3.5 rad/s。前景叶片 `blur(7px)` 虚焦，做景深。机器人上下浮 ±12px，喷射光用 23/37Hz 双正弦抖。猫尾两段贝塞尔摆。草叶 2.1 rad/s 摆。萤火粒子在 0.8–1.3 层漂。信号脉冲沿连线持续循环。
- **相机**【实测】：
  - 2025 片里约 1/3 的时间在缩放，平移约 10%，旋转约 5%，拉远多于推进。缩放大多是尺度穿行和揭示，不是填停顿。
  - 新片的点名镜头：停住 → 缓推约 0.9 秒推近 → 停住；换节点 0.7 秒移过去；揭晓那一下才快推 0.28 秒或砸入 0.17 秒；停多久按口播；推进去之后用拉远（④ 快速拉远揭示）还回来。尺度穿行另按 ④ 的时长。
  - 【本片】镜 1 用了 2.6s 匀速推 1.00→1.10，是旧做法，新片不照抄。

## ④ 转场（常用 6 种）

1. **推进穿越 → 物体颜色铺满 → 新场景**（尺度转场的标准写法）。
   - 实测：免疫 1:48，约 1.4s，先加速后减速，峰值在中段。
   - 【本片】转场 B：
     - 相机对数插值推进点亮的输出节点（0.45s，cubicIn），直到满屏黄。
     - 在中点 ±3 帧溶到机器人发黄光的眼睛。两边的高光点都在左上，剪点看不出来。
     - 再用 cubicInOut 1.45s 拉远（42→1），落进白天的新色板。
     - 不要用 expoOut：它起步斜率太大，第一帧就跳掉一大半尺度。
2. **钻进物体，物体里是下一个世界**（穿越的变体）。
   - 【本片】转场 A，1.0s：相机按 `bezier(.75,0,.25,1)` 对数推进机器人镜头（1.1→60）。下一镜只露在「镜头圆」里，圆随推进长大到盖满屏幕，圆边有一圈青色光环。下一镜同时从 0.42 倍 expoOut 浮出。
3. **快速拉远揭示**：0.2–2s，起步快、长尾收（实测每 0.2s 缩放 1.074→1.040→…→1.0006）。用来连接微观和宏观。
4. **光或闪光铺满画面**：用画面里的光源做白场，约 0.5s。
5. **扫掠擦除**：物体或光带斜扫过画面，带速度线，约 0.4s。
6. **复制增殖到铺满**：用于「数量多到……」，3–6s。

另外两点【实测】：
- 硬切比例很低，每分钟约 5 个，跟着旁白句首走，比句首早 0–0.2s。
- 其余换画面多数是 0.3–0.6s 的设计转场，每 4.6–6.7s 一次。

## ⑤ 节奏与文字

- **镜头时长**【实测】：
  - 硬切镜头中位 7–9s，均值约 11.5s。
  - 但「视觉单元」每 4.6–6.7s 就换一次，靠设计转场换。
  - 每句旁白里至少有一次状态变化：弹标签、换标注、形变或转场。
- **和口播对齐**：以旁白句子的时间戳为骨架，硬切放在新句首前 0–0.2s【实测】。配乐是成片后再作曲的（Epic Mountain）【一手】。
- **文字**：
  - 标注是先画一条细白引线，再逐字打出文字，约 40 字符/秒；一句旁白对一个标注，停约 3s 后逐字擦掉【实测】。
  - 章节标题卡每 2–3 分钟一张，全屏，逐词出现，背景虚化。
  - 标签胶囊是大圆角，填饱和纯色，里面是粗体无衬线字。
- **【本片】**：
  - 8s 里放 3 镜，是正常节奏的约 3 倍密度，只为在演示里看全语法。真片请按 7–9s 一镜。
  - 标题用 PuHui-Heavy 76px，逐字上浮。
  - 层标签用 PuHui-Medium 40px，配下划线伸出。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/y1_kurzgesagt/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- 复用 skill：
  - `PAINT.cached`、`U.rng`：确定性
  - `RIG.smooth`：把点列平滑成 Path2D，画猫、山、叶片
  - `HUASHU.build/pose/details`：花叔
  - `PAINT.noise`
  - 引擎的段落表、转场接口、离屏 A/B 缓冲
- 新写、现已统一进库（`lib/camera.js` / `motion.js` / `typo.js`）：
  - `CAM.at(keys, t)`：关键帧相机，缩放用对数插值。`CAM.zlerp` 让每帧放大同样的倍数，尺度转场才是匀速穿越。新片的停顿和点名用 `CAM.track`（默认缓推 push、换节点 glide、拉远 pull，重音才 punch／slam，其余时间停住），参数化片段 y1 的 highlight 默认缓推，spec 顶层的 `data` 里写 `"camera": "snap"` 才快推。
  - `CAM.anchor`：缩放时让目标点平滑移到画面中心。
  - `MO.bezier(x1,y1,x2,y2)`：把 AE/CSS 的贝塞尔缓动搬进代码，牛顿法求解。
  - `MO.*`：sine、quint、expo、back、elastic 等。
  - `TY.charsIn`：逐字入场。
- 示范片自己的（`demos/y1_kurzgesagt/kurzgesagt.js`；`flat` 已进库为 `TOON.flat`，`layer` 为 `CAM.layer`）：
  - `flat()`：双色分面。
  - `layer(c, cam, d, fn)`：视差层。位移按 d 线性，缩放按 `z^d`，深推时远景几乎不动。
  - `Y1.cat`、`Y1.bot`、`Y1.bird`：三个角色。
  - `Y1.lensAt(t)`：给转场 A 用的镜头圆屏幕坐标。
- **关键架构**：
  - 相机只由全片时间决定。转场窗口里，引擎照常把上一镜继续画进 A 缓冲，上一镜自己算「钻进去」的相机。
  - 所以缩放转场永远是矢量重画，不会把 1920 的位图放大 60 倍糊掉。
  - 转场函数（`transitions.js` 的 `lensReveal`、`matchCut`）只负责「A、B 怎么合」。
- 引擎改动（只改本实验的副本）：
  - `eras.js` 的任意段可以写 `dur`（秒）。
  - 拍点镜头冲击改成默认关，`transition.punch:true` 才开。解说片不该有卡点顿挫。

## ⑦ 代表作品与一手参考

- 样片：
  - How Are Memories Stored Inside Your Brain?（2025）https://www.youtube.com/watch?v=PqtggjVAi8M
  - Why Humanity Will Never Leave The Solar System（2025）https://www.youtube.com/watch?v=Cyl3X88KEgg
  - The Immune System Explained I（2014）https://www.youtube.com/watch?v=zQGOcOUBi6s
- 官方课（缓动、循环、鸟、角色动法逐字稿）：
  - Skillshare《Motion Graphics with Kurzgesagt》Part 1 https://www.skillshare.com/en/classes/motion-graphics-with-kurzgesagt-part-1/631970755
  - Part 3 https://www.skillshare.com/en/classes/motion-graphics-with-kurzgesagt-part-3/140140401
- 官方幕后：
  - 1200 小时一支片：https://www.youtube.com/watch?v=uFk0mgljtns
  - 官方自述：https://kurzgesagt.org/what-we-do?visit=videos
- 配乐：Epic Mountain https://www.epic-mountain.com

## ⑧ 最容易做错的 3 件事

1. **把「一直在动」做成全员呼吸**。实测 2025 片里不动的时段只占 0.3%，但动的是环境层和正在讲的那件事，不是每个元素都在浮。解说镜头：主体落定后静止，动作放在口播节点上；纯氛围镜头保留星闪、粒子漂这类轻微环境动。靠全员浮动、匀速慢推凑出来的运动，读起来还是 PPT。
2. **缩放用线性插值，或者放大位图**。
   - 线性插值的 z 前慢后猛，穿越感会断。要用对数插值。
   - 把上一镜的截图放大 20 倍会糊成马赛克。必须让场景自己在更大的 z 下重画。
3. **配色亮而杂，或者给东西加描边**。
   - 2025 的 Kurzgesagt 是「深底＋2–3 个发光强调色」，靠辉光撑画面。
   - 加黑描边或者用中等亮度的底，就会滑向儿童绘本或企业扁平插画。
   - 阴影用同色相深一档，不要用灰。

---

## 审片与修订（独立 agent 只看成片，7/10）

审片意见和这一轮的处理：
- 「猫、草、山丘带描边，像儿童插画」：草叶从线条改成填色细三角；山丘顶部的亮边压到和本色只差一档。
- 「左下角黑块像脏东西」：前景叶片加 `blur(7px)` 做景深，颜色从近黑提到 `#0E0631`。
- 「标题一帧消失」：改成 0.55s sineInOut 淡出。
- 「镜 3 猫从橙变黑没交代」：橙猫留在花叔脚边当「认识的那只」；黑猫上方先出引线和小字「没见过的猫」，再弹识别标签。
- 「7.8s 鸟穿插机器人」：鸟的高度移到 175/225px。
- 「结尾 7.1–8.0 几乎静止」：示范片当时加了 4%/s 慢推。现在的做法：结尾放一个事件（快速拉远看到全貌，或钻进下一层），之后停住。
- 「3.03–3.10s 像素猫被镜头圆裁掉一半」：没改。这是「钻进镜头」揭开过程的正常状态。

## QA（skill `scripts/qa.py`，2026-10-04，修订后终版）

| 镜 | 量的窗口（镜内秒） | 运动面积% 均/峰 | 静止帧对% | 跳变帧 | 每帧耗时 均/峰 ms | 确定性 |
|---|---|---|---|---|---|---|
| y1_s1 | 0.0–2.58 | 1.57 / 2.58 | 0.0 | 0 | 32.9 / 34.6 | ✓ 逐像素一致 |
| y1_s2 | 1–2.68 | 3.36 / 4.42 | 0.0 | 0 | 6.1 / 7.2 | ✓ 逐像素一致 |
| y1_s3 | 0.9–2.68 | 17.94 / 91.88 | 0.0 | 8（1.04–1.28s 连续） | 11.2 / 16.0 | ✓ 逐像素一致 |

转场冒烟（每个转场渲一遍，最慢一帧）：y1_s2（k_lens）48.3ms；y1_s3（k_fill）36ms

读法：
- **镜 3 的 8 个跳变帧**落在 1.04–1.28s，是连续一段，正好是「从机器人眼睛里拉出」42 倍→1 倍的中段，整屏都在缩放，所以运动面积峰值 92%。这是设计内的尺度转场，不是单帧穿帮。
  - 第一版用 expoOut，起步斜率太大，第一帧就从 42 倍跳到 15 倍，审片和 qa 都报了。
  - 改成 cubicInOut，峰值落在中段，和实测 Kurzgesagt「穿越式推进」的形状一致。
- **镜 1 每帧 33ms**：前景叶片加了 `filter: blur(7px)` 做景深，比没虚化前的 9ms 慢，仍远低于 150ms 的上限。
- 运动面积 1.6–3.4% 看起来低，因为 Kurzgesagt 的微动是「很多小东西各自动」：星、粒子、尾巴、浮动、脉冲。实测 2025 片里完全不动的时段只占 0.3%，这里三镜的静止帧对都是 0%，对上了；但静止帧对 0% 只说明环境层在动，不说明讲得好，还要看抽帧是不是一页一页在翻。

复跑：`uv run scripts/qa.py --project scripts/engine --film demos/y1_kurzgesagt --out <目录>`（上表是实验时的数字；收进 skill 后的复跑见 09 号的回归表）。


---

## FILE: references/动画语法/y2_vox.md

# Y2 · Vox 式拼贴解说：视频动画语法卡

一句话：把论证摆在一张有真实材料的桌面上——剪报、照片、文件，相机像调查记者的眼睛在桌上移动；线和笔一顿一顿地画上去，证据感来自「这些东西是真的被放在这里的」。

示范片：`scripts/engine/demos/y2_vox/`（渲染 `render.py --film demos/y2_vox`）（8s，3 镜 2 转场），总览：`assets/动画语法/y2_vox_总览.jpg`
依据：本风格的调研（调研原文与逐帧数据留在实验归档、没收进 skill，用到的数字已摘进本卡）。样本 5 支：Missing Chapter（2022）、迷幻海报（2019）、Vox Borders（2018）、Johnny Harris（2026），另有 Vox 2026 实拍片作对照。13 段相机运动拟合了缓动，取了色。

## 起手必查

1. **真实材料当主画面。** 截图、原文、照片铺满或接近铺满，推近到要读的那一句；桌面是相机穿行的世界，不是给小图垫的底色。量一下：素材宽不到画宽 60% 的镜头连续超过 2 个，就是「相框版式」。
2. **「滑入→打字标签→红圈」要轮换。** 分镜时列一张揭示动作表：直接在（随切点出现）、推近、横移到下一张、荧光笔扫、红线连、盖章、撕下……同一套揭示序列连用不超过 3 次。证据：一支长片 37 个标签里有 36 次滑入，到中段观众已经能预判下一步。
3. **要读的字放在最上层、最后画，** 不跟所属物件的层级走。照片、夹子、后放上来的卡盖住字，是这个语法最常复发的穿帮。
4. **相机落点按这一刻要读的东西反算**（框住目标再留边），不手填坐标；半截入画的邻卡标签推出画外。
5. **累积桌面每放一张新卡，把同屏的字按阅读顺序连读一遍。** 两张卡的字挨在一起会拼成一句错话（「超过」贴着「收购」），撤卡或把限定词写全。
6. **同一事件的正式动作只演一次。** 全景示意里演过的动作，推近后不再重演，否则读成「又发生了一次」。

---

## ① 适用场景

**用它：**
- 有真实档案、新闻、历史、地图、人物的内容：「这件事是怎么发生的」「谁在什么时候说了什么」。
- 口播是记者式的论证：引用、证据、因果。旁白里有「看这一句」「注意这个数字」，画面就去高亮那一句。
- 引一句原话、一组数字、一个年份，需要观众「亲眼看到出处」的时刻。
- 示范片用 2012 年 Google「认猫」论文的真实数字：1000 台机器、1.6 万个 CPU 核、1000 万张 YouTube 截图、不打标签。出处是 arXiv:1112.6209 与 Google 官方博客。

**别用它：**
- 纯机制、纯概念、没有任何真实材料可贴的内容。硬做会变成「假档案」，用 Y1。
- 推导和步骤：用 Y3。
- 需要大量角色表演的内容：剪纸角色只能一顿一顿地动。

## ② 画面构成

- **三色体系**（Missing Chapter 实测）：
  - 近黑底 `#171716`
  - 纸白 `#E0DCDA`–`#EEEDED`
  - 一种红分两档：亮红 `#B65255` 画线，暗红 `#93403C` 填面
  - 荧光黄 `#DACF08`（比 Vox logo 的 `#FFF200` 更暗、更偏橄榄。logo 黄在片中很少大面积用）
  - 旧地图纸 `#E4DCCF`，羊皮纸 `#CFB195`
  - 没有纯白，没有纯黑。
- **【本片】**：
  - 桌面 `#e4ddcf`，平铺纸纹，有纤维和低频明暗。
  - 线索红用 `#b8433f`，比实测略亮，因为 1080p 下要读得清。
  - 荧光 `rgba(218,207,8,.9)`，叠加方式是 multiply。
  - 镜 3 是桌上的一张大黑卡纸 `#1b1b1a`，四边露出桌面。
- **材料**：
  - 照片一律灰度网点（45°），带白边，贴两条半透明胶带。
  - 剪报是撕边、泛黄，宋体标题。
  - 标签是 Borders 式的黑底白字粗体条（「2012 · 谷歌」）。
  - 索引卡是横线纸。
  - 纸纹是**静态**的。实测停留段帧差是 0.0–0.1，没有逐帧颗粒，那是 Johnny Harris 2026 的底片风，不是 Vox。
- **投影很弱**。黑底卡片在 360p 下几乎看不到投影【实测】。【本片】统一 blur 10、偏移 (3,6)、α 0.28。
- **故意不完美**：Vox 美术总监的原话是「You don't want it to look perfect because that might make it look more like an ad than an editorial piece」【一手】。
- **角色**：真人照片剪下来做贴纸，加白边和阴影。【本片】花叔用 `HUASHU.draw`，把剪影向 16 个方向偏移 12px，垫一层纸白当贴纸边。

## ③ 运动轨迹

- **两层帧率（核心）**【实测】：
  - 相机层是 24fps 平滑运动。
  - 元素层（地图色块生长、红线描路、打字、手绘圈、弹入）按 12fps「一拍二」步进。迷幻海报片里 52% 的运动帧有「动-停-动」交替的指纹。
  - 【本片】相机按 60fps 连续算；所有元素都用 `MO.step(t, 12)` 量化后再算进度。qa 量到镜 1 有 16.9% 的静止帧对，就是一拍二的停帧，不是卡顿。
- **相机缓动**【实测 13 段】：
  - 时长中位 1.29s，范围 0.71–1.96s，**没有一段是线性**。
  - 7 段是对称的 easeInOutSine，相当于 AE 默认 Easy Ease，用于长距离「找下一张卡」。
  - 6 段是起步快、长尾落定，贴近 `cubic-bezier(.33,0,.2,1)`，用于「拉出揭示」和「沿线索追过去」。
- **【本片】相机**：
  - 镜 1：荧光笔扫完后，用 1.5s sineInOut 推向那一行（1.14→1.28）。BD 实测扫完常接一次推进。
  - 转场 A：1.1s 长尾 bezier。
  - 转场 B：推进 0.6s sineInOut。
  - 镜 3：拉出 0.85s 长尾 bezier。
  - 上面这些实测时长（推进 0.6–1.5s、拉出约 1s、追线 1.3–1.8s）就是新片的默认。示范片镜 1 开场的 0.9s 慢推（1.14→1.165，只推 2%、什么都没带出来）和镜 3 拉出后的 1%/s 匀速慢漂是旧做法，新片不照抄。
- **入场**【实测】：
  - 档案照片和剪报**随切点直接出现**，不弹、不落。
  - 只有沿时间线追踪时，下一张卡会从画外滑入，带 5–15° 倾斜，到位放平，约 0.8s。
  - 【本片】小照片和花叔贴纸用 `slideIn`：0.55s quartOut，从 12° 倾斜放平，12fps 步进。
- **线与笔**【实测】：
  - 红色下划线 0.5–1s 画完。
  - 红色椭圆圈约 1s，一笔，首尾不闭合、略交叉。
  - 荧光条一行 1.5–3s，跟着旁白念词扫。
  - 打字约 13 字/秒，一拍二。
  - 【本片】红圈 0.65s，荧光 0.9s（演示压缩），打字 13 字/秒，红线每根 0.5s、错开 0.15s，计数器 1.4s cubicOut 滚到 10,000,000。
- **停留时相机停住**：实测停留段帧差 0.0–0.1，Vox 的桌面停下来就是停下来。卡片内部有动画（描线、荧光、打字）时相机不动；纯静态图停得久，就在口播讲到要读的那一处时推近（找卡 0.5–0.9 秒、推进 1.0–1.5 秒，缓入缓出；揭晓那一下才快推 0.28 秒），或横移到下一张，不加匀速慢漂。

## ④ 转场（常用 6 种）

1. **硬切**：占绝大多数，切点卡在旁白句读上【实测】。
2. **沿红线平移（时间线追踪）**：相机沿一条红线水平移动，1.3–1.8s，用长尾缓动；下一张卡从右侧斜着滑入放平。
   - 【本片】转场 A：红线从剪报高亮那行连到调查墙的计数标签，相机 1.1s 追过去，带沿速度方向的短运动模糊（7 次叠加，系数 0.6）。
3. **推进进纸或照片 → 直接切成同一张图的高清扫描**：1.0–1.4s，S 型缓动。
   - 【本片】转场 B：推满墙上那张小照片（对数插值到 z≈9.6）；硬切成同一张图的大幅扫描（网点从细变粗，读作「换了一张更清楚的」）；再接 3。
4. **从单张照片拉出 → 露出整面拼贴**：约 1.0s，起步快、长尾（实测 MC 2:30）。
5. **地图色块生长、路线描线**：2.5–3.5s，一拍二，线头带实心红点。
6. **真手翻页、抽纸**（Missing Chapter 的标志）：代码里可以近似成「纸沿弧线滑入，带阴影变化」。

**注意**：「撕纸转场」在 5 支样片里一次都没出现。它是模板网站的常见做法，不是 Vox 语法。本片第一版用了撕纸，看过调研后换掉了。

## ⑤ 节奏与文字

- **镜头时长**【实测，拼贴段】：
  - 分两档：慢档（Missing Chapter）中位 3.3s，约 12 切/分，一张卡停 3–7s，靠卡内的描线和高亮撑场。
  - 快档（迷幻海报 1.8s、Johnny Harris 1.4s）约 25–33 切/分，图几乎不动，靠切换出节奏。
- **和口播对齐**：
  - 荧光条、打字、描线的速度锁在念词速度上，不锁音乐拍点。
  - Johnny Harris 的说法是「Each word must correspond to a movement or action within the animation」，他的脚本分两栏写【一手】。
  - Joss Fong 约每 20s 换一段音乐【一手】。
- **文字**：
  - 人名、地点用衬线小字，白字放在照片下方。
  - 黑底时间线标题逐字打出，13 字/秒，配一条横贯画面的红线。
  - 引文用手写体「墨水洇开」式浮现，约 2s，然后红条逐行跟读【实测】。
  - 【本片】剪报和卡片用 Songti SC，大标签用 PuHui-Heavy，数字用 Anton。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/y2_vox/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- 复用 skill：
  - `PAINT.cached`、`PAINT.scratch`：所有纸片、照片、剪报都一次画成精灵图
  - `PAINT.grain`：静态颗粒
  - `PAINT.noise/fbm`
  - `KIT.densify/resample`：手画圈
  - `HUASHU.build/pose/draw`
  - 引擎转场接口
- 新写、现已统一进库（`lib/collage.js` / `camera.js` / `diagram.js` / `motion.js`）：
  - `MO.step(t,12)`：一拍二。
  - `CL.paperTile`：可平铺纸纹，在环面上取样所以无缝，带纤维。
  - `CL.halftone`：灰度转 45° 网点，批成一条 path 一次 fill。
  - `CL.tornEdge`：撕边。
  - `DG.hand / DG.drawPartial / DG.cum`：手画线，按长度描出。
  - `CAM.motionBlur`：沿速度方向叠帧。
  - 新片的真实素材件：`MD.print`（冲印件：白边、旧纸色、投影、胶带，可按焦点裁）、`MD.label`（黑底撕边标签，12fps 打字）、`MD.cover`（满幅铺开＋焦点＋推近，硬切到实拍时用）；镜头用 `CAM.track` 的 glide、push，重音才 punch。参数化片段 y2 已经换成这一套：照片占画面八九成，镜头默认 0.7 秒移到下一件、highlight 缓推 0.9 秒（spec 顶层的 `data` 里写 `"camera": "snap"` 换成 0.30 秒横移、0.28 秒快推），不匀速慢推。
  - `MO.bezier`：长尾缓动 `(.33,0,.2,1)`。
- 示范片自己的（`demos/y2_vox/vox.js`；`slideIn / highlight / stringPts` 已进库为 `CL.slideIn / CL.highlight / CL.stringPts`）：
  - `slideIn`：倾斜滑入放平。
  - `highlight`：荧光毛边带，multiply。
  - `stringPts`：带下垂的红线。
  - `deskCam`：桌面相机关键帧，加末段推进。
- **关键架构**：
  - 镜 1、镜 2 是同一张桌面世界、同一台相机。转场 A 用 `same`（A、B 本来就是同一幅画），平移完全由相机完成。
  - 镜 3 是桌上的大黑卡纸。转场 B 用 `cut`，在推满的那一帧切。
- **性能**：镜 3 每帧 73/89ms（均/峰），花叔贴纸每帧要做 16 次偏移垫边。可以把贴纸边缓存起来，只在 12fps 换姿势时重算。

## ⑦ 代表作品与一手参考

- 样片：
  - Missing Chapter《The case to rename this famous Christmas plant》https://www.youtube.com/watch?v=lLSUjl4WatY
  - 《Where the 1960s "psychedelic" look came from》https://www.youtube.com/watch?v=9vuqI2v2IRs
  - Vox Borders《China is erasing its border with Hong Kong》https://www.youtube.com/watch?v=MQyxG4vTyZ8
  - Johnny Harris《The Internet Didn't Fail. It Was Taken.》https://www.youtube.com/watch?v=0rKDo3hKbVk
- 一手：
  - Vox 美术总监 Joey Sendaydiego 访谈 https://www.storybench.org/how-vox-uses-animation-to-make-complicated-topics-digestible-for-everyone/
  - Joss Fong 访谈 https://www.theopennotebook.com/2020/01/07/videogram-how-a-vox-video-explains-the-science-behind-the-first-photo-of-a-black-hole/
  - Johnny Harris《How I Make My Maps》https://www.youtube.com/watch?v=GsojLuJpe_0
- 二手：PremiumBeat《Replicating Vox motion graphic》https://www.premiumbeat.com/blog/replicating-vox-motion-graphic/
- 示范片事实：
  - Le et al., ICML 2012, arXiv:1112.6209 https://arxiv.org/abs/1112.6209
  - Google 官方博客 2012-06-26 https://blog.google/innovation-and-ai/products/using-large-scale-brain-simulations-for/

## ⑧ 最容易做错的 3 件事

1. **所有东西一起 60fps 丝滑地动**。拼贴的手工感一半来自「相机滑、元素顿」的两层帧率。全部丝滑会像企业宣传片，全部 12fps 又会让相机发晕。
2. **用模板语法冒充 Vox**：撕纸、每张图都弹入落下、纸纹逐帧抖。实测里这些都没出现，Vox 的照片随切点直接在、纸纹是死的、转场多是硬切和推进。花哨的入场越多，越不像「编辑部作品」。
3. **用 Vox logo 黄当大面积底色、颜色铺太多**。片子里的黄是 `#DACF08` 一档的荧光笔，只用来划重点。主体是「黑、纸白、一种红」三色，另加一种强调色就够了。

**参数化片段的 `highlight.rect` 别对着预览图目测。** rect 是相对这张图的 0..1 坐标，看缩小后的截图估值，整体偏 0.05–0.1 很常见，荧光笔和红圈会落在隔壁的词上。原尺寸图上量像素再除以宽高；素材是网页截图时，直接从 DOM 读目标文字的外框，换算成相对截图元素的比例（社区贡献的做法，见 issue #6）：

```js
const box = document.querySelector('#abs').getBoundingClientRect();   // 截图用的那个元素
// 在正文里找到目标文字所在的 text node 和偏移 i
const r = document.createRange(); r.setStart(node, i); r.setEnd(node, i + 'cat faces'.length);
const q = r.getBoundingClientRect();
[(q.x - box.x) / box.width, (q.y - box.y) / box.height, q.width / box.width, q.height / box.height];
// → 填进 data.rect；填完用 render.py --stills 在 highlight 的 at 之后取一帧核一眼
```

---

## 审片与修订（独立 agent 只看成片，8/10）

审片意见和这一轮的处理：
- 「镜 3 变纯黑，一张大桌面断了」：改成一张大黑卡纸铺在同一张桌上，四边露出桌面纸纹。仍是 Missing Chapter 的黑底卡片语法，但桌面不断。
- 「0–0.9s 完全静止」：示范片当时加了开场慢推（1.14→1.165）。现在的做法：第一个事件放在 0.3 秒内（照片随切点就在、荧光笔或红线立刻开始），或者开场一次 0.17 秒砸入。
- 「半调糊图铺满全屏太久」：推镜从 0.7s 缩到 0.6s，拉出从 1.0s 缩到 0.85s。拉出起点 z=3.68，让照片在硬切两侧的屏幕宽度一致，并给大图补上同位置的胶带，硬切读作「换成高清扫描」。
- 「空白纸条先出现」：纸条改成倾斜滑入，打字提前到 0.4s。
- 「主角从右边一帧切进来半身」：起点移到屏外 1100px，12fps 的第一步仍在画外。
- 「荧光笔没划完片子就结束」：打字、红圈、荧光整体前移，荧光在 1.8s 划完，之后停 0.3s。
- 「它脑中的『猫』字太小」：提到 40px。
- 「相机全程平滑，一拍二不够」：没改。调研实测 Vox 就是「相机 24fps 平滑、元素 12fps 步进」；把相机也改成步进，会背离实测。

## QA（skill `scripts/qa.py`，修订后终版）

| 镜 | 量的窗口（镜内秒） | 运动面积% 均/峰 | 静止帧对% | 跳变帧 | 每帧耗时 均/峰 ms | 确定性 |
|---|---|---|---|---|---|---|
| y2_s1 | 0.35–2.58 | 11.02 / 16.71 | 3.1 | 0 | 17.4 / 20.3 | ✓ 逐像素一致 |
| y2_s2 | 1.1–3.28 | 16.09 / 76.76 | 3.1 | 16（2.77–3.28s 连续） | 23.4 / 52.2 | ✓ 逐像素一致 |
| y2_s3 | 0.35–2.08 | 7.77 / 37.41 | 0.0 | 14（0.39–0.83s 连续） | 73.3 / 88.5 | ✓ 逐像素一致 |

转场冒烟（每个转场渲一遍，最慢一帧）：y2_s2（same）55.2ms；y2_s3（hardcut）43.8ms

读法：
- **镜 2 的跳变**在 2.77–3.28s 连续，是「推进墙上小照片」的 0.6s 推镜，推到 9.6 倍。
- **镜 3 的跳变**在 0.39–0.83s 连续，是硬切后「拉出揭示」的 0.85s 拉镜。
- 两段都是整屏缩放，属于设计内的相机运动。硬切本身落在镜 3 第 0 帧，不在量的窗口里。
- **静止帧对 3.1%**：来自元素层的一拍二（12fps 停帧）。第一版开场相机不动，这个数是 16.9%；审片指出「0–0.9s 完全静止」后加了开场慢推，降到 3.1%。这个数降下来不说明变好：匀速慢推能把静止帧对压得很低，读起来照样像翻 PPT；开场静止的正解是让第一个事件提早发生。
- **镜 3 每帧 73/89ms** 是三片里最重的：花叔贴纸每帧做 16 次偏移垫白边，还要画黑卡纸纹。要提速，可以只在 12fps 换姿势时重算贴纸、其余帧复用。

复跑：`uv run scripts/qa.py --project scripts/engine --film demos/y2_vox --out <目录>`（上表是实验时的数字；收进 skill 后的复跑见 09 号的回归表）。


---

## FILE: references/动画语法/y3_whiteboard.md

# Y3 · 白板手绘解说（RSA Animate 型）：视频动画语法卡

一句话：讲者说一句，手就在一张大白板上写一句、画一个图；相机跟着论证在板上移动，最后拉远，观众看到整场论证是一张图。

示范片：`scripts/engine/demos/y3_whiteboard/`（渲染 `render.py --film demos/y3_whiteboard`）（8s，3 镜，转场 2 种＋收尾拉远），总览：`assets/动画语法/y3_whiteboard_总览.jpg`
依据：本风格的调研（调研原文与逐帧数据留在实验归档、没收进 skill，用到的数字已摘进本卡）。实测了 RSA Animate《Changing Education Paradigms》和 Minute Physics《Why is it Dark at Night?》，还查了 VideoScribe、Doodly 的官方文档和 Andrew Park、Henry Reich 的一手说法。

**先选一种语法，不能混**：
- RSA 型：一整块大白板，相机在板上移动，每分钟 5.3 次。
- Minute Physics 型：一页一张纸，硬切换纸，每分钟 8.1 次，相机不动。
- 本卡和示范片走 RSA 型。Minute Physics 型的要点写在 ④ 和 ⑧ 里。

## 起手必查

1. **画少写多是分镜层的问题，先定视觉隐喻再动笔。** 每块板先写下要画的那个物或笑点，再定写什么字；手写整句不超过一行。数一数：板书和同时刻口播原文重合的字超过一半，就是画少写多，后期补双关、加图标救不回来。
2. **块式模板要轮换。** 「年份 → 物件 → 橙标签」或「圆点 → 一行字 → 一个图标」这类同结构的块，全片连用不超过 3 次；换成对比（左右两幅）、流程（箭头串起来）、放大细节、一整幅大图。
3. **取景不手填相机坐标。** 用本段笔画的外框反算（框住再留边），画框边上被裁成半截的旧字推出画外。
4. **线型从第一笔定死。** 实线＝已发生，虚线＝计划，点线＝跨段引线；板上的东西只能擦掉或留着，不渐隐。
5. **每个物件的造型过一遍「会不会被看成不雅形状」。** 圆头、两侧外翻、圆底的竖长物最容易出事，改成尖头、平底再画。

---

## ① 适用场景

**用它：**
- 论证型内容：演讲、观点、因果链、历史脉络。概念之间有关系、能画成一张地图的内容最合适。Andrew Park 的原话是「把信息摆在空间里，让人看见事物之间的关系」【一手】。
- 一条推理链的短科普，走 Minute Physics 型。
- 口播语速平稳，关键词清楚。RSA 的写字速度大约等于语速，像「字幕被手写出来」【实测】。

**别用它：**
- 需要精确数据图表的内容，手绘误差大。
- 动作和空间关系复杂的内容，白板没有景深。
- 需要情绪强度的内容，单色线稿表达弱。
- 想靠它「提升理解」：Türkay 2016 的实验没发现白板动画比其他形式学得更好。它的价值在吸引注意和陪伴感【二手】。

## ② 画面构成

- **配色**（RSA 实测）：
  - 底：纯白 `#FBFBFB`
  - 线：黑 `#0A0503`
  - 唯一强调色：橙，文字 `#EB701F`，填色 `#F3742D`；斜线排出的浅橙面约 `#E9A67C`
  - 橙色约占全部笔迹像素的 22%，只用在关键词和斜线填色上。
  - Minute Physics 则是偏粉的米白纸 `#E7DBE1`，加彩铅浅黄 `#EDE6A2` 和浅蓝 `#B5CBE8`。
- **【本片】**：底 `#FBFBFB`，线 `#0A0503`，强调 `#EF7226`。猫身用 22% 透明度的橙色铺一层。
- **线宽**：RSA 笔画约为画高的 0.6–0.7%，1080p 下约 6–7px；阴影斜线约 0.3%；标题字高约为画高的 5.5%。Minute Physics 的线更粗，约 0.8%【实测】。【本片】线宽 6.5px。
- **构图**：
  - RSA 是「先规划好最终全图，再倒着画」【一手】。
  - 每块画面里有 3–6 个图文组块，画满再移走。
  - 平滑移动一次只移 0.23 个画宽，所以新旧两块大面积重叠，观众始终看得到上一块的边【实测】。
  - 收尾露出的全图是一条很长的横向长卷。
- **字**：RSA 是全大写的手写印刷体（漫画对白体）。【本片】中文用霞鹜文楷（LXGW WenKai），子集化成 woff。
- **手**：
  - 真人右手握黑马克笔，从**右下方**入画，前臂斜向右下，遮住 15–25% 的画面。
  - 不画的时候整只手出画。手在画面里的时间：RSA 49%，Minute Physics 40%【实测】。
  - 【本片】代码画的手：裸前臂带暗面和汗毛，食指压黑马克笔，缩放 0.82，按 7 rad/s 轻轻晃。

## ③ 运动轨迹

- **写字速度**【实测，9 例】：
  - 正文中位约 16 字符/秒。
  - 片头标题慢一半，约 7.5 字符/秒，用来「立题」。
  - 口播约 13 字符/秒，所以写字速度大致等于语速。
  - 【本片】正文 16 字/秒；「猫？」按标题 7.5 字/秒写。
- **画图速度**【实测＋归纳】：
  - 小图标 0.5–1s，人物头像约 2s。
  - RSA 新增墨迹的面积中位是每秒 0.25% 画面。
  - 复杂插画不当着镜头画：要么预先画好，相机移过去时露出来；要么整张硬切进来，手只补色。
- **【本片】**：
  - 线条笔速 2600 世界像素/秒，约为 RSA 实拍的 2 倍。8 秒演示片必须压缩，真片请放慢。
  - 笔画时长按长度除以笔速算，每笔至少 0.04s，抬笔间隔 0.02s。
  - 每笔内部用 sineInOut，起笔、收笔慢。
  - 花叔用 0.7s「Reveal」揭开：笔尖在他的关节包围盒里走 8 行之字形，`DG.revealMask` 把走过的地方变成 clip，线稿只在 clip 里露出。
  - 第一版是按部件 `setLineDash` 同时描、笔尖沿关节走，审片判「笔不领线」，所以换了。
  - 汉字没有笔顺数据，每个字用 3 行之字形揭开，笔尖跟着来回，看起来就是在写。
- **加速倍率**：Henry Reich 每秒拍 1 张照片，画画时每张停 2 帧，等效约 12 倍速。RSA 推断 5–8 倍【一手＋推断】。
- **「不带手」的弹出**：RSA 有一部分橙色关键词是后期整词弹出的，没有手画（ANAESTHETIC、CREATIVITY）【实测】。【本片】「×1000万张」「是猫！」用 0.3s backOut(2.2) 弹出，手不过去。
- **笔尖路径**：
  - 两笔之间间隔 <0.25s 时，笔尖从上一笔终点沿弧线滑到下一笔起点（sineInOut，抬高 30px）。
  - 间隔更长时，抬手出画：0.35s cubicIn 退到右下屏外。
  - 下一笔开始前 0.3s，从右下 cubicOut 进来。
- **持续运动**：白板片的「活」来自手一直在画。RSA 的画线活动量和说话词密度之间几乎不相关（|r|<0.07）：说话停顿时，手也不停【实测】。

## ④ 转场（常用 5 种）

1. **板上平滑移动或推拉**（RSA 主力，41 次）。
   - 1.2–2.4s，**easeInOutSine**：实测速度峰值/均值 1.49，理论 sine 是 1.57。
   - 一次平移约 0.23 画宽，与上一块重叠约 75%。
   - 【本片】转场 B：0.9s sineInOut（4.7→5.6s），斜移约 0.5 画宽，同时推到 1.12 倍。移动开始时手正在画一支橙色连线引向新区域，手领着相机走。
2. **甩镜**：快速摇加运动模糊，约 0.8s，一次移 0.5–1.2 画宽，用来跳到板上很远的区域（RSA 15 次）。
   - 【本片】转场 A：0.8s cubicInOut 横移约一整屏。只在这 0.8s 里沿速度方向叠 9 次做模糊；平滑移动和拉远都保持清楚。
3. **拉远揭示全图**（收尾）。
   - RSA 片尾：灰色铺满 → 0.6s 快速拉远 → 约 9s 横摇扫过长卷 → 再拉远看全图。
   - VideoScribe 默认就勾着「Zoom at end?」【一手】。
   - 【本片】6.85→7.5s sineInOut 拉到 0.45 倍，停 0.5s，同时整板在 0.5s 里铺一层很浅的灰 `#EEEEEC`。
4. **云团或爆炸擦除**：卡通烟团铺满再散开，约 1s（RSA 1 次）。
5. **硬切**：硬切到预先画好的图（RSA 少量）；Minute Physics 型的换纸硬切（主力，每分钟 8.1 次）；Minute Physics 讲黑夜时整帧反相。

**注意**：「推进到画框或泡泡里」「翻页」在样片里都没出现。本片第一版做了「推进思考泡泡」，看过调研后换成甩镜加平滑移动。

## ⑤ 节奏与文字

- **每块停留**：RSA 两次相机移动之间中位 6.6s（四分位 4.0–13.8s）；Minute Physics 每个镜头中位 7.1s【实测】。示范片 8s 放了 3 块，约为真片密度的 2.5 倍。
- **和口播对齐（核心）**【实测】：
  - 开写比对应短语开说晚 0.2–0.8s，中位 +0.5s。
  - 短语说完后 1s 内写完：边说边写，稍微落后，**不抢先**。
  - 例外是视觉铺垫（药瓶、箭头）会提前几秒画好，等台词说到。
  - Minute Physics 是名词一说出来图就落下，中位 +0.3s。
- **转场卡话题，不卡停顿**：新的一块板对应一个新论点【实测＋归纳】。
- **音乐**：RSA 在讲话下面**没有音乐**。Minute Physics 全程有音乐垫底，约比人声低 9dB【实测】。
- **工具默认值**：
  - VideoScribe 画完停留默认 0.5s【一手】，相机移动默认 1s【二手】。
  - Doodly 每个素材默认画 3s【一手】。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/y3_whiteboard/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- 复用 skill：
  - `KIT.densify / KIT.resample`：Catmull-Rom 加密后按弧长等距重采样，`DG.hand` 在这之上加低频噪声
  - `PAINT.noise`、`PAINT.cached`
  - `HUASHU.build/pose/details`：花叔线稿
  - 引擎转场接口
- 新写、现已统一进库（`lib/diagram.js` / `camera.js`）：
  - `DG.cum / DG.pointAt / DG.drawPartial`：折线按长度描出，返回笔尖位置。
  - `CAM.at`：关键帧相机。
  - `CAM.motionBlur`：运动模糊。
  - `DG.revealMask / DG.zigzag`：之字形揭开遮罩（审片后新加）。
- 示范片自己的（`demos/y3_whiteboard/whiteboard.js`；笔画时间线、笔间滑移、马克笔已进库为 `DG.board` / `B.penAt` / `DG.pen`）：
  - **笔画时间线**：`addLine / addText / addPop / addFill` 按顺序排，时长由长度和速度自动算，交付时打印 `Y3.timeline` 核对每块的结束时间。第一版第二块排到了 7.9s，比相机移动晚了 2.5s，靠这个数才发现。
  - `drawStroke`：线、字、弹出、填色、角色五种。字和角色都用之字形遮罩揭开，笔尖坐标直接取遮罩的前沿。
  - `penAt`：笔尖与手的路径，包括笔间滑移、抬手出画、入画。
  - `drawHand`：手和马克笔。
  - 擦痕纹理放在屏幕空间，只跟相机平移、不跟缩放，否则推近 5 倍时会变成大灰斑。
- **关键架构**：三镜画的是同一块白板、同一台相机，转场全是 `same`。「转场」本身就是相机运动，所以白板上的东西在转场里绝不会跳。

## ⑦ 代表作品与一手参考

- 样片：
  - RSA ANIMATE: Changing Education Paradigms https://www.youtube.com/watch?v=zDZFcDGpL4U
  - MinutePhysics: Why is it Dark at Night? https://www.youtube.com/watch?v=gxJ4M7tyLRE
- Andrew Park 访谈（Sketchnote Army 2025）https://sketchnotearmy.com/blog/2025/11/18/andrew-park
- Cognitive Media「毛手」https://www.hairyhand.co/about
- VideoScribe 官方文档：
  - 相机与 Zoom at end https://help.videoscribe.co/knowledge/use-zoom-and-set-the-camera
  - Draw 入场 https://help.videoscribe.co/knowledge/draw
  - 入场动画 https://help.videoscribe.co/knowledge/entrance-animations
- Doodly 默认值 https://support.voomly.com/en/articles/12735753-doodly-how-do-i-customize-video-settings
- 学习效果研究（转引）https://en.wikipedia.org/wiki/Whiteboard_animation

## ⑧ 最容易做错的 3 件事

1. **一块画满才说话，或者说完才画**。白板片的魔力是「说一句写一句」：写字速度等于语速，比口播晚约 0.5s。先画后说会让观众等，先说后画会让画变成多余的复述。复杂插画不要现场画，预先画好，相机移过去露出来。
2. **每次都整屏切到下一块空白**。RSA 的平滑移动只移 0.23 画宽，新旧区域大面积重叠，观众一直知道自己在一张大图的哪里。只在跳到远处时才用 0.8s 甩镜加模糊。收尾一定要拉远看全图，这是这个类型的落点。
3. **颜色多、线太细或太均匀、手一直挂在画面上**。只用黑加一个强调色，线宽约为画高的 0.65%。手只在画的时候入画，画完就从右下退出；强调词可以不带手直接弹出。另外别把 RSA 和 Minute Physics 混用：要么一张大白板加相机移动，要么一页一张纸加硬切。

---

## 审片与修订（独立 agent 只看成片，6/10，三片里最低）

审片意见和这一轮的处理：
- 「笔尖不领着线走，花叔好几笔同时冒出来；字是遮罩擦出来的」：
  - 花叔改成 VideoScribe 的 Reveal 画法：完整线稿藏在下面，笔尖走 8 行之字形，笔过之处揭开，笔尖永远在前沿上。
  - 字改成逐字写：每个字一段时间，笔尖在字框里 3 行之字形来回，遮罩跟着揭开。
  - 新写 `DG.revealMask`（同向绕行的方条并集，nonzero 下重叠不抵消）和 `DG.zigzag`。
- 「甩镜后 0.4s 死区」：第二块提前到 3.12s 开画，手在甩镜收尾时就入画。
- 「截图框线穿过猫头」：每个框先填一层白板色再描边，前框盖住后框的线。
- 「『自己找规律』被上缘切一半」：第三块整体下移 60px。
- 「拉远后灰底和擦痕像脏墙」：灰底减淡到 `#EEEEEC`，擦痕透明度减半。
- 「全景只停 0.15s、三组画没连起来」：
  - 第一块结尾加一支橙箭头指向右边，甩镜有了方向。
  - 第二块结尾画一支橙色连线引向第三块，手领着相机走。
  - 拉远提前到 6.85–7.5s，全景停 0.5s。
- 「手是蓝袖子卡通手」：改成裸前臂，带暗面和汗毛，更接近 RSA 的真人手。仍是代码画的。

## QA（skill `scripts/qa.py`，修订后终版）

| 镜 | 量的窗口（镜内秒） | 运动面积% 均/峰 | 静止帧对% | 跳变帧 | 每帧耗时 均/峰 ms | 确定性 |
|---|---|---|---|---|---|---|
| y3_s1 | 0.35–2.48 | 3.1 / 5.31 | 0.0 | 0 | 6.5 / 6.9 | ✓ 逐像素一致 |
| y3_s2 | 0.8–2.23 | 4.65 / 9.57 | 0.0 | 0 | 6.5 / 7.3 | ✓ 逐像素一致 |
| y3_s3 | 0.85–3.23 | 4.45 / 10.94 | 0.0 | 0 | 8.3 / 9.0 | ✓ 逐像素一致 |

转场冒烟（每个转场渲一遍，最慢一帧）：y3_s2（same）46.9ms；y3_s3（same）14ms

读法：
- 白板片三镜都没有跳变：所有「转场」都是同一块板上的相机运动，板上的东西不会跳。
- 运动面积 3–4.7% 主要来自手和正在画的线，相机移动时会更高。
- 每帧不到 10ms，因为全是矢量线条，没有像素级处理。

复跑：`uv run scripts/qa.py --project scripts/engine --film demos/y3_whiteboard --out <目录>`（上表是实验时的数字；收进 skill 后的复跑见 09 号的回归表）。


---

## FILE: references/动画语法/y4_storytime.md

# y4 · 故事型简笔角色动画（YouTube storytime animation）

> 一句话语法：**口播是主角，画面是给口播配的「表情包」——角色在几个姿势之间快切（0.1 秒）然后定住，笑点靠切到反应大特写、并在那一下里闭嘴。**

代表：TheOdd1sOut（James Rallison）、Jaiden Animations、Domics。工具：据 Jaiden 的 FAQ 和二手资料，三人早期都用 Flash / Adobe Animate（这条没拿到一手原文，只作背景）。

---

## ① 适用场景

**用它：**
- 第一人称讲经历、讲翻车、讲「我第一次……」：口播有起承转合、有一个能停顿的笑点。
- 观众要的是「这个人」：创作者的卡通化身每期出现，认的是人设不是画工（Pappis 的类型研究：化身之间「往往只靠发型就能区分」）。
- 预算有限、要稳定周更：一个角色、五六个姿势、三张嘴就能撑满一期。

**别用：**
- 信息密度高的教程、数据讲解 → 用 y5 动态文字或信息图。观众会盯着角色等笑点，记不住数字。
- 没有「我」的内容（行业新闻、产品对比）→ 角色没有立场可表演，就只剩一个会张嘴的贴图。
- 口播本身不好笑、没停顿 → 这个风格把口播放大，不会替口播救场。

## ② 画面构成

**构图**
- 中景（腰以上，头占画高 25–35%）是默认机位，角色居中偏一侧，另一侧留给「他在说的东西」（电脑、对方、物件）。
- 背景只交代「在哪」：一面墙、一张桌、一扇窗，3–5 个大色块。白底或纯色底也完全成立（Pappis：「白底或者一个粗糙的场景草图」）。
- 反应镜头把环境拿掉：脸占满画面（头半径 ≈ 画高 1/3），背景换纯色＋暗角。
- 笑点镜头经常反着来：切到**大全景**，人变得很小（「渺小无助」本身就是笑点）。

**配色（示范片实际色值）**

| 部位 | 色值 | 说明 |
|---|---|---|
| 皮肤 | `#FFE2CC` | 浅、近白——TheOdd1sOut 的「棉花糖人」是纯白，Jaiden 偏暖白 |
| 帽子 / 白 T | `#FFFFFF`，帽带 `#E4E4E8` | 白色物件靠黑轮廓立住 |
| 短裤 | `#CDBB97` | |
| 角色线 | `#1B1B1F` | 全片最黑 |
| 墙 / 桌 / 地 | `#DCE9EC` / `#E2C29B` / `#E8DCC8` | 低饱和、高明度：背景永远比角色「轻」 |
| 背景线 | `#5B6470` 3px | 比角色线浅、细一半以上 |
| 反应镜头虚空 | `#3D405B`＋径向暗角 | 冷、暗，把注意力全压到脸上 |
| 嘴 / 舌 / 腮红 | `#6E2430` / `#F07B7B` / `rgba(255,140,120,.35)` | 嘴里唯一的饱和色，口型一张一合很显眼 |

**线宽**：角色线 = 头半径 × 0.05（最低 4px）——中景 R=165 → 8px，大特写 R=360 → 12px，全景 R=95 → 6px。线随镜头缩放变粗变细（Flash 默认行为），背景线固定 3px。**角色线 ≥ 背景线 × 2** 是这个风格「人永远跳出来」的根源。

**形状语言**：全圆、全钝。头是略扁的圆（宽 1.0R × 高 0.93R），身体是豆子（宽 1.0R × 高 1.2R），全身 3.2R——**头占身高约 58%**。手臂是一根两端圆头的管子，没有肘、没有手指，手是一个圆。没有直角，除了道具。

**角色画法（花叔 storytime 版）**
- 保留两个标志：**纯白渔夫帽**（帽冠圆角梯形＋往下斜的宽帽檐＋浅灰帽带）、**圆框黑眼镜**（镜框线是轮廓线的 1.5 倍——眼镜就是这张脸的「眼睛」）。其余从原形象里只留白 T、卡其短裤、黑手表（近侧手腕一小块黑）。
- 眼睛是镜片里的黑点（0.075R），带一个白高光；「死鱼眼」把黑点缩到 0.035R、去高光。
- 表情主要靠**眉毛**（帽檐和镜框之间那条短粗线）：抬高＝惊、内端抬高＝委屈、放平＝无语。嘴只有：微笑弧、一字、波浪（担心）、半张、全张五种。
- 鬓角露一点黑发，告诉观众帽子底下是头发不是光头。

## ③ 运动轨迹

**原片实测（本次抓取、480p 转载版、去掉片头片尾各 10 秒；方法：160×90 灰度逐帧差）**

| | TheOdd1sOut「老妈的惩罚」（30fps，475s） | Jaiden Animations「Being Not Straight」（24fps，902s） |
|---|---|---|
| 平均镜头长 ASL | **2.43s**（中位 1.87s，四分位 1.03–3.07s） | **5.73s**（中位 3.21s，四分位 1.67–6.67s） |
| 完全静止的相邻帧 | **70.7%** | 51.2% |
| 静止段时长 | 中位 **0.40s**，p75 0.70s | 中位 0.08s（＝一拍二的停顿） |
| 运动段时长 | 中位 **100ms**（3 帧） | 中位 42ms（1 帧） |

读法：TheOdd1sOut 是**快切（0.1s）→ 定住（0.4–0.7s）→ 再快切**，七成时间画面完全不动；Jaiden 是**一拍二持续在动**（12 张/秒），镜头更长。Toon Boom 访谈里 Netflix《Oddballs》的动画监督 Hallis Blaney 说得最准：「TheOdd1sOut 是 pose-to-pose，动画极少……基本是在图片之间切换」，改成剧集时最难的是保住那种 snappiness，避免「太软、太慢」。示范片取两者中间：姿势快切照 TheOdd1sOut，呼吸和口型照 Jaiden。

**示范片参数**

| 运动 | 怎么做 | 数字 |
|---|---|---|
| 角色帧率 | 角色所有运动按 24fps 步进（`MO.step(t,24)`），镜头按 60fps 平滑 | Flash 默认 24 |
| 姿势切换 | 手臂目标点 `expoOut` 插值 | **0.10s**（24fps 下 2–3 帧） |
| 换姿势回弹 | 切换瞬间身体竖向压 7%，Ebberts 弹簧回弹（体积守恒，横向反向） | `settle(dt, -0.07, freq 3.5, decay 9)`，≈0.35s 停稳 |
| 口型 | 读口播 RMS 包络，**每 1/12 秒才允许换一次形**（一拍二）；三张嘴 | 包络 <0.06 闭、<0.22 半张、其余全张 |
| 说话点头 | 嘴张开时头下沉 | 0.015R × 口型级数 |
| 呼吸 | 身体竖向缩放 | ±1.2%，周期 1.6s |
| 眨眼 | 固定时刻表，间隔 2.4–3.6s | 闭眼 2 帧@24fps（83ms）；「无语」慢眨 3 帧 |
| 眼神 | 指向某物时黑点往那边移 | 0.09R |
| 镜头 | 示范片用了中景、特写、近景慢推和全景慢拉（每镜都慢推，旧做法）；新片优先定住，变化靠硬切、跳近；砸镜只给包袱那一下 | 示范片：中景 +3.5%/2.0s；特写 +6%/1.2s；全景 0.53→0.50（quintOut）；近景 1.90→1.98 |
| 开场 | 镜头 1.04→1.01 落定（0.5s expoOut），代替「第一帧静止」 | |
| 汗滴 | 太阳穴处沿脸侧滑落 | 0.9s，expoOut 混线性 |
| 镜片反光 | 白色斜带扫过两片镜片 | 0.3s |
| 「？」 | 头顶弹出，backOut 过冲 30%，之后 ±3° 晃 | 0.26s |

入场/出场：storytime 几乎没有「入场动画」——角色在镜头切进来的第一帧就已经在位、已经在说话。道具和符号（？！、汗滴、数字）才用弹入（`backOut`，过冲 15–30%）。

## ④ 转场（常用 5 种）

1. **硬切（cut）**——占绝大多数。一句口播一个镜头，口播换句就切。示范片 S3→S4（特写 → 同一房间的大全景）就是硬切，靠景别反差制造笑点。
2. **砸镜 / smash cut 到反应特写**——新画面第一帧就出现，从 1.22 倍以弹簧（freq 3, decay 11）缩回 1，前 2 帧压一层 55% 白闪，配一个低音「噔」。用在「说完一句离谱的话 → 看他的脸」。`TRANSITIONS.smash`。
3. **甩镜 / whip pan**——镜头往「他在看的东西」方向甩，`expoInOut` 0.26s，中段 16 张偏移叠加做横向运动模糊、配 whoosh。用在「我打开电脑 →（屏幕）」这种视线转移。`TRANSITIONS.whip`。
4. **推近 / 跳近（jump-in）**——同一机位直接切到约 2 倍的更近景，不换背景。用在「他重复了一遍」「他意识到了」「包袱那一句」。示范片 S4→S5：全景里说「这些……」，在「贴哪儿」前的换气处硬切到 1.9 倍近景，笑点那张脸才看得清。前提是全景和近景是**同一张世界画布、只换镜头**（`world.js`），否则一跳就穿帮。
5. **过肩 / 主观镜头**——切到他看见的东西（屏幕、手机、对方），前景放一块他的后脑勺。示范片 S2：花叔的背影——白帽＋帽带、耳朵、挂在耳朵上的眼镜腿、短黑发、后颈、白 T 领口，屏幕那侧一圈冷色轮廓光（第一版画成纯黑剪影，审片读成「另一个影子人」）；前景不跟镜头推，只随呼吸起伏，和屏幕之间有视差，画面立刻「有空间」。

## ⑤ 节奏与文字

- **镜头跟口播句子走，不跟音乐拍子走**：一句 ≈ 一镜。示范片 5 镜平均 1.75s（2.0 / 2.4 / 1.2 / 1.65 / 1.5），落在 TheOdd1sOut 实测的四分位 1.03–3.07s 之内。
- **转场放在两句之间的换气里，字幕和切点同一帧换**：第一版甩镜切在「它一口气」的前两个字上，审片指出「切点落在句子中间」；改成 L1 结束（1.87s）→ 2.0s 甩 → 2.26s 落定 → 2.30s 才开口。
- **反应镜头放在两句之间的沉默里**：示范片 S3 整整 1.3s 没有一句话，只有蟋蟀叫——这一下停顿就是笑点。剪辑上：说完离谱的那句（「三千行」）后**不要马上接下一句**，留 0.8–1.5s 给脸。
- **包袱后定住 ≥0.9s**：「？」7.80s 弹出，片子 8.75s 才结束，音效尾巴自然收完（第一版只留 0.4s，审片：「笑的那一拍被剪掉了」）。
- **字**：YouTube 原生 storytime 不烧字幕（靠 CC），只在画面里写「需要被看见」的字——屏幕上的字、关键数字（示范片「3000 行」用普惠体 Black 230px、`#FFCB6B`、过冲 23% 砸出来）。中文平台需要烧录字幕：白字 50px、黑描边 10px、整句切入切出、不做动画（字幕动起来会和角色抢视线）。
- 画内数字和口播**同一个字**对齐：「三千」那个音节（3.70s）＝ 3000 砸出 ＝ 低频 thump ＝ 屏幕震（9Hz、0.3s 衰减完）。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/y4_storytime/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- **复用 skill**：引擎（段落表、转场时新旧两段离屏合成、`GLOBAL_OVERLAY`）、`render.py`、`PAINT.cached`（房间背景整张缓存）、`U.rng` 种子随机（代码瀑布的色块布局）。
- **engine 两处改动（已并进 skill 引擎）**：段落表任何段都可以直接写 `dur`（秒），不必凑八分音符——storytime 按口播切，不按节拍；转场可以写 `punch: 0`（或片级 `window.PUNCH = 0`）关掉引擎默认的拍点冲击（storytime 没有拍点）。
- **新写、现已统一进库**（`lib/toon.js` / `typo.js` / `camera.js` / `motion.js`，转场进 `transitions.js`）：
  - `TOON.bean(c, {x, y, s, char, pose, expr, mouth, blink, look, squash, bob, tilt, lw})`：正面豆子角色，全部 Path2D 程序化，返回双手和头的坐标（给道具、符号定位）。这套代码画的豆子角色只留给示范片和白模预演：作者看过多个模型做的片子后，判代码画的小人是一眼 AI 味（原话「很多视频里用到的小人和机器人角色都太差了」）。参数化片段 y4 只接受你自己的帧库（`data.character.frames`，AI 生帧，见 10 号和 `references/角色精细度.md`），没有帧库启动就失败。
  - `TOON.POSES`：rest / talk / point / type / shrug / stiff，每个姿势只是两只手相对肩的目标点（单位：头半径）。
  - `TOON.mouth(t)`：读 `window.VO_ENV`（音频脚本导出的 60fps RMS 包络），一拍二量化成 0/1/2。
  - `MO.springHz / settle / backOut / expoOut / step`，`CAM.with`、`CAM.drift`（示范片用过的手持微漂；新片定住就是定住，不加），`TOON.sweat`、`TOON.mark`。
  - 转场 `whip`、`smash`（y5 用的冲进色块转场收进库后改名 `fillZoom`，另有 `bands / push`）。
- **本片 `y4_storytime/story.js`**：`STORY.poseAt(keys, t)`（姿势时间线＋换姿势回弹），`blinkAt`、`alive`（点头＋呼吸），字幕 overlay。
- **音频（实验归档里的 `build_y4.py`，没收进 skill）**：摆口播、合成音效（whoosh、键盘、bloop、thump、「噔」、蟋蟀、pip、boing），同时导出 `vo_env.js`。口播是 macOS `say` 的 Eddy 占位——**正式片换成真人口播后重新导出包络，口型自动跟上**。
- **同一个房间三种景别**：`y4_storytime/world.js` 把房间画成一张世界画布（x −1000..2900、y −700..1700，静态部分整张缓存），S1（zoom 1.01–1.045）、S4（0.53→0.50）、S5（1.90→1.98）只换 `CAM.with`。全景才看得到的书架、绿植、吊灯本来就在世界里。世界要比最远的镜头大一圈，否则镜头漂移会露黑边（第一版三处黑边全是这个原因）。
- 关键参数：角色 24fps、口型 12 次/秒、换姿势 0.1s＋7% 回弹、角色线 0.05R。

## ⑦ 代表作品与一手参考

- TheOdd1sOut 频道：https://www.youtube.com/@theodd1sout ；本次实测的转载「老妈的惩罚」：https://www.bilibili.com/video/BV14s411M7x4
- Jaiden Animations 频道：https://www.youtube.com/@JaidenAnimations ；本次实测「Being Not Straight」转载：https://www.bilibili.com/video/BV1xu411r734
- Domics 频道：https://www.youtube.com/@Domics
- Toon Boom × Atomic Cartoons，《Oddballs》从 YouTube 到剧集（「pose-to-pose，动画极少」「他在 YouTube 上从没做过口型」「太软、太慢」）：https://www.toonboom.com/atomic-cartoons-on-bringing-oddballs-from-youtube-to-series
- Konstantinos Pappis, *The Odd Ones Out: The Rise of YouTube Storytime Animation*（Animation Studies，类型史与视觉语法：圆脸化身、白底、无逐帧、更像动态分镜）：https://journal.animationstudies.org/article/id/135/
- TheOdd1sOut 维基（「棉花糖人」的说法）：https://en.wikipedia.org/wiki/TheOdd1sOut
- Dan Ebberts 惯性回弹表达式（freq 3、decay 5 的出处）：http://www.motionscript.com/articles/bounce-and-overshoot.html
- 制作者经验帖「换姿势时加一点 bounce」：https://forum.wickeditor.com/t/whoever-wants-to-make-a-storytime-animation/5940

## ⑧ 最容易做错的 3 件事

1. **把它当「全动画」做，什么都在动。** 这个风格的生命在「快切＋定住」：TheOdd1sOut 七成帧完全静止。所有东西都在慢慢飘，反而软、反而没节奏（Oddballs 团队最怕的「too soft, too slow」）。姿势切换要快到 0.1s，然后**真的停住**；持续微动只给呼吸、眨眼、背景小物，幅度 ≤ 1–2%。
2. **背景画得和角色一样精彩。** 背景饱和度、对比、线宽都要比角色低一档（本片背景线 3px 灰 vs 角色 8px 黑）。背景一花，观众的眼睛就离开脸，口播的笑点就丢了。
3. **反应镜头不给沉默。** 说完离谱那句马上接下一句，等于把笑点讲掉了。反应镜头要放在口播的空白里，至少 0.8s。镜头定住，只给一两个小细节（汗滴、慢眨、眉毛一垮）；要加强就在包袱那一下跳近一档（硬切到约 2 倍近景）或砸入 0.17 秒，不用匀速慢推去填。

---

## 示范片

- 成片：`scripts/engine/demos/y4_storytime/`（渲染 `render.py --film demos/y4_storytime`）（8.75s，60fps，含临时口播＋音效）；每镜一帧总览：`assets/动画语法/y4_storytime_总览.jpg`
- 工程：`scripts/engine/demos/y4_storytime/`（`eras.js` 段落表、`story.js`、`world.js` 世界画布、`s1_desk.js / s2_screen.js / s3_react.js / s4_wide.js / s5_close.js`），通用部分在 `scripts/engine/lib/`
- 镜头表：S1 中景对镜头讲（0–2.0s）→ 甩镜 → S2 过肩看屏幕，代码瀑布＋「3000行」（2.0–4.4s）→ 砸镜 → S3 反应大特写，沉默（4.4–5.6s）→ 硬切 → S4 同一房间大全景「我问它：这些……」，瞟电脑、指电脑（5.6–7.25s）→ 跳近 → S5 近景摊手「贴哪儿？」＋「？」，定住（7.25–8.75s）

## 审片返修（独立 agent 只看成片）

第一版审片「必须改」5 条，全部处理：
1. 三处黑边穿帮（S1 左/上、砸镜回弹缩到 1 以下、S4 镜头下漂）→ 世界画布铺大＋`smash` 缩放夹在 ≥1。返修后逐帧扫描四条边：0 帧露黑。
2. 包袱没留气口 → 拆出 S5 跳近镜头，「？」后定住 0.95s。
3. S1 和 S4 不是同一个房间 → 改成同一张世界画布换镜头。
4. 过肩剪影像另一个人 → 画出背面识别点＋轮廓光。
5. 甩镜切在句中、第二句字幕晚 → 甩镜挪进换气，字幕跟切点同帧。
「可以更好」处理了 2 条：S3 第二声蟋蟀后 0.15s 眉毛一垮（原来音效在 5.23s、表情在 5.38s 对不上）；S4 两段停顿里加「瞟电脑→回看镜头」和说「这些」时指电脑。字幕去掉中英文之间的空格（「让AI帮我」「3000行」）。
没改的：线条是均匀等粗的矢量线、没有手绘抖线——这是 TheOdd1sOut/Jaiden 的 Flash 矢量线本来的样子，保留。

## qa.py 数字（返修后，`uv run scripts/qa.py --project scripts/engine --film demos/y4_storytime`）

| 段 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| s1_desk | 1.47 | 8.6 | 0 | 9.9/10.4 | ✓ |
| s2_screen | 6.0 | 0.0 | 0 | 1.7/3.8 | ✓ |
| s3_react | 1.73 | 0.0 | 0 | 5.6/6.1 | ✓ |
| s4_wide | 0.77 | 16.2 | 0 | 9.6/9.9 | ✓ |
| s5_close | 3.27 | 3.1 | 0 | 10.9/11.4 | ✓ |

转场冒烟（整帧峰值）：whip 47.9ms、smash 10.1ms、cut 15.7 / 20.5ms。第一版 s1、s2、s4 各报 1 个跳变（开场落定、3000 砸出、全景开头的快速拉远），返修后为 0。
读这张表要注意：qa 的经验阈值「静止帧对 >40% 读作卡」**不适用于 storytime**——TheOdd1sOut 原片 70.7% 的相邻帧完全静止，那是风格不是卡顿。本片静止帧对 0–16%，比原片「活」得多，是有意取 Jaiden 式的持续呼吸；想更像 TheOdd1sOut，就把呼吸、点头、背景小循环关掉，只留口型和姿势快切（静止帧对会大幅上升，本次没实测）。


---

## FILE: references/动画语法/y5_kinetic_type.md

# y5 · 动态文字排版 / 信息图动效（kinetic typography）

> 一句话语法：**字就是演员——每个关键词踩一个重音砸进来，主词大到一眼读完，其余的字从「槽」里升起给耳朵对位；画面里永远只有一个焦点，镜头和底纹一直在动，字落定后不动。**

血统：Saul Bass《North by Northwest》（1959）片头被普遍认作第一次在长片里大规模用动态文字；2008 年后 YouTube 上的歌词/台词 kinetic type（After Effects 一代）把它变成解说视频、清单、语录、数据开场的标准语法。

## 起手必查

1. **先确认这段该让字当主角。** 只有清单、金句、数字、章节卡时用；整段超过 30–60 秒全是字，就换语法，或者每 2 页插一页图、证据物（截图、代码卡、聊天气泡）。
2. **数字数。** 主词 ≤4 个字，辅句 ≤14 字；同一时刻只有一个东西在入场。超了就拆页，不缩字号硬塞。
3. **同一页型连续不超过 3 页。** 「大字＋辅句＋左上标签」连翻 4 页就是幻灯片；中间插一页数字砸入、一页证据物，或一次冲进色块的转场。
4. **每个落点写成拍号或口播里的词。** 不在节拍网格、也不对词的落点，删掉或挪上去。
5. **字落定后不动。** 动感交给拍点微冲、换页、证据物入场，主词不漂、不呼吸。

---

## ① 适用场景

**用它：**
- 解说/清单/「X 个阶段」「3 个理由」类的开场与章节卡：信息是**结构**（几个、哪一个、从什么到什么），不是画面。
- 语录、金句、一句话结论：让观众「看着读」比「听着记」更牢。
- 数字讲解：一个数字一个镜头，数字本身做主角。
- 口播里有明确的重音词（「不是写代码，是**说需求**」）。

**别用：**
- 讲故事、讲情绪起伏 → 没有人脸，观众很难共情（用 y4 角色）。
- 长段解释性口播配满屏字 → 观众只会读不会听，读也跟不上。整片超过 30–60 秒全是动态字会累，用它做开场、章节卡、结论卡就好。
- 字很多的列表（>5 条）→ 改成静态信息图慢慢讲。

## ② 画面构成

**构图**：一屏一个主词。主词左对齐压在画面左侧 1/3–1/2（或镜像到右侧），辅句紧贴主词下方，另一侧放一个「证据物」（代码卡、聊天气泡、清单）。上角放小标签（「阶段 01」）和进度轨。四周至少留 130px 边距。

**字号阶梯（示范片）**：主词 340px（普惠体 115 Black）：辅句 96px（105 Heavy）：标签 40px（85 Bold，字距 6px）≈ **3.4 : 1 : 0.4**。主词要在 0.3 秒里被读完，所以主词只给 2 个字。

**配色**：每个章节一个整屏底色，换章节＝换底色（色彩本身就是章节号）。

| 镜头 | 底色 | 主词 | 强调 |
|---|---|---|---|
| 标题 | 黄 `#FFD23F` | 墨 `#111111` | 珊瑚圆 `#FF5A36` 里的白「3」 |
| 01 补全 | 珊瑚 `#FF5A36` | 白 | 黄荧光笔 `#FFD23F` |
| 02 对话 | 藏青 `#14213D` | 黄 | 黄荧光笔、蓝气泡 `#3A86FF` |
| 03 代理 | 米白 `#F4EFE6` | 墨 | 珊瑚下划线、绿勾 `#2BB673` |

全片 4 个底色 + 墨 + 白，强调色永远只有一个。

**形状语言**：字是最大的形；辅助形状只用圆角矩形（卡片 r=26、气泡 r=30、键帽 r=22）、正圆（数字底）、斜切色块（荧光笔，斜率 0.18）。背景是 64px 间距的点阵（不透明度 6–10%）。不用描边字、不用投影字（唯一的投影是卡片下 8–18% 的偏移阴影）。

## ③ 运动轨迹

**入场（按「重要性」选方式）**

| 元素 | 方式 | 曲线与时长 |
|---|---|---|
| 主词 | **砸**：从 1.7 倍缩到 1，前 0.06s 不透明度 0→1 | 欠阻尼弹簧 `1−e^(−10t)·cos(2π·2.2t)`，过冲约 8%，≈0.35s 停稳 |
| 标题首词 | 砸＋旋转回正 −8°→0 | 同上 |
| 辅句、标签 | **槽里升起**：字在基线下的遮罩里从 +1.2 倍字高推到 0 | `expoOut`，0.30–0.35s |
| 数字/图标/气泡/键帽 | **弹入**：0→1 缩放 | `backOut`，s=2.6–3.0（过冲 17–20%），0.30–0.42s |
| 卡片 | **滑入**：从 +700px 或下方 +260px，带 3.4° 旋转回正 | `expoOut` 0.40s |
| 打字 | 按字符截断 | 0.5s 打完 13 个字符（26 字/秒），光标 2Hz 闪 |
| 代码补全 | 灰字**0 帧**闪现（补全本来就是瞬间出现的）→ 按 Tab 变实色 | 键帽按下压 14%，e^(−18t) 回弹 |
| 荧光笔 / 下划线 | 从左往右刷出 | `expoOut` 0.30s，在字出现后 1–3 个八分音符再刷 |
| 关键词放大 | 到强调拍放大到 1.35 倍并钉住，荧光笔跟着放大 | 弹簧 freq 2.5 / decay 9，和配合的动作（按 Tab、打勾）同一拍 |
| 巨型阶段数字 | 900px、透明度 5–13%、压在画右下、从 1.35 倍落到 1 后斜向慢漂 14/10 px/s | 弹簧 freq 2 / decay 8 |
| 打勾 | 勾的笔画按弧长画出，框同时 1→1.25→1 | 0.22s；删除线晚 0.08s 再划 |

**出场**：比入场快、用加速曲线（`expoIn`），时长 0.18s，元素之间错开 0.03s，同时缩到 0.6、下落 60px、变透明。**退场比入场快**——观众的注意力在退场开始前就已经走了。示范片标题段最后一拍：除「3」以外全部退场，只剩下一个要冲进去的形。

**错开（stagger）**：同一行的词错开一个八分音符（120 BPM 下 0.25s）；同一组小元素（三个勾）也是一个八分一个。

**持续运动（字落定后不动，动的是别的）**
- 镜头微漂：两路正弦，振幅 5px，周期约 7s / 2.7s；极慢旋转 ±0.5°。
- 拍点微冲：每个四分拍整屏放大 1.2%，`e^(−25t)` 衰减（≈0.12s）——画面跟着鼓「呼吸」。
- 背景点阵斜向平移 36px/s。
- 结尾一拍：镜头拉远 6%（`expoOut` 0.5s），所有东西缩小一点＝「收束」。

**原片对照（本次抓取的两支 YouTube 歌词 kinetic type 转载，30fps）**：相邻帧完全静止只占 10.3%（DISCORD）/ 21.2%（Charlie Puth），七八成时间画面在动——和 storytime 的 71% 静止正好相反；大的视觉事件（整屏变化 >1.5% 的峰）平均 0.66s / 0.83s 一个，接近**一拍一个**（两支曲速约 105 / 99 BPM，一拍 0.57 / 0.60s）。示范片的大事件密度是一个八分一个（0.25s），比歌词片密一倍——解说开场可以这么密，长片要放到一拍一个。

## ④ 转场（示范片 3 种＋常用 2 种）

1. **穿越放大（zoom through）**：镜头冲进上一屏的某个形（「3」的珊瑚圆），形的颜色＝下一屏的底色，冲满屏后下一屏从 1.25 倍落回 1。前 55% 时间 `expoIn` 放大到 30 倍，后 45% `expoOut` 落定。`TRANSITIONS.fillZoom`（实验时叫 zoomThrough，收进库后改名，免得和 3b1b 的镜头穿越撞名），参数 `cx, cy, k, maxZoom, fill`。
2. **色带擦除（bands）**：三条斜切色带（黄→白→藏青）接力从左扫到右，错开 12%，最后一条是新画面的底色，色带后面露出新画面。0.5s `expoInOut`。`TRANSITIONS.bands`。
3. **推（push）**：新旧一起平移，像在一张长画布上滑到下一块。0.35s `expoInOut`。`TRANSITIONS.push`。
4. **遮罩擦出（mask wipe）**：一个形（圆、矩形条、字本身）当遮罩从小长大露出新画面。可用 `skill` 原有的 `iris`。
5. **字变形 / 字当转场**：上一屏的某个字放大成整屏的色块，或者一个字甩出画面带走旧画面。

**对位技巧（本次最值钱的一条）**：引擎里转场从新段的 `t0` 开始，所以要让「新画面露出来」的那一帧正好落在小节线，段的起点 = **小节线 − 转场的揭开点 × 转场时长**。示范片：fillZoom 揭开点 p=0.55、时长 0.45 → 起点 1.75（揭开在 2.00）；bands 揭开点 ≈0.6、0.5s → 起点 3.70；push 用 expoInOut，肉眼的「到位」是位移 90% 那一刻（p≈0.58）而不是 p=1 → 起点 5.80（第一版按 p=1 算起点 5.65，审片量到「推完比重拍早 8 帧」）。所有镜头内的落点也写成拍号 `KT.b(n)`，不写秒。

## ⑤ 节奏与文字

- **120 BPM，4 小节＋1 拍收尾（8.5s），每小节一个镜头**（标题 / 阶段一 / 阶段二 / 阶段三），每个镜头里：第 1 拍主词砸（＋背景巨型阶段数字）、第 1.5 拍证据物、第 2 拍辅句、第 3 拍证据物动作、第 3.5 拍关键词放大＋高亮、第 4 拍留白或退场；最后第 16 拍（8.0s）收尾重拍，再静住 0.5s。四个镜头同一套拍位，只换左右和内容——观众第二个镜头起就「知道下一下在哪」，这正是节奏感的来源。
- **主词落在强拍（每小节第一拍）**，配低频冲击；小元素落在八分音符上，配 pop；转场前 0.3s 一段上扬噪声把耳朵带到下一小节。
- 每个画面落点都有一个声音，每个重音都有一个画面——示范片音效表在实验归档的 `build_y5.py`（没收进 skill），和 `scenes/*.js` 的拍号一一对应。
- **停留时间够读**：英文视频文字指南给的下限是 13 字符/秒（SSW）；中文没找到一手标准，按字幕行业的经验上限 7–9 字/秒算（未核实，当经验值用）。主词 2 字至少停 0.5s，辅句 7–8 字至少停 1.0s。
- 和口播对位时：主词＝口播里的重音词，**画面宁早勿晚、最多早 1 帧**——人对「声音比画面早」比「声音比画面晚」敏感得多（广播声画同步容差 EBU R37 是声音领先 ≤40ms、落后 ≤60ms）。

## ⑥ 代码实现要点

> 收进 skill 后（2026-10-04 v0.4）：本卡「新写」里的通用函数已统一进 `scripts/engine/lib/`（名字已换成统一后的 MO / CAM / DG / TY / CH / UI / CL / TOON），示范片自己的代码在 `scripts/engine/demos/y5_kinetic_type/`。库速查和「怎么为一段口播选语法」见 `references/09-视频动画语法.md`。

- **复用 skill**：引擎（段落表、转场新旧两层、`renderFrame`）、`render.py`、`U.clamp / lerp / rng`、`PAINT` 不需要（这风格不用纹理）。
- **engine 改动（已并进 skill 引擎）**：`window.BPM` 可配（默认 128，本片 120）；任何段可写 `dur` 秒；转场 `punch:0` 可关（本片用自己的拍点微冲，冲在拍上，不冲在转场起点上）。
- **新写、现已统一进库**（`lib/motion.js` / `typo.js` / `camera.js`，转场进 `transitions.js`）：
  - 缓动：`expoOut / expoIn / expoInOut / quintOut / backOut(p, s) / spring(t, freq, decay) / settle(t, amp, freq, decay)`。
  - 字：`TY.text`（缩放旋转以任意点为轴、描边、字距）、`TY.width`、`TY.rise`（遮罩升起）、`TY.pop`（弹入）、`TY.typed`（打字）、`TY.marker`（荧光笔斜切块）、`TY.underline`。
  - 镜头：`CAM.with(c, {x, y, z, r}, fn)`、`CAM.drift`。
  - 转场：`fillZoom`、`bands`、`push`。
- **本片 `y5_kinetic_type/kinetic.js`**：`KT.b(n)` 拍号、`KT.SZ` 字号阶梯、`KT.bump` 拍点微冲、`KT.slam` 主词砸入、`KT.dots` 点阵、进度轨（画在 `GLOBAL_OVERLAY` 固定层，值只由全片时间决定——skill 02 号「连续叙事锚」的用法；第一版画在各段里，推页时跟着页面跳）、`KT.key / keyMarker`（关键词先升起、到强调拍放大并钉住）、`KT.bigNum`（背景巨型阶段数字）、`KT.cam`。
- **中文字体**：示范片用阿里巴巴普惠体 3.0 四个字重（Black/Heavy/Bold/Medium）做；开源版因字体许可换成思源黑体 Noto Sans SC 900/800/700/500，family 名沿用 `PuHui-*`，GB2312 全量子集（`scripts/font_subset.py --gb2312`），换题目一般不用重做。
- **音乐（实验归档里的 `build_y5.py`，没收进 skill）**：numpy 合成鼓（kick 每拍、clap 2/4 拍、hat 反拍）＋贝斯（每小节一个根音的八分音符）＋事件音效（主词＝boom、小元素＝pop、打字＝click、打勾＝升调 pop、转场前＝riser）。

## ⑦ 代表作品与一手参考

- Saul Bass 片头档案（Art of the Title）：https://www.artofthetitle.com/designer/saul-bass/
- 维基「Kinetic typography」（motion typography / fluid typography 两类、Bass 是长片先驱）：https://en.wikipedia.org/wiki/Kinetic_typography
- School of Motion《Kinetic Typography in After Effects》Part 2（帧数：小词滑入 4 帧、主词甩入 6 帧＋2 帧过冲回正、镜头推 6 帧＋2 帧回拉；「镜头要晚一点动，像是被声音推着走」）：https://www.schoolofmotion.com/blog/kinetic-typography-after-effects-part-2
- School of Motion Part 3（下落要加速不要缓停、撞击时整个合成放大再回 100%）：https://schoolofmotion.com/blog/kinetic-typography-after-effects-part-3
- Dan Ebberts 惯性回弹表达式（`amp·sin(2πft)/e^(decay·t)`，默认 freq 3 / decay 5）：http://www.motionscript.com/articles/bounce-and-overshoot.html
- Lee, Forlizzi, Hudson,《The Kinetic Typography Engine》（UIST 2002，动态字表达情绪与语气）：https://dl.acm.org/doi/10.1145/571985.571997
- 视频文字停留时间：https://www.ssw.com.au/rules/post-production-do-you-give-enough-time-to-read-texts-in-your-videos
- 本次实测的两支转载：DISCORD [Kinetic Typography] https://www.bilibili.com/video/BV1ts411S7Xa ；Charlie Puth – We Don't Talk Anymore (Kinetic Typography) https://www.bilibili.com/video/BV1by4y1r74Y

## ⑧ 最容易做错的 3 件事

1. **所有字一样大、一起动。** 没有层级就没有焦点，观众不知道先读哪个。主词与辅句至少 3:1，同一时刻只让一个东西在「入场」，其余全部静止。
2. **字一直在漂。** 字在读的时候不能动（会读不进去）。持续运动交给镜头微漂、拍点微冲、背景点阵；字砸进来 0.35s 后就钉住。
3. **动画不踩拍，或者踩在转场起点上。** 转场的第一帧不是重音，「新画面露出来」那一帧才是。把段起点往前挪「揭开点 × 时长」，再把镜头里每个落点写成拍号；节拍网格以外的落点每多一个，整片就散一分。

---

## 示范片

- 成片：`scripts/engine/demos/y5_kinetic_type/`（渲染 `render.py --film demos/y5_kinetic_type`）（8.5s，60fps，合成配乐 120 BPM）；每镜一帧总览：`assets/动画语法/y5_kinetic_type_总览.jpg`
- 工程：`scripts/engine/demos/y5_kinetic_type/`（`eras.js`、`kinetic.js`、`k1_title.js / k2_complete.js / k3_chat.js / k4_agent.js`），通用部分在 `scripts/engine/lib/`
- 镜头表：K1 标题「AI 写代码 的 ③ 个阶段」→ 穿越放大 → K2「补全」（代码卡＋灰字补全＋Tab）→ 色带擦除 → K3「对话」（你一句、它一整段）→ 推 → K4「代理」（TODO 三条自己打勾）＋进度轨满格

## 审片返修（独立 agent 只看成片）

审片结论：「开头 0–2s 是标准的 kinetic type，『3』的圆冲进镜头变成下一段底色是全片最好的设计」「声画对位几乎完美，所有视觉事件都落在 120BPM 网格上、和底鼓同一帧」。「必须改」5 条，处理如下：
1. **辅句停留太短**（0.6–0.9s）→ 辅句提前一拍出、压到 6–7 个字（「它补完下一行」「一句话换一整段」「你只说要什么」），可读时间 1.0–1.5s（阶段 2 仍偏紧，正式片配口播就够）；全片加 0.5s。
2. **阶段 2 辅句快撞上 AI 面板**（14px）→ 辅句变短、右对齐，间距 >180px。
3. **推页早了 8 帧、进度轨跟着跳** → 段起点按 90% 位移重算（5.80）；进度轨移到 `GLOBAL_OVERLAY` 固定层，颜色在揭开那一帧换。
4. **阶段段落不够 kinetic**（编号太小、关键词只高亮不放大）→ 加背景巨型阶段数字 1/2/3；关键词到强调拍放大 1.35 倍。
5. **结尾没有收尾的一击、打完勾全变灰** → 加第 16 拍收尾重拍（镜头拉远 6%＋3.5% 冲击＋低频＋高音铃），勾完的字变绿不变灰，内容整体下移 70px 填掉底部空白。
另外：代码卡改用等宽字体（Menlo）。
没采纳的：「把每段延长到 2.5–3s、全片 10–11s」——示范片要求约 8 秒，用压字数代替延时长。

## qa.py 数字（返修后，`uv run scripts/qa.py --project scripts/engine --film demos/y5_kinetic_type`）

| 段 | 运动% | 静止帧对% | 跳变 | 均/峰 ms | 确定性 |
|---|---|---|---|---|---|
| k1_title | 2.37 | 0.0 | 1（t=1.63，标题退场） | 1.0/1.6 | ✓ |
| k2_complete | 2.39 | 0.0 | 0 | 1.5/3.2 | ✓ |
| k3_chat | 2.59 | 0.0 | 1（t=4.54，AI 气泡长出） | 1.6/2.2 | ✓ |
| k4_agent | 2.88 | 0.0 | 3（t=6.29 Agent＋任务卡；t=8.00/8.04 收尾重拍） | 1.6/2.0 | ✓ |

转场冒烟（整帧峰值）：fillZoom 6.8ms、bands 4.8ms、push 3.8ms。5 个跳变逐个看过帧，全是有意的拍点重音（qa 文档：「有意的节拍闪不算错」）。kinetic 的跳变就该落在拍上——可以拿跳变时刻去对节拍网格，对不上的才是 bug。
返修后逐帧扫描四条边：0 帧露黑。


---

## FILE: references/动画语法/y6_presenter_explainer.md

# Y6 · 讲解员式财经科普

一个卡通讲解员在纸面、图表和关键词之间串联信息。适合商业史、产品机制和带情绪反应的知识讲解。参考代码在`scripts/engine/reference_films/spacex/spacex_lin/`；这是第9种语法卡，目前没有独立参数化片段，也不附角色sprite。

## 起手必查

- 分镜先分配版式：侧身讲解、满屏数字、左右对比、角色进入图里、反应特写。不要全片固定人左图右。
- 生帧至少备全身和胸像两档景别；坐姿和倚靠需要真实的对应帧。
- 每段第一个`cast`关键帧显式给出`x`和`s`，防止跨段继承造成回归。
- 嵌套绘制的透明度用`*=`，保留外层淡出。
- 顶栏年份、字幕和段标题读同一个时间源。
- 第一版即跑`qa.py`文字框景；浅底无字幕成片再跑`subzone_gate.py`。

## 帧与动作

角色采用AI生成帧，代码控制脚底锚点、位置、大小和换帧。姿势硬切配轻微弹出，避免不同轮廓溶解形成双影。说话和闭嘴随口播时间切换；停顿时停止口型，走路使用完整步态帧。姿势的身高按中位数校齐；反应特写用胸像素材，不把整帧截图硬放大。

数字在口播念到时落定。计数过程中不要提前带「超过」「+」等断言；强调圈在数字落定后出现。高光后的停顿要在脚本和口播阶段留出来。

## 参考实现

`common.js`提供`presenterFrame`、`drawFigure`、`hud`、`yearAt`、`popK`和`L.cast`。`prep_presenter.py`演示切帧及脚底锚点。转场`transitions/lin_page.js`只翻页面，讲解员和顶栏可跨页连续。

已知限制：人物遮字、角色被推镜裁掉仍需肉眼审片；参考代码中的整帧位图推近容易裁切，新片应优先使用场景相机。素材和口播需自行提供，不能直接把本卡当作完整成片模板。


---

## FILE: references/口播API.md

# 火山豆包声音复刻 2.0 · 接口细节与实测记录

历史接口记录来自2026-09-13，查询段更新于2026-09-18；新用户先按capabilities.md配置，服务限制以调用时实际响应为准。官方文档：火山引擎文档中心「豆包语音」库（LibraryID 6561）。

## 鉴权

旧版控制台（APP ID + Access Token）：

```
X-Api-App-Id:      {APPID}
X-Api-Access-Key:  {Access Token}
X-Api-Resource-Id: volc.megatts.voiceclone   # 训练 / 查询
                   seed-icl-2.0              # 合成
X-Api-Request-Id:  {uuid}
Content-Type:      application/json
```

新版控制台改用 `X-Api-Key`（API Key 管理里拿）。旧版官方说会逐步下线。

## 三个接口

| 用途 | 路径 |
|---|---|
| 训练音色 | `POST /api/v3/tts/voice_clone` |
| 查询状态 | `POST /api/v3/tts/get_voice` |
| 合成 | `POST /api/v3/tts/unidirectional`（HTTP chunked 流式） |

Host 一律 `https://openspeech.bytedance.com`。

### 训练

```json
{
  "speaker_id": "S_xxxxxxxx",
  "audio": { "data": "<base64>", "format": "wav" },
  "source": 2,
  "language": 0,
  "model_type": 5
}
```

- **`model_type: 5` 才是复刻 2.0。** 不传或传别的值会训成 1.0。
- **请求体是单个 `audio` 对象，不是 `audios` 数组。** v1 接口用数组，v3 改了；
  传数组会报 `45000000 add unmapped key audios`。
- 可选：`text`（参考音频对应文本，服务端做 WER 校验，差太多返回 `45001109`）、
  `enable_audio_denoise`（降噪，会损失相似度）、
  `disable_volume_normalization`（关音量归一化，合成音量更贴参考音频）。
- 返回 `status`：0 NotFound / 1 Training / 2 Success / 3 Failed / 4 Active。
  **2 和 4 都可以直接合成。**
- 返回里 `speaker_status` 是个数组，同时含 1.0 和 2.0 两版；
  `model_type: 5` 那条才是 2.0，各自带一个一小时有效的 `demo_audio` 试听链接。

### 查询（2026-09-18实测）

v3 `get_voice`请求体使用单数`{"speaker_id":"S_xxxxxxxx"}`，不是`speaker_ids`数组。多个槽逐个查，HTTP错误必须显式报出，不能当成音色不存在。`koubo.py voices`已按此修正。

### 合成

```json
{
  "user": { "uid": "koubo" },
  "req_params": {
    "text": "...",
    "speaker": "S_xxxxxxxx",
    "model": "seed-tts-2.0-expressive",
    "tone_fidelity": true,
    "audio_params": { "format": "wav", "sample_rate": 48000, "speech_rate": -20 }
  }
}
```

响应是流式的，每行一个 JSON，音频在 `data` 字段里按 base64 分片，拼起来就是完整文件。

## 两个反直觉的参数位置

1. **`speech_rate` 必须放在 `audio_params` 里。** 放 `req_params` 顶层会被**静默忽略**——
   不报错，返回 200，音频正常，但语速纹丝不动。
   实测 `audio_params.speech_rate = -50` 让同一句从 10.36s 变 21.53s（正好 2 倍）。
   取值 `[-50, 100]`，0 默认，100 = 2.0 倍速，-50 = 0.5 倍速，线性。
   同样被静默忽略的还有 `speed_ratio`（无论放哪层）——那是别的产品线的参数名。

2. **`tone_fidelity` 放 `req_params` 顶层**，不在 `audio_params` 里。仅 2.0 音色生效。

## 采样率

`sample_rate` 支持 `[8000, 16000, 22050, 24000, 32000, 44100, 48000]`，**默认只有 24000**。
贴回 48k 剪辑工程一定要显式传 48000，否则听感发闷。
`ogg_opus` 只支持 48000。流式场景官方建议用 pcm，不建议 wav。

## 其他限制

- 参考音频 **10MB 上限算的是原始文件，不是 base64 后**（实测 9.16MB 的 wav 能过）。
  支持 wav / mp3 / ogg / m4a / aac / pcm，pcm 仅 24k 单声道。
- 合成文本单次建议 < 300 字（约 60 秒音频），长文要自己切分再拼。
- 音色槽位每个 15 次训练机会，可重复覆盖训练。
- 「音色升级」接口（`/api/v3/tts/upgrade_voice`）只是 V1→V3 迁移，
  **不能给已有音色追加参考音频**。想换参考音频只能拿同一个槽位重训。

## 常见错误码

| 码 | 含义 | 怎么办 |
|---|---|---|
| `45000000` | 请求体字段不对 | 看 message 里的 unmapped key |
| `45001122` | `no speaker detected` | 参考音频里没人声。先查平均电平，低于 -36dB 基本就是底噪 |
| `45001109` | `WERError` | 传的 `text` 和音频内容对不上，去掉 text 或改准 |
| `45000030` | `resource not granted` | 这个 Resource-Id 对应的服务没开通 |

## 网络

`openspeech.bytedance.com` 是国内接口。如果本机开着 socks 代理，
**光给 requests 传 `proxies=None` 挡不住**——它仍会读环境里的 `ALL_PROXY`，
表现为间歇性 `SSL: UNEXPECTED_EOF_WHILE_READING`。
受影响环境可配置`bindings.volcengine.trust_env=false`；默认遵从环境代理，不对所有用户强制绕过。

## 关于「参考音频要喂多长」

历史听选中，较长的干净口播参考比三十秒更像原声。这是单一声音的经验，不是所有音色的统一默认；以用户自己的样本试听和当前服务限制为准。

我这边做过一次时长梯度实测（15/30/60/120/200/400 秒嵌套取样，每档合成 3 次），
用基频中位数和频谱质心跟真人原声比，各档差异（1.7%~8.5%）和同一档三次之间的
标准差（1.7~9.5）是同一量级，**在这两个指标上分不出高下**。

但这不构成反驳——这两个指标只覆盖音色的音高和明暗，
**完全不覆盖韵律、停顿、气口、语气**，而那些恰恰是「听起来像不像本人」的主要成分。
指标测不出差异，不等于没有差异。以耳朵为准。


---

## FILE: references/色板.md

# 色板：一支片一套色

镜头表表前的「色板」一行，从这里挑一套写名字，或者按文末的规则自己定 3–6 个色值。所有参数化片段的 spec 写同一个 `"theme"`，scenes 里也只用这几个色（加减明暗、透明度可以，别引入新色相）。

## 先说禁区

**蓝紫渐变底、深紫星空底、霓虹青紫光效、紫色毛玻璃**：作者原话「我们需要规避下蓝、紫渐变的垃圾配色，这种非常ai slop」。这几样是 AI 做动画最常落进去的默认色，观众一眼就读成「AI 做的」。

`deliver.py` 会量出来：一帧里 30% 以上是蓝紫（色相 225°–300°、饱和度 ≥0.30）就算蓝紫帧，蓝紫帧占全片 30% 以上红灯，不出片。题材本身就要蓝紫时（用户点名的赛博朋克紫、梵高星月夜这类风格画面），交付时加 `--allow-blue-purple "理由"`，降为黄灯，理由写进交付说明的事实段。

海军蓝平涂（色相约 210°，见下面 navy）不在禁区里：它是有意图的单一底色，不是渐变也不发光。

## 八套现成色板

每套 6 个键：`bg` 底、`surface` 卡片／纸／面板、`ink` 主字、`sub` 次字和细线、`accent` 主强调、`accent2` 副强调。片段 spec 里写 `"theme": "wood"`，或者写成对象 `{"name": "wood", "accent": "#B8452A"}` 只改其中一个键。

| 名字 | 适合 | bg | surface | ink | sub | accent | accent2 |
|---|---|---|---|---|---|---|---|
| `paper` 纸本 | 人文、历史、读书、解释一个道理 | #F3EDE2 | #FBF8F2 | #1B1A17 | #6B655B | #C8402F | #2F5D62 |
| `poster` 海报黄 | 观点、冲突、要一句话砸进去的科普 | #FFD23F | #FFF6D6 | #111111 | #4A4433 | #FF5A36 | #14213D |
| `ink` 深墨 | 科技、夜景、严肃话题 | #121417 | #1E2226 | #F2EFE8 | #A39E93 | #F2B33D | #5FB3A1 |
| `navy` 海军 | 产品、数据、手机与电子设备（平涂，不渐变） | #0D1B2A | #16293D | #EEF3F6 | #8FA3B3 | #5CC8E0 | #F2A93B |
| `bauhaus` 包豪斯 | 设计、结构、几何、流程 | #EFE9DD | #FFFFFF | #111111 | #555555 | #D62828 | #1D4E89 |
| `snow` 雪原 | 冬天、医疗、清洁、实验室 | #E9EEF0 | #FFFFFF | #1F2A30 | #5E6B72 | #D9482B | #3E7C8C |
| `wood` 暖木 | 生活、厨房、手作、家里的事 | #EDE3D1 | #F7F1E6 | #2B2622 | #7A6E62 | #C4552D | #3F5B4B |
| `chalk` 黑板 | 课堂、推导、公式、讲题 | #23302B | #2E3D37 | #F1EFE6 | #A9B3AA | #F4D35E | #E87D5A |

## 自己定一套

- 3–6 个色：一个底，一个面，一个主字，一个次字，一两个强调。强调色一镜里只用来指一个东西。
- 底色先定：亮底（纸、雪、木）还是暗底（墨、海军、黑板），全片不在亮暗之间来回跳。
- 色值避开蓝紫区：色相 225°–300° 且饱和度 ≥0.30 的色不当底、不大面积用。`storyboard_lint` 查色板里的色值，落在这一区红灯。
- 不用渐变底，不加霓虹外发光。要层次就用纸纹、颗粒、明暗两层平涂。
- 有真实素材（截图、照片）时，从素材里取一两个色当强调，底色仍然用这一套。

## 自检

交付前把抽帧排成一排看：底色是不是从头到尾同一个亮度区间，强调色是不是只有那一两个，有没有哪一镜突然冒出白底柱状图、紫色星空、霓虹边框这种「别的片子的颜色」。有，就把那一镜按色板重画。


---

## FILE: references/角色精细度.md

# 角色精细度：要么画到位，要么不出脸

画面里只要出现人、拟人角色、吉祥物、机器人，或者长了脸的东西，开工前读这一页。作者看过多个模型做的片子，原话是：

- 「很多视频里用到的小人和机器人角色都太差了，我们应该自己来定义一部分的精细度和用力的要求」
- 「颜色和人的风格形象都有些ai slop」「金币和小人形象的界面有些ai slop」

**粗糙的角色比没有角色更差。** 观众看见一个圆头豆豆眼的小人，第一反应是「AI 做的」，后面讲得再好也被这一眼拖下去。

## 先选路：三条通用路线与两张平面卡通卡的窄例外

镜头表表前的「角色」一行，写的就是这里选了哪条：

| 角色行写 | 什么时候走 | 怎么做 |
|---|---|---|
| `帧库 <路径>` | 有生图能力（当前会话有生图工具，或用户给了角色图） | 按 `references/10-角色.md` 的 B／C 法做 AI 生帧帧库，过下面的「交付线」 |
| `只出手和背影` | 没有生图能力，但故事需要一个人 | 只画手（握着物、指着物、把物放进口袋）、背影、剪影、过肩；脸不出画 |
| `无` | 故事可以只靠物讲 | 物本身做主角：一块电池、一袋面包、一本书，靠形状、颜色、动作讲，不给它加脸 |

**37/52号平面卡通例外。** 明确选择Rick & Morty或南方公园方向时，可按对应卡设计原创语义SVG角色。镜头表写`画风：37_rick_morty …`或`画风：52_south_park …`，角色写`角色：原创语义SVG …`。这是手段的例外，不是免检：核剪影、身份、部件层级、接触、表情与动作；平涂、简化关节按该风格判断，不强加下面第2/4/5条的写实结构、双层明暗与三处材质细节。真人/写实或其它画风不适用；仅写「SVG」不启用例外。南方公园研究卡已有单场景原型，新角色和新题材仍需重新设计与验证。`y4`依旧只接受帧库，SVG例外不能绕过其输入契约。

**停用的**（代码画出来就是 AI 味，lint 和评审都会拦）：

- 通用 Q 版小人：圆头、豆豆眼、腮红、没脖子、身体是一个圆角矩形。
- 白壳机器人：白色圆壳、蓝色面罩、一根天线，悬浮或喷火。
- 长了脸的东西：带笑脸的金币、会皱眉的锂离子、有眼睛的小球、表情包式的电池。
- 火柴人、哈林小人，用来演故事时（白板语法里画一个示意符号不算演故事）。

**例外：全片主角是一个拟物角色。** 一支会跳的画笔、一盏台灯，作为整支片的主角，按「三方向硬门」出过造型、用户挑定了，可以有脸和表情：作者做宣传片时，无脸画笔被判「太正式了太无聊了」，改成有脸的卡通画笔才过。区别在用力：主角是设计出来的（身份道具、身体结构、表演），过下面的交付线；停用的是顺手给金币、小球、离子画上的表情包脸。

`y4` 片段只接受帧库（`data.character.frames`），没有帧库启动就失败。引擎里代码画的角色（`lib/toon.js` 的 neutral／bun／author）不再给成片用。

## 交付线：帧库角色要过这八条

做出来先截一张角色特写（放大到 2 倍），对着下面逐条打勾，写进交付说明。过不了的，回到生图那一步重做，或改走「只出手和背影」。

1. **剪影认得出**：把角色涂成纯黑，还认得出是谁、在做什么动作。圆＋圆角矩形拼出来的人认不出。
2. **比例有骨架**：有脖子、肩膀、手肘、手腕；头身比按画风定，同一角色在全片里不变。
3. **手是手**：看得出手指或手套的形状，能真的握住物（物在手里，不是贴在手边）。
4. **至少两层明暗**：底色＋阴影，再加高光或边缘光；光的方向和场景一致。
5. **至少三处材质细节**：衣褶、缝线、发丝分组、布料纹理、鞋带、表带……挑这个角色身上该有的。
6. **表演是具体的**：每次出场有一个和这一镜内容对得上的表情＋姿势（皱眉看手机、松一口气把手机揣进兜里），不是只眨眼、只上下浮动。
7. **和画风同一套**：角色的线条、上色、色板和背景同一种画法，不是一张贴纸贴在别的画上。
8. **前后一致**：同一个角色每一镜的五官、发型、衣服、配色一致。

## 物不加脸：怎么让物「演」

把概念讲活不需要给它画脸。

- **用形状和动作**：锂离子在冷的时候挤成一团、走得慢；热起来散开、跑得快。电量条在冷风里一格一格缩下去。
- **用尺度**：一个东西从手心大小砸到铺满画面。
- **用对比**：同一个物左右两份，一份冻住、一份正常。
- **用真实的物**：真实的电池剖面、真实的冰霜纹理、真实的屏幕截图。

## 自检

交付前抽 6 帧有角色或物的画面并排看，问三个问题：

1. 有没有一眼像「AI 默认小人」或「白壳机器人」的东西？有，就换路。
2. 有没有给不该有脸的东西画了脸？有，就去掉脸，改用动作讲。
3. 角色和背景是不是同一种画法？不是，就按画风重做角色，或者让人只出手。


---

## FILE: references/镜头表模板.md

# 镜头表模板：先镜头表，再动手

轨道档的第 1 步。开阔档也建议先写一张，lint 可跑可不跑。

一张镜头表就是这支片子的分镜：先锁一套画风，再每行一镜，写清楚这一镜画面里**有什么物、它在做什么、镜头怎么动、屏上有几个字、用什么做**。写得出这张表，片子就不会变成一页越堆越长的 PPT，也不会变成每镜一种画风的拼贴；写不出某一行，说明那一镜还没想清楚，先别写代码。

## 怎么写

复制下面这段到 `<项目>/镜头表.md`，先填表前三行，再一行一镜往下填：

```markdown
画风：（一句话：一张风格卡或一种画法，全片只用这一种）
色板：（references/色板.md 里的名字，或 3–6 个 #色值）
角色：（无／只出手和背影／帧库 <路径>）

| 时间段 | 画面里的物 | 它在做什么 | 镜头 | 屏上字 | 做法 |
|---|---|---|---|---|---|
| 0–3 | （名词：一个人、一个东西） | （动词：它正在干什么） | 停／缓推／拉远／横移／快推／砸入／切 | （≤8 字，可空） | （y4 片段 镜01.json／scenes/xxx.js／素材 照片） |
```

| 列 | 写什么 | 不要写 |
|---|---|---|
| 时间段 | `0–3`、`3–7.5` 或 `0:03–0:07`，前一镜的结束就是后一镜的开始 | |
| 画面里的物 | 名词，画面上能指着说「就是它」的东西：一片面包、一粒孢子、主角的手 | 标题、要点、文字、列表、标签、字幕、卡片、背景、画面、图标；空镜、纯色、黑场、渐变底（主角不在画里） |
| 它在做什么 | 动词，这个物自己的动作：飘进来、裂开、钻进去、被切掉 | 出现、显示、展示、淡入、逐条出现 |
| 镜头 | 这一镜的主动作，按「观众这一刻该看哪」来选：停／缓推／拉远／横移／快推／砸入／切。快推、砸入是重音，只给揭晓、反转、关键数字；推进去之后要有来有回。各动作的用法和时长见 `references/镜头语言.md` | 每镜都推一次；每镜都匀速慢推 |
| 屏上字 | 每镜 ≤8 字，可以空；口播原文交给字幕 | 整句口播、三行要点 |
| 做法 | 用什么做：哪个语法的参数化片段（写 spec 文件名）、`scenes/<id>.js` 代码画、真实素材满幅 | 每镜换一种语法 |
| 标签（可选列） | 这一镜贴在物旁边的小标签，用顿号隔开 | 一镜超过 3 个；一排发光胶囊 |

表前三行（画风锁）：

- **画风**：一句话写清全片用哪一种画法，例如「暖木色纸本插画，平涂加细铅笔线，厨房午后侧光」。换场景可以，换画风不行：卡通人、暗色代码屏、星空图标、白底柱状图、纸张、网页截图轮流出现，每一镜单看都不错，整片就是拼贴。
- **色板**：`references/色板.md` 里的一套，或 3–6 个色值。所有片段 spec 写同一个 `"theme"`，scenes 也只用这几个色。不用蓝紫渐变、深紫星空、霓虹青紫。用户点名要蓝紫（赛博朋克紫、梵高星月夜）才加一行「允许蓝紫：理由」。
- **角色**：画面里要出现人或拟人角色，先读 `references/角色精细度.md`。有生图能力就 AI 生帧，写「帧库 <路径>」；没有就写「只出手和背影」或「无」，用手、背影、剪影、物件讲故事。代码画的 Q 版小人、白壳机器人、长了脸的金币和小球已经停用。

五条要求，写完逐条对：

1. **开头 3 秒是一个具体的小场景，结尾也落在主角或主物的一个动作上**：开头是一个人或一个物在做一件和题目有关的事，不是标题，不是「今天我们来讲」；结尾是放进口袋、合上书、拉远看全貌这类动作，字可以写在画里的物上，不收在居中金句卡上。
2. **全片一个例子贯穿、一套画风到底**：同一片面包、同一双手、同一台机器从头走到尾，各镜讲的是它身上发生的事；每一镜都在画风锁那一行写的画风里。
3. **一镜 2–6 秒**：个别镜可以到 8 秒。
4. **文字主导的镜头 ≤30%**：物列是标题/字、屏上字 7 个以上、或用 y5 动态文字做的，都算文字主导。
5. **相邻两镜不用同一构图**：这一镜是满幅特写，下一镜就换成横移、换成另一个物、换个景别。换的是构图和镜头，不是画风。

做法列的两条硬线（轨道档第 3 步也写着）：**单个参数化片段最多撑 8 秒**（同一个 .json 在表里合计不超过 8 秒）；**一支片最多用 2 种片段语法**，所有 spec 写同一个 `theme`，其余镜头用 scenes 按同一套色板画，或真实素材满幅。

## 检查

```sh
uv run <skill>/scripts/storyboard_lint.py <项目>/镜头表.md --script <项目>/文稿.txt   # 有口播稿就带上 --script
```

逐镜给红黄绿和改法，有红灯非零退出。红灯就改镜头表、重跑，**红灯没清不许开始写代码**。黄灯可以做，交付说明里逐条写理由。lint 查的是：表前画风、色板、角色三行有没有写；色板里有没有蓝紫色值；角色行是不是代码画的小人，物列里有没有机器人、小人、火柴人而角色不是帧库，用了 y4 却没有帧库，有没有给金币、小球长脸；物列不能空、不能只是版面词、不能是空镜/纯色/黑场这类空画面；做什么列要有动作；屏上字 ≤8；第一镜和最后一镜都不能是文字主导；文字主导 ≤30%；给了 `--script` 时屏上字里的数字（百分数、年份、带单位的数）要在文稿里找得到（文稿写「百分之六十」也认）；有「标签」列时一镜超过 3 个标签报黄；单镜 2–6 秒（6–8 秒黄、超过 8 秒红）；连续三镜同一个镜头动作报黄（「停」「横移」不算）、连续三镜都往里推报黄、快推／砸入／甩超过镜头数三分之一报黄；做法列里同一个片段合计超过 8 秒、片段语法超过 2 种报红。「一个例子贯穿」「每镜真的是同一种画风」「相邻构图不同」机器查不了，自己对。

## 示例：为什么面包会发霉（54 秒，横屏）

这是写法示范：题材、物和镜头顺序不要搬进你的片子。贯穿全片的是同一袋吐司和主人小满的一双手，脸不出画。

画风：暖木色纸本插画，平涂加细铅笔线，所有镜头同一束厨房午后侧光
色板：wood
角色：只出手（小满的手，不出脸）

| 时间段 | 画面里的物 | 它在做什么 | 镜头 | 屏上字 | 做法 |
|---|---|---|---|---|---|
| 0–3 | 小满的手和一袋吐司 | 手撕开面包袋，指尖停在一块青绿色斑点上 | 停 | | scenes/kitchen.js |
| 3–6 | 那块绿斑 | 绿斑边缘一圈白毛，像地图一样往外扩 | 缓推 | 三天前还没有 | 素材 霉面包照片满幅 |
| 6–10 | 一粒孢子 | 孢子从窗缝飘进来，翻着跟头落到面包上 | 横移 | 孢子 | scenes/spore.js |
| 10–14 | 那粒孢子 | 孢子壳裂开，伸出一根白丝扎进面包 | 快推 | | scenes/spore.js |
| 14–18 | 面包切面的气孔 | 白丝沿着气孔分叉，像树根一样往下钻 | 拉远 | 菌丝 | scenes/hyphae.js |
| 18–22 | 面包里的淀粉粒 | 菌丝尖端喷出酶，把淀粉粒剪成一颗颗糖 | 缓推 | 淀粉→糖 | scenes/hyphae.js |
| 22–26 | 厨房墙上的温湿度计 | 指针从 15°C 滑到 28°C，袋子内壁凝出水珠 | 切 | 28°C | scenes/kitchen.js |
| 26–31 | 两条霉斑面积曲线 | 台面那条一路往上冲，冰箱那条贴着底爬 | 停 | 冰箱里慢得多 | t3 片段 镜08.json |
| 31–35 | 霉斑表面的小柱子 | 一根根小柱顶起黑色孢子球，孢子球砰地炸开 | 砸入 | | scenes/hyphae.js |
| 35–39 | 一团孢子云 | 孢子云飘过桌面，落向旁边那袋馒头 | 横移 | 下一站 | scenes/spore.js |
| 39–43 | 小满的手和面包刀 | 刀尖比着绿斑那一角，想切掉剩下的接着吃 | 停 | 切掉就行？ | scenes/kitchen.js |
| 43–47 | 被切开的面包剖面 | 透视一层层剥开，看不见的菌丝早已爬满半片 | 快推 | 看不见的部分 | scenes/hyphae.js |
| 47–51 | 小满的手和垃圾桶 | 手把整袋吐司丢进去，扣上盖子 | 切 | | scenes/kitchen.js |
| 51–54 | 小满的手和一袋新吐司 | 手把新吐司塞进冷冻层，门一关，霜慢慢爬上袋子 | 拉远 | 冷、干、密封 | scenes/kitchen.js |

为什么这张表能过：表前锁了一种画风、一套色板，人只出手；开头是一双手撕开袋子看见霉斑，不是标题；结尾回到同一双手，把新吐司塞进冷冻层，三个字写在画里，不是一张金句卡；同一袋吐司从头到尾；14 镜里没有一镜是文字主导；唯一的参数化片段是第 8 镜的 t3 曲线，它的 spec 写 `"theme": "wood"`，和 scenes 同一套色；镜头跟着「观众这一刻该看哪」走：要看清细节时缓推（绿斑、淀粉粒），跟着一个会动的东西时横移（孢子、孢子云），要看全貌时拉远（菌丝往下钻、关上冷冻门收尾），画面自己在动时停住（曲线在长、刀尖在比划）；快推和砸入只用了三次，留给孢子壳裂开、孢子球炸开、剖面揭开这三个「原来如此」。推进去之后用拉远、横移、停或硬切换开，没有连续三镜往里推。第 8 镜的曲线是示意，成片里要标「示意数据」。


---

## FILE: references/镜头语言.md

# 镜头语言：镜头怎么用

SKILL.md「导演的要求：镜头怎么用」的展开。这页的每个数字都写了**什么时候生效、什么时候不用管**。数字来自参考片实测和作者表过态的片子，是起点，不是配额；你有更好的镜头设计就去做，做完正常速度看一遍、和参考并排看。

## 一、动镜头之前问三句

1. **观众这一刻该看哪？在当前景别下看得清吗？** 看得清就不动。画面自己在动（实拍录像、正在描的线、正在长的曲线、正在倒的水）就更不用动，镜头一动反而抢戏。
2. **这一下是过渡还是重音？** 把视线带到下一处、交代关系、铺情绪，是过渡，用缓的。揭晓、反转、关键数字落地、笑点，是重音，才用快的。
3. **上一个镜头动作是什么？** 推进去了就要找机会拉出来或横移开，别一镜接一镜只往里推。同一种动作连用三次，观众就感觉到节拍器了。

## 二、动作表

| 动作 | 拿来做什么 | 参考数 | 数从哪来 | 什么时候不用管这个数 | 引擎 |
|---|---|---|---|---|---|
| 停 | 观众在读字、画面自己在动、笑点后的沉默 | 停多久按口播，没有上下限 | Vox 停留段帧差 0.0–0.1；3b1b 的 wait 是静止的 | — | 不写动作 |
| 缓推 | 带视线到下一处细节、情绪往前推一步 | 0.6–1.5s，sineInOut；推到「要看的东西能读」为止，常见 10–40% | Vox 推进照片 1.0–1.5s、找卡 0.5–0.9s；3b1b 原生推镜约 1s；Heer & Robertson 2007 建议统计图表的数据过渡约 1s、缓入缓出（说的是图表过渡，这里借来类比） | 推的距离很大（2 倍以上）时可以到 2s；跟音乐拍点走时按拍子 | `CAM.track` 的 `push`（默认 0.9s）、`to` |
| 拉远 | 回到全貌、交代「它在哪」、段落收束、结尾 | 0.8–2s，起步快、长尾落定 | Vox 拉出约 1s；Kurzgesagt 快速拉远揭示 0.2–2s，长尾 | 尺度穿行（从细胞拉到地球）按 y1 卡「④」的时长 | `pull`（默认 1.1s，`MO.longTail`） |
| 横移／找下一件 | 同一面墙、同一张桌上从一件走到下一件；跟着一个会动的东西 | 0.5–0.9s，sineInOut；沿红线追 1.3–1.8s，长尾 | Vox 实测 | 跟随运动物体时速度跟物体走 | `glide`（默认 0.7s） |
| 快推 | 重音：揭晓、反转、关键数字 | 0.25–0.35s 推近 18–32% 后停 | 诺奖文学片 r3 被认可时用的数（07 号第 29 条，同时还换了素材和底色）；School of Motion 动态文字「镜头推 6 帧＋2 帧回拉」 | 动态文字（y5）里快推就是主语法，跟着重音走；其它语法里它是少数 | `punch`、`to` 写 `dur: MO.PULSE.punch` |
| 快移／甩镜 | 视线突然转移（「我打开电脑 →（屏幕）」）、喜剧节奏 | 0.26–0.30s，带运动模糊 | y4 甩镜实测 0.26s expoInOut | — | `pan`、`TRANSITIONS.whip` |
| 砸入 | 大字、数字、盖章、新画面落下的那一下 | 0.17s，1.55→0.94→1.0 | 认可片实做 | 一镜最多一次；不要每次切镜都砸 | `slam`、`MO.slam` |
| 硬切／跳近 | 换景别不靠运镜：反应特写、跳近一档 | 0 帧 | y4 storytime：定住＋跳近，笑点靠切 | — | `cut` |
| 慢漂、匀速慢推 | 氛围镜头、艺术风格画面「画一直是活的」、MV 抒情段、5 秒以上的情绪长镜头 | 1–4%/s 当起点 | 没有认可片实测：这是 y1、y2 示范片里的数（4%/s、1%/s），用在解说镜头上被判成旧做法；用在氛围镜头上没被否过，做完和参考并排看 | **解说片里每镜都慢推几个百分点就是 PPT**（07 号第 29 条那支片子），这一种用法不行 | `CAM.drift`、`CAM.at` |

时长常量都在 `MO.PULSE`，`CAM.track` 不写 kind 就是缓推；`pull` 不写 k 正好抵消一次默认缓推，回全貌最稳是写 `z: base.z`。参数化片段（t2、y1、y2）的 highlight 默认缓推过去，spec 顶层的 `data` 里写 `"camera": "snap"`（`{"data": {"camera": "snap"}}`，直接写在 spec 顶层（和 grammar 同级）或写进某条 cue 的 data 都不生效，也不报错）才换成快推，整段片段都会变成快推，所以只给需要重音的那一段这样写。

## 三、次数和密度：什么时候管，什么时候不用管

**原则**：重音动作像文章里的加粗，全篇都加粗就等于没有重点。推近要有来有回。

| 情况 | 管不管 | 怎么判断 |
|---|---|---|
| 解说、科普、财经、白板、Vox 类片子 | 管 | 快推＋砸入＋甩，占镜头数的三分之一以下（lint ⑯）；不连着三镜往里推（lint ⑮）；成片「推近次数」每分钟 8 次以上 film_gate 报黄，用正常速度看一遍 |
| 抖音、视频号片子的前 3 秒钩子 | 不管密度 | 钩子可以密，3 秒之后回到正常节奏 |
| 动态文字（y5）、音乐卡点段落 | 不管快推次数 | 镜头跟着拍点和重音走，节奏由音乐给 |
| 故事、喜剧（y4） | 管推，不管切 | 主要靠定住＋硬切跳近；推镜很少 |
| MV、情绪片 | 跟着情绪管 | 作者原话（2026-10-11）：「运镜和转场都显得单调、干涩，缺乏多样性，缺乏情绪的表达」。主歌缓推、慢漂，副歌才加快，间奏拉远，转场峰值踩拍点 |
| 艺术风格速通、穿越类 | 不管推近，管「画是不是活的」 | 每幕一个主动作＋2 个母题循环；镜头可以一直慢漂 |
| 3b1b（t1） | 管推 | 镜头跟着要看的对象走：smooth 一次推到约 1s，wait 里静止；结论落地才快推 |
| 发布会、截图教程（t2） | 管推 | 截图满幅，讲到看不清的那块才缓推过去，一张图一两次，讲完拉回整张或横移到下一块 |
| 财经图表（t3） | 管推 | 图表自己在长时镜头停住；点到某个数据时缓推约 1s，全片最关键的一两个数才快推 |
| Kurzgesagt（y1） | 管推，不管环境层 | 环境层可以一直轻轻动；点名节点缓推，钻进、拉出按尺度穿行的时长 |
| Vox 调查桌（y2）、白板（y3） | 管推，横移随意 | 整张世界画布，镜头在件与件之间横移是主语法，可以连着用；推近给要读的那一行，读完拉出 |

**反面标尺**：2026-10-12 一支诺奖经济学竖屏短片，102 秒、44 镜，代码里推近约 48 次（平均 2.1 秒一次），全部往里推，每次 0.28 秒推近 10–26%，几乎没有拉远和横移。作者原话：「有非常非常多zoom in的镜头运动。次数太多，而且节奏太快了，一点都不smooth」。film_gate 在这支片上量到推近每分钟约 12 次（这是下限，实拍录像上的推近有一半量不到）。

## 四、真实素材满幅时：最容易掉进的坑

一镜一张满幅照片或录像时，镜头唯一能做的就是往里推，于是整片变成「切一张、推一下、切一张、推一下」。那支诺奖短片就是这样。办法：

- **实拍录像本身在动，就停住**。录像里的人在走、手在动，再叠一层推近，观众会觉得晃。
- **一张图最多推一两次**，而且只在「这一处在全景下读不清」时才推。念到一个名词就推一次，是在给口播配节拍器。
- **换个进场方式**：从近景拉出来露出全貌；从一侧横移进来；从上一镜的落点硬切到同景别。
- **几件素材要连着讲，就摆进同一张世界画布**（`MD.print` 冲印件摆在调查桌上，见 y2 卡），镜头在件与件之间横移，这时推近和横移交替出现，自然就有来有回。
- **切镜不等于要重新推一次**。每镜都从 1.0 起推，叠起来就是一推一推的 zoom in。
- **调查桌不是把素材缩小摆着**。镜头停在一件上时，它要占画面八九成（y2 卡）；露出大片桌面只该出现在移动途中和收尾拉远。2026-10-12 的 A/B 里，新规则下的那支改用调查桌，推近从 15 次降到 8 次，但停下来时照片只占半个画宽，米色桌面露得多。
- **竖屏放横版插图，先裁再摆**。16:9 的插图整张摆进 9:16，只剩中间一条，上下全是空的；按口播正在讲的那一块裁成竖构图再做冲印件或满幅，整张只留给收尾拉远。同一天两个独立 agent 各自踩到这一条。

## 五、怎么自检

- 镜头表阶段：`storyboard_lint.py` 查连续三镜同一动作（停不算）、连续三镜往里推、重音超过三分之一、整表没有任何动作。
- 成片阶段：`film_gate.py` 的「推近次数」黄灯说明推得多，去看；「快动帧占比」红灯说明整片几乎没动。注意：1 秒左右推近 20% 的缓推，和 0.28 秒快推在这一项上记的分差不多（2026-10-12 用诺奖短片三帧实测：0.28s 推 3 帧、1.0s 推 4–7 帧、2.0s 推 3–10 帧记作快动），不需要为了过门把镜头改快。
- **运镜顺不顺，抽帧看不出来**。静帧拼图只能看构图，镜头节奏一定要用正常速度把成片从头看一遍，至少看最密的那 30 秒。

## 六、出处与历史

| 日期 | 片子 | 发生了什么 | 落到这页哪里 |
|---|---|---|---|
| 2026-10-08 | 一支诺奖文学科普片 r2 → r3 | r2 每镜匀速推近 7.5%，还有固定米底、标题栏、相框，被判「完全是放ppt的感觉」；r3 同时换了四样：真人录像满幅、深色真实环境、去掉页框、停住 → 0.28s 快推 → 停住，「现在好多了，做完直接发吧」 | 慢漂那一行的「不行的用法」、快推那一行的出处。四样一起换，分不清是哪一样起的作用；后来却只把「每个口播节点都快推」写成了规则，等于把「每镜同一个动作」这个病换了个速度。2026-10-12 作者回看时说「文学片很一般，物理的还不错」 |
| 2026-10-10 | Claude 的一天开场 r4 | 「很不错，就按这个节奏继续吧」：砸入、0.35s 猛拉开成剖面全景、纸飞机横移，静帧里加浮尘 | 被认可的是一组混着用的动作，拉开和横移都在里面 |
| 2026-10-05 | SpaceX 白板 | 作者选了 r6；r17 比 r6 多推近 5 次（没确认是不是这一点打动了作者） | 待确认 |
| 2026-10-11 | 七里香莫奈 MV | 「运镜和转场都显得单调、干涩，缺乏多样性，缺乏情绪的表达」 | 第三节 MV 一行 |
| 2026-10-12 | 诺奖经济学短片 | 「有非常非常多zoom in的镜头运动。次数太多，而且节奏太快了，一点都不smooth」 | 第三节反面标尺、第四节 |


---

## FILE: references/风格配方/01_cave.md

# 01_cave · 40,000 BC 洞穴岩画（纯代码）

文件：`scenes/01_cave.js`（约 330 行）。最终性能：warm max 22ms / mean 21.1ms，cold（建缓存）在引擎 boot 时完成；确定性通过；0.2↔0.7s 运动差分 3.9% 像素。

## 管线
1. **岩壁（全部缓存，`cave_relief`/`cave_bg`）**
   - 半分辨率 960×540 算高度场：`fbm(x·0.0022,4oct)·1.0 + fbm(x·0.011,3oct)·0.16 + noise(x·0.05)·0.03`（坐标用全分辨率像素）。
   - 有限差分×52 得法线，光源 L=(-0.55,-0.62,0.56)（左上），`shade = clamp(0.5+(dot-0.56)·0.9)`；底色在 `#ce925a`(亮赭)/`#6e4426`(暗)/`#b6643a`(红斑) 之间用两层低频 fbm 混，再 ×(0.72+shade·0.55)。放大到全屏用平滑插值 → 起伏柔和。
   - 叠两层 `P.grain`（暗 0.22 密度 α0.32、亮 0.10 α0.28）出颗粒；10 条随机游走裂缝（每步转角 ±0.45rad、步长 14–40px、12% 概率分叉），深线下面垫一条 +1.6px 偏移的亮线 → 刻痕感。
   - 暗角：径向渐变 r 260→1180，外圈 α0.8；中心静态暖光用 lighter（α0.36）只照亮岩壁。
   - **踩坑：relief 的中频项系数一大（0.35、×60 法线）整面墙就成了迷彩/沙丘，人物叠上贴图后像迷彩服**。中频降到 0.16、法线 ×52 后才像岩面。
2. **「颜料吃进岩石」**
   - 所有图形统一画法 `shape()`：先用 **fuzz 图案**（稀疏炭点，宽 2lw+7）描一遍 → 再用 **ink 图案**（炭黑、7% 随机孔洞 + 噪声 >0.58 处大孔，宽 2lw）描 → 最后平涂填色盖住内半圈。效果 = 实心炭线 + 喷点毛边，且 painter 顺序天然处理遮挡（手臂盖住外衣的线）。
   - 炭笔「沸腾」：两张 256 图案每 1/9 s 用 `pattern.setTransform` 随机平移一次，几何不动、颗粒在跳，比抖动路径省且不变形。
   - 整个颜料层画完后 `source-atop` 叠一张 `cave_figtex`：岩面阴影→黑 α(0.5-v)·150、亮处→暖白 α(v-0.5)·50、暗/亮颗粒、低频干湿斑 α≤70。**颜料层只有一次全屏合成**，所以 19ms。
   - 填色都是不透明平涂，颜色靠贴图「脏」掉；不要用 multiply 叠颜料——白垩（猫的白）会消失。
3. **负形手印/爪印**：320² 临时画布高斯喷点（σ46·s 3200 点 α0.15–0.6 + σ28 1400 点），再 `destination-out` 一张实心手形蒙版，最后蒙版 α0.3 填 `#f6e2bc`。**手形必须逐块 fill 到蒙版**：把手掌椭圆和手指胶囊 addPath 进一个 Path2D 一次 fill，子路径绕向相反处 nonzero 抵消，出现缺口（r4 踩到）。
4. **火光**：每帧一层径向渐变，中心 (1000+40·noise(t·3.1), 540+26·noise(t·2.3))，强度 `0.13+0.09·noise(t·8.5)+0.04·sin(21t)`，**用 overlay 合成**（α=强度×2.6）。外圈再叠一层随火光反向呼吸的暗角。踩坑：一开始用 lighter，少女的金发和兽皮被洗成粉白、失去赭石饱和度，改 overlay 后颜色回来了。
5. **余烬**：`P.particles` 三组（左 0–360 ×11、右 1540–1920 ×12、中间 ×5），y 从 1110 漂到 120，life 5.5s；亮核 r 2.2–4.6 + 3.2 倍光晕，`|sin(6t+1.9i)|` 闪烁，`sin(q·π)` 首尾淡入淡出，lighter 合成。

## 母题动画
- **野牛/马两张姿态**：`ph = floor(t·60/7)%2`（每 7 帧换），腿的终点两套坐标（伸展/收拢）、头绕颈点 ±0.07rad、整体 y 交替 -3/+1px；马与野牛反相。腿只用炭线（原片也是），身体是填色剪影 + 背脊一道 22px 深色晕染（拉斯科式明暗）。
- **端杯**：没用 RIG 的杯子轨迹（桌面→嘴，桌面点在少女胸前，不像原片「伸臂端在半空」）。自定：`hold=(1084,506)` → `mouth=HP(1224,380)`，进度 `k = choreo(max(0,lt-0.95)).cup`（choreo 曲线整体平移 0.95s，对上原片 58 帧起举杯），手臂用 `RIG.ik2(G.A.shoulder, cup+(34,10), 170,128,-1)`；`RIG.girl({cup:k})` 仍负责头部后仰与喝的微仰。k 在 lt≈1.85（T01 转场末）到 1。
- **热气**：三条炭线 `x0 + sin(13q − 11t + 1.3j)·6`，高 58px，跟杯走。
- **猫**：RIG.cat 的 head/eyes/nose/earInner/stripes/tailPts 锚点 + 自画梨形身体、白胸、白前腿、大腿弧线；尾巴 = fuzz/ink/橙三层描边 + 每 4 个采样点一道横纹；眨眼来自 choreo.blink。
- **猫的尺寸（复核返修）**：RIG.cat 原尺寸耳尖在 y≈535，顶进壁画框底边(550)。整只猫用画布变换以脚底 (540,905) 为锚缩 0.86（translate→scale→translate，RIG.cat 本身仍 s=1），耳尖落到 y≈582，与框底留出约 30px，脚底不动。线宽随之 ×0.86，看不出差别。
- **标题**：`Kalam-700` 78px letterSpacing 7，水平缩放到 930px 宽，`#9b2a18`，画进颜料层（同样吃岩面贴图）。α = t<0.933 ? 1 : 1-(t-0.933)/0.2。

## 运动量返修（复核口径：静止段帧 21–84，480×270 逐帧平均帧差）
复刻 0.62 vs 原片 0.86，偏静。只加局部动作，不靠全屏闪烁：
- 火光：强度 `0.14+0.11·noise(9.5t)+0.04·sin23t+0.03·sin37t`，中心游移 ±60/±36px（原 ±40/±26）。试过更大（±0.16、±90px）会冲到 1.22，画面发晃，回调。
- 余烬 28→49 颗（左 20、右 20、中 9），亮核 r 2.6–5.4，光晕 α0.32、3.6 倍，闪烁 `0.3+0.7|sin|`。
- 手印忽明忽暗：每个手印叠一块 r=105 的暖色径向渐变（lighter），α=0.2·clamp(0.5+0.9·noise(7t+3.7k))，各自独立相位。
- 野牛/马颠簸 ±3→上下 9px、左右 ±3px，头部摆 ±0.12rad。
- 猫头小动作（对原片 65–81 帧）：lt 1.08–1.35 用 `sin(πq)` 包络，绕颈点 (596,680) 抬头转 −0.16rad，RIG.cat look 推 1.5，耳朵 60Hz 微抖 ±0.06rad。
- 结果：**0.62 → 1.06**（原片 0.86）；每帧 max 22ms。

## 少女的时代化
红赭石 `#9c3520` 剪影（脸/颈/手臂/小腿），侧脸只留一只杏仁眼（米白眼白+黑瞳+一根睫毛，眨眼变弧线）——这一笔是「少女感」的关键；金发用黄赭 `#cf8f2c` 填 + 6 条 `#6e3c0e` 波浪发丝（振幅随长度增大），轮廓也是波浪；发丝下半段逐渐不跟头部旋转（HB 函数），避免喝水仰头时整片头发甩动。及膝兽皮外衣 = G.torso + 自画下摆（每 15px 一个 ±16px 锯齿毛边），`#b06a2c` + 26 个「圆斑+7 个小点」豹纹斑 + 18 道短毛线，接缝靠「先描两块的边再一起填」盖掉。

## 色板
墙 `#ce925a/#6e4426/#b6643a`；炭 `#21150d`；红赭 `#9c3520`/暗 `#74261a`；黄赭（猫）`#c9772f`；金发 `#cf8f2c`/`#6e3c0e`；兽皮 `#b06a2c`/斑 `#4e2610`；白垩 `#f0dfbf`；野牛 `#8c3d22`/头 `#76301a`；马 `#cf8236`；石 `#c98c50`/`#c08048`；桌面 `#d49a5a`；手印 `#8e2a1a`；余烬 `#ffe082`。

## 仍可改进
- 少女身体是 RIG 的写实曲线，比真正岩画人形「太顺」；更原始的做法是把轮廓点降采样到 12–16 个再加大手绘抖动。
- 岩壁浮雕是静态的，火光只改亮度不改阴影方向；真要「火光跳动下岩面起伏在动」需要两张不同光向的 shade 图按火光插值（+1 次全屏合成）。


---

## FILE: references/风格配方/02_egypt.md

# 02_egypt · 公元前1350年埃及墓室壁画（纯代码）

文件：`scenes/02_egypt.js`（约 460 行）。性能：warm max 20.7ms / mean 10.5ms（1920×1080），boot 时 `init()` 预热缓存，第一帧不再卡 170ms。确定性检查通过。

## 管线
1. **静态层 `eg_static`（缓存一次）**：灰泥墙 → 象形文字栏 → 窗（檐口/彩块框/白底/阿顿日盘/圣蛇） → 陶罐×3 → 供桌与供品 → 金椅 → 蓝碗 → 地线与底部多层饰带 → 深蓝带 → 顶/左右彩块边框。
2. **会动的母题（每帧画，便宜）**：水纹象形字流动、阿顿光线＋末端小手开合、两条长光线伸到猫面前托安卡、圣甲虫推日球。
3. **角色**：埃及程式重画，不走 RIG.drawGirl/drawCat，只取锚点与编舞。
4. **壁画表面**：`eg_surface` 斑驳图层 `multiply` 全画面＋`P.grain` 颗粒＋6 条随机游走发丝裂纹（裂纹画在表面层里，所以会跨过人物，像真墙面老化）。

埃及壁画是「无透视、平涂、轮廓线」，这里**不用任何笔触渲染器**，线条也不沸腾（干净的 2.2–2.8px 深棕线 `#2a1810` 才像），时代感全靠程式（侧脸正面眼、正面双肩）＋色板＋纹样密度。

## 色板
墙 `#eadcb8`→斑驳暗部 `#d8c597`；四色边框 红 `#b8322a` 蓝 `#2a58a8` 黄 `#e2b13a` 绿 `#2e8a55`，块间米白 `#f2ead6`、黑缝 `#231a14`；金 `#e0ab38`/暗金 `#a8741c`/亮金 `#f3d27a`；深蓝带 `#1c2236`；分栏红线 `#9a2b22`；阿顿日盘 `#c8372b`、光线 `#c23a2a`、小手 `#b4452c`；肤色 `#e6b282`（埃及女性的浅黄赭）；猫 橘 `#e08a3c` 条纹 `#b45a1c` 白 `#f6efe0`；圣甲虫 青金 `#2c56b0`＋绿松石 `#3fa6a0`。

## 象形文字（最出时代感的部分）
- 写了 **24 个字形函数**（安卡、日轮、面包、芦苇、猫头鹰、隼、鹭、角蝰、荷鲁斯之眼、王名圈、圣甲虫、坐人、腿、手臂、篮、房、三竖、羽、杰德柱、申环、罐、莲花、nfr、嘴、水纹），每个在 ~50px 框内用 10–20 笔画出，自带候选颜色。线宽 3.1（缩放后约 3px），`round` 端点。
- 栏位照原片量：左 3 栏 x=78..306/y=66..566、中上 4 栏 x=852..1172/y=66..452、右 4 栏 x=1560..1866/y=252..882、猫左 1 栏 x=298..366/y=614..886。
- 排布：`U.rng(1350)` 种子，逐栏往下塞，字形缩放 = 栏宽/78×(1.0–1.14)，间距 6–11px；**同栏不相邻重复、同栏同字形 ≤3 次、圣甲虫/水纹降权 60%**（第一版没限制，满屏都是圣甲虫，像贴纸）。
- 排布在模块初始化时算好、存位置——这样水纹字可以不进缓存，单独每帧画。保底至少 6 个水纹字。

## 母题动画（全部只靠 lt/t，确定性）
| 母题 | 做法 | 数字 |
|---|---|---|
| 圣甲虫推日球 | x(lt)=800+642·(lt−0.394)，原片 10.7px/帧量出来的；取模 2160 循环；球滚动角 = 球心x/半径；腿两套姿态 `floor(lt*15)%2`（60fps 每 4 帧换） | 整体 ×1.22，球 r=23×1.22 |
| 阿顿小手开合 | open=0.5+0.5·sin(2π·lt/0.4+k·0.9)，手指张角 (0.1+0.24·open) | 周期 0.4s，13 只窗内＋2 只窗外 |
| 光线微颤 | 末端 x+=3·sin(7t+1.3k)，y+=2·cos(6t+k) | ±3px |
| 水纹字流动 | zigzag 相位 = floor(lt·12)·0.5，12fps 步进、4 步一循环 | 0.33s/循环，像逐张手绘 |
| 端杯 | `cup = lerp(0.8,1,choreo.cup)`：原片「一直端在嘴边喝」，只走最后 20% 的举杯＋choreo.sip 仰头 | — |
| 猫 | choreo.tail 甩尾（RIG.cat.tailPts）、blink（t≈2.18–2.30，正好落在本段 lt≈0.77–0.89）、breathe 上身 | — |

运动量：lt 0.45↔0.9（避开拍点冲击缩放）动像素 3.5%，集中在光线小手、猫尾、少女头臂、圣甲虫——量不大但都是视线焦点。

## 角色：埃及程式
**少女**（`RIG.girl({dy:-25})`，dy 让脚落在 y=900 地线上）：
- 侧脸取 `G.face`；**正面眼**自己画：杏仁形白眼＋黑瞳 r4.2 贴上眼睑、上眼线 3.2px 往后拖 18px（kohl 拖尾）、长眉。
- **正面双肩**：躯干不用 G.torso，自己画宽梯形 x 1270–1452（两个肩都看得见，上宽下窄）。
- 白亚麻：先填肤色，再 `alpha .9` 罩白 → 透出一点肤色＝亚麻半透明感；裙身 27 条贝塞尔细褶从腰扇形散到下摆（clip 在裙里，`rgba(120,96,70,.5)` 1.3px），胸前竖褶间距 9px。
- 宽领项圈：5 条同心半椭圆（蓝/红/绿/金/蓝，rx 50→88、ry 24→55），外圈 18 颗红蓝交替水滴坠。
- **金色发辫**：假发轮廓 clip 后画 15 束竖辫，每束 = 11.5px 深金底线＋8.5px 金色线＋每 8px 一道左右交替的斜分节（人字纹），末端长短错落。第一版用小圆珠铺满，像「金色鱼子酱」，换成长条＋斜节才读成编发。
- 金发箍（贝塞尔 15px 黑底/11px 金/3px 亮金）＋后垂带、大金耳环、金臂环（金 8px＋蓝 2.5px 横条）。
- **端杯手臂**：RIG 默认的手在杯侧、肩在躯干中间，肘会甩到很远。改成「手托在杯身下（杯脚）」，肩挪到前肩 (1282,476)，`RIG.ik2(sh, hand, 140, 160, -1)` 让肘下垂到胸前。
- 蓝色莲花杯：花瓣形杯身＋三道浅蓝瓣线＋杯脚，跟 G.cup 的位置/倾角走。

**猫＝巴斯特坐姿**（`RIG.cat({dy:-5})` 取 headC、tailPts、blink、breathe，身体自己画）：
- 剪影：挺直的胸＋圆臀，**前腿包在剪影里**，胸口到前爪一整片白，再用两条线分出两条前腿＋趾线。第一版把前腿画成两根独立白柱，像保龄球瓶。
- 侧头＋高尖耳＋正面杏仁眼（黄 `#e8cf4a`、竖瞳、黑眼线拖尾）、白口鼻、胡须、金耳环。
- 项圈 clip 在「身体∪头」里（`Path2D.addPath` 合并），不然圆头描边会戳出脖子；荷鲁斯之眼金坠子。
- 橘色虎斑：背上 9 道、大腿 4 道、头顶 5 道深橘弧线，尾巴每 3 个采样点一道横纹，尾尖白。

## 踩到的坑
- selfcheck 的 0.2↔0.7 差分在本段会「全画面都在动」——那是引擎的拍点冲击缩放（lt<0.36s），不是场景在动。看真实运动要比 lt≥0.4 的两帧。
- `P.texture` 首次生成约 170ms；在 `init()` 里预热（引擎 boot 时调用），否则会卡在 T01 转场第一帧。
- 原片 ref 里的碎石块是转场残留，不是画面内容，别照抄（设定稿里也没有）。
- 年份牌区域 1500–1890×40–210 只留墙面；右侧象形栏从 y=252 开始正好避开。
- 复核返修：猫原尺寸时耳尖 y≈530，压到窗框底部彩块（y 530–560）上，像猫头插进窗框。改为以脚底 (540,898) 为锚、画布变换整体缩到 0.85（RIG.cat 仍是 s=1），耳尖落到 y≈585；两条长光线末端用同一变换 `catPt()` 换算，小手仍落在猫头/口鼻处；背线和臀部前移 12–20px，让巴斯特坐姿更修长。**教训：猫/人和窗框各自对齐标准构图框还不够，两个框在 y≈540–600 贴得很近，加高耳朵这类超出骨架框的部件要单独查和邻近物体的间隙。**

## 返修 v2：埃及偏静（审片报告第 3 条）
口径：整片 renderFrame，静止段帧 112–140，480×270 逐帧平均绝对差（屏蔽计数器）。**改前 0.32 → 改后 0.84（原片 0.90）**，性能 warm max 21.7ms。
- **端杯循环**：lt<0.35 照 choreo 举到嘴边；之后每 0.6s 一个循环 `cup = 1 − 0.46·(1−cos 2πu)/2`（杯离嘴下放到 0.54 再举回）；杯在嘴边时加仰头 `sip += 0.3·clamp((cup−0.78)/0.22)·(0.65+0.35·sin 13lt)`，头部倾角到 ~0.2rad。这一项贡献最大。
- **铭文被写出来**：每 0.12s 从打乱的字表（种子 77，跨所有栏）取 6 个字：先用墙面纹理 `drawImage` 子矩形擦掉，再用 `setLineDash([p·95, 999])` 按笔画描出（每个子路径的 dash 会各自从头开始，正好像逐笔书写），填色部分 p>0.55 才出现；笔迹颜色从亮金 `#f6c846` 落回原色，带 10px 金色 shadowBlur 余辉，0.36s 写完。同时约 18 个字在写。
- **阿顿脉动**：周期 0.45s；光线长度沿扇形依次 ±9%（相位 −0.55k，像一道波扫过），线宽 2.2→3.8，小手整体缩放 0.9–1.2、手指张角 0.03–0.45；日盘外金色光晕＋亮环脉动，日盘重画在光晕之上保持红色。小手坐标 clamp 在窗内（x 428–752，y≤512），否则伸长时会被窗框裁掉半只。
- **猫**：尾巴幅度 `tail·2.1 + 0.25·sin 9.5t`；两耳错相快速一抖（每 ~0.38s 一次 0.1s，绕耳根中点转 0.32–0.38rad）。
- 教训：阿顿光线、水纹字这类细线母题在 480×270 的帧差里几乎不计分，**测「看得出在动」要靠面积够大的局部动作**（手臂＋头、整字擦写），细线摆动只能当点缀。第一版日盘脉动用半透明橙色盖在日盘上，峰值时把红日盘冲成橙色，改成盘外光晕＋亮环。


---

## FILE: references/风格配方/03_greek.md

# 03_greek · 公元前530 阿提卡黑绘陶器 —— 代码画法笔记

文件：`scenes/03_greek.js`（纯 Canvas 2D，无图片）。最终自检：warm max 15.9ms / mean 7.6ms / cold 80ms，确定性通过，0.2↔0.7s 运动差分 22% 像素在动。

## 一句话诀窍
黑绘 = **黑釉剪影 + 刻线 + 附加色**三件套，缺一不可：
- 剪影：所有人/物填 `#1b120d`（近黑带暖），不描边，靠剪影和陶土底对比成形。
- 刻线：在黑剪影上「刻穿」，用陶土亮橙 `#e8904c` 画 1.5–2px 细线（衣褶、五官、肢体重叠处的分界）。
- 附加色：紫红 `#8a2a37` 色带（发带、袖口、下摆、项圈、坐垫）＋白色小点（`#f6ead6`，r≈2，间距 11–17px）。
做到这三样，不需要任何纹理就一眼是希腊陶瓶。

## 色板
陶土 `#dc6a2f`、亮陶土（瓶面板）`#e8803f`、黑釉 `#1b120d`、紫红 `#8a2a37`、白 `#f6ead6`、刻线 `#e8904c`、金发 `#f2bd48`、陶土留白（猫白区）`#f3cfa4`、猫橘 `#f2913f`、猫鼻 `#e7897a`。

## 管线与参数
1. **陶土底（缓存 `gr_bg`）**：480×270 低分辨率逐像素算 fbm(×0.016, 4 octave) 斑驳 ±30 ＋ `noise(x*0.006, y*0.85)` 的**水平条带噪声**（拉坯纹）±9，放大到 1920×1080（低频本来就糊，省 16 倍计算）；再画 560 条随机水平细线（长 150–1050，alpha 0.03–0.08，深/浅两种）当拉坯细纹；420 个深色小点 + 120 个浅点；两层 `P.grain`；5 条裂纹（每 9px 一段、±2px 抖动，下沿再画一条 1px 偏移的淡亮边，裂缝立刻有厚度）。中心叠一层暖色径向提亮 0.16。冷启动整帧 ~80ms。
2. **暗角（缓存 `gr_vig`）**：径向 380→1180，外沿 rgba(30,6,0,.62)，最后一层盖全画面（含纹带）。
3. **静态黑绘层（缓存 `gr_static`）**：画框（黑边 18px＋白点串 11.6px 间距＋内细线）、葡萄藤（正弦茎＋三角葡萄串 3-2-1 圆点）、桌（腿带兽爪脚）、车旋椅腿（宽度表 [y,w] 折线对称成形）、天鹅颈椅背（13px 粗描边曲线＋椭圆头＋三角喙）、双耳瓶（24 点对称轮廓→`RIG.smooth`，瓶面板留陶土＋小黑猫、瓶底射线纹、一条竖向 0.09 的光泽渐变）、两段希腊铭文。
4. **希腊铭文**：字体库没有希腊字形 → 自写**笔画表**（每个字母 1–3 段折线，单位格 0..1）。字高 30、笔宽 3.4、每字高度 ×(0.9–1.06) 随机、基线 ±6% 抖动、顶点 ±0.7px 抖动；Ο 画成小圆（字高 0.25，原片就是小 o），Ι 宽 2px。手写陶画铭文味道主要来自「字母不等高 + 小 o」。
5. **滚动纹带**：顶部回纹（周期 60px，7px 黑线，单元折线 `[[4,46],[4,0],[50,0],[50,34],[18,34],[18,14],[36,14],[36,22]]` ＋通长底线）与底部莲苞链＋射线纹（周期 76px＝两个 38px 单元，奇数苞填紫红，所以真实周期是 76）各预渲成宽 W+2P 的条带，每帧 `drawImage(strip, -(off mod P))`。偏移曲线：
   - 顶：`off = 22·lt + 60·easeInOut((lt−0.49)/0.35)`，向左；
   - 底：`off = −(18·lt + 76·easeInOut((lt−0.477)/0.367))`，向右。
   原片只在 169–191 帧做一次 easeInOut 周期跳；我额外加了 18–22px/s 匀速漂移，让本段前 0.47s 也能看出在走。
6. **画框内母题**（每帧画，clip 进画框）：6 条海豚（自写贝塞尔剪影：喙、背鳍、腹鳍、尾叉＋腹部刻线＋白眼点）沿自身朝向 ±9px 来回游、角度 ±0.12rad，周期 0.85s，彼此相位差 1.3；船整体绕 (560,420) 起伏 ±4px、摇 ±0.025rad，周期 0.9s。白帆＋紫红缝线、新月船身＋蝎尾形船尾、紫红船舱、斜倚人形。
7. **里拉琴**：以钉子 (1050,150) 为轴 `0.09·sin(2π·lt/0.8+0.5)` 摆（±5°，音箱处位移 ±17px，1 秒内明显）。龟壳音箱＝黑圆＋刻线圈＋5 个刻线小圆。
8. **玫瑰花饰**：8 瓣黑椭圆＋刻线分瓣＋紫红心，`lt·1.6` rad/s 正反交替旋转。
9. **橘白猫**（自画，不用 RIG 默认多边形；尾巴用 `RIG.cat` 的 tailPts 跟 choreo.tail 摆）：整体以 (548,903) 缩 0.9 落进标准框；橘剪影＋黑描边 3.4px；白胸/白爪/口鼻用「陶土留白」奶油色；**背部虎斑沿背轮廓按弧长等距取 12 点，朝身体中心 (575,800) 画锥形斑**（长 30–48，根宽 10）——比手摆斑纹自然得多；大腿弧、前腿竖斑；古风大圆眼（白眼＋黑瞳＋高光＋上方一道眉弧），眨眼时换成弧线；紫红项圈白点。
10. **少女**：`RIG.girl({cup,sip,breathe,s:0.97,dy:-14,hair:'long'})`——缩放下移让脚落在地线 903。
    - 身体直接填 RIG 的 Path2D（farSleeve/skirt/torso/neck），远侧手换成小椭圆（RIG 的 farHand 在黑剪影里像一片刀片）。
    - **头部自画**：在 RIG 静止坐标系里写希腊侧脸（直鼻梁连额、细下巴）＋发型轮廓，用 canvas 变换复刻 RIG 的头部运动：`translate(neck)·rotate(G.tilt)·translate(−neck)·T`。同一个矩阵用 `DOMMatrix` 再算一份，`Path2D.addPath(faceSil, M)` 拿来做刻线裁剪区。
    - **金发**（认出「金发少女」的关键）：发区 clip 内画 11 条头顶波浪发丝（二次贝塞尔＋法向 2.6px·sin(7πu) 波动）、8 绺背后长卷发（正弦 4.5 个半波＋末端小螺旋）、发髻双螺旋、额前 4 个小卷、鬓角两条螺旋卷（黑底 6px 垫一道再画金 2.2px，跨出剪影也看得清）。金线 2.5px 在 1080p 下才够「量」，2px 时缩略图里就看不出是金发。
    - 刻线：衣褶 16 条（clip 在身体内）、杏仁眼（浅色眼白＋黑瞳，正面眼画在侧脸上）、眉、鼻翼、唇、下巴。**近侧手臂与身体/头重叠处的分界**：clip(身体∪头) 后描手臂轮廓的刻线——黑叠黑只能靠这个分开，手举到嘴边时脸才不会糊成一团。
    - 附加色：下摆 15px 紫红带＋白点、袖口带（clip 在上臂内，沿上臂法向画 15px 宽色带＋上下刻线）、手镯、白点四瓣小花 8 朵、发带。
    - 基里克斯杯（宽浅双耳，半宽 32）跟 `G.cup`（含 tilt），杯口紫红线；热气是三道「≀」黑细线，相位 `t·9`。

## 动的东西（0–0.94s 内都可见）
端杯（choreo.cup 0.9s 举到嘴边＋头微仰）、猫尾/眨眼/呼吸、顶底纹带滚动（漂移＋拍点周期跳）、里拉琴摆、船起伏、海豚游、玫瑰转、热气扭。

## 踩到的坑
- RIG 头发轮廓直接放大后后脑太宽（第一版后脑伸到 x=1450，头像头盔）；按设定稿收到 1424，长发只垂到 y≈558。
- 杯子在嘴边时黑手黑杯黑脸糊成一块：①手臂对头部做刻线分界 ②杯子缩小（半宽 44→32）③杯口留一条紫红线。
- RIG 猫的头顶到 y=535，标准框猫顶是 610；不缩会压到画框下沿。
- 底带奇偶苞交替时真实周期是 2 个单元（76px），预渲条带的 wrap 周期必须用 76，否则每 38px 跳色。
- `P.grain` 的种子 = key 长度，两层 grain 的 key 必须不同长度，否则图案相同。
- **端杯终点要时代化（复核返修）**：RIG 的 cup→mouth 终点在鼻尖附近、杯倾 −0.45rad，换成宽浅的基里克斯杯后像一根鸟嘴/烟斗插在脸上，手还捂住嘴和下巴。改成自己做 IK：唇点 rest(1243,391) 用头部 DOMMatrix 变换到屏幕，杯沿中心 = 唇点 −(30,−1)（杯沿右端刚碰嘴唇），倾角 −0.08·cup（≤5°），手的 IK 目标 = 杯沿 +(lerp(32,6,cup), 30)，即托在杯脚下；`RIG.ik2(S, 手目标, 165s, 122s, −1)`＋`RIG.taper` 自己出上臂/前臂。前臂竖在胸前，鼻、唇、下巴的侧脸轮廓完整露出。热气跟随杯沿。

## v1 审片返修（猫改黑绘 + 顶带滚动加量）
- **猫必须和人同一套画法**：亮橘大圆眼卡通猫在黑绘里一眼跳戏。改成黑釉剪影，「橘白」只靠附加色和刻线分区：背部沿轮廓画一条 26px 紫红鞍带、头顶一块紫红（椭圆 46×22 clip 在头内）、尾巴黑底＋7px 紫红芯；虎斑全部是陶土橙 `#f2913f` 3px **刻线**（沿背轮廓弧长等距 14 条朝身体中心的弯线＋大腿 3 条＋前腿 3 条＋尾巴每隔 2 点一道环）；白胸/口鼻/爪用白彩 `#efe1c8`，爪上黑刻趾；眼睛改古风刻线杏仁眼（白彩眼白＋竖椭圆黑瞳＋眼尾小刻线），眨眼是一道下弯刻线；鼻子紫红，须左侧用刻线（落在黑脸上）、右侧用黑线（落在陶土上）。
- **周期图案滚整数个周期 = 首尾两帧一样**：顶带 60px 周期跳一次后画面和跳之前完全相同，看静帧对比或抽帧很容易判成「没动」。匀速漂移从 22→48px/s（底带 18→30px/s），保证任意两帧间都有相位差。
- 整片静止段运动量（480×270 帧差均值）：03_greek 1.87 → 2.02，原片 2.06。warm max 17ms。


---

## FILE: references/风格配方/04_roman.md

# 04_roman · 公元79年 庞贝马赛克 —— 手法笔记

文件：`scenes/04_roman.js`（约 330 行）。最终自检：warm max 17ms / mean 13ms（1920×1080），init 206ms（boot 时一次），17,871 块石头，其中 13,067 块在动态区每帧重新取色。确定性通过。

## 核心思路：布局只算一次，颜色每帧流过石块

马赛克的动画应当长成这样：石块本身固定在墙上，动的是颜色从一块流到另一块。所以渲染器拆成两半。

1. **init（`build()`，206ms）**：先算出每一块石头在哪、多大、朝哪、哪些像素属于它、斜面明暗如何，存成 `ID`（Int32，每像素对应的石块号，-1 表示灰浆）和 `SH`（Uint8，每像素明暗，128=1.0）。
2. **每帧**：重画平涂底稿，`getImageData` 一次，然后在动态石块的中心点取色（加上每块石头固定的颜色抖动），再在动态矩形里逐像素填 `色×明暗>>7`，最后 `putImageData` 到自己的离屏画布，用 `drawImage` 贴到 `c` 上。
   - 坑：**不能直接对 `c` 做 `putImageData`**，因为它会无视引擎的镜头冲击缩放（punch zoom）和转场裁剪。必须先写进离屏画布再 `drawImage`。
   - 每帧逐像素只处理约 100 万像素（4 条边框带、画框内、少女、猫），用 JS 循环大约 5ms。所有离屏 context 都用 `{willReadFrequently:true}`，`getImageData` 才快。

## 石块布局（andamento：沿轮廓排）

按 Hausner 2001「Simulating Decorative Mosaics」的思路简化而来。

- **结构图**：静态底稿加上第 0 帧的猫和少女（不画会动的近侧手臂），降采样到 960×540。相邻像素的 RGB 差之和大于 34 就记为边缘，再把类别图里边框带的边界也算作边缘。
- **距离场**：用 Felzenszwalb–Huttenlocher 精确欧氏距离变换（两遍一维下包络），半分辨率下约 20ms。
- **沿轮廓走线放石块**：候选像素满足 |d−(k+½)s|<1.5、k<该类的圈数，也就是距离场的等值线带。从未访问的候选点出发，沿 8 邻域优先走「和上一步方向最一致」的候选（方向做 0.6/0.4 平滑），离上一块的距离 ≥s 时放一块。石块的朝向取距离场梯度的切向。空间哈希保证任意两块的间距 ≥0.8×平均尺寸。
- **规则成行补洞**：每个类别铺一张砖缝错开半块的网格（行抖动 ±5%、列抖动 ±9%）。最小间距检查用 0.86，能放下就放。这一步同时填掉轮廓行之间和中轴线上的洞。
  - 坑：起初只让「距离 ≥K×s」的地方放网格，结果窄形状（猫尾巴，26px 宽）里一块石头都没有，整条尾巴露出灰浆。改成只靠最小间距之后就解决了。
- **边框带单独排**：每条边在自己的局部坐标里排 11 行，石块 7.6px，沿边方向宽度在 0.86–1.14 之间随机；四角是 11×11 的方格。

| 类别 | 石块边长 px | 沿轮廓圈数 | 颜色抖动 |
|---|---|---|---|
| 墙 | 12 | 1，之后规则成行 | ±8%，7% 的石块额外压暗 12% |
| 晕圈（人/猫/物件外侧白边） | 11 | 9（整条晕圈都沿轮廓） | ±5% |
| 少女身体 / 物件 | 10 | 全部沿轮廓 | ±5% |
| 少女脸、猫头 | 6 | 全部 | ±4% |
| 头发 | 8 | 全部 | ±5% |
| 火山画内 | 9 | 2 | ±6% |
| 外框带 | 7.6 | 沿边成行 | ±5% |
| 文字 | 7 | 全部 | ±5% |
| 地面带 | 13 | 1 | ±6.5% |

除了表里的抖动，每块石头还会加一个 ±7 的加性灰度抖动。9% 的石块偏暖（+12,+4,−8），7% 偏冷（−6,0,+9）。

## 石块形状与灰浆：加权 L∞ Voronoi

- 每块石头是一个旋转方块。四条半边长各自独立取 `s/2×(1.08–1.28)`，旋转角再抖动 ±0.06rad。像素到石块 k 的距离定义为 `D=max(|u|/h±, |v|/h±)`，其中 (u,v) 是像素在该石块局部坐标里的位置。
- 光栅化时对每个像素记录最小的 D1、次小的 D2 和对应石块号，开销是每块石头的包围盒 1.5h。
- **灰浆**：满足 `D1>1`，或 `(D2−D1)·h/2 < g`（g = clamp(0.1s, 0.75, 1.25)px）的像素算灰浆，也就是落在两块石头的平分线附近。所以缝宽约 1.5–2.5px，石头被邻居「切」出不规则边，像真的錾过。
  - 坑：半边长最初只取 `s/2×(0.9–1.1)`，石块小于间距，结果灰浆占了约 40% 的面积，看起来很稀。把石块做得比半间距大 8–28%，交给平分线去切，石块就密实了。这一处是质感的关键。
- **斜面明暗**：离边 2.2px 以内，按外法线与光向 (−0.6,−0.8) 的点积 ±16% 变亮或变暗（左上亮、右下暗）。再加穹顶项 `−5%·D1²` 和 ±3% 的像素颗粒。
- 灰浆色：`rgb(112,103,92)` ±8 噪声。

## 平涂底稿与配色

- 墙 `#e4ddcd`，晕圈 `#f5f1e8`（每个人和物件外面都描一圈 44–50px 的晕圈，石块会沿它排出白边），描边 `#46322a`，描边 8px（脸部 8px，以便成排）。
- 画框：红 `#a8322a`，往里依次是深红 `#7c221d` 线、金 `#d0a23c` 线、深色线。
- 火山：三个面分别是亮 `#7c84b8`、中 `#4e5796`、暗 `#2f3672`；天空 `#9ec0d8`→`#d3e3e4`；山坡 `#6f9341`/`#92b254`；地面 `#cba344`；柏树 `#2b5a2f`；熔岩 `#d64a22`/`#f2952c`。
- 少女：斯托拉 `#efe7d5`，下摆两道红条 `#a8322a`；红披肩分三块（背后斜披、膝上一条、前襟垂下），褶线 `#7c221d`，配金色胸针；短袖口是在上臂里裁一个以肩为圆心、半径 62 的圆，加红边；金发 `#dcaa42`，分层线 `#9c6c1c`，脑后螺旋发髻；红发带用三次贝塞尔并跟随头部 tilt 旋转。眼睛画成 10×6 的白加半径 5.5 的深色，这样恰好落成「一白一深」两块 6px 石头。
- 猫：橘 `#dc8530`，背部压暗 `#c06a24`，条纹 `#9c4818`，白 `#f7f2e8`，大黄眼 `#e9c22c`（半径为 eyeR×1.65），红项圈 `#b02a22` 带金坠。身体用 `RIG.smooth(K.bodyPts)` 平滑出梨形，替代原来的多边形。尾巴的环纹用虚线 `setLineDash([9,13])` 画。
- 「CAVE CATTVM」：**自己写的等宽粗笔画字母**（C 用椭圆弧，A、V、E、T、M 用折线），笔画 14px、字高 60px、字距 16，横向缩放到 600px 宽。
  - 坑：用 Cinzel-700 直接 fillText，细横笔在 7–9px 石块下会断（E 变 F、A 丢横），字距紧时还会粘成一团。三轮迭代下来，结论是「马赛克字 = 等宽粗笔画、每笔约 2 块石头宽」。

## 母题动画（本段 lt 0–0.94s，T04 转场期间画到 1.29s）

- **四边波浪纹顺时针流动**：每条边用 `setTransform` 切到局部坐标（u 沿顺时针方向，v 从外往里），画同一个维特鲁威卷涡：从内侧黑带起笔，螺旋 r 从 24 收到 5、转 2.25 圈，线宽 13，周期 81px。相位为 `42·lt + 81·easeInOut((lt−0.485)/0.365)`，即全程匀速漂移，再在原片的 226–248 帧多走一个周期。石块位置不动，所以黑白在石块间流动，正是马赛克动起来的样子。0.4→0.9s 之间边框带有 20% 的像素在变。
- **维苏威冒烟**：火山口离画框顶只有 70px，烟往上飘很快就被裁掉，看不见（第一版就踩了这个坑）。改为让整条灰云带以 55px/s 向右漂（周期 380px），再加 9 团烟（深 `#3f3c3a`→浅 `#a29c94`）贴着天空往右压低飘，加 12 颗火星（10px 方块，抛物线轨迹）和火山口熔岩脉动。画框内有 4.4% 的像素在变。
- **端杯**：节奏用 `choreo.cup/sip`，杯子是金色双耳杯 kantharos，杯口有白石热气，透明度为 1−0.85·cup。路线是自写的 `armPose`（见文末「复核返修」）。
  - 坑：墙石 15px 时，手和杯子在大石块里糊成一团。一度给手臂扫过区单独换成 8.5px 石块，结果静止时成了发白的补丁，最后改成全墙统一 12px。
- **猫**：尾巴用 `choreo.tail×1.6`（9px 石块下原幅度太小，看不出摆），眨眼时眼睛变成橘色石块加一条深线。

## 性能与动态矩形

- 动态矩形在 init 时由采样姿态的包围盒算出（cup 从 0 到 1 每 0.05 一档，sip 取 0/0.15；猫尾 tail 在 ±0.75 范围内），外扩 58px，包住晕圈和热气。矩形外是第 0 帧的静态马赛克。
  - 坑：矩形要包得足够大，否则跨边界的石块会出现一半新色、一半旧色。
- 全片时间轴里罗马段（包括前后两次转场、新旧两层同画）的帧，除了首次进入转场时其他时代的冷缓存外，都在 40ms 以下。

## 自检里要知道的

- `selfcheck` 的「运动差分 0.2↔0.7」会被引擎的拍点镜头冲击污染。lt<0.37 时整幅画面在缩放，结果报 68%，那不是画在动。改用 0.4↔0.9（冲击已结束）测：全画面 6.2%，其中边框带 20.4%、少女 8.4%、画框 4.4%、猫 0.8%。

## 还能更好的地方

- 少女举杯到嘴边时，手、杯和脸挤在一起，在 6–8.5px 的石块尺度下略糊。

## 复核返修（第二轮）

- **猫**：以脚底 (540,905) 为锚，用画布变换缩到 0.85（类别图、动态矩形同步缩放），耳尖从 y≈540 降到约 590，晕圈不再碰画框。头改画成正脸庞贝猫：两只 R17 的大黄圆眼、黑竖瞳、7px 深色眼眶，头部 11px 深色描边，类别图里也描进 6px 小石块，所以轮廓能成排。
- **举杯糊脸**：不再走骨架原来的举杯路线，改用自写的 `armPose`。杯子沿「桌面→前上方 (1150,470)→唇前」的二次贝塞尔移动，终点是杯沿右端贴在 `G.lips[0]`，倾角 0.15rad（8.6°）。手托在杯脚下（偏移从 (28,34) 插值到 (3,44)），IK 用同一副臂长 165/122 和肘向。前臂竖在下巴前方，鼻、唇、下巴和眼都露出来了。面部描边加粗到 10px。
- **补墙感**：去掉了「手臂扫过区 8.5px」这个类别。墙石统一改为 12px（也更接近原片墙石的尺度），动态区的墙和周围共用同一套布局，只是每帧重新取色，看不出边界。
  - 教训：动态区千万别为了细节单独换石块尺寸，静止时它就是一块补丁。
- 返修后：warm max 17.1ms，mean 13.0ms，确定性通过。

## 审片返修（第三轮，v1 审片报告第 3、4 条）

- **边框看不出在滚**：整片时间轴（renderFrame）里其实在动，但「石块不动、只换色」的做法下，卷涡每帧只移 1–3px，被 7.6px 的石块量化之后，在运动热力图里几乎不亮。
  - 改法：边框改成「传送带」。在 init 里预烘一条长 2106px（26 个周期）的石块带。图案周期是 81px，石块布局也按 81px 循环：每行 11 块，宽度各自随机，但归一化到正好 81px，抖动也按周期复用。所以整条带平移任意相位都能无缝接上。
  - 每帧对四条边各做一次 `c.transform(边的局部坐标)`，再裁剪、`drawImage(strip, BW−2·81+相位, 0)`，石块跟着图案一起顺时针走。四角方块保持静态。
  - 相位改为 `15·lt + 81·easeInOut((lt−0.485)/0.365)`，匀速漂移从 42 降到 15px/s，主运动留给原片 226–248 帧那一个周期。
  - 静止段运动量（motion.py，480×270 平均帧差，帧 222–253）：复刻从 1.98 升到 4.62，原片 2.90。漂移是 42px/s 时为 5.5。
  - 规律：慢速图案位移小于石块尺寸时，「只换色」会被量化吃掉，要么让石块跟着走，要么位移必须远大于石块。
- **杯子读不出**：杯子从底稿里拿掉，改成 4.4px 小石块的拼片 `cupSprite`。内容是放大 1.3 倍的双耳杯：深色描边石块、金色杯身（右侧压暗）、亮杯口加深色杯内、两只耳、杯脚。每帧按 `armPose` 的位置和倾角整块叠在马赛克上。热气也改成两列沿正弦上行的白色方石（`steamTiles`），带灰浆边。底稿里只留杯子的白晕。
  - 规律：小于 3 块石头宽的道具在固定布局里读不出来，应当做成随手移动的「嵌片」（emblema 式拼片）。
- **脸读不出五官**：脸部石块从 6px 改为 5px。眼睛白色 13×7，深色 8×7，约 3 块深石加白；嘴唇改成红 `#a8282a`、8.5×6 的椭圆，约 2 块；眉毛 6px 深棕。1080p 缩到一半看，能读出眼睛和嘴。
- 返修后：warm max 20.9ms，p90 17.4ms，mean 13.9ms，确定性通过。


---

## FILE: references/风格配方/05_gothic.md

# 05_gothic · 1290 哥特泥金手抄本

每帧 11–22ms（中位 12ms）。静态层＋金箔掩膜在 `init()` 里一次性建好。

## 管线
1. 静态层 `goth_static`（缓存）：羊皮纸 → 金箔 → 菱格压花 → 山墙、小尖塔、侧柱 → 尖拱窗和彩玻璃 → 桌子、宝座 → 拉丁文栏 → 页边小骑士。
2. 金箔掩膜 `goth_mask`：对静态层逐像素算「金色度」 `clamp((r-b-70)/50)·clamp((g-b-30)/40)·clamp((r-140)/40)`，结果当 alpha。羊皮纸 (236,223,194) 的 r−b 只有 42，被排除；粉色带 b 值高，也被排除。**不用再画一遍金色形状来做遮罩**，凡是金色的地方都会自动被高光扫到：背景、首字母、金球、山墙顶饰。
3. 每帧依次画：彩玻璃闪烁 → 斜向高光 → 高光经过处出现四角星 → 藤蔓花饰 → 蜗牛 → 跑过的老鼠 → 猫 → 少女 → 颗粒。

## 金箔质感（规范要求的「细纹理＋高光」）
- 逐像素着色：`f = 0.52 + fbm(x·.0035)·0.42 + 横向打磨纹 noise(x·.004, y·.09)·0.5 + 左上受光 + 颗粒±0.05`，再在 goldLo #9c6a1a / gold #d9a63a / goldHi #f8de86 三个色之间插值。打磨纹的 y 频率是 x 的 20 倍以上，所以看起来是横向的金属拉丝。
- 菱格：间距 46px，两族斜线（x+y、x−y 各为常数）。每条线画两遍：一遍暗线，一遍错开 1.2px 的亮线，看起来就是刻进金里的。菱心压 4 个点，左上亮、右下暗。
- 每隔 118×125px 画一条极淡的方块接缝，模仿一片片贴上去的金箔。
- 斜向高光：先在一张 920px 宽的 scratch 上画线性渐变带，斜率 K=0.45（“/” 方向）。用 `destination-in` 乘掩膜，再以 `lighter`、α0.62 叠回画面。**按匀速移动** `x = lerp(150,1650,(lt-0.08)/1.15)`。最初用 inOut 缓动，结果 0.9s 时高光已经扫出金区，少女身上看不到；改成匀速后，0.3s 扫到窗边，0.9s 正好扫过少女。光环、11 个固定点按 `|u − sweepX| < 70` 判定，在高光经过时出四角星闪光。

## 母题动画（0.25–1.4s 窗口内都看得出）
- 藤蔓：两条茎各约 120 个点，每个点加 `sin(t·2.1+i·.09)·2.5` 的摆动。每 3–5 个点挂一片三瓣常春藤叶（蓝/红/金轮换）或一颗带 3 根须的金球。叶片绕挂点按 `sin(t·3.1+k·1.7)·0.28` 摆。叶片缩放第一版用 0.85，太小太稀，改为 1.05–1.45 后，密度才接近原片。
- 彩玻璃：26 个随机点，`sin(t·5+h·40) > 0.6` 时点亮一团白色径向光。
- 猫抬起一只前爪，拎着老鼠尾巴，老鼠像钟摆一样摆 `0.32·sin(t·5.5)`，小腿乱蹬。蜗牛以 62px/s 向左爬，触角晃动；文字栏下的老鼠在 0.12–1.17s 内跑过 360px，腿每秒摆 40 弧度。
- 少女按共享编舞端起金杯，杯沿有一颗四角星闪烁，杯上热气用细墨线。

## 角色
- 少女直接拿 `RIG.girl` 的 Path2D 自己按顺序画，**不调 `RIG.drawGirl`**，原因有两个：drawGirl 一定会画成带把手的马克杯；斗篷和光环要插在中间某几层之间。画的顺序：光环（以 headC 为中心偏 (16,−22)，r=114，红圈加 36 颗压印点）→ 波浪长金发 → 红袍（金细竖条每 20px 一条，袍摆一道金边）→ 蓝斗篷（锚在 nape/back 上，带金边）→ 头 → 金圣杯。
- 猫做成手抄本里「人脸猫」：脸部是一块奶油色椭圆，杏眼瞳孔挤在右侧斜睨少女，上眼皮加粗，眉毛挑起，嘴角下撇，两颊红晕。只用 `legs[0]`，另一条前腿用 `RIG.limb` 自己画成抬起的姿势。
- 拉丁文正文用 UnifrakturMaguntia 44px。50px 会把 “cum poculo suo” 挤出画面右边。句首的 Cattus/Nemo/Mus 用朱红，这是中世纪的朱批做法。

## 坑
- scratchpad 和其它时代作者共用，`check.py` 被别人覆盖过一次。自检脚本要放进自己的子目录。
- 运动差分图如果拿 lt=0 当基准，会被引擎前 20 帧的镜头冲击（1.03 缩放）污染。基准要取 lt≥0.35。

## v2 微调
藤蔓摆幅 ×2、叶摆 0.42；彩窗闪点 40 个；金箔高光 α0.85、高光带加宽。静止段帧差 1.10 → 1.32（原片 1.64）。


---

## FILE: references/风格配方/06_renaissance.md

# 06_renaissance · 1503 文艺复兴盛期（达芬奇式）

每帧 16–37ms（中位 16ms）。

## 管线
1. 静态层 `ren_static`：先在原始 canvas 上画完房间，再整层用 `filter: blur(1.3px)` 画进缓存，相当于全画面做一遍 sfumato。房间内容如下：
   - 墙：P.texture #43321f→#22180e，加窗光晕的径向渐变，顶部压暗。
   - 窗：半圆拱窗，石框左侧受光，窗洞里是远景。
   - 地砖：透视棋盘。按真投影算：`y = 420 + f·h/Z`，`x = 960 + f·X/Z`，f=1029、h=5.75，Z 从 16 往前每块砖 1.4。第一行落在 y=790，往下依次 825/868/922/989，和原片的行距对得上。地砖色是 #a88c64 和 #5c2418，再叠一层 soft-light 光池和一层四周压暗的径向渐变（以 760,960 为中心）。
   - 方桌白布、梯背椅。
2. 远景（空气透视）：画三层山，越远越蓝越淡（#9fb4b8 → #7d9294），轮廓用 fbm 生成。之后是湖、河谷（由灰绿过渡到暖赭）、蜿蜒的银白河（宽度随远近从 3 增到 16px）、柏树和圆树、石桥。
3. 每帧依次画：河面碎光（24 个光点顺流移动、闪烁）→ 飞鸟 → 扑翼机（三者都裁剪在窗洞内）→ 角色层 → 光柱和浮尘 → 罩层。
4. 罩层 `ren_over`（缓存后一次 drawImage）：
   - 暗角：0.55 处 α0.3，边缘 α0.8。
   - 黄釉：α0.07。
   - 画布经纬：每 3px 一条线。
   - 油彩笔触肌理：9000 笔，α0.022/0.028，线宽 5–10，方向随机。
   - 龟裂纹：P.craquelure 取 α0.32；再用 `brightness(0) invert(1)` 把它变成白线，错开 1px、α0.16、`lighter` 叠一遍，模拟漆皮翘起的亮边。

## 晕涂（sfumato）
角色先画进离屏层 `renChars`，只处理 (320,180,1200,780) 这块区域。画回主画面分两遍：先 `blur(2.6px)` 全不透明，再叠一张 α0.38 的清晰层。这样边缘是软的，五官还认得出。角色不描线，全部靠渐变出体积：
- 裙褶：亮褶 rgba(200,70,60,.3)，暗褶 rgba(40,0,0,.45)。
- 天鹅绒袖子：沿骨骼方向画一条 rgba(170,200,140,.45) 的光带。
- 脸：左侧受光渐变，加眼窝阴影。

## 母题动画
- 扑翼机：0–1.35s 从 x=470 飞到 740，同时上下浮动、略有俯仰。两张蝙蝠翼的扇动按 `up = 0.5+0.5·sin(t·12+相位)`，翼尖在 −118 到 +24px 之间。远翼缩到 0.78 倍、颜色压暗、相位错开 0.5。翼的画法：前缘梁＋6 根放射肋＋扇贝形后缘膜，尾舵也在摆。第一版是平面「纸飞机」，认不出是达芬奇的扑翼机，重画成现在的肋骨扇形翼后才认得出。
- 光柱：楔形一次性画进缓存并做 `blur(28px)`，每帧 screen 叠加。第一版每帧直接填多边形，两条硬边很假。浮尘是 46 颗粒子，沿光柱缓慢上浮并闪烁。
- 少女按编舞用银杯啜饮，cup>0.7 时闭眼。猫一直眯眼微笑，尾巴在摆。

## 坑
- 第一版油彩肌理用 26000 笔、α0.05、方向跟着 noise 走，结果整面墙像梵高的漩涡（后印象派）。降到 9000 笔、α0.025、方向随机后才回到古典油画的感觉。
- 猫身体的轮廓内侧压暗用了 26px、α0.45，奶白色身体看起来像个玻璃罩。改成 14px、α0.22，白色的胸部改用径向渐变把橘色毛「晕」进来，不留硬边界。
- 地砖第一版太亮、对比太强，像矢量插画。必须压暗四周，只留下窗光照到的那块光池。

## v2 返修（审片：偏静 0.20 vs 0.46；主角被模糊、窗外反而清晰，景深倒置）
- 晕涂改为：模糊层 1.6px（原 2.6），清晰层 α0.82（原 0.38）。软边保留，五官和轮廓清楚了。
- 扑翼机放大 1.6 倍，航程 440→790，俯仰幅度 ±0.07；飞鸟增加到 14 只、放大 1–1.8 倍。
- 猫：头绕脖子歪蹭 ±0.16rad，眯眼松紧交替，尾巴 ×2.2，呼吸 ×3，look 左右转头。少女：发梢摆 ±11px，sip ×1.6。
- 窗外云影掠过河谷；光柱亮度随「云过日」以 0.75±0.35 变化；浮尘 70 颗。
- 静止段帧差：0.20（审片口径）／0.30（我量）→ 0.37。原片 0.43。


---

## FILE: references/风格配方/08_impressionism.md

# 08_impressionism · 1874 印象派（莫奈）

每帧 65–76ms（中位 69ms）。主要开销是两遍全屏 P.strokes 加一遍角色笔触。

## 管线（照 09_postimp 标杆）
1. 平涂底稿 `impBase`，每帧重画，因为罂粟、云、花束、盆栽、窗帘都在动：
   - 粉紫墙（#d8bede→#f0c8cc→#f2c4d4），右上叠一个 r=900 的暖黄阳光径向渐变。
   - 窗外花园：天、树林、红顶屋、草地，70 朵罂粟（茎底不动，花头横摆 `sin(t·3.2+ph+x·.02)·(6+r·.6)`），撑阳伞的女子加孩子（向《罂粟田》致敬），花丛。
   - 白窗框、淡紫窗帘、墙上的《日出·印象》、圆桌白紫桌布、花瓶、茶壶、右侧盆栽（整团叶子随 `sin(t·1.9)·8` 摆）。
2. 笔触重画，**两遍**：
   - 主画面：cell 11、len 20、width 7、outline 0、jitterCol 26，用 mask 排除窗景和墙上的小画。
   - 窗景和《日出》：cell 6、len 11、width 4.5，只画 mask 范围内。
   - 第一版只有一遍粗笔，窗外的房子、撑伞女人全被糊掉，《日出》也被斜笔刷成一片。分开两遍、《日出》改成横向水波笔后就都认得出了。
   - 画布先铺 #f2e6ee，笔触缝隙里露出浅色底。
3. 方向场：墙向右上斜（阳光区 −0.95 弧度，其余 −0.55，再加 ±0.55 噪声）；地面接近水平；窗帘和桌布竖向；盆栽从盆口往外放射；窗里的天空横向。
4. 区域色板 `P.swatch`（mixBase 0.3–0.45）：墙 9 色粉紫黄；阳光墙 7 色奶黄；地面 7 色玫瑰橙紫；天空、草绿、窗帘淡紫、桌布蓝紫各一组。白窗框用 `col > (240,236,225)` 判定，混回白色，否则会被刷成墙色、窗框消失。罂粟的红返回 null，保留底稿原色。
5. 角色：先用 `RIG.drawCat` / `RIG.drawGirl` 的 fill 模式平涂，再在角色层上用 `source-atop` 跑一遍 P.strokes（cell 7、len 13），只在角色内部出笔。白裙用白、淡紫、奶黄四色抽色。之后只补五官，用淡紫细线，印象派不勾轮廓。
   - 草帽、蓝丝带、腰带飘带都在飘。
   - `pal.line` 一定要设成发色金：drawGirl 的 locks、lid 这些部位即使 lw=0 也会用 pal.line 描线，默认的深蓝会在脸旁边留下黑道。猫同理，要设 `line`/`whisker`。

## 母题动画
- **阳光斑闪烁跳动**：26 个斑块（6 块在桌面，20 块在地面）。每块的强度是 `0.5+0.5·sin(t·sp+ph)·sin(t·sp·0.53+2ph)`，再用 clamp 截断，所以亮灭的节奏不规则。斑块缓慢横漂 ±10px。每块是 40 笔亮黄白短笔，按 8fps 换种子沸腾。第一版用 screen 叠加、α0.75，在粉底上几乎看不见，改成 source-over、α0.95 才够亮。
- 墙上阳光区有 60 根斜向亮笔，按 6fps 换种子闪烁。
- 猫毛闪光：60 个候选点，用 `isPointInPath` 限定在猫身和猫头的左半边（受光侧），按 `sin(t·7+h·30)` 明灭。
- 全画 8fps 沸腾，热气白色。

## 性能
两遍全屏笔触加一遍角色笔触，约 69ms。转场时引擎要同时画前后两个时代，08→09 合计约 69+110ms，会超过 150ms，但只发生在转场的那十几帧里。

## v2 返修（审片：整屏每 7–8 帧笔触重洗，帧差 18）
- 笔触位置全部固定：`boil: 0`。**光固定种子不够**：P.strokes 的随机数是一条顺序流，palette 返回 null 时 jitter 会多吃 3 个数；而返回不返回 null 取决于底稿颜色，罂粟一摇、盆栽一摆，后面所有格子的笔就整体重洗。`stable(palette)` 包装成每格只吃 1 个数、永不返回 null。
- 角色笔触不用 alphaMask（端杯一动跳过的格子就变，整层重洗），改成自写循环：每格随机数用 `U.hash(i,j)`。顺带每帧从 115ms 降回 72ms。
- 「活」改由局部运动承担：光斑漂移 ±44px、明灭频率 5–11；罂粟摆幅加到 10+；云横走 45px/s；窗帘和盆栽摆动；窗外花草的笔按风向 ±0.22rad 转角；猫甩尾（×2.2）、扭头（look）。
- 静止段帧差（480×270，屏蔽计数器，去掉段尾转场帧）：v1 均值 4.14、峰值 20.5，是频闪；v2 均值 0.57、峰值 1.9。原片 0.77。


---

## FILE: references/风格配方/09_postimp.md

# 09_postimp · 1889 梵高（标杆实现）

文件：`scripts/engine/scenes/09_postimp.js`，每帧约 110ms（全幅三遍笔触）。其他时代照它的结构写。

## 管线
平涂底稿（墙/地/窗/床大面积）→ 流场笔触重画（区域色板）→ 道具层（桌椅花瓶画框吊灯，单独小笔触 source-atop）→ 环境线稿（深蓝 4.5px，8fps 沸腾）→ 角色（平涂 → 细笔触 source-atop → 补线与五官）→ 会动的高光（灯晕虚线环外扩、星星闪、热气）。

## 关键参数
- 方向场：墙竖向 −π/2 ± 0.22·noise；地板沿透视线指向消失点 (960,330)；星空沿最近漩涡切线＋0.3t 旋转；灯晕沿圆周；床头竖、床单近水平。
- 三遍笔触：非墙非地 cell10 len22 w6.5；墙 cell14 len64 w8；地 cell12 len46 w8。描边 outline 0.8–0.9、混 40–45% 深蓝。8fps 换种子。
- 区域色板（P.swatch，mixBase 0.3–0.45）：墙 `#7f9be6 #5f7fd8 #a7bbf2 #6c6fd2 #8ad0e6 #c3cbf6 #4f6cc8 #9a8fe0`；星空 `#22339a #2f4fb8 #5c86dc #8fb6ee #1b2a78 #3c6bd0`；地板 `#c0573c #a8453a #d7774a #8e3b30 #5f8f6a #c96a52 #e08a5c`。
- 猫身上 7 圈橘/浅橘螺旋纹（clip 到身体，0.6rad/s 转）——原片的「漩涡猫」。

## 坑
- 同一参数跑全图会糊成地毯：墙、地、其余必须分三遍。
- 小物件被大笔触打碎：一律拆成道具层。
- 只靠颜色抖动出来的是「同一个蓝的噪点」，梵高的感觉来自区域色板里十几种色相。


---

## FILE: references/风格配方/10_nouveau.md

# 10_nouveau · 1896 新艺术运动（慕夏海报）

文件：`scenes/10_nouveau.js`（约 300 行）。性能：warm 平均 29ms、最大 37ms，首帧（建缓存）≈80ms；确定性通过（同一 lt 两次逐像素相同）；lt 0.35→0.65 运动差分 13.1% 像素。片中停留 0.70s（T09 有机波浪转场 0.24s，从 (1330,320) = 少女光环长出来）。

## 管线
1. **底版全缓存 `nv_bg`**：灰绿→米绿→桃色三段竖渐变（`#b9cba0`→`#cfd3a6`→`#ecc9a2`，只铺内框 34..1886×32..907）；圆点花纹 = 环 r10 + 心点 r2.6，行距 54、列距 62，奇数行错 31（菱形交错），色 `rgba(120,140,100,.38)`；240×135 的 fbm 小图放大 α0.5 叠石版斑驳（比全屏算噪声快几百倍）；马赛克地砖带 20×24 一格、9 色循环 `(k*7+(k>>2))%9` 打散；绿横幅 `#8fac80`；标题 `Marcellus-400` 76px、letterSpacing 12、先 7px 深棕描边再填奶白；金框 = 外 6px 金 `#c9a24a` + 内外两条 2px 深棕。
2. **可变线宽路径 `ribbon(pts, w(q))`**：点列先 Catmull-Rom 加密（每段 4–10 点），每点沿法线两侧各偏 w/2，拼成闭合多边形 fill。所有「鞭线」都是它：茎、叶、铁艺桌腿、横幅卷草、头发、热气。`swellW(wmax)` = 两头尖中间粗（sin 包络），这就是慕夏线条的粗细呼吸。螺旋收尾 `spiral(cx,cy,r0,a0,turns,dir)`：半径线性收到 15%。
3. **慕夏式「外轮廓粗、内线细」——整体剪影错位法**：角色（猫＋少女＋头发＋披帛）全部画进离屏层 L（RIG 的 both 模式，lw 2 → 内线按部件顺序遮挡正确）；再复制 L 用 `source-in` 染成深棕 `#4e3320`，在主画布按 (-1.5,-1.5)、(3.5,4.5)、(2,2.5) 三个偏移垫在 L 下面。结果：剪影外缘一圈 1.5px，右下侧 4–5px 厚边；内部线保持 2px。只多 3 次全屏 drawImage。
4. 颗粒 `P.grain('nv', .05, 暖棕, .14)` 盖最上层，像石版印刷。

## 母题动画（0.7s 内都要看得见）
- **太阳升起**：按原片测量（509 帧 (583,400) → 530 帧 (576,299)，≈-5px/帧）写成 `sy = 400 - (lt-0.267)·288`、`sx = 583 - (lt-0.267)·20`，lt=0 时在 477（藏在山后），lt=0.7 到 275。山丘色带画在太阳之后 = 天然遮挡「从山后升起」。
- **铅条光芒转动**：14 根放射铅条从日心 r92→r420，角度 `+lt·0.9·0.25` 慢转并带 ±0.04 摆动；铅条随太阳移动，所以整窗玻璃分割都在变——这是窗里最显眼的动。
- **彩色玻璃边带**：沿拱形内缘（直边+椭圆弧 rx219 ry130）每 17px 放一块 14×14 色片，按切线旋转，6 色循环。
- **罂粟/百合摇摆**：花头水平位移 `sin(7.5t+φ)·13 + sin(3.1t+2φ)·5`，茎是 ribbon 的三控制点曲线只推上段；左右两丛相位相反；叶片 0.3 倍幅度。
- **光环转动**：少女光环 R172，18 颗圆钉 `+0.9t` 转，内圈 32 片玫瑰窗花瓣 `-0.63t` 反转；猫光环 R106 八瓣橙花 `-1.1t` + 金色虚线环 lineDashOffset 走。
- **头发**：先一大块发团（16 点 smooth，外缘按 `sin(6t+y·0.035)·9` 波动），再 7 绺背后卷发 + 2 绺肩前卷发：每绺 12 点 S 曲线 `sin(7.4q+φ-7t)·(6+20q)`（行波往下传）、末端接 1.2 圈螺旋、宽 14–18 → 2.5 递减，奶黄高光芯 + 深金细线。头顶外缘 6 个小卷做体积。所有点跟随 `G.A.headC` 的偏移（喝水仰头时一起动，越往下跟得越少）。
- **S 形装饰热气**：3 条奶白 ribbon（宽 26/20/14）+ 1.8px 棕描边 + 中线，`sin(4q+φ-6t)·(18+70q)` 行波，横向间距随高度 ×(1+2.6q) 散开，末端 34px 螺旋；整体 `lean = -90 - 160·cup` 往左倒——**踩坑**：choreo 把杯子举到嘴边，热气如果竖直升会横穿少女的脸，必须随 cup 往窗那边倒。
- choreo：端杯、仰头、眨眼、甩尾、呼吸全用 RIG；碟子留在桌上（杯子被端走后桌面不空）。

## 色板
线 `#4e3320`；金 `#c9a24a`/`#9c7a2e`；奶白 `#f6eedb`；皮肤 `#f6dcc4`；金发 `#e8bf55`/高光 `#f6dc8a`/暗 `#b9862a`；裙 `#f4ecda`；粉披帛 `#e6aaa5`/褶 `#d48e8c`；罂粟 `#d9706a`/`#b4504b`、花心 `#3f6a4a`+金点；百合 `#f7f2e6`；铁艺 `#3d7763`；猫 `#e39a4c`/`#fbf3e3`/纹 `#c0672c`、眼 `#e6c040`；光环粉 `#ebb8b2`、青环 `#5f9a8a`、猫光环红 `#b8473a`。

## 踩坑
- **`drawGirl(mode:'line')` 叠在最上层会把被遮住的部件轮廓（远侧袖子）画穿躯干**（09 标杆也有）。改成在离屏层里用 both 模式按部件顺序画线，再整体做粗外轮廓。
- 头发最初是 7 条 34px 宽的长带，像香肠/面条；慕夏头发 = 一块发团打底 + 细绺 S 卷 + 螺旋收尾，宽度 ≤18。
- 自检差分别拿 lt<0.33 的帧：引擎在转场开始后 20 帧内有 1.03 倍「拍点冲击」缩放，差分会全屏发红。

## 仍可改进
- 猫仍是 RIG 的坐姿（白色直腿），设定稿是趴卧的毛茸茸橘猫；慕夏味主要靠光环和粗细线撑。
- 标题用 Marcellus，设定稿是更圆的手绘新艺术字形；可以手写一套字母路径。


---

## FILE: references/风格配方/11_cubism.md

# 11_cubism · 1912 分析立体主义（毕加索／布拉克）

文件：`scenes/11_cubism.js`（约 280 行）。性能：warm 平均 13ms、最大 19ms，首帧（建缓存）≈100ms；确定性通过；lt 0.34→0.46 运动差分 6.9% 像素。片中停留 0.47s（T10 碎片转场 0.24s）。

## 管线
1. **底版全缓存 `cb_bg`——「透明叠面」**：核心函数 `plane(g, pts, col, alpha, r)`：每块面一条线性渐变，起点取第 0 顶点、终点随机取另一顶点，三个色标 = 混 25% 米白 → 原色 → 混 40% 深棕，alpha 0.18–0.7。叠法：18 块手排大面（照原片构图位置）+ 桌下 9 片放射扇面（自 (1000,1090) 发出，亮暗交替 α0.3）+ 70 片随机 3/4 边形（避开右上年份区）。多层半透明渐变叠起来就出现分析立体主义那种「透明、互相穿插、每面一亮一暗」的空间。
   - 肌理面：4 块点画（9px 菱形格 r1.6）、4 块排线（7px 间距斜线）、左缘一页横线纸。
   - 布拉克短划砂纹：9000 个 3–8×1.5px 小划，55% 米白 α0.28 / 45% 深棕 α0.16——原片那种「砖纹」质感就靠它。
   - 46 条贯穿细直线（1.3px α0.55）= passage。
   - 仿木纹 `wood()`：沿长边画 S/6 条波浪线，过节疤位置加高斯鼓包 `14·exp(-(u-k)²/0.01)`，节疤 4 圈椭圆。用于桌面和右侧木板（布拉克的梳纹假木）。藤编椅背 = 10px 菱形孔点 + 双向斜线。
2. **窗格碎面滑动**：窗景单独缓存成 560×540 大图（55 片蓝灰切面 + 3 条斜光束 + 埃菲尔铁塔 + 海鸥弧），四格各自 clip 后以不同偏移取景 `dx = sin(9lt+1.7i)·18 + 10fps 抖动 ±3`、`dy = cos(7lt+i)·8`——同一窗景在四格里错位 = 多视角拼合；每格另有一片半透明三角以 260px/s 横向滑过。
3. **CAFÉ 模版字跳动换位**：`AlfaSlabOne-400` 104px 画进离屏小层，12fps 卡点（`st=floor(lt·12)`），顺序表 `CAFÉ/ACFÉ/CAÉF/CFAÉ` 轮换，每步每字 y ±13、旋转 ±0.11rad（hash 取）；然后 `destination-out` 切出横竖断口 = 模版字（断口透出底下的叠面，比画纸色条真实）。
4. **报纸 JOU**：缓存 300×190 小图（LibreBaskerville-700 84px「JOU」+ 12px 标题「LA BATAILLE / S'EST ENGAGÉ UN CHAT」+ 三栏灰色假字），每帧以 8fps 微颤（旋转 ±0.0125rad、x ±1.5px），右上折角按 `sin(20lt)` 翻。
5. **角色 = 自写切面器 `facetize`**：RIG 平涂（fill 模式，无线）进离屏层 → 读回该包围盒像素 → 抖动三角网（每格随机选对角线）→ 每个三角在质心取色，`×(0.8+0.38·rand)` 明暗、再做一条从顶点 0 到顶点 2 的亮→暗渐变 → **三角不裁剪**直接画回去（质心 alpha<120 的跳过）。不裁剪是关键：剪影边缘被切成锯齿直边，有的三角还伸出轮廓外——就是立体派「平面溢出轮廓」的感觉。
   - 少女 cell 58（大面），发区再用 cell 26 细切一遍、只切「像金发的颜色」（`only: R>150 && B<130 && R-B>60`），猫 cell 26。
   - 顶点每 8fps 抖 ±8% cell、16–35% 的三角明暗跳 ±12%（boil）→ 角色在「微动」，原片 548–562 帧猫区域就是这样。
6. **切完再补毕加索式的结构**：脸重铺两块肤色明暗面（切面会把金发色带进脸）+ 前半张脸蓝灰面 α0.82 + 正面杏眼（侧脸上画正面眼）+ 螺旋耳 + 红唇；白领两块明暗三角 + 三颗扣；裙摆从腰部 8 条放射切线 + 亮暗交替楔面；外轮廓用直线段 `segs()`，每段两端各外伸 10–16px（线画出界）。猫：六边形直线头轮廓、`bodyPts` 直线身轮廓、黄色菱形眼 + 竖瞳、侧面三角鼻。
7. 最上层 5 片 α0.2 的叠面压在人和猫身上并以 `sin(6lt)·8` 错动——把角色「嵌」进空间，不像贴在背景上。

## 色板
纸 `#d6c8ac`、米白 `#ece3cf`、赭 `#b8975f`、棕 `#6e5538`、深棕 `#3a2c1e`、灰 `#a8a395`、蓝灰 `#8e9eab`、暗灰 `#5a5852`；窗景 `#c9d3da/#8fa3b3/#e4e6e2/#6f8597/#b4c1cb/#5f7385`；裙 `#6a7a8b`、袖 `#3c4857`（必须比裙深，否则端杯的手臂整个融进裙子切面里）、皮肤 `#e2cfae`、金发 `#c9a256`；猫 `#c8773a`/`#e8dfc9`。

## 踩坑（重要）
- **不确定性：第一帧和之后不一样。** 两个原因叠加，都只在第一帧出现：① 要 `getImageData` 的离屏层第一次画时走 GPU，读回后 Chrome 把它转成 CPU 光栅，抗锯齿不同 → 质心取色不同 → 三角颜色不同；② 更主要的：离屏层的 context 状态（facetize 里设的 `lineJoin='round'`、segs 的 `lineCap='round'`）会残留到下一帧，第一帧用的是默认 miter/butt。修法：自建层 `getContext('2d',{willReadFrequently:true})`，**每帧开头用 `g.reset()`（清像素 + 清状态）而不是 `clearRect`**。用 hash 对比「同一 lt 连渲三次」才查出来。
- 切面 cell 34 时满身小三角，像 low-poly 3D 模型而不是立体派；58 才有「大块明暗面」。
- 第二遍发区细切一开始用圆形 clip，把半张脸也切成了金色——加了按颜色过滤的 `only`。

## 仍可改进
- 少女整体轮廓仍是 RIG 的写实曲线，切面只改了边缘；更彻底的做法是把肩、肘、膝都换成折线骨架再切。
- 原片色调更暗、明暗对比更强（大块深褐面更多），我这版偏亮。


---

## FILE: references/风格配方/12_bauhaus.md

# 12_bauhaus · 1923 包豪斯海报

文件：`scenes/12_bauhaus.js`（约 210 行）。性能：warm 平均 5ms、最大 9.5ms，首帧≈85ms；确定性通过；lt 0.34→0.46 运动差分 4.9% 像素（黑杆、格窗、同心弧、猫、球、人偶都在动）。片中停留 0.47s（T11 蓝方块/红圆/黄三角/圆孔转场 0.20s，原点 (1330,590) ≈ 红圆圆心）。

## 管线
1. **底版全缓存 `bh_bg`**：米白旧纸 `#ebe3cf` + 320×180 fbm 小图放大 α0.5（做旧斑驳）+ 贯穿细斜线 (40,170)→(1900,840)（压在窗后）+ 左上黑横条 (60,61,256,13)、红竖条 (292,105,24,468) + 竖排 bauhaus（`Poppins-800` 210px，`rotate(-π/2)` 后水平缩放到正好 820px 长，原点 (262,1000) 自下而上读）+ 灰小方块 + 地线 (345,898)-(1860,915) + 黄直角三角 + katze（Poppins-800 150px，红 `#d3262b`）+ 右下两行 Poppins-600 31px + 黑面桌/镀铬管腿（三色线性渐变）+ 布劳耶悬臂椅（同一路径描 15px 深灰 / 10px 镀铬 / 3px 高光偏移 2px）+ 两层颗粒（暗点 0.02 密度 α0.35，旧印刷黑斑）。
2. 红圆单独缓存 520²：底色 + `source-atop` 叠 fbm 浅色斑 α0.55，模仿丝网/石版的不匀墨。
3. 角色、构成全是几何体：没有任何曲线描边，只有圆、方、三角、粗杆。

## 母题动画
- **斜长黑杆像指针转**：按原片逐帧量的角度（575–579 帧 28°，581 帧 33°，583 帧 37°，585 帧 42°，587 帧 46°，591 帧 49.5°）写成 `deg = 28 + 21.5·easeOut(clamp((lt-0.26)/0.22))`。转轴 = 毂心 (1125,195)（原片对比 576/590 帧确认：毂不动、下端扫下来），杆 27px 从 -432 到 +150，细平行线偏 30px，红短杆偏 -30px，毂内弧跟着转。
- **蒙德里安格窗轮换**：4×4 格（内框 366..794 × 126..561，格 100×101、缝 9.5），6 个格子参与轮换，13fps 卡点 `step=floor(lt·13)`，每格相位不同、`(step+2·sw)%9 < 6` 才换（不是每拍都换，节奏不机械）；轮换色只用红黄蓝米浅蓝灰。图样格（9px 方格纸）、四分之一圆格保留。
- **同心弧**：红圆右侧 6 条弧，起点相位 `sin(9lt-0.7i)·0.05` 波动、半径 `±3` 呼吸、弧长在 0.4s 内从 55% 扫到 100%——像声波往外推。
- **杯上热气**：一根 2.2px 正弦细线（26 个周期/170px、`-18t` 行波），线性渐变淡出。
- **猫拨球滚一下**：右前爪 `tap = sin(clamp((lt-0.05)/0.16)·π)` 往前伸 36px 再收；蓝球 r31 在 `lt 0.13→0.47` 以 easeOut 从 x712 滚到 816，**转角 = 位移/半径**（白直径线＋白点看得出在滚），滚动中身后两条速度线。尾巴 = 26px 粗橙弧 + 同宽虚线深橙条纹，角度跟 `choreo.tail·0.5`。

## 角色的几何化（锚点全来自 RIG）
- **施莱默人偶**：头 = 圆 r70（`G.A.headC + (14,-18)`），金色几何发片 = 后半个头的扇形（-1.95→1.15rad）+ 额前三角 + 发髻圆 r34 + 背后半圆发片（`G.A.back`）；脸 = 黑竖条眼（眨眼变横条）、红方腮、短黑口。头部整组绕 `G.A.neck` 按 `G.tilt` 转（喝时仰头）。躯干 = 蓝梯形 + 后半黑梯形（随 breathe 起伏）；裙 = 黑扇面 r178 + 蓝梯形；四肢 = 粗黑圆头杆，关节 = 米白圆盘 + 5px 黑圈 + 黑心点。近侧手臂直接用 `G.A.shoulder/elbow/hand`（RIG 的 IK 端杯），远侧手臂平放桌上（复现原片那只伸向桌面的手）。
- **猫**：身体圆 r100（`K.box` 推算的 (536,805)，随 breathe 缩放）+ 左侧 4 条深橙横条（clip 在圆里）+ 右下米白扇面（橙白块面）；头 = 104 方块（`K.headC + (14,48)`，随尾巴相位微转 ±0.08rad）+ 黄三角耳 + 米白下半脸 + 深橙额带；眼 = 白圆 + 黑竖条瞳。

## 色板
纸 `#ebe3cf`；黑 `#161514`；红 `#d3262b`；蓝 `#2a58b4`；黄 `#efc12f`；浅蓝 `#b9cee0`/`#a6c0da`；灰 `#c6c3bb`；米 `#f2ecdf`；橙 `#ee8a2a`/`#c25a14`；镀铬 `#c9c9c6`。

## 踩坑
- 第一版格子按 107px 算，右侧溢出黑框 16px——格窗尺寸要从「内框宽 - 3 缝」反推。
- 轮换色里放了黑色，换到黑格时整窗突然变重、像坏格子，删掉。
- 人偶嘴原本照原片画成伸出头外的长黑杠，放在少女脸上像叼烟，改成头内短横。

## 仍可改进
- 猫头/身体的位置相对 RIG 骨架做了下移（为了方头压在圆身上），转场时与前后时代的猫头位置差约 50px。


---

## FILE: references/风格配方/13_pop.md

# 13_pop · 1962 波普（利希滕斯坦漫画格＋沃霍尔四宫格）

文件：`scenes/13_pop.js`（约 230 行）。性能：warm 平均 6ms、最大 9ms，首帧≈45ms；确定性通过；lt 0.34→0.46 运动差分 11.6% 像素。片中停留 0.47s（T12 黄闪电网点化转场 0.16s）。

## 管线
1. **本戴点 = `createPattern`，零成本**：一个 pitch×pitch 的小 tile 画 4 角 + 中心 5 个圆 = 45° 网格（对角间距 pitch/√2）。墙：pitch 24、r5.6、蓝 `#2f5cc8` 底白（对角 17px，与原片 FFT 量的 17px 周期一致）；皮肤：pitch 13、r3.3、红 `#e2483c` 底肤色 `#fae0cc`；黄地：pitch 14 r2.2 α0.18 隐约印刷点。皮肤用 `fillStyle = pattern; fill(path)`，比 `PAINT.halftone`（逐点 getImageData）快两个数量级，而且图案对齐屏幕坐标、不会随角色移动「游泳」。
2. **底版全缓存 `pop_bg`**：漫画格外框 6px 黑；白踢脚线 754–792（上下 6px 黑线）；黄地 796→990/1003（地平线略斜）；红带；MEANWHILE...（`Bangers-400` 46px，黄底黑框 5px）；沃霍尔白画框＋窗台蓝线；蓝椅；纸面颗粒。
3. **所有角色都是「粗黑描边 5px + 平涂」**，`ink(c, path, fill, lw)` 一个函数到底；高光用白色粗短线；阴影用 `hatch()`：椭圆 clip 内画 10px 间距、3.5px 宽的黑斜线。

## 母题动画
- **沃霍尔四格换配色**：4 套配色（底/脸/下半脸/眼影/口红），`step = floor(lt·11)`（≈每 5.5 帧换一次，原片 601、605/606、612 帧换），格 i 用第 `(i+step)%4` 套。猫脸 = RIG.smooth 的 9 点头型 + 下半脸椭圆 + 右侧黑块（丝网错版的黑影）+ 眼影/口红/鼻/胡须；右上格两道白色玻璃反光。
- **思考泡泡三点依次闪**：原片「点1 612–615、点2 614–617、点3 616–618 帧」→ 每 12 帧一循环，点 k 在 `((f-2k) mod 12) < 4` 时亮（r20、上跳 6px），否则 r12。泡泡 = 10 个圆先统一描 11px 黑再统一填白（并集轮廓的最省写法）。
- **WIGGLE WIGGLE 爆炸框抖**：30fps 卡点 hash 抖动 ±8px/±6px/±0.03rad；外层白爆炸（14 尖，半径 128/178 带随机）+ 内层黄爆炸 + 两行 `Bangers-400` 82px 红字（12px 黑描边 + 4px 黑投影）；外围 10 根黑三角动作线长度 `0.85+0.25·sin(40lt+2i)` 脉动。
- **猫扭屁股准备扑**：用 RIG.cat 的锚点做时代化变形——趴低：身体用 10 点自定轮廓（以 `K.box` 为原点），头 `K.headC + (22,104)` 压低贴身，前爪白椭圆往前伸；扭：`wig = sin(lt·2π·6)·16`（6Hz，0.47s 里 ~3 次），点的权重 `clamp((560-x)/140)` → 越靠屁股位移越大，并同时上翘 `|wig|·0.6`；条纹、尾巴跟同一变形走；屁股旁三道弧形动作线跟着 wig 移动。
- **少女端杯**：RIG IK 端杯；杯 = 白杯 + 蓝斜条纹 + 咖啡；热气两条 14Hz 抖动的黑波浪线。

## 少女（利希滕斯坦）
- 金色大波浪：发团（19 点 smooth，后缘 `sin(2.1i+4t)·14` 鼓包）＋ 7 个卷团圆（r30–48，沿后缘排），**先全部描 10px 黑、再全部填黄 = 并集轮廓**；每个卷团里一道 4.5px 黑 C 形弧 + 一道深金 `#d9a514` 弧 = 利希滕斯坦那种雕塑感卷发；5 条黑色 S 发丝、2 道白高光。
- 皮肤（脸、颈、手、腿）全部红本戴点；红裙（截到膝，裙摆 clip 用曲线不是矩形）+ 白高光条；两条点点腿 + 红高跟（7 点多边形）；大眼（白眼 12×8.5、蓝虹膜 r7、高光点）+ 3 根粗睫毛 + 眉毛上移 5px；红唇放大。

## 色板
黑 `#141414`；纸 `#f3eedb`；蓝 `#2f5cc8`；黄 `#f7d52c`；红 `#d8232a`/`#a8161c`；白 `#fbf8ee`；皮 `#fae0cc` + 点 `#e2483c`；金发 `#f8d62c`/`#d9a514`；猫 `#f39a2c`/`#c4561a`；沃霍尔底色 `#9ccf3a/#e0359a/#2fc0b0/#f08a2a`。

## 踩坑
- 猫头按 RIG 原位置画会悬在趴低的身体上方（空一截），趴姿下头要下移 ~100px 压进身体。
- 头发第一版只是一整片带轻微波浪的黄色，远看像披了块布；利希滕斯坦的金发辨识度来自「卷团 + 黑色 C 弧」。

## 仍可改进
- 原片少女有泪珠和白领子（经典利希滕斯坦哭泣女孩），设定稿去掉了，我也没加；想更「漫画」可以加一个对白框。


---

## FILE: references/风格配方/14_8bit.md

# 14_8bit · 1985 8-bit 像素游戏

## 管线
1. **整幅在 240×135 低分辨率画布上画**（1 低像素 = 8 屏幕像素，原片实测像素块就是 8px），最后 `imageSmoothingEnabled=false` 一次性 `drawImage` 放大 8 倍。
2. **背景逐像素 `fillRect`**（缓存 `8b_bg`）：十字点纹墙＝6px 网格、隔行错 3px 的 3×3 十字；木地板条 y=106–113，每 24px 一道黑缝；砖块 16×6＋1px 缝，隔行错 8，上沿和左沿一行米色高光（`#fbe2a6`）。窗里天空用 3 档蓝（`#0856ef / #47c4f8 / #aae9fb`），交界 ±0.05 的带子做 `(x+y)%2` 棋盘抖动——这是 NES 做渐变的唯一办法。
3. **角色＝RIG 路径缩到低分辨率填色 → spriteize**：每个部件单独一层（远侧手臂 / 身体腿 / 头发 / 脸 / 刘海 / 近侧手臂；猫身 / 猫头），每层：
   - `getImageData` → alpha < 110 直接透明（去抗锯齿）→ 其余量化到 14 色角色调色板（最近色）；
   - 外轮廓描 1px 黑边（透明像素的 4 邻域里有不透明像素就涂黑）。
   **分层描边是关键**：只描一次整体外轮廓时，头发/脸/手臂糊成一块；每个部件单独描边才有 NES 精灵那种内轮廓。
4. **五官全部逐像素点**（眼 1×2 黑＋眉，猫眼 2×2 黑＋左上 1 白高光，粉鼻 1px，腮红 2×1），用 RIG 锚点 `/8` 取整定位。
5. **马克杯不用 RIG.drawCup**：AA 路径缩到 6px 宽会糊，直接在低分辨率上画 6×5 白杯＋两道红条＋3px 把手，跟着 `G.cup` 走。
6. **HUD 在全分辨率画**：`PressStart2P` 48px（字体 1 像素 = 6 屏幕像素，64px 太宽会让 WORLD 1-1 撞上苹果图标），8px 黑投影；猫头/心/苹果图标是字符串位图，每格 8×8。

## 牛仔裤
RIG.girl 是长裙，8-bit 版用两段 `RIG.taper`（髋 `G.hipSeat`→膝 (1222,724)→踝 (1214,872)，宽 92/76/56）画蓝裤，远侧腿深一档 `#0838a8` 错后 26px；白球鞋＋一道红条。

## 小循环（片中只停约 0.23s ≈ 11 可见帧，全部做成步进动画）
- 猫尾：15fps 四姿态循环 `[-0.55, 0, 0.55, 0]`（RIG.cat 的 tail 参数），像素动画的「几张图交替」。
- HUD 心闪：lt 0.16–0.23（≈ 630 帧）每 2 帧一换：满心变白、空心变满红。
- 盆栽抖：同一窗口里叶子整像素 `[0,1,0,-1]` 偏移。
- 问号块顶出金币：lt 0.06–0.22 半正弦上 9px 再落回。
- 窗外云 2 帧左移 1px；像素热气三列 1×2 点、30fps 每帧上移 1px、6px 循环。

## 踩到的坑
- RIG 猫头顶到 y≈535，会压住窗台（窗到 y=590）。这是共用骨架的位置，没挪；8-bit 黑描边让重叠更显眼，但转场依赖标准构图，保留。
- `spriteize` 读的是非预乘 RGBA，别再除 alpha。
- 性能：热帧 2.5–6ms，冷启动 11ms。


---

## FILE: references/风格配方/15_raytrace.md

# 15_raytrace · 1993 早期光线追踪 CGI

不用 3D 引擎，靠 2D Canvas 的「着色约定」假装是渲染器出图。

## 塑料着色（每个部件都过一遍）
`plastic(c, path, base, hx, hy, R)`：
1. 底色填充；
2. 以高光点 (hx,hy) 为心、半径 R 的径向渐变：0→白 .55，0.28→白 .06，0.62→透明，1→深紫 `rgba(10,0,30,.42)`（边缘压暗＝体积）；
3. 环境反光：`lighter` 叠一圈 `rgba(70,150,150,.28)` 的描边，宽 0.18R，向左偏 0.04R——墙是青绿色，反光就是青绿色；
4. 一颗硬边白色椭圆镜面高光（0.16R × 0.09R，透明度 .85）。这一笔最像 90 年代 Phong。

肢体用 `cyl()`：渐变横跨肢体法线方向（暗 .25 → 白 .5 窄带在 22% 处 → 暗 .45），再沿 20%–75% 画一道白色细高光线。
少女用 RIG.girl 的 Path2D（长发），裙子换成蓝色塑料圆柱腿＋膝盖球关节，肩膀加球关节——就是「玩具人偶」的关节感。
RIG 的猫身是折线，塑料感会露出棱角：先 `RIG.smooth(K.bodyPts)` 再着色。虎斑用 `filter: blur(2px)` 画成「印在塑料下面」的软条纹。

## 场景
- 墙：径向渐变 `#7dbcb9 → #64a6a6 → #3f8285`，光源在窗的位置；窗的投影 `blur(10px)` 偏右下。
- 窗外：粉紫渐变天（`#a24cc4 → #df62ae → #f5a08a → #f8c070`），两层山，山体上叠 28×26 的粉色线框网格（早期 CG 的 wireframe 地形），雪顶是锯齿三角。
- **地面**：逐像素透视棋盘，消失点 (960,480)，`X=(x-960)/dy, Z=1/dy`，格子 TX=0.27、TZ=0.00029，2×2 超采样抗锯齿，近墙 140px 内加 35% 雾。缓存，冷启动整场 53ms。
- **反射**：物体层（椅/桌/少女/猫）画在离屏层，`translate(0, 2*906); scale(1,-1)` 镜像、`globalAlpha .34` 画进地面裁剪区；道具各按自己的接地线镜像（锥 780、紫环 846、铬球 800），并**先画到独立层再整体半透明**——否则紫环的 140 颗小球各自 .34 叠加会变成不透明。
- 玻璃桌：半透明绿椭圆＋厚边＋白描边，一条斜向反光每秒滑 260px。

## 小循环（0.23s 内要看得见）
- 紫环：140 颗球沿圆环排布，绕竖轴以 7 rad/s 自转、倾斜 0.35，按深度排序画（先一层暗紫底让球连成管，再逐颗径向高光）。0.23s 转 1.6 rad，从正面转到侧面，非常明显。
- 铬球：每帧逐像素环境映射（反射向量向下→棋盘，向上→粉紫天＋一条窗光），棋盘 u 坐标随 `t*4.5` 平移＝在转；菲涅尔边缘提亮。直径 104px，每帧 <2ms。
- 镜头光晕（`lighter`）：日芯辉光 170px 以 23 rad/s 脉动 ±8%；12 道星芒以 1.6 rad/s 旋转；水平长条光 960px；5 个鬼影（圆＋六边形）沿「太阳→画面中心」直线排布、随 `sin(t*5)*0.03` 滑动。
- 猫眼绿光：`lighter` 径向渐变半径 46px，以 18 rad/s 脉动 ±25%。
- 端杯（choreo.cup）、甩尾、眨眼、热气照常。

## 坑
- 转场 wireframe 用新画面第一次出现时的帧算边缘并缓存（`once('edges')`），所以 lt≈0 那一帧要完整——别在 lt=0 留空白或淡入。
- 性能：热帧 23ms，冷启动 53ms。


---

## FILE: references/风格配方/16_2026.md

# 16_2026 · 2026 扁平矢量插画 ＋ 全片笑点收尾

所有表演用**全片帧号 `F = t*60`** 写，关键数字逐条照抄 `../拆解/分镜表.md` §4，方便和原片逐帧对表。
对照接触表（左原片｜右复刻）：`../渲染/16_2026/cmp_E1…E4_*.jpg`，片段 `clip_2026.mp4`（10.8–15.06s）。

## 画风（Dribbble 扁平＋颗粒）
- 纯色块、无描边；体块只靠「同色系深一档的色块」分（毛衣亮面斜块 `#f08b7d`、猫大腿 `#f3ad4c`＋一道深色弧边）。
- **颗粒点彩 `stipple()`**：在形状里撒 2px 方点，密度是位置函数——粉圆 `0.12 + 0.75·clamp((y-cy+120)/420)`（越往下越密），淡紫块往右下密，太阳往右下密。静态部分全进缓存 `fl_bg`。
- 角色层画完后用一张静态颗粒纹理 `source-atop` 叠上（5% 暗点 α70、3.5% 亮点 α90），颗粒只落在角色身上。
- 光锥：26000 个点、宽度随 y 线性 56→150、透明度随 y 衰减、靠中心更密，缓存成 340×420 贴图，跟吊灯一起绕 (1010,0) 摆。

## 少女（RIG 基础上自写姿势）
- 躯干/颈锚点：`RIG.girl({s:1.12})`；头部再调一次 `RIG.girl({s:1.344, dy:43.7})`——相当于头部围绕颈点放大 1.2 倍，扁平插画的大头比例。脸、刘海、后发、丸子、眼/唇/耳锚点都取自它。
- 手臂：`RIG.ik2(肩, 目标, 150, 140, -1)`，三套目标点按进度混合：打字（两手在键盘上以 22 rad/s 交替起落 7px）→ 摸猫（688–704，近手在猫背上画小圆）→ 惊呼（791–798，`ease.outBack` 举到下巴前，手指张开）。
- 表情：闭眼弧＋上扬嘴（<686）→ 圆点眼＋高光、小 o 嘴（686 起，o 用 outBack 弹出）→ 大眼＋大张嘴＋舌头（791 起）→ 838 帧后改成挤眼「<」（原片终帧也是闭眼）。
- 紧张线：3 道，从头顶前上方放射，长度 outBack 弹出；颜色 793 淡粉 → 796 全红（RGB 插值）；830–888 每 2 帧随机抖 ±2.5px，头部同步抖 ±2px。
- 裤腿/袜/鞋自画（RIG 是长裙）。

## 猫（姿势库 + 插值）
每个姿势是一组局部关键点（朝右、原点＝质心）：身体 10 点、白胸 6 点、大腿椭圆、背纹 3 段、头、两前腿、后腿、尾巴 4 个贝塞尔点、gy（脚底到质心）。
姿势：`SIT_F`（地上坐，从原片 10.95s 量）、`SIT_T`（桌上坐，原片朝左实测后镜像成朝右存）、`LEAP`（水平拉长）、`LAND`（前爪向下）。`mixPose` 逐数值 lerp。
变换：`translate(质心) → [绕脚底 或 绕质心] rotate → scale(dir·sx, sy)`，挤压拉伸都绕脚底，所以蹲下时脚不离地。

| 帧 | 表演 | 做法 |
|---|---|---|
| 657–661 | 预备下蹲 | sy 1→0.86、sx 1→1.07，头低 8px |
| 661–664 | 蹬地 | 切到「绕质心」、rot→-0.75、sy→1.12（拉长），姿势混 45% LEAP |
| 662–684 | 弧线 | 质心用分镜表 12 个实测点 Catmull-Rom；rot = 切线角×0.8，679 起逐渐放平；670–676 sx→1.12 / sy→0.9 |
| 664–672 | 起跳烟尘 | 4 团米色圆往外扩、变淡 |
| 684–690 | 落桌挤压 | 混 LAND，sy 0.86→0.70，sx→1.18，脚底钉在 y=628（笔记本面） |
| 690 | 翻面 | 压到最扁的那一帧 dir 从 +1 跳 -1（限帧动画的 snap，比 2–3 帧的「纸片翻转」干净） |
| 690–698 | 坐起 | 混到 SIT_T；sy 0.96→1.07（694 过冲）→1.0 |
| 685–689 | 笔记本盖被压上 | 屏幕绕铰链转 -1.91→0.02 rad；「•••」输入气泡缩没 |
| 724–812 | 盯杯子 | 身体绕脚底前倾 0.08 rad，瞳孔左移 4px |
| 744/766/786 | 三次拍杯 | 每次：预备 7 帧（爪抬到胸前）→ 击出 4 帧 → 停 4 帧 → 收 8 帧；前倾量 = 0.1+0.28·clamp(肩到杯沿距离)，越远越趴 |
| 835– | 得意 | 闭眼弧＋大腮红；856–875、886–892 换 ∩∩ 开心眼 |

**拍杯对准的关键**：先按世界距离算前倾、施加前倾变换，再用 `c.getTransform().invertSelf().transformPoint(杯沿)` 把杯子右沿换回局部坐标当爪子目标。直接按未前倾的坐标算，前倾 0.38 rad 后爪子会往下偏 60px 戳进桌面。

## 杯子与碎裂
- 杯子 x：分镜表 16 个实测点线性插值（744:981 … 796:801）；790–796 开始外倾 -0.12。
- 坠落 796–815：9 个实测中心点 Catmull-Rom（实测重力≈1.75px/帧²），旋转 `-0.12 - 2.3·q^1.3`；身后 6 颗咖啡滴取杯子过去 1.3 帧间隔的位置、越早越小。
- 815 落地：7 道冲击放射线 8 帧淡出；两块大碎片用分镜表三点（818/824/834）拉格朗日抛物线，834 落地后停住；9 颗小碎屑抛物线、各自落地高度 893–911 停住；咖啡渍宽 818:140 → 822:220 → 826:235（ease.out）；两圈灰涟漪扩到 560/460 宽、838 前淡出；把手半圆＋茶包标签留在地上。
- 拍杯动线：杯子右侧 3 道短线，击中后 12 帧外扩淡出。

## 环境二次动作
- 吊灯：`damped(F, 686, 0.055rad, 周期26帧, 衰减22帧) + damped(F, 830, 0.045, 22, 20)`，光锥一起摆。
- 植物：`damped(F, 697, 0.035, 22, 18)`（晃）+ `damped(F, 821, 0.05, 9, 26)`（抖，周期短）；龟背竹每片叶再加一点相位不同的自摆。
- 云 15px/s 左移（0.25px/帧）；小飞机 177px/s 拖虚线尾迹（12.0s 在 x≈440、13.75s 在 x≈750，对上原片）；太阳光芒 0.35 rad/s 转；17 个装饰符号 4fps 沸腾（±1.5px、±0.09rad）。

## 签名
`window.SIGNATURE || 'Opus 5.5'`，Caveat-600 64px 缩放到宽 236px，起点 (1614,1032) 微倾 -0.03；书写前沿 x 用分镜表 842:1606 → 870:1868 逐帧插值，`clip` 揭示；下划线 24 段、线宽 3.4→1.4 渐细，同一个前沿一起画出。

## 性能
热帧 5–12ms，转场首帧（含缓存构建）31–64ms。


---

## FILE: references/风格配方/17_ink.md

# 17_ink · 中国水墨写意（八大山人／齐白石）

> 来源：迁移测试 A（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/17_ink.js`。

实验时的文件名 `scenes/01_ink.js`（313 行）。帧差 0.45↔0.9s 为 3.3%（阈值 24），相邻帧中位 0.62%，没有静止帧对。

**管线**（和 09 标杆相反：纸是底，墨只加不铺）。开场 `lt += 0.12`，第 0 帧已经落下前几笔，不是一张白纸（审片指出白纸首帧不能当封面）。
宣纸（缓存）→ 晕染层：淡墨远山、朱日 → 雾带（纸色模糊椭圆横移）→ 掠过的小鸟 → 静态笔触：窗、案、地线，写完缓存 → 竹枝（个字叶）→ 挂轴里的齐白石虾 → 猫：赭石晕染＋焦墨 → 少女：花青晕染＋白描＋衣纹 → 热气游丝 → 钤印。

**宣纸**
`P.texture('#efe6d0', scale .0025, amt 9, grain 7)`。上面叠 2600 根纸纤维短弧：一半褐色 α.05–.13，一半亮色 α.12–.27。再加径向暗角，到边缘 α.22。

**毛笔 `brush(c, pts, {w, tone, dry, reveal, bristles, head, tail})`**
- 点列先 Catmull-Rom 加密，再按 4px 等弧长重采样（`KIT.resample`）。不重采样的话，飞白噪声的频率会随笔画长短变化。
- 笔压：`prof(q) = smoothstep(0,head,q) · (1−0.7·smoothstep(1−tail,1,q)) · (0.85+0.15·noise)`。
- 湿笔芯：整笔都用 ribbon 填，宽度 `w·prof·(1−0.85·dry·q^0.8)`，α 为 tone×0.72。越往后越细，表示墨在用完。
- 笔毛：每根一条**连续**折线，横向偏移 ±0.475w·prof。噪声 `noise(k·1.9, i·0.09)` 低于 `dry·q^1.2·0.95+0.05` 时断开，露出的纸就是飞白。
- 坑：第一版按「每一小段单独 stroke＋round cap」画笔毛，接头处叠出一节节深点，看起来像竹节或麻绳。必须改成每根笔毛一条连续 path、butt cap。
- 参数：窗框 w14–18、dry .45–.6；案面 w22；衣纹 w4–6、dry .3–.4、tone .78；地线 w5、dry .85、tone .35。

**晕染层 `washLayer`**
- 形状先画在 scratch 上，再用 multiply 合到纸上，分两遍。
- 外晕：`blur(halo·(0.4+grow))`，α 为 haloA·grow。
- 本体：`blur(blur·(1.6−0.6grow))`。
- grow 按 lt 从 0 走到 1：开场是从无到有洇开，之后外晕继续慢慢变宽，这就是「墨在纸上晕开」。
- 少女 halo 12、α.6；猫 halo 9、α.78；远山 halo 14。

**留白**
- 猫的白色部分（口鼻、胸、爪）用 `destination-out` 从赭石层里挖掉，露出纸色。这比画白色更有水墨味。
- 少女的交领内衫也这样挖掉。
- 面部用纸色填，再用 1.8px 焦墨白描勾。

**色**
- 墨 `[16,14,12]`，用 tone 分出五色（焦 .9／浓 .8／重 .6／淡 .35／清 .15）。
- 赭石（猫）`#c47a3c`；花青（衣）`#6f8aa0`、广袖 `#7d97ab`；藤黄（金发）`rgba(226,170,52,.75)` multiply。
- 胭脂红只点三处：腰带、发簪珠、点唇，用 `[190,40,40]`。另有朱日 `#d8553f`、钤印 `#c4281e`。

**母题动画**
- **开场写出**：lt 0→0.45，每笔 `reveal = ss(d, d+l, lt/0.45)`，按窗、案、竹、猫、人的顺序依次写出。
- 竹：分节淡墨主枝，绕 (835,70) 摆 `sin(2.9t)·0.11`，越往枝梢越大。5 组个字叶各 3 片（L110、w15），翻动 `sin(7t+g)·0.2`。
- 雾带：4 条纸色椭圆，blur 14、α.72，以 150–270px/s 横移，远山时隐时现。
- 八大式小鸟：从窗右侧以 420px/s 掠过，翅膀两笔，每秒约扇 8 次（`sin(52·lt)`）。
- 齐白石虾（挂轴里两只，1.45 倍）：6 节淡墨节＋头胸甲中间一笔焦墨，两长两短须做行波，三节长钳，身体弯曲 `sin(7t)·0.12`，沿曲线游动。
- 八大白眼：猫的瞳点顶到眼眶上方，「白眼向天」。
- 钤印：lt 0.3–0.4 从 1.5 倍压到 1 倍，multiply 盖上；白文「白石」。

**坑**
- 静态笔触在写出期间实时画，写完一次性缓存成 `ink_static`，否则每帧要画几千根笔毛。
- 小鸟第一版的路径穿过竹叶丛，看不见，改到雾带上方 y≈470 才读得出来。
- 晕染用的是 multiply，透明，所以窗台墨线会透过猫的耳朵，桌腿会透过裙子，审片读成「层级错了」。修法是在猫和衣裙的剪影里先补一层纸色（clip 后 drawImage 纸），再上晕染。这等于在纸上「先留出这块地方」。


---

## FILE: references/风格配方/18_klimt.md

# 18_klimt · 克里姆特金色时期（1907）

> 来源：迁移测试 A（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/18_klimt.js`。

实验时的文件名 `scenes/02_klimt.js`（223 行）。0.45↔0.9s 为 32.9%（主要来自流光），相邻帧中位 0.40%，但 48 对里有 14 对几乎静止（见 ②-2）。

**管线**
金箔墙（缓存）→ 金粉四角星闪烁（lighter）→ 窗《白桦林》点彩 → 黑白方格金框 → 花毯地 → 霍夫曼黑白方格桌 → 斜向流光（在角色之前画，角色自然挡住）→ 猫 → 少女金袍（纹样层按剪影 source-in）→ 写实的脸与手 → 花冠 → 金袖、金杯 → 金色热气。

**金箔**
- 逐像素：`f = 0.5 + fbm(x·.004)·0.55 + noise(x·.003, y·.08)·0.5 ± 0.05`，在 `[120,78,18]→[196,148,52]→[246,216,128]` 之间插值。
- 每 96px 画一条极淡的方块接缝，表示一片片贴上去的金箔。
- 墙：金箔 × 480×270 小 fbm 图放大后 multiply（褐金斑驳，像《吻》的底），再撒 9000 颗金粉、暗粉。

**纹样（金袍）**
- 150 个随机点，分四类：
  - 同心圆三色（30%）：红白蓝、蓝金红、紫白金；
  - 深褐底金螺旋（32%），每个按 ±3rad/s 转；
  - 荷鲁斯式眼形纹（22%），轮流眨：`sin(2.2t+φ)>0.86` 时闭上；
  - 白点簇＋红心（16%）。
- 下摆另有 60 块黑白竖长方块，金描边，这是《吻》里男子长袍的语言。
- **平面装饰对写实脸**：脸、手用径向渐变表现体积（高光 `#fbe8da` → `#f0cfb8` → `#d8a88c` → 边缘 `#b88068`），模糊的腮红和眼窝阴影，只有 1.2px 淡轮廓。金袍有 3px 深色描边。这个对比就是克里姆特。

**其它**
- 窗《白桦林》：2600 个秋叶色椭圆点，6 根白桦树干带黑斑；落叶 14 片翻面下落。
- 花毯：260 朵同心圆花，越近越大（6→20px），点头 `sin(4.2t+φ)·0.18r`。
- 流光：520px 宽、α.24 的亮带，`transform(1,0,−0.45,1)` 斜切，lighter，在 1.15 秒内**匀速**从 −200 扫到 2300。
- 金粉：420 颗，`sin(t·sp+φ)>0.55` 时出四角星。第一版星太大，像圣诞装饰，后来半径从 `s·(1+2.2a)` 改为 `s·(0.6+1.1a)`。

**坑**
- 逐个纹样 `source-in` 会把彼此清掉，见 ②-7。
- 流光 α 到 .38 时像镜头眩光，压到 .24。
- 第一版相邻帧有静止段：眨眼是间歇的，流光是软渐变。加了三样之后，静止帧对从 20/36 降到 0/36：
  - 34 片金箔碎片翻面飘落（150px/s，方片和圆片，金色渐变）；
  - 金粉以 26px/s 上浮；
  - 花点头幅度从 0.18 加到 0.35。
- 猫身上的金螺旋第一版连脸上也有，审片说「像起了疹子」，改成只在身体上、数量减到 46 个。


---

## FILE: references/风格配方/19_munch.md

# 19_munch · 蒙克《呐喊》式表现主义（1893）

> 来源：迁移测试 A（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/19_munch.js`。

实验时的文件名 `scenes/03_munch.js`（约 160 行）。终版相邻帧中位 2.27%，单帧 JS 侧大约 90–140ms。

**流线渲染器 `flowLines`（新）**
- 种子：24px 抖动网格，约 3600 个。每个种子判定区域（天、峡湾、山、墙、地板）。
- 沿「随时间扭动的方向场」积分，每区参数 [steps, step, width, α]：
  - 终版：天 [32,7,10,.78]、峡湾 [26,6,9,.78]、墙 [42,7,13,.5]、地 [32,8,12,.55]，每根另加 0–8 步随机。
  - 一根笔走 200–300px。
  - 历程：第二版是 [26,6,7,.85]，独立审片仍判「第一眼是梵高」，只好再拉长、加宽、减透明度。
- 越出本区就停，所以区域边界是干净的。
- **不描边、半透明叠色**：蒙克是薄涂长笔。第一版照搬梵高的「深色描边」，墙面成了一节节毛毛虫短笔，一眼就是梵高。去掉描边、步数从 10 加到 26 以后才对。
- 底下先铺同色系平涂（墙从 `#a8401e` 渐变到 `#5a1a14`），笔缝里露出来的是同色，不是黑。

**方向场**
- 天：`0.55·sin(x·.011 + y·.018 − 2.4t)`；
- 峡湾：绕 (620,470) 的切线；
- 墙：竖向 ±0.5 正弦扭；
- 地：指向消失点 (1000,640)。

**血色天空**
- 种子按「波浪化的 y」决定色带：`yy = y + 22·sin(x·.014 − 2.2t)`，带宽 28px。
- 7 色循环：`#e2541c #f08a24 #f4c03a #c8301e #e8743a #f6a63a #b82a1e`。
- 色带本身也在扭，这就是「天空在流」。

**整个世界在流动**
最后把整幅画按行位移 `9·sin(y·.012 + 4.2t) + 4·sin(y·.031 − 6t)`，再按列位移 `6·sin(x·.009 − 3.6t)`，带宽 4px，用 `KIT.warpRows / warpCols`。人、猫、桌都会一起晃，比单独画摇晃的线便宜得多。

**母题**
- 窗里：桥面斜纹、栏杆三条（随世界扭）、两个戴帽远人。
- 尖叫者：骷髅脸、双手捂颊、嘴张合 `7+2sin(9t)`，身体摆 `sin(3.2t)·0.12`。
- 桌、椅腿是抖动的波浪线。
- 少女：1890 年代挪威深色长裙＋白领，黄绿脸影（blur 8 的 `rgba(120,150,70,.4)`），9 绺长金发做行波 `sin(9q − 7t)`。
- 猫嘴微张，像被画外的尖叫传染了。

**角标**：文字画进离屏，再按行正弦扭。字体不要用 Kalam 这类漫画手写体（审片说出戏），改用 IMFellEnglish。

**坑**
- 整幅行列位移以后，左右边缘会露出暗色缺口。`KIT.warpRows/warpCols` 加了 margin 参数：每行多拉伸 2×margin 像素，margin 要大于等于最大位移。
- 线稿模式下举杯的手臂会被躯干线穿过，用 `KIT.nearArm` 重盖（见 ②-16）。


---

## FILE: references/风格配方/20_dunhuang.md

# 20_dunhuang · 敦煌壁画（莫高窟·盛唐）

> 来源：迁移测试 A（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/20_dunhuang.js`。

实验时的文件名 `scenes/04_dunhuang.js`（215 行）。0.45↔0.9s 为 6.6%，相邻帧中位 1.98%。

**管线**
土红地仗（缓存）：`P.texture #a5452f`、dark `#7a3020`，加稀疏褪色团花，顶部卷草边＋三角垂幔（青绿白红交替＋金珠）→ 窗＝石青天：祥云、飞天 → 卷草纹窗框 → 莲花砖地（缓存）→ 壸门低案、油灯 → 猫 → 少女（唐代供养人）→ 热气卷云 → 天花 → 罩层。

**线与色**
- 铁线描：等宽 2.6px，色 `#5a2414`。脸用更红的 `#8a3a24`。
- 矿物色：土红 `#a5452f`、石绿 `#3f8f6e / #6ab08e`、石青 `#2f5f8f / #5a86b0`、白 `#ecdfc4`、金 `#d8b05a`。

**唐装**
- 间色裙：红底，斜梯形绿条，每 44px 一条，向下随 x 发散。
- 石青短襦、白交领、高腰红带。
- 高髻：在 headTop 上方叠两个椭圆，加金钗和三朵簪花。
- 面妆：花钿（额头四瓣红花）、斜红（太阳穴一道红弧）、点唇、蛾眉。
- 茶盏是越窑青瓷。

**披帛 `shawl(pts,w)`**
- 行波点列 → ribbon，加白色虚线描花和红点。
- 背后一段：`x = back + 230q + 64q·sin(4.2q − 5.5t)`，末端 30% 向上扬。
- 前段绕臂垂下。
- 坑：第一版横向摆幅只有 18–34px，又几乎竖直，看起来像椅子的竖杆。横向位移要到 200px 以上，加上末端上扬，才读得出是飘起来的帛。

**飞天**
- 横卧朝左，1.35 倍，以 300px/s 飞过窗。
- 三条飘带做行波，其中一条从肩起弧过头顶再甩到身后，这条大弧是飞天最有辨识度的形。
- 头光、发髻、托花盘。
- 祥云是圆团＋渐细云尾，以 40–76px/s 漂。

**罩层（做旧）**
- 整体 `saturation` 混合 α.3 褪色，再 multiply 一层浅土纹理 α.5。
- 逐像素剥落：`fbm(x·.0032)+0.12·noise(x·.03) > 0.3` 处露出白灰地仗 `#d8c6a2`，0.28–0.3 是剥落边缘的暗线。
- 两张脸附近设为保护区，不剥落。
- 500 条龟裂随机游走，顶部 380px 烟熏渐变。
- 坑：
  - 剥落噪声频率用 .006 时，出来的是满屏芝麻斑，像污渍。降到 .0032 并提高阈值后，才是一块块的剥落。
  - 终版把猫 (380–720, 530–920) 和少女 (1070–1530, 240–950) 都设成保护区，只剥背景。
  - 斜红 α 降到 .32，否则像伤疤。
  - 飞天的头光第一版是实心绿圆，读成「游泳圈」，改成 α.28 半透明加细线。
  - 猫用 `#c8843a` 时，叠上褪色就成了褐黄色，改成 `#e08a3a`；再加 `look: sin(2.6t)` 转头，呼吸加大 2.5 倍，不然整段只有尾巴在动。

**母题动画**
- 天花：30 片四瓣花，旋转并翻面下落。
- 油灯：火苗 `1+0.12sin(17t)+0.08sin(29t)` 跳动，加光晕。
- 颜料片：10 片从剥落边缘脱开，翻转、抛物线下落。
- 猫的项圈小铃摆动。


---

## FILE: references/风格配方/21_kusama.md

# 21_kusama · 草间弥生无限波点

> 来源：迁移测试 A（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/21_kusama.js`。

实验时的文件名 `scenes/05_kusama.js`（124 行）。0.45↔0.9s 为 17.3%，相邻帧中位 2.98%，JS 侧 4–28ms。

**蠕动的点**
- 所有点的半径乘同一个「从猫出发的行波」：`wave = 0.82 + 0.28·sin(dist·0.012 − 6t)`。
- 整个房间的点从猫的位置一圈圈胀缩，像在呼吸。这一个函数就让全屏都活了。

**点的布置**
- 墙：大点（30px，间距 104）＋小点（10px，错位）两套六角网格，各带 ±25–50% 抖动。每个点是轻微椭圆加随机转角，像手画的。
- 地板：9 行，越近越大（6→28px）、越疏，压成 0.42 的椭圆做透视。
- 红裙白点 13px、间距 52，按 46px/s **顺着裙子往下爬**（clip 到裙子剪影，y 偏移取模）。
- 猫：橘色区白点、白色区红点，各自往下爬。
- 脸颊上也画了一个红点（草间的身体彩绘），头上是红底白点蝴蝶结。

**无限镜屋（窗）**
- 3D 格子灯：13×7×3，6 色。z 以 0.3/s 循环飞向镜头，透视投影 F150。
- 每颗灯是实心小核加 3.2 倍光晕，lighter 叠加。
- 坑：第一版灯随机散布、光晕很大，糊成了散景。规则格子＋小实心核才有镜面无限重复的感觉。

**黄南瓜**
- 5 瓣椭圆，绘制顺序是外 → 内。
- 每瓣按行排黑点：中列最大（9.5px），向两边、上下都缩小，点的大小也跟着行波变。
- 整体呼吸：缩放 `1 ± 0.025·sin(5t)`，以底部为轴。

**结尾「自我消融」**
- lt 1.0–1.26：红色覆盖层渐显，全屏 120px 六角点阵从猫的位置一圈圈胀到 0.47 倍间距。之后约 0.15s 只剩点阵在轻轻呼吸，给结尾一个落点（审片指出第一版没有停留帧）。
- 最后一帧停在红底白点的点阵上。
- 坑：第一版让点无限胀大，结果是白屏。半径必须封顶，最后停在点阵，不能停在纯色。
- 坑：裙子和墙都是红底白点，少女在画面里会溶解掉。终版把少女轮廓线加到 4.5px，猫白色区域的红点去掉，保住橘白分界。


---

## FILE: references/风格配方/22_constructivism.md

# 22_constructivism · 1924 俄罗斯构成主义海报（罗德琴科 / 李西茨基）

> 来源：迁移测试 B（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/22_constructivism.js`。

实验时的文件名：`scenes/c1_constructivism.js`（约 175 行）。每帧中位 5ms；帧差 3.6%。

**管线**
1. 底版全缓存 `cs_bg`：米白旧纸（`P.texture` `#e9dfc4`，dark `#d9c9a4`）→ 左侧斜黑条（rotate −0.5）、红方块（rotate 0.26）、5 行「正文」黑条 → 右侧细斜线、红圆点、黑竖条里竖排几何字「ЧАЙ」→ 人物头后大黑圆（中心 (1330,395)，r 215）→ 斜红地面 (0,905)→(1920,856)，上沿一道 12px 黑线 → 窗 → 黑桌（红边、斜撑）→ 黑块凳。
2. **窗＝照片拼贴**：先在离屏画灰度「照片」（天空渐变 `#5e5e5e→#e8e8e8`、径向白云、暗色厂房剪影、烟囱），再用 `halftone()` 网点化（cell 7，gain 0.8）；舒霍夫塔用清晰黑线画在网点上面（五节双曲面，每节两组各 18 条直母线，相位差 ±1.1rad，背面 sin<−0.2 的省掉），这正是「照片＋手绘」拼贴。
3. **皮肤＝网点照片**：脸、颈、手先画灰度渐变（前亮后暗，`#fafafa→#9c9c9c`）到离屏，再网点化（cell 4.6、gain 0.74、45°）。网点下垫米白，外圈先描 7px `#fbf7ea`，这一圈就是照片剪下来的白边。五官用清晰黑笔补，嘴唇手工上红。衣服全是剪纸平涂＋3px 黑线；阴影用 `shadeDots()`，在路径内按函数落网点。

**关键函数**
- `halftone(c, src, bx,by,bw,bh, cell, col, gain, ang=π/4)`：在旋转网格上采样 src 灰度，点径 = cell·gain·√(1−L)，只落在 alpha>128 处。**所有点并成一条 path、只 fill 一次**。脸部约 3000 点，耗时 <2ms。
- 几何西里尔字：5×7 模块，每个字母是若干矩形或多边形（Й 的斜笔是四边形，短音符是上方一个小矩形）。**每个部件单独 fill**。

**母题动画**
- 李西茨基红楔刺入黑圆：顶点沿 0.34rad 轴线往返，`70·(0.5−0.5cos(2π·1.6·lt))`。
- 黑圆外的红虚线环：dash [46,22]，`lineDashOffset = −260·lt`。
- 塔顶无线电波：4 道红弧，`r = 18 + ((1.4lt + k/4) mod 1)·230`，α 和线宽随相位衰减。
- 地面标语「ПЕЙТЕ ЧАЙ!」：逐字盖章（第 k 个字在 0.045k 秒起跳，0.12s 内从 1.5 倍缩回 1），之后整排波浪跳 `−10·max(0, sin(11lt − 0.8k))`；每第 4 个字是黑字。
- 头巾两条尾巴 `sin(9lt)·6` 轻摆；杯上热气是三条黑折线上行。

**角色**：共青团少女——红头巾（头部局部 13 点，前沿后移到能露出金色刘海，颈后打结两条三角尾）、白衬衫＋红领巾三角＋红袖口、深灰长裙（网点阴影）。猫用剪纸橙 `#e2741c`＋米白，10px 黑条纹，尾巴用虚线描边做虎斑，眼睛是方瞳竖条。

**色板**：纸 `#e9dfc4`；红 `#c8231c`／`#8f1711`；黑 `#151311`；米白 `#f4ecd6`；金发 `#e3b03e`／`#a87a1c`；猫橙 `#e2741c`。

**坑**
- 「Й」的短音符第一版画在字格上方（y=−1.7u）：竖排时被上一个字母盖住，地面标语里被裙摆盖住，审片读成「ЧАИ」。改成整个字画在 7 格内（И 部分下移 1.7 格），标语也改到角色之上画（海报字压人物）。
- 「А」第一版用两条反向斜腿＋横杠拼在一个 path 里，重叠处被 nonzero 抵消，竖排时读成「В」。改成逐部件 fill。
- 地面标语第一版基线压在 y=1060，字的下半截出画。按 `translate(x, 990)` 以字中心定位。
- 颧下阴影第一版太重，网点化之后像一片胡子。灰度源里的阴影 α 要比平涂时低一半。

**仍可改进**：罗德琴科更典型的是「人物照片＋喇叭形文字锥」。可以把热气换成从杯口放射出的红黑楔形字锥。

---


---

## FILE: references/风格配方/23_dali.md

# 23_dali · 1931 达利超现实主义（《记忆的永恒》）

> 来源：迁移测试 B（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/23_dali.js`。

实验时的文件名：`scenes/c2_dali.js`（约 235 行）。每帧中位 47ms（首帧 84ms）；帧差 4.6%。

**管线**
1. 底版拆成三张缓存，因为影子必须夹在中间：`dali_bg`（天、海、岩、地）→ 每帧画影子 → `dali_wall`（开窗的断墙残片＋枯枝）→ `dali_block`（石块桌＋凳）→ 软钟 → 角色。
2. **体积填色 `vol(c, path, x0,y0,x1,y1, a, b, occl, blur)`**：线性渐变填充，再在 clip 里用 shadowBlur 描一圈暗边做内阴影。全片无勾线，学院派的圆润感全靠这个。
3. **长影子**：把每个物体的剪影用剪切仿射投到地面，`setTransform(1, 0, −kx, ky, kx·yg, yg·(1−ky))`，yg 是该物体的着地线（墙 700、桌/猫 905、人 930）。所有剪影先画进一张离屏（纯黑），再整体以 α 0.55、blur 1.5px 叠上去，避免影子重叠处加深。用 clip 只留地面部分（y > 594）。`kx = 0.85 + 0.6·easeInOut(lt/1.2)`，影子在 1.2s 里明显变长。
4. **软钟 `softMap(o, sag)`**：圆盘局部坐标 (u,v) → 屏幕。v ≤ fold 的部分躺在台面上（y 压缩到 0.28–0.32）；v > fold 的部分垂下：`X = cx + u·(1 − flare·q)`，`Y = … + d·(0.62 + 0.3·sag) + 中央下垂高斯 + sin 波纹`。外框、表盘、12 个刻度、两根指针（沿映射采样成软线）、折线高光**都走同一个映射**。

**关键参数**：`flare = −0.12`，负值让垂下部分像软布一样往外摊开，下缘是圆的；正值会收成冰淇淋筒。drip 0.18–0.4。sag 在 1.2s 内从 0.1 → 1.4：第一版 0.35→1.0，审片说「钟没有明显在淌」。三只钟：窗台 R72、桌沿 R88、枯枝 R64（fold −34，大部分垂下）。指针转速 4.5–6.5 rad/s。

**母题动画**：三只软钟持续下垂、指针以不同速度转；地平线上的高跷象（四条细腿相位差 π/2 交替迈步，膝关节 0.52 高度处微弯，身体 14Hz 微颠，背驮方尖碑）每秒左移 70px；9 只蚂蚁绕橙色怀表做椭圆爬行；长影子变长；猫尾巴软化下垂（尾尖 y + q²·34）。

**角色**：西班牙少女，浅蓝长裙＋白翻领，金发髻，无勾线，体积靠渐变＋内阴影，五官是暗褐细线。猫用渐变橙，条纹用 blur 2px 的半透明笔（柔），眼睛用径向渐变；白胸改用平滑椭圆 (606,768) 40×92，不用 `K.white`。

**色板**：天 `#22407c → #5f88bd → #e9dcae`；海 `#8aa6b8 → #4f6f86`；岩 `#e8c27a / #9a6a34`；地 `#d2ad70 → #7a5129`；墙 `#f4ead2 → #cdbf9f`；钟金 `#f0d27c / #9a7426`，表盘 `#f6efd6`。

**坑**
- 影子第一版往观众方向投（ky>0 向下），全被画框底边吃掉。太阳要放在左前方低空，影子往右后方躺（y′ = yg − ky·(yg − y)）。
- 影子是投在地上的，必须画在墙和桌子下面，所以底版要拆层，不能一张缓存到底。
- 软钟 flare>0 加大 drip，就是冰淇淋筒。
- 这个计数器底色是深蓝天，原来设的深褐色字看不见，改成米白字＋深色投影。

**仍可改进**：人物还是偏矢量插画，可以加更细的高光和暗部反光；《记忆的永恒》里那个侧卧的软体「自画像」生物可以作为第四个母题。

---


---

## FILE: references/风格配方/24_hopper.md

# 24_hopper · 1942 霍珀美国现实主义（硬光块面）

> 来源：迁移测试 B（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/24_hopper.js`。

实验时的文件名：`scenes/c3_hopper.js`（约 150 行）。每帧中位 13ms（首帧 54ms）；帧差 6.0%。

**核心手法「双版本裁切」**：同一个 `room(g, K)` 函数按两套色画两张缓存——背光版 `SH`（冷绿墙 `#5d8679`、暗地板 `#5b3d2b`）和受光版 `LT`（暖黄墙 `#efcf8f`、亮地板 `#c98b52`）。每帧先画背光版，再用会移动的光斑多边形 clip 进受光版，光影边缘天然是硬的，还能整体平移。人物和家具同理：`girl(c, K, G)` 用背光色画一遍，再 clip 进斜光带用受光色画一遍。

**光斑几何**（dx = 30 − 95·easeInOut(lt/1.25)，1.2s 里左移约 95px）
- 墙上光斑 WP：(1420+dx, 250) → (1920, 470) → (1920, 730) → (1420+dx, 730)
- 地上光斑 FP：接在墙光斑下面，往右下方展开
- 人物光带 OP：左缘从 (1345+dx, 0) 到 (1185+dx, 1080)。光边在这一段里扫过少女的脸，从半脸背光到全脸受光
- 窗棂影：竖条 24px ＋ 一条平行于光斑上沿的斜条
- **人在墙上的投影** = 人物剪影平移 (+150, +18) 后画进离屏，`source-in` 填进背光底版，再画回光斑区域。效果就是光斑里透出背光墙，和人物姿态同步。

**母题动画**：光斑缓慢移动（核心）；窗外对街红砖楼（致敬《星期天的清晨》）的理发店旋转柱，红蓝斜纹以 60px/s 上行；卷帘拉绳 `sin(4.2lt)·0.07rad` 轻摆；光带里 26 颗浮尘（只在光边右侧显示）；热气。

**质感**：油画拖笔用竖向拉长的 fbm（x·0.06, y·0.006）为主、斜向为辅，1/4 分辨率生成后放大，`soft-light` α 0.2。窗外每个窗洞右侧画 10px 硬影，卷帘拉到不同高度（0.25–0.7），这是霍珀的细节。

**色板**：背光墙 `#5d8679`、护墙 `#4b6d63`、地 `#5b3d2b`；受光墙 `#efcf8f`、护墙 `#d8ad68`、地 `#c98b52`；裙 背光 `#7a2c2a` / 受光 `#cc4a3c`；金发 背光 `#a8893f` / 受光 `#f3d67e`；砖 `#b4553a`。

**坑**
- 刷痕第一版用横向 fbm、α 0.35，墙面像水纹大理石。霍珀的墙是平的，刷痕只能若有若无。
- 改代码时把注释插进一行中间，把同一行后半截代码注释掉了（Python 批量替换时注意）。

**角色**：第一版是盘发＋红长裙，审片说「像成年女性，读不出 17 岁」。改成披肩长发（`hair:'long'`）＋一条蓝发带，就年轻了。猫的白胸用平滑椭圆，背光白 `#dcd6c8`（第一版 `#c4bdac` 读成灰白猫）。

**仍可改进**：猫全程在阴影里，偏暗（这是孤独感的取舍）。也可以给猫一小块从后窗进来的光。

---


---

## FILE: references/风格配方/25_ghibli.md

# 25_ghibli · 吉卜力视觉家族：整体语言＋既有背景实做


## 2026-10-15 · 整体语言研究（尚待跨场景验证）

先读[跨场景风格提炼](../15-跨场景风格提炼.md)。本卡下半部是一个既有房间场景的工程经验；它证明部分水彩/赛璐璐手法可运行，不代表整个吉卜力体系，也不是新片的构图模板。

**先定范围。**《龙猫》《魔女宅急便》《千与千寻》可用于研究不同环境中的人物、手绘背景与生活动作；《辉夜姬物语》有明显不同的线条与留白组织，不能把它强塞进同一水彩背景配方。制作时选与本次内容相符的影片/作者范围，比较不同场所、光照和动作的片段，不只挑森林远景。官方[作品与场面写真](https://www.ghibli.jp/works/)可定位参考；[场面写真发布说明](https://www.ghibli.jp/info/013344/)不等于所有素材取得无限使用许可。

**可迁移的研究维度。**①角色剪影、表情与关键动作清楚，背景有自身的观察和材料细节；②角色与环境在透视、光向、接触阴影和色彩上相容，不要求二者涂成同样的水彩纹理；③生活动作有身体重心、使用器物的次序和反应；④环境运动有风、重力、接触等原因；⑤场景同时具有可居住的结构与叙事用途。以上是初始研究归纳，具体影片中不成立的部分要改范围。

**内容可变。**绿色森林、乡间住宅、少女、猫、扫帚、美食和巨大云朵都不是必备。题材可以是城市维修间、夜班交通站或虚构设备舱。不能把「生活感」等同固定慢节奏；紧张段落也需要准确行动。

**制作假设。**从本次场景的空间与光开始，角色设定独立校比例、轮廓和表情，按10号制作帧库或导入素材，再用代码合成与编排。背景的洗染只是可选材料手段，不把整张人物图乘上纸纹当作完成。现有`scenes/25_ghibli.js`可参考局部背景手法，角色与新空间必须重新设计；复杂转身或交互不能靠同一张图平移代替。

**迁移压力测试（待做）。**城市自助洗衣房里找回遗失物；无人物的自动灌溉设施启动；两位成年维修员在太空舱完成紧急修补。三者不是新模板，仅用于检验不依赖森林、少女和慢动作的迁移能力。

**回流。**每次记录影片范围、场景、采用路线、图像/动画证据、角色环境一致性与接触问题；旧结论失效先改原句。单场景通过不能替整个工作室评级。当前状态：既有背景实做保持原质量，整体视觉与表演方向仍为研究。

## 既有水彩背景示例（历史实现，不是风格定义）

> 来源：迁移测试 B（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/25_ghibli.js`。

实验时的文件名：`scenes/c4_ghibli.js`（约 270 行）。每帧中位 17ms，**首帧 619ms**（水彩底版缓存）；帧差 5.1%。

**水彩渲染器**
- `deform(pts, depth, amp, r)`：中点位移。每轮在每条边中点沿法向推一个近似高斯量（3 个均匀数相加），幅度和边长成比例（min(1, len/80)），每轮 amp×0.6。
- `wash(g, pts, color, {layers, alpha, amp, seed, edge, blend, fill})`：先 deform 3 轮得到基形；每层再 deform 2 轮，用 `multiply` 低 α 填充（透明颜料叠色），并以 α=edge 描一圈 1.6px 同色边。描边逐层叠加，就是颜料在边缘沉积的**水痕边**。fill 可以传渐变（天空、墙）。
- 常用参数：大面积墙 layers 5、α 0.4、amp 12；色晕 layers 3、α 0.045、amp 40（大幅变形）；木板 layers 3、α 0.5、amp 3、edge 0.14；不透明的白（窗框、桌布、云）用 `blend:'source-over'`、α 0.9–0.95。
- 墙 = 径向渐变洗染（窗边亮 `#fbf3e0` → 角落 `#dcc49a`）＋ 28 块大幅变形的透明色晕（暖黄、粉、蓝灰、浅绿交替）＋ 两角暗晕。护墙板和地板**逐块**换色调洗染。最后 `multiply` α 0.3 叠一层高频纸纹颗粒。
- 云：白色不透明圆团（16 个 puff，用 wash 画边）＋ `source-atop` 叠底部蓝灰渐变，缓存成精灵。大樟树也是精灵，绕树根转 ±0.025rad。

**赛璐璐角色 `cel(c, p, base, shade, dx, dy)`**：先整块填阴影色，再在 clip(p) 里把自身朝光平移 (−dx, −dy) 后填基色，只剩背光侧一道月牙阴影。最后描 2.4px 暖褐线 `#4a3428`。一个函数就是吉卜力式的两色赛璐璐。

**母题动画**
- 白纱窗帘：两幅，下摆鼓起 `q²·(90 + 70·gust)`，gust = 0.55 + 0.45·sin(3.2lt + 相位)，再叠 `sin(7lt + 6q)` 小波纹；3 层半透明 wash，固定种子，所以边缘不沸腾。
- 窗外 360 根草叶：风是一阵一阵的，`wind = 0.5 + 0.5·sin(3.1t − 0.018x)`，相位沿 x 推进，看得出一道风浪扫过草坡。
- 云飘 22–30px/s；树冠轻摇；墙上 34 个 komorebi 光斑（`screen` 暖黄径向渐变，位置用 noise 漂，亮度 `sin(5t + 1.7i)` 闪）；桌上雏菊点头；少女长发被风吹向右后（7 点 smooth，wind 推动）；红蝴蝶结飘带抖动；桌布垂边摆动。

**角色**：长金发＋大红蝴蝶结（致敬魔女宅急便，不复制角色）、青色长裙＋白围裙＋白袖口；猫是暖橙＋米白赛璐璐。背景里靠墙的扫帚是彩蛋。
**角色的水彩填色**：审片说「背景像，人物不像（扁平矢量）」。把角色先画进离屏 L，另起纹理层 M（纸纹颗粒 α 0.8 ＋ 40 块透明色晕 `charBloom`，α 0.1、amp 16），M 用 `destination-in` 按 L 的剪影裁掉，再以 `multiply` 叠回画面。线色从 `#4a3428` 调软到 `#6a4a38`。
**窗帘**：审片说不飘。gust 频率 3.2 → 5.4，鼓起 `q²·(60 + 150·gust)`。

**坑**
- 色晕 α 0.07×4 层、颗粒 multiply 0.5 时，墙面像发霉的旧羊皮纸。吉卜力的房间是亮的：色晕 α 降到 0.045×3 层，渐变整体提亮一档。
- 第一版用两个矩形 wash 拼墙（右侧更暗），x≈1100 出现硬接缝。暗部要用大幅变形的多边形（amp 60），不能用矩形。

**仍可改进**：人物还是平面，可以加吉卜力式的发丝高光块；地上的光斑里可以加窗帘影子的流动。

---


### 2026-10-15 · 新场景工程试作

新增`54_ghibli_lab`临街修车铺，电车驶过、器物与环境微动；用`render.py --film style_studies --solo 54_ghibli_lab --from 0 --to 6`运行。代码与原25房间分开。确定性与解码通过，独立审片未见阻碍本轮研究展示的技术红项；仍偏程序化插画，未达到工作室影片级辨识度，也未做跨场景验证。


---

## FILE: references/风格配方/26_vaporwave.md

# 26_vaporwave · 2011 蒸汽波 / 赛博霓虹

> 来源：迁移测试 B（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/26_vaporwave.js`。

实验时的文件名：`scenes/c5_vaporwave.js`（约 210 行）。审片红灯：上衣第一版是粉色，和粉调肤色混成一片，读起来像没穿衣服。改成薰衣草紫风衣 `#8f7cf6`＋白三角领＋青色拉链线。每帧中位 49ms；帧差 25%（VHS 后期让全屏都在动）。

**管线**：整幅先画进离屏 S，再做 VHS 后期输出到 c（计数器由引擎画在最上层，不受色差影响）。
1. 墙：深紫纵向渐变 `#0d0322 → #4a0f6a` ＋ 窗口处洋红径向光、招牌处青色径向光。墙脚一条青色灯带。
2. **`glowLine(c, col, w, blur)`**：同一路径先用 shadowBlur 描粗的辉光，再描 2–3px 近白芯线，就是霓虹灯管。
3. 窗里落日：太阳是黄 → 橙 → 洋红竖向渐变，用 `destination-out` 切 7 条横缝，缝宽随深度变大（2 + q²·16），整体以 0.9/s 上移。地平线是线框山（洋红辉光），下面是青色透视网格往观众方向滚，左右棕榈剪影摇。
4. 地面：洋红透视网格，消失点 (960,600)，横线 `y = 600 + 520/d`、d = k + 1 − phase（phase = 1.3t mod 1），线宽随近处加粗。
5. **霓虹招牌「カフェ」用折线自己画灯管**（不依赖字体）：每个假名 1–3 笔，(u,v) 单位坐标。逐字按帧哈希闪：`hash(floor(30t), k) < 0.07` 灭；「フ」额外在 `f mod 17 < 5` 时 22% 概率灭，灭时画暗紫灯管。
6. Win95 对话框 TEA.EXE：灰体、海军蓝渐变标题栏、进度块 `3 + 14lt` 格、百分比 `18 + 70lt`。桌上大理石胸像（侧脸剪影 22 点、紫灰渐变＋静脉线＋粉色轮廓光＋墨镜梗）。
7. 角色：粉毛衣、青色百褶长裙、金发＋粉发圈。辉光轮廓「朝窗一侧粉、背面青」：同一组路径描两次，分别 clip 在左右半屏。

**VHS 后期 `vhs(c, S, t, lt)`**
- RGB 分离：对每个通道，把 S 画进临时画布、`multiply` 纯色 `#ff0000/#00ff00/#0000ff` 取出单通道，再以 `lighter` 错位合成到黑底。错位量 3 + 1.5sin(7t)，偶发（hash<0.12）+6。
- 跟踪噪声带：70px 高，`(520lt + 200) mod (H+160)` 下滚。带内每 6px 一条横向错位 `±30·sin(πy/bh)`，叠 90 条白灰噪线。
- 扫描线：4×4 tile pattern（第 0 行 α 0.28、第 2 行 α 0.12）。OSD：PressStart2P「PLAY」＋手画 ▶（字体里没有这个字形），16 帧一闪；左下日期、时间码按 lt 走。

**色板**：洋红 `#ff4fd8`、热粉 `#ff2f8f`、青 `#3ff6ff`、深紫 `#12052a / #2a0b4a`、日黄 `#ffd84a`、橙 `#ff8a3a`。

**坑**
- 全角「ＶＡＰＯＲＷＡＶＥ」、▶、日文在 `lib/fonts` 里都没有，会静默回退系统字体。标签改用半角＋字距 7，▶ 和假名都自己画。
- 人物描边用的是部件路径，腰线、手臂和躯干的交界也会发光。霓虹线稿能接受，但想要纯外轮廓，得先把剪影画进离屏，再描离屏的边缘。

---


---

## FILE: references/风格配方/27_kirby.md

# 27_kirby · 1966 漫威银河时代（Jack Kirby ＋ 四色胶印）

> 来源：迁移测试 C（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/27_kirby.js`。

实验时的文件名：`scenes/k1_kirby.js`（255 行）。每帧约 20ms，帧差 7.5%。

**管线：同一份几何画两遍**
1. **色版层**：纸 `#f4ecd6` ＋ 平涂 ＋ 本戴网点。墙浅蓝底上铺 C 网点（pitch 9、r 2.7、15°），地板深蓝底上铺紫网点（pitch 9、r 3.2、75°），皮肤是红点（pitch 7、r 1.5、75°）。**整层 `drawImage(color, 4, 3)`＝套色不准**。
2. **墨线层**：白底，每个部件「白填 → 阴影 → 黑描边 6px」。合成时 `multiply` 叠在色版上，白色＝透明。逐部件填白会盖掉前面部件的线，所以只剩看得见的线，不需要 visibleLines。
3. **Kirby 的黑块阴影＋羽化排线（spotted blacks＋feathering）**：光从窗来（LIGHT=(-0.86,-0.5)）。
   - 黑月牙：`path ∩ ¬translate(path, LIGHT·d1)`，d1=14。做法是先 `clip(path)`，再用「全屏矩形＋平移后的 path」做 `clip(…,'evenodd')`，最后 fillRect 黑。
   - 羽化带：同样的取法，用 d2=30 得到一条带，带里画沿光方向的平行线（间距 9px、线宽 2.6）。
   - 参数（d1/d2）：裙 16/34、躯干 14/30、袖 10/22、头发 12/26、猫身 16/34、桌面 10/18。
   - 一个函数就能给任意 Path2D 打 Kirby 式阴影。

**母题动画**
- **Kirby krackle**：一簇 16–26 个黑圆。距离按 `R·rnd^0.7` 分布，越靠中心越大（`R·(0.05+0.2·(1-d/R))`），12fps 换种子，半径按 `sin(18t+i)` 脉动。6 簇沿窗外 S 形能量流移动（`(k/6+0.42t)%1`），能量流是橙边黄芯带＋锯齿墨边。热气也用 krackle（4 簇小的往上飘）。
- **速度线**：端杯速度 `|sin(min(1,lt/0.9)π)|`，在杯底往下拖 9 根黑线，长 70–180·v，12fps 抖；肘后两道动作弧。
- **拟声大字 SLURRP!**：lt 0.52 起 `outBack` 弹出，用 `Bangers-400` 132px（×0.82）；黑色挤出 7 层（每层偏移 (0.8d,d)）做出 Kirby 的立体积木字；红字上面 46px 带 clip 成黄（双色字）；底是 26 尖黄爆炸框；12fps ±3px 抖。
- **分格**：主格 24..1534，右侧一格是猫脸特写，瞳孔随 `cup` 上移（`lerp(14,-18,cup)`）、往左看。背景是品红底＋黄网点＋44 根聚焦黑三角（12fps 换）＋头周围 6 簇 krackle。底部旁白框「BUT THE CAT IS WATCHING!」，左上旁白框「MEANWHILE, AT TEA TIME...」。计数器做成黄底黑框、带黑色错位投影的旁白框，放在右上格缝里。

**角色**：60 年代红色 A 字长裙、白色彼得潘领（两个椭圆）、前襟三颗黑纽扣、黑发箍（头部旋转坐标系里的椭圆弧，线宽 11）、外翻发尾（在 `skirt` 钩子里画，位于躯干后面）。椅子是 Saarinen 郁金香椅。

**坑**
- 拟声字一开始放在 (1000,300) 满尺寸，压住了窗和少女的脸。挪到 (990,318) 并缩到 0.82。
- 猫特写右侧的大黑椭圆让猫像玳瑁猫，改成贴边的窄月牙。
- 行星环要拆成后半弧（先画）和前半弧（后画），不然环会穿过星球。
- **仍可改进**：画面偏「干净的波普漫画」，还缺 Kirby 那种方块化的手指、更夸张的透视和肌肉张力。

---


---

## FILE: references/风格配方/28_monet.md

# 28_monet · 1899 莫奈《睡莲》＋《日本桥》

> 来源：迁移测试 C（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/28_monet.js`。

实验时的文件名：`scenes/k2_monet.js`（176 行）。每帧约 105ms，帧差 30%（主要是水面沸腾）。

**构图**：墙＝橘园式睡莲壁画（整面水面），窗＝绿色日本桥（拱桥＋紫藤＋池水），窗两侧是吉维尼的绿百叶，少女坐在壁画前。

**管线（09 标杆结构）**
1. 底稿 `moBase`，每帧重画，因为睡莲在漂、柳影在晃。
   - 水面：竖向渐变 `#b9c7e6→#8fa6d6→#6c84bf→#5a72a8`，加 4 片浅粉黄的天光倒影。
   - 柳影：5 条竖带，边缘 `sin(0.03y−3.2t+k)·14` 横向波动。
   - 睡莲：10 丛、共约 100 片缺口椭圆（rx 38–78、ry 12–21），40% 带粉/白花。
2. 笔触 4 遍：
   - 水面：cell 9、len 34、w 6.5，**横向** angle≈0±0.06，boil 6。
   - 窗景：cell 6、len 13、w 4.5，上半斜笔、下半横笔，boil 6。
   - 地板：cell 12、len 34、w 8，**boil 0**。
   - 窗框/百叶：cell 6、竖横各一，boil 0。
   - 所有遍 outline 0（印象派不勾边）。
3. **桥单独成层**：底稿里先在桥后面铺一块深色树荫衬底 `#24452a`；桥本身用 `#3f8a62` 粗线（20px）衬底、`#8fdcae` 亮线描出。笔触用 cell 5、浅蓝绿 5 色板。不这样做的话，桥会被树叶色板吞掉，完全看不见。
4. 区域色板：
   - 水 `#5b6fb5 #7d8fd0 #9db5e0 #6aa0a8 #b7a6d8 #d9c8e8 #8fb8a8 #a6c4e8 #c8b0d8`（mix .45）
   - 叶 `#5f8f4a #7fae5a #3f6f4a #9cc070 #6f9a7a #b4cc78`
   - 粉 `#f0a0b8 #f7d0dc #fff2f4 #e88aa0`
   - 地板 `#c69a6a #b07a5a #d8b08a #9a6a7a #8a7aa8 #e0bc90`
5. 角色：fill 模式平涂 → source-atop 细笔触（cell 6、len 12，白裙从 `#fbf8f2 #e4e0f6 #cfd2ee #f8ecd0 #d8e8f2` 里抽色）→ **色彩阴影**：受光侧叠暖黄 α.22、背光侧叠紫 α.32 的线性渐变（source-atop）→ 只补五官，用 `#5a4f8a` 细线。

**母题动画**
- **水面光斑颤动**：160 根亮色横短笔（`#fffbe8 #fdf0d0 #f8e0ec #e8f4ff`）。亮度 `clamp(sin(t·(5..11)+φ)·sin(2.3t+i))`，10fps 横向跳 ±5px。
- 睡莲漂 `x+sin(1.3t+φ)·7+6t`，柳影波动，3 处涟漪（虚线椭圆 ry=rx·0.22，外扩并淡出）。
- 紫藤：12 串垂花，每串 9 个由大到小的淡紫色点，按 `sin(2.4t+0.9i)·8` 摆。草帽蓝丝带飘。

**角色**：1899 白色夏裙，高领、泡泡袖（肩部椭圆）、浅蓝腰带，RIG 草帽涂成 `#ecd28a`。
**坑**
- 全屏 6fps 沸腾时帧差 47%，满屏都是噪声。
- 紫藤第一版用粗线条，画出来像光滑的药丸，改成点列。
- 计数器放在笔触底上看不清，要加 blur 18 的奶白光晕。

---


---

## FILE: references/风格配方/29_seurat.md

# 29_seurat · 1884 修拉《大碗岛的星期天下午》（点彩：视觉混色渲染器）

> 来源：迁移测试 C（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/29_seurat.js`。

实验时的文件名：`scenes/k3_seurat.js`（136 行）。每帧约 100ms，帧差 7.4%（静穆，相邻帧均差 0.45）。

**渲染器（重点，可抽进 paint.js）**
1. 整幅平涂底稿，角色也包含在内（每帧 ~3ms）。底层铺一遍 `blur(4px) saturate(.85) brightness(1.06)` 的底稿，当打底色，点与点之间的缝会露出它。
2. **固定六角网格，点等大**：pitch 10、行距 8.66、r 4.5，每个点有 ±1.2px 的静态抖动。约 2.4 万个点。按颜色把点攒进 21 个 Path2D，每种颜色只 fill 一次。
3. **视觉混色取色**：21 色纯色板。
   - 14 个饱和色：`#1a2058 #2a3a9a #3f6fd0 #6aaee6 #1f6a52 #2f9a5a #a8c83a #f2cf3a #f08a2a #e0432a #c0306a #7a4aa8 #f8f4e8 #e8b48a`
   - 7 个淡色（修拉的「和白混过的色」）：`#f6e49a #f6c48a #cfe08a #b0cff0 #f2b8c8 #c99a4a #9a7ac8`
   - 对每一对 (i,j)，把目标色**投影**到线段 Pj→Pi 上，得到连续比例 w，clamp 到 [.2,.8]。距离再加上 `0.004·|Pi−Pj|²`，惩罚相差太远的配对，免得用黑白点混出灰。取距离最小的一对；每个点按 `hash(i,j) < w` 决定用 Pi 还是 Pj。
   - 结果按 15bit 量化色缓存进 Map。
4. **取色前给目标色加 ±20 的哈希抖动**（R+dj、G+0.8dj、B−0.6dj）。配对色的切换边界因此变成交错的点，不会出现竖向色带。
5. **补色点**：8% 的点换成对比色（蓝↔橙、绿↔红紫、黄↔紫……共 21 条映射）。**光渗**：和右下方 14px 处比较，亮度差 >45 时，45% 的概率在亮侧放白点、暗侧放深蓝点。
6. **修拉自己画的边框**：四周 28px 深蓝带，也过点彩渲染，所以带里会出现橙色补色点。

**母题动画**：
- 窗内塞纳河：帆船漂（40px/s）、汽船冒烟、撑伞女士的侧影＋小猴。
- 河面的点 6fps 重掷哈希＝波光。
- 室内一只橙红蝴蝶绕桌上方飞（`sin(2.6t)·120`），扑翅 `|sin(20t)|`。
- 6fps 让 7% 的点换成配对色，表现光在点之间颤。第一版用 4fps/3%，独立审片判「基本定格」（相邻帧均差 0.1–0.2）；改成 6fps/7% 后升到 0.45。

**角色**：1880 年代深蓝紫长裙＋腰后裙撑（`back` 钩子里一块弧形）＋白高领＋橙色纽扣＋小圆帽配红羽毛。椅背上靠一把收拢的红阳伞。
**坑**（两个都是渲染器层面的）
- 偏好单一纯色（加了惩罚项）会把渐变墙切成几条竖色带。
- 比例换成连续值以后，配对色在边界整列切换，还是会出带。要靠第 4 步的目标色抖动解决。
- 第一版色板里没有淡色，亮墙被分解成白＋肤色＋零散蓝点，看起来像雪花噪声。

---


---

## FILE: references/风格配方/30_matisse.md

# 30_matisse · 1947 马蒂斯《爵士》剪纸

> 来源：迁移测试 C（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/30_matisse.js`。

实验时的文件名：`scenes/k4_matisse.js`（167 行）。每帧约 25ms，帧差 9.3%。

**构图**：墙＝《波利尼西亚》双蓝棋盘（`#1d4fb8 / #4f95dc`，每格 240×236 剪纸块），窗＝《伊卡洛斯》（钴蓝底、黑人形、红心、黄星），地＝翠绿 `#1f9a5a` 加黑踢脚条，桌面是黑剪纸，椅子是黄剪纸。

**手法**
1. **剪刀折线 `cut(pts)`**：沿轮廓每 14–24px 取一个点，加 ±2–2.5px 种子抖动，点与点直线相连。自己生成的形状一律这样处理。
2. **海藻（关键）**：一根锥形茎，加 2×lobes 根左右交替的**圆头胶囊手指**。手指角度 `±(1.05−0.55u)`，长 `width·(1−0.45u)`，宽 `width·(0.34−0.12u)`。所有子路径 `addPath` 进同一个 Path2D，用 nonzero 一次填充，得到并集，投影也只算一次。**不要用「沿脊线调制宽度」**：第一版这样做，出来的是毛毛虫和 Z 字闪电。
3. **RIG 角色手剪边**：RIG 不给点列，所以角色层整层做像素位移。静态位移场是 `fbm(0.028x, 0.028y, 2)·9`，dx、dy 各一套，只处理 bbox (330,470)-(1600,980)，约 15ms。
4. **纸的投影**：shadow 偏移 (5,6)、blur 4、`rgba(10,20,40,.3)`，表现钉在墙上的纸。
5. **水粉刷痕**：缓存 2600 道长条笔痕（60–300px、宽 6–22、黑白各半、α .04–.13、倾斜 −0.25rad），整幅 `overlay`。

**母题动画**：
- 海藻像纸片一样绕根部摆 `sin(2.8t+φ)·0.13`，卷边用 `scaleX 0.93–1.0` 呼吸。
- 伊卡洛斯：7 颗不规则黄星，转着闪（scale `.82+.22sin(7t+1.9k)`）；黑人形上下漂；红心跳（`1+.18·max(0,sin 9t)`）。
- 两只白鸟扑翅（scaleY `.55+.45cos 13t`）。
- 一片粉纸翻飞落下（scaleX=cos 6t）。
- 热气是两根白色小剪纸。

**角色**：马蒂斯《罗马尼亚衬衫》。白宽袖衫，前襟一条钴蓝刺绣带（红黄交错的小三角），袖上随手臂旋转的红/蓝刺绣横带（clip 在 upperArm 里），红长裙＋黑腰带，金发是 5 个剪纸卷团。五官只用剪纸碎片：黑杏仁眼、红唇三角、粉腮圆片。
**坑**：飘落的纸片第一版轨迹划过少女的脸，改到左墙。计数器底下垫一张白剪纸片，否则黑字压在钴蓝上看不清。

---


---

## FILE: references/风格配方/31_haring.md

# 31_haring · 1982 凯斯·哈林

> 来源：迁移测试 C（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/31_haring.js`。

实验时的文件名：`scenes/k5_haring.js`（109 行）。每帧约 4ms，帧差 11.5%。

**手法**
- 纯色底：黄墙 `#ffd51c`、绿地 `#16a54a`、14px 黑地平线。
- 一切都是 13px 圆头黑线＋平涂，用 `X.girl / X.cat` 逐部件「填→描」。
- **跳舞小人**：用修正版 `X.limb` 的胶囊做 7 段肢体＋圆头，**先全部描 2×LW 黑，再统一填色**，得到并集轮廓。4 个姿势（局部关键点，原点在脚底）**8fps 硬切、不插值**，这才是哈林的跳法；手旁加动作弧。
- **放射动作线**：物体外围椭圆上的 n 根短直线（长 22–34、线宽 7–9），8fps 换角度。用在猫、少女头、杯、茶壶、红心、右侧小人上。
- **一切跟拍**：`bounce=|sin(t·128/60·π)|^0.6`。少女 dy=−12·bb，猫错半拍。桌子以脚底为轴挤压拉伸（sy 1−0.07(1−bb)、sx 1+0.05(1−bb)），桌腿弯；茶壶跳 26px；窗框摇 ±0.025rad；地上的「跳起」横线长度随拍变。

**母题动画**：
- 窗里的光芒宝宝：白色并集剪影，两帧交替爬；14 根光芒，长短 8fps 交替。
- 墙上 3 个跳舞小人（红/蓝/粉，相位不同，有一个镜像）。
- 桌上方的红心，跳动并带放射线。

**角色**：80 年代纽约少女。宽大红毛衣（下摆一道罗纹线）、牛仔蓝长裙、白高帮球鞋。脸上只留一个眼点和一道红唇（哈林的人物本来没有五官，留这一点是为了认人）。耳朵的粗黑圈看起来像随身听耳机，正好合年代。
**坑**：`RIG.limb` 的反向端帽在粗描边下会在关节处留洞（见②-1）。窗户横档要画在宝宝下面。RIG 的 hairLines 是细线，在哈林里违背「等粗线」，而且喝茶仰头时会穿过脸，所以去掉了。

---


---

## FILE: references/风格配方/32_rembrandt.md

# 32_rembrandt · 1642 伦勃朗明暗法

> 来源：迁移测试 D（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/32_rembrandt.js`。

实验时的文件名：`scenes/r1_rembrandt.js`，每帧约 47ms。

**管线**：亮态底稿（按"全亮"时的颜色画房间、铅条菱格窗、土耳其桌毯）→ 褐色大笔触重画背景，再糊 2.2px 叠 75%（揉开的底子）→ 桌毯单独一层、细笔触 → 角色平涂＋体积渐变＋细笔触 → 角色"失边"处理 → **光照图 multiply** → 窗玻璃 screen 提亮＋云影掠过 → 鬃毛厚涂 → 烛焰、光柱浮尘、热气 → 龟裂、颗粒、暗角缓存层＋soft-light 金褐釉。

**关键参数**
- 光照图：底色 rgb(30,21,13)，相当于环境光 0.13。用 lighter 叠：
  - 光柱：楔形多边形，模糊 40px，缓存，α 0.8–0.95。
  - 窗本身：r330。
  - 脸池：r250 α0.95。胸：r230 α0.55。猫：r240 α0.8。桌面：r280 α0.6。
  - 烛光：r190+40·fc，α 0.6+0.4·fc。
  - 少女背后墙面的"分离光"：r300 α0.35。伦勃朗常在人物暗侧后面把墙打亮，好把人从背景里分出来。
  - 叠完整幅 multiply。
- 摇曳：`flick(t) = 0.5·noise(2.2t) + 0.25·noise(6.5t)`；光池中心随 noise(0.9t) 漂移 ±14px；云影 `cloud = 0.5 + 0.5·sin(2.2t − 0.6)` 让窗光 ×(1 − 0.35·cloud)，同时一团暗色径向斑以 260px/s 横穿玻璃。
- 背景笔触：cell18、len54、w16，jitter 6，角度 −0.9 + 1.6·noise(0.003)；色板 mixBase 0.7。
- 失边：角色层先 blur(2.4px) 全不透明画一遍，再叠 α0.62 的清晰层。暗侧会融进背景，五官还认得出。
- 厚涂（鬃毛笔）：一笔 = round(w/1.3) 条平行细鬃，每条亮度 ±17、两端随机缩 0–25%、线宽 1.4–2.6；下侧一条 α0.28 的投影；上侧撒 2+w/3 个亮点。只用在受光处：金发、领口、瓷杯、珍珠、猫白胸、猫头顶。
- 罩层：龟裂 α0.28×0.28；颗粒 density 0.05 α0.12；暗角 0.75；soft-light rgba(200,140,60,.35)。

**母题动画**：烛焰（noise 驱动左右倾、高度跳）、窗光被云影遮暗再恢复、光柱里 70 颗浮尘（只在光柱内显示，24 帧闪烁）、端杯、热气。运动面积 8.0%（0.45↔1.0s）。

**坑**
- 厚涂第一版画成"暗影偏移＋主笔＋亮脊"三条整齐的线，读出来像白色贴纸/创可贴。改成鬃毛笔才像颜料。
- 拷回原图的局部区域（`drawImage(b, x,y,w,h…)`）会把未刷笔触的背景一起带回来，形成矩形补丁。道具应该单独一层画在笔触之后，不要拷区域。
- 颗粒 density 0.12 / α0.22 会让脸上全是脏点，0.05 / 0.12 刚好。
- 手要在杯子之前画，不然手的椭圆把瓷杯盖掉了。drawGirl 里的顺序是"手→杯→拇指"，自己重画时要照这个顺序。


---

## FILE: references/风格配方/33_rubberhose.md

# 33_rubberhose · 1930 橡皮管卡通

> 来源：迁移测试 D（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/33_rubberhose.js`。

实验时的文件名：`scenes/r2_rubberhose.js`，每帧约 20ms。

**管线**：纸色单色底（墙纸竖条＋菱点、地板砖缝、角落水彩压暗，缓存）→ 窗外天空（太阳脸、云、树）→ 窗框和圆点窗帘 → 椅 → 桌（弯腿＋跳舞花）→ 少女 → 猫 → `saturation` 灰去色＋multiply #f2e8d2 做褪色 → 胶片层。

**关键参数**
- 节拍弹跳：`bnc(tq, ph) = |sin(π(tq/BEAT + ph))|`，BEAT = 60/128。每个物体绕自己的着地点上弹 amp 像素：落地时压扁 sx=1+0.09k、sy=1−0.09k，腾空时拉长约 5%。各物体相位错开 0.25 拍：桌 0.5、少女 0.25、猫 0.75、太阳 0；蝴蝶结 0.05，比身体晚一点，算作跟随。
- 步进：所有角色和母题用 `tq = floor(t·12)/12`（一拍二）；端杯也按 12fps 步进；胶片层用 floor(t·24)。
- 角色画法：骨架只取锚点。
  - 头：围绕 headC 画半径 82 的大圆脸。
  - 派切眼：白眼眶＋黑瞳，黑瞳上用 arc(−1.45..−0.85) 切掉一块楔形；上方 3 根睫毛。
  - 手臂：橡皮管 = 肩到手的一根二次贝塞尔，粗细恒定，黑边 +10px。
  - 白手套：4 指、外翻袖口、手背 3 道线。
  - 波点裙长到脚踝（端庄款）。
- 猫：身体用 `RIG.smooth(K.bodyPts)`，中灰 #a39a84（=橘），虎斑 #5e574b，白胸白爪 #fbf7ec；尾巴是波浪橡皮管 `sin(7q − 9tq)·26q`。
- 胶片层：
  - 抖片 ±1.5/±2px。
  - 闪烁：每格叠 α0.02–0.09 白，再叠 0–0.06 黑。
  - 划痕：3 条竖线，按 floor(t·6) 换位置，所以一条划痕能活好几格。
  - 每格 14 个灰尘点＋偶尔一根毛发。
  - 颗粒层每格随机平移 ±20px。
  - 圆角片门：roundRect r60，加暗角。

**母题动画**：所有物体随拍弹、太阳脸光芒旋转 1.6rad/s 且脸随拍点头、跳舞的花（茎左右 ±0.35rad，叶子当手挥，花瓣转）、烟圈一拍冒一个、窗帘下摆随拍甩、胶片闪烁和划痕。运动面积 40%，但大部分是胶片噪声（见 ② 第 5 条）。

**坑**
- 骨架的猫身体是折线，卡通里一眼看出直边，必须 smooth。
- 整片要压成单色，必须在角色画完之后统一做一次 saturation 去色，不然手套、杯子会残留暖色。


---

## FILE: references/风格配方/34_shadowpuppet.md

# 34_shadowpuppet · 中国皮影戏

> 来源：迁移测试 D（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/34_shadowpuppet.js`。

实验时的文件名：`scenes/r3_piying.js`，每帧约 121ms（每块皮件单独离屏，multiply 次数多）。

**管线**：影窗（油灯在幕后的径向暖光＋screen 灯芯热点＋3px 布纹，布纹缓存）→ 道具层（窗棂、桌、瓶花、方背椅，缓存）→ 蝴蝶 → 猫 → 少女，每组一张离屏层 → 每层先印一层偏移软影，再 multiply 本体 → 铆钉 → 操纵杆 → 木框。

**关键参数**
- 皮件函数 `piece(g, path, col, carve)`：
  - 填色。
  - 在 clip 内用 destination-out 刻纹。
  - 在 clip 内描 2×edge 宽的同色"皮边"，保证刻纹不会刻穿外轮廓。
  - 描 2.6px 深褐边 #3a160a。
- 刻纹库：
  - 鱼子纹 dots：s14–22，r3–3.5。
  - 团花 flowers：5 瓣椭圆，s36–46。
  - 云纹 clouds：阿基米德小螺旋，线宽 3.4，s24–40。
  - 方格 lattice：s26–32。
  - 刻线 lines：线宽 3–7。
- 印到幕布：`stamp(layer)` 先 multiply α0.28、blur 6px、偏移 (7,5)，表示皮件没完全贴紧幕布时的虚影；再 multiply 本体。透光 = 幕布色×皮色，重叠的皮件自然变深。
- 颜色：红 #c0352a、绿 #2f7d4c、琥珀 #d99a2e（金发＝琥珀色皮）、黄 #e2bd4a、蓝 #2c5a8a、橘 #d9782a（猫）。
- 幕布：径向 #fff6d6 → #f2d7a0 → #cf9a58 → #7a4a20；灯焰扰动 `fl = 0.5·noise(3ts) + 0.3·noise(9ts)`，ts 按 15fps 步进。光心漂移 ±26/±18px，热点半径 260+40·fl。
- 旦角"空脸"：头发画完后 destination-out 掉整张脸，只描脸部轮廓，再补凤眼（上挑长线＋下眼线＋点睛）、柳叶眉、点唇。
- 橘白猫的映射：橘色 = 橘皮；白胸、白口鼻、白腿白爪 = **整块镂空只留皮边**；虎斑 = 刻线。这条对所有"剪影/镂空类"风格都适用：白色部位直接镂空。
- 动作：
  - 少女整体绕 (1260,930) 摆 ±0.012rad；头绕颈部铆钉转 ±0.06。
  - 端杯按 10fps 步进。
  - 手腕松：dangle = 0.35·sin(11·ls)·(1 − 0.6·cup)，杯子跟着手一起甩。
  - 猫头绕颈点头 0.1·sin(6ts) + 0.05。
  - 尾巴 4 节铰链，每节相对上一节转 0.3·sin(7ts − 0.9i) + 0.38，鞭梢一节节滞后。
  - 步摇珠串甩动。
- 杆子：5px 深褐线，blur 1.2px multiply，从颈、腕、猫背、猫头、蝴蝶通到画面底边。

**母题动画**：灯焰让整块幕布的光斑跳、蝴蝶（翅膀按 12fps 用 scaleX 翻面，带杆子）、手腕甩、猫点头和尾巴鞭梢、步摇。运动面积 6.8%。

**坑**
- 桌腿压在裙子上：multiply 后红×绿接近黑，变成一块黑梯形。皮影里重叠变深是对的，但别把重叠放在视觉焦点上，把桌腿挪开就好。
- 猫前腿第一版是一整块橘色矩形，盖住了白胸。改成两条几乎全镂空的白腿才读得出"橘白"。
- 杆子横穿主体会很乱：杆子从皮件往下、往外走，不要跨过别的角色。


---

## FILE: references/风格配方/35_shinkai.md

# 35_shinkai · 2016 新海诚光影

> 来源：迁移测试 D（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/35_shinkai.js`。

实验时的文件名：`scenes/r4_shinkai.js`，每帧约 71ms。

**管线**：写实室内（墙面冷暖渐变、木地板透视缝、铝框窗、挂历、书桌，缓存）→ 天空＋积雨云＋电线杆电线＋远处屋顶＋飞机拉线＋鸟 → 玻璃水珠 → 白纱窗帘 → 地板和墙面的窗形光斑（墙面光斑里有窗帘的影子在摆）→ 盆栽 → 猫、少女（赛璐珞）→ 热气 → 丁达尔光柱＋光尘 → 镜头光晕 → 泛光 → soft-light 冷暖分离。

**关键参数**
- 赛璐珞函数 `cel(c, p, base, shade, rim, {sd, rw, lx, ly})`：
  - 阴影 = clip(p) ∩ ¬(p 平移 (lx·sd, ly·sd))。用 evenodd 实现：一个大矩形 + 平移后的 p，作为 clip。
  - 亮边 = clip(p) ∩ ¬(p 反向平移 rw)。
  - 光从窗来，lx=−1、ly=−0.55，所以阴影落在右下侧。sd：大部件 22–30，脸 10，小件 8；rw 3–9。
  - 线色 #6a4632，线宽 2.2。按部件顺序"填 → 影 → 亮边 → 描线"，遮挡自然正确，不需要 visibleLines。
- 猫在窗下是逆光：lx=0.5、ly=1，暗部在下侧，头顶和背上再加一圈 lighter 的暖色亮边 rgba(255,220,160,.55)。
- 颜色：肤 #ffe8dc/#f2b6a8；金发 #f8d681/#d8a050；白校服 #fbfbfe/#b9c3dc；藏青 #2c3a66/#1b2446。天使环：后脑一道 9px 亮弧 rgba(255,250,226,.85)。
- 动画眼：白 8×12、虹膜纵向渐变 #1f3f7a → #3f7fd0 → #9fd4ff、两颗高光、上眼睑 3.4px 加一根眼角睫毛。
- 积雨云：70+12 团。①所有团块画蓝灰剪影（线性渐变 #b7c6e6 → #8297c6）②每团在偏向太阳 (+0.22r, −0.3r) 处画一个 0.82r 的白色径向亮球 ③整层 blur 3px，再叠 55% 清晰层。每团半径以 0.05·sin(1.3t) 呼吸，整体以 10px/s 漂移。
- 光晕：
  - 太阳核：r130。
  - 10 根星芒：长 90/170，以 0.25rad/s 旋转。
  - 横丝：840×4。
  - 5 个六边形光斑：落在太阳 → 画心连线上 0.45/0.75/1.25/1.6/2.0 倍处，α 0.04–0.12。
- 丁达尔：3 个楔形，模糊 18px 后缓存，screen，α 0.75 + 0.25·sin(3.4t)。光尘 60 颗，径向渐变，闪烁。
- 泛光：整帧画进 480×270 的小画布 → blur 6px、brightness 1.1 → screen α0.28 放大回叠。

**母题动画**：云团翻涌和漂移、飞机拉线、鸟群扇翅、一颗水珠沿玻璃滑下（带水痕）、白纱窗帘和它投在墙上的影子在摆、盆栽叶子摆、发丝被风吹、星芒旋转、光柱明灭、光尘。运动面积 3.0%。

**坑**
- 太阳放在窗框角上时，光晕会溢到墙上，像墙上挂了一盏灯。太阳必须放在玻璃里面，光晕半径 ≤130。
- 云第一版每团一个径向渐变，再描一圈"受光弧线"，结果读成一堆肥皂泡。要"剪影 + 偏移亮球 + 糊/清两层"。
- 全画面横向光丝第一版有 1800px 长，看起来像一条 bug 线。收到太阳附近 840px，α0.35。
- 水珠画成实心圆像气泡飘在天上。只画下缘弧线、α0.22 的透明体和一个高光点。
- 变量名冲突（两个 `const cg`）导致整段场景加载失败，且被静默替换成占位画面（见 ② 第 1 条）。


---

## FILE: references/风格配方/36_picasso_blue.md

# 36_picasso_blue · 1903 毕加索蓝色时期

> 来源：迁移测试 D（只读 skill 的独立 agent 实做，2026-10-04）。场景代码由整合后移植到 `scripts/engine/scenes/36_picasso_blue.js`。

实验时的文件名：`scenes/r5_bluepicasso.js`，每帧约 24ms。

**管线**：蓝单色平涂底稿（墙、地、窗外夜海和月亮）→ 宽而干的笔触重画，再糊 7px 叠 80% → 极淡的干刷细丝 → 窗框原样拷回，加小笔触 → 桌单独一层 → 环境粗轮廓（不抖）→ 海浪、月光碎影、云 → 角色（整体拉长）→ 角色小笔触＋冷光渐变 → visibleLines 粗轮廓 → 披肩褶线 → 慢热气 → 画布纹＋冷暗角。

**关键参数**
- 色板：#132240 / #1d3866 / #2d5a94 / #6b8fb6 / #b6c8d8 / 青灰 #3b6878，严格单色。
- 橘白猫用明度区分：橘 = 中蓝 #4f719a，虎斑 #273f66，白 = 浅蓝 #b6c8d8。金发 = 最亮的蓝灰 #cbd8e0，肤色 #90a9be，发色要比肤色亮一档才读得出"金"。
- 墙笔触：cell34、len110、w34，jitter 4，竖向 ±0.5·noise(0.003)；色板 mixBase 0.8；之后 blur 7px 叠 α0.8。地面笔触同参，横向。
- 干刷细丝：900 条，α0.07，长 30–90。
- 拉长：少女 `DOMMatrix().translate(1240,932).scale(0.84,1.12)`，以脚底为轴；猫 scale(0.82,1.14)，以 (540,905) 为轴。同一个矩阵用在三处：Path2D.addPath、离屏 setTransform、visibleLines 回调里的 setTransform。
- 披肩：从 forehead/headTop 罩下，经 nape、back，落到 waist+70，色 #6b8fb6，褶线 rgba(20,40,80,.6) 4px。长指：3 个细长椭圆 22×4.5 绕杯。
- 轮廓：普鲁士蓝 #0c1830，5px，不沸腾。蓝色时期的轮廓线是笃定的，不该抖。
- 慢：呼吸 sin(1.8t)·0.026（幅度约为共享编舞的 2 倍、频率约 0.45 倍）；端杯用 1.25s 举起（共享编舞是 0.9s）；热气按 0.5 倍时间升。

**母题动画**：窗外海浪横移（越近越快，速度 20 + 0.25·(y − 400)）、月光碎影 14 条闪烁、一条苍白长云横过月亮、缓慢呼吸（人和猫）、端杯、热气。运动面积 3.2%。

**坑**
- 第一版给猫和头发留了一点赭色（想参考《老吉他手》），独立审片判定破坏单色。蓝色时期就该全蓝，用明度区分。
- cell16、len40、w14 满墙竖刷读成"下雨/毛毯"，是印象派，不是蓝色时期。要宽、长、低对比，再糊一层。
- 宽笔的圆头密排成"人头阵"（见 ② 第 11 条）。用糊 7px 压住了，根治要给 strokes 加 cap 参数。
- 桌子区域如果用矩形 mask 排除在大笔触之外，地面上会留下一块平涂矩形补丁。桌子要单独成层画在笔触之后，不要在笔触里挖洞。


---

## FILE: references/风格配方/37_rick_morty.md

# 37_rick_morty · Rick & Morty扁平描边卡通

镜头表使用代码角色时写`画风：37_rick_morty Rick & Morty式平面卡通`和`角色：原创语义SVG角色`，以启用角色检查的窄例外；y4仍需帧库。


来源：2026-10-14的SVG单帧复刻与动画实验。第36种入库风格；内部ID用37_rick_morty，避免覆盖已有36_picasso_blue。是独立画风，穿越其他画派只是可选叙事。

## 起手必查

- 本例是SVG管线，不能直接加入Canvas引擎的eras.js或用普通render.py录Canvas；否则SVG角色会漏掉。使用本例的render.py截图整页，或先导出视频再作为引擎clip接入。旧35种gallery和总览图保持原样，本例单独预览。
- 示例只包含代码绘制的房间、少女和猫，不依赖原片截图、Rick/Morty人物资产或声音。迁移新题材时保留画法，重新安排场景。
- 本画风允许按明确参考用语义SVG绘制角色，这是现有「角色用AI生帧」路线的窄例外；不推广到真人肖像或任意Q版角色。

## 可运行起点

将`scripts/engine/reference_films/rick_morty/`整个目录复制到项目。直接打开index.html可离线预览、播放和拖时间。Node、API和在线字体均不需要。

```sh
uv run --with playwright playwright install chromium
uv run --with playwright python render.py --stills 0,1,2 --out 验证
uv run --with playwright python render.py --from 0 --to 8 --fps 24 --out 风格36.mp4
```

视频导出另需ffmpeg。入口默认8秒无声，--to可指定更长的时间。逐帧接口`window.seek(t,state)`：t是非负秒；省略state自动端杯和转眼；传入state完全控制表演。state包含`look:[x,y]`、`catLook:[x,y]`（各轴-1..1）、`sip`、`catJump`、`gBlink`、`cBlink`（均0..1）。seek不累计状态，支持乱序渲染；自动眨眼和摆尾取决于t。

文件分工：svg-kit.js提供圆角描边图元、曲线、种子纹理；room.js绘制分层角色及场景，颜色集中在C对象；index.html负责预览与seek；render.py负责整页逐帧截图和编码。

## 画法与运动

1920×1088原始坐标，viewBox为`0 4 1920 1080`。描边#222323、默认2.35px，圆端圆接；细节线1.6–2.6px。暖灰墙#cdbf96、木地#9b7752、肤色#efc4a0、天空#a7d6ea；硬边平涂，少量同色系暗面，低对比斑驳留在背景。人物和道具共用描边，不用写实光照补质感。

脸靠轮廓比例、眼睑和嘴的少量曲线；大眼白、小点瞳孔，不画高光玻璃眼。头发尖角用mixedPath，脸颊与四肢用smoothPath。身体、头、手臂杯子、眼皮、瞳孔分组；先定静帧，再用原有锚点移动。尾巴用中心线＋宽度生成闭合轮廓，禁止每帧换随机形状。

默认表演：端杯慢抬、头部小角度转动、目光偏移、确定性眨眼、猫摆尾。catJump是正弦腾空进度，身体和尾巴共用位移；没有落地压缩和行走循环。端杯时肩部锚点保持原位，袖口跟随杯子。

## 从参考帧迁移到其他场景

先测构图与遮挡，再取区域中位色；深色描边阈值切连通色块可辅助测坐标，不能把自动描摹路径当角色骨架。将手、眼、脸、衣摆、家具按语义分组，静帧就是骨骼第0帧。走路需脚尖驱动两骨IK、按实际距离推进相位；本例没有走路rig，不能据此声称已经支持任意角色行走。

正面角色横移容易剪刀腿：两脚基准拉开、缩小步幅、用目光转向；不镜像带不对称服饰的角色。地面物件以脚/底座y排序，墙面纹理用同形状裁剪。SVG与Canvas同页时用IIFE隔离模块；SVG滤镜的userSpaceOnUse区域用真实画布坐标，不能写0,0,1,1。

## 验证与后续回流

随附render.py使用Chromium的`--disable-partial-raster`，避免SVG局部栅格化带来的抗锯齿差异。2026-10-14独立复验：此配置下冷启动及[1,7,1,1,0,1]乱序取帧的t=1截图为0像素差；普通浏览器只保证DOM状态确定，不能宣称截图逐像素相同。

每次修改至少在上述渲染配置下核同一时刻冷启动/乱序seek像素一致、两个时刻画面有变化、0与最大表情无裁切、浏览器无错误；再肉眼检查头身接缝和眼皮。示例质量暂列★★：可运行，造型和复杂动作仍有提升空间；不能把原车库复刻的轮廓分数移作本房间的相似度评分。

使用前读本卡的短板；新发现按日期、场景、证据和验证状态写回本卡。旧结论失效先修改原句，单次经验不升级为全风格规则；复现稳定的故障优先改代码并测确定性。


---

## FILE: references/风格配方/38_giotto.md

# 38_giotto · 乔托：体块与叙事关系

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以乔托成熟期的叙事壁画语言为主，板画用于核对人物体量；不把所有作品都说成湿壁画。

## 可迁移的视觉语言

- 造型：身体像有重量的简洁体块，衣褶说明受力和体积，脸与手能传递关系。
- 空间：人物可站立、可接触；建筑与岩体组织事件，不追求后世摄影式透视。
- 色光：较完整的局部色面与渐层塑形，明暗服务体积，背景与主体同属一个世界。
- 材料：湿壁画方向用哑光、细颗粒和柔软色层；金地板画是另一媒介，不整层叠金。

## 随需求变化的内容

圣徒、哀悼姿势不是必需；金光环、群青天幕和装饰边框是三幅斯克罗威尼原作的共同签名，v2 演示保留了它们（光环给了搬运工，是玩笑也是辨识度）；开裂与褪色是保存状态，不是画风核心。

## 与近邻风格的区别

区别于皮耶罗：优先手势与人物关系的可读性，不把几何秩序变成主角。区别于拉斐尔：保留更朴素、厚重的体块。

## 制作起点（待验证）

先把新场景画成可读的剪影与体块，按接触关系分层，再做哑光色面和衣褶；不要用表面龟裂纹替代造型。角色沿10号路线，材质处理必须覆盖角色。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 快递站里两人交接一个大箱子：核手势和重量。
- 维修间内一台拆开的机器：没有古典人物仍应有体块感。
- 夜班候车室：改变光照与人物数量后，核空间和色面是否仍统一。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [乔托《三博士朝圣》：体量与仰视建筑](https://www.metmuseum.org/art/collection/search/436504)
- [乔托《宝座圣母》：板画媒介对照](https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-and-saints-ognissanti-maesta)
- [《哀悼基督》：叙事壁画对照](https://en.wikipedia.org/wiki/Lamentation_(The_Mourning_of_Christ))

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：水车院落；事件：水轮接水旋转，陶罐与院落呈现厚重体积；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~65，品味项待花叔）

- 原作锚定：斯克罗威尼礼拜堂《哀悼基督》《金门相会》《逃往埃及》（`fetch_reference.py`）。稳定签名：群青天幕带金星、土红/赭/橄榄绿袍、重量感的钟形袍、人物视线互相咬合、斜置的灰粉建筑体块、画框内一条红金装饰带。
- 路线：`scenes/38_giotto.js`。形层＝天（群青软斑）→岩坡→建筑（垛口＋檐下红白菱格带＋拱门）→地面→`MEDIUM.figure` 三位人物（袍、半披风、粗袖、大头、杏仁眼＋视线）→木箱；媒介层＝`MEDIUM.fresco`（轻糊＋石灰罩＋灰泥相乘＋针孔接缝）＋装饰边框。
- 题材：码头仓库门口两位搬运工交接木箱，第三人低头看箱角；动态＝箱子交接弧线、衣摆微摆、落地灰、鸟横过天。
- 实测：qa 确定性 ✓、无跳变、36ms/帧；静止帧对 27%（壁画本来静，动作集中在交接）。
- 仍可改进：脸与手仍简；缺光环、天使、群像密度；衣褶明暗层次不及原作的多层罩染；草簇过匀。


---

## FILE: references/风格配方/39_piero.md

# 39_piero · 皮耶罗：几何秩序与清明体积

状态：研究配方＋单场景工程试作；2026-10-15建立并实做。已附`scenes/39_piero.js`，用`render.py --film style_studies --solo 39_piero --from 0 --to 6`运行；尚未通过画风忠实度或跨场景验证，不能借此升级为成熟画风。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以皮耶罗·德拉·弗朗切斯卡的比例、体积和光线关系为主；蛋彩与油画的材料区别保留。

## 可迁移的视觉语言

- 造型：大形先成立，头身、衣褶和新道具都具有简明而完整的体积。
- 空间：比例、间隔、透视和负形相互约束；有秩序不等于强制居中对称。
- 色光：清澈均匀的光与克制冷暖；饱和度随作品和媒介变化，不固定奶油滤镜。
- 边缘：主要形体交界清楚，细节服从整体度量，少用无目的碎笔。

## 随需求变化的内容

柱廊、圣经人物、静止姿态不是必备；「静谧」不能强迫动作变慢。

## 与近邻风格的区别

不同于拉斐尔的柔性群组与视线联系：这里先看形体间隔、几何比例和均匀光。

## 制作起点（待验证）

先用低细节体块排新场景的比例与负形，校透视后塑形和上色。人物快速移动也要保持形体不散、遮挡可读；纯代码以几何和光照为起点，人物仍按角色规则。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 地铁站里一人追赶列车：快动作不等于打破比例秩序。
- 餐桌上不同形状的家电：核体积关系，不靠古典题材识别。
- 太空温室的维修活动：不复用原作柱廊，核光和空间。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [《基督受洗》：蛋彩与几何关系](https://www.nationalgallery.org.uk/paintings/piero-della-francesca-the-baptism-of-christ)
- [《耶稣诞生》：油画色彩与叙事](https://www.nationalgallery.org.uk/paintings/piero-della-francesca-the-nativity)
- [《基督受鞭笞》：前后空间对照](https://en.wikipedia.org/wiki/The_Flagellation_of_Christ_(Piero_della_Francesca))

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：天文工作室；事件：仪器环转与几何秩序；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。


---

## FILE: references/风格配方/40_raphael.md

# 40_raphael · 拉斐尔：和谐组织与自然联系

状态：研究配方＋单场景工程试作；2026-10-15建立并实做。已附`scenes/40_raphael.js`，用`render.py --film style_studies --solo 40_raphael --from 0 --to 6`运行；尚未通过画风忠实度或跨场景验证，不能借此升级为成熟画风。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

侧重成熟期的形体、人物联系与清晰空间；早期佩鲁吉诺影响和后期更强戏剧性不硬合成一个平均风格。

## 可迁移的视觉语言

- 造型：轮廓连贯，身体和衣褶塑形圆融；人物理想化但有明确动作。
- 空间：主次群组、视线和手势互相连接；三角组织是一种可选方法，不是固定布局。
- 色光：有层次的红蓝与中性色关系、可读的肤色和柔和体积；根据新场景重定主色。
- 细节：画面信息有优先级，建筑、道具和人物共同支持主要事件。

## 随需求变化的内容

不强制《雅典学院》的拱门、两位中心人物、圣母抱婴或古装；不把每镜摆成中央三角。

## 与近邻风格的区别

区别于皮耶罗的度量感：这里更看重有机联系；区别于米开朗基罗：不把每个身体都强化成紧绷雕塑。

## 制作起点（待验证）

先画人与物的关系图，再为本次行动选择构图；在色块、光向和柔硬边缘上统一角色与环境。看不到原画题材时仍应显得清楚、圆融、有组织。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 社区维修课堂：多人各做一件相关的事。
- 产品工作台：无人镜头也要有主次与形体联系。
- 狭窄厨房的双人协作：检验非宏伟建筑场景。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [国家美术馆拉斐尔馆藏：不同阶段与题材](https://www.nationalgallery.org.uk/artists/raphael)
- [《粉红色圣母》：亲密动作](https://www.nationalgallery.org.uk/paintings/raphael-the-madonna-of-the-pinks-la-madonna-dei-garofani)
- [《雅典学院》：群组对照](https://en.wikipedia.org/wiki/The_School_of_Athens)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：园艺工作台；事件：水壶倾注与红蓝织物组织；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~70，不登记为实做）

- 原作锚定：《雅典学院》《圣礼辩论》《帕纳塞斯》。签名：半圆楣窗＋金褐／红／群青装饰带、中心透视筒拱加藻井、远端一片天、棋盘格地面、壁龛雕像、饱和袍色成组交谈。
- 路线：`scenes/40_raphael.js`。拱顶按层数 N=9 几何级数退向消失点，每层按角度切藻井格，侧墙交替壁柱／壁龛，地面按层与列画棋盘；人物用 `MEDIUM.figure` 并按手眼互指（书、星盘、手卷）；远处三个小人沿地面走。
- 仍可改进：人物钟形袍与雷同的脸；壁龛雕像像蜡烛；缺肤色与衣料的光泽。


---

## FILE: references/风格配方/41_michelangelo.md

# 41_michelangelo · 米开朗基罗：雕塑性与姿态张力

状态：研究配方＋单场景工程试作；2026-10-15建立并实做。已附`scenes/41_michelangelo.js`，用`render.py --film style_studies --solo 41_michelangelo --from 0 --to 6`运行；尚未通过画风忠实度或跨场景验证，不能借此升级为成熟画风。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以绘画、素描中相通的雕塑性造型为核心；西斯廷顶画是参考之一，不把雕塑、壁画和晚期作品的材料混为一谈。

## 可迁移的视觉语言

- 造型：骨架、受力、扭转和压缩塑造体量；力量由姿态产生，不是给所有角色加肌肉。
- 轮廓：重叠与透视缩短清楚，主体像占据真实空间的实体。
- 色光：用明暗建立大体积；顶画可参考清晰色块，素描研究用于结构，不直接当综合色板。
- 空间：强势主体与负形互相牵引；可在普通视角成立，不强制仰拍穹顶。

## 随需求变化的内容

不默认裸体、古典神祇、伸指触碰或固定肌肉比例；现代服饰和非人物主体同样要成立。

## 与近邻风格的区别

区别于科尔托纳：体块与姿态的力是重点，而非繁盛群组、天顶幻觉和装饰密度。

## 制作起点（待验证）

先验证受力剪影与透视缩短，再处理体积、衣服和光。表演按动作起因设计；代码负责层次和变换，不能用几个椭圆假充经过解剖设计的人体。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 救援人员用力拉开变形的门：隔着制服也有受力。
- 折叠机械臂的伸展与收拢：核非人物体块。
- 一个人安静系鞋带：小动作也能有结构张力。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [大都会米开朗基罗展厅：素描、雕塑与设计](https://www.metmuseum.org/exhibitions/listings/2017/michelangelo/exhibition-galleries)
- [西斯廷顶画官方资料](https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta.html)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：石质吊臂；事件：机械关节转动与雕塑般受力；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~65，不登记为实做）

- 原作锚定：《阿特拉斯奴隶》（雕像陷在粗石里的未完成）、《利比亚女先知习作》（红粉笔背身）、《创造亚当》。旧版是机械臂加球，与米开朗基罗的神韵无关，已弃。
- 路线：`scenes/41_michelangelo.js`。灰度形体图（椭圆光暗叠出肩胛、脊沟、背阔肌；光从左上）→ 按明暗＋梯度生成确定性排线（斜 50°为主，暗处交叉）→ 整体剪影边界像素做背光侧加粗、间断的粉笔颗粒轮廓 → 缓存；运行时按 y 从上到下揭示，粉笔跟着扫。右侧是同一人翻转缩小的旧习作；纸有撕边、霉斑、纤维、几行不成字的注记。
- 要点：部件之间的接缝不能画轮廓（用整体剪影，否则露出「玩偶拼装」）；下端渐隐代表「未完成」。
- 仍可改进：头部过圆、上臂偏短、没有真正的躯干扭转；亮处完全留纸的对比可以再强。


---

## FILE: references/风格配方/42_guardi.md

# 42_guardi · 瓜尔迪：空气、碎光与松动边缘

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以城市景观与幻想建筑画中的空气和笔触为主；避免用一张威尼斯图概括其所有时期。

## 可迁移的视觉语言

- 笔触：短促、松动、点簇式亮笔，轮廓有断续，关键结构仍可辨认。
- 色光：银灰或暖灰中保留局部亮色，空气把建筑、人物和远景联系起来。
- 空间：远近层次和小尺度人物建立环境体量；准确测绘不是唯一目标。
- 材质：建筑、水、天空各有不同笔触方向，不能整屏盖同一种颗粒。

## 随需求变化的内容

威尼斯、贡多拉、运河和废墟不是风格必要条件；不强制每景有水。

## 与近邻风格的区别

区别于卡纳莱托的清晰测绘感；区别于西斯莱，不能只换成晴蓝绿调的通用印象派。

## 制作起点（待验证）

先建立可读的城市/室内/工业空间，再让边缘和亮笔随深度松动。纹理绑定世界或物体坐标，运动中不能全屏重洗随机数。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 雨后高架车站的客流。
- 干燥机库里打开检修门：没有水仍有空气。
- 冬日社区广场的集市：更换季节与主体尺度。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [《带废墟拱门的幻想景观》](https://www.nationalgallery.org.uk/paintings/francesco-guardi-a-caprice-with-a-ruined-arch)
- [美国国家美术馆瓜尔迪作品集](https://www.nga.gov/artists/1363-francesco-guardi/artworks)
- [《潟湖幻想景观》](https://www.nationalgalleries.org/art-and-artists/13736/lagoon-capriccio)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：旧港帆艇；事件：帆船穿过碎光与松动建筑边缘；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~78，品味项待花叔）

- 原作锚定：《威尼斯潟湖》《大运河与里亚托桥》。注意搜索结果里混入了现代照片（Salute 教堂），已弃用。签名：低地平线、银灰绿巨大空气、细长舢板、人小到只剩黑身加一两点白与红、笔干而快、边缘松动。
- 路线：`scenes/42_guardi.js`。天（宽幅积云，暖亮冷暗）／岛塔／水（天光长条＋岛塔倒影）各自过 `MEDIUM.broken`（细长干笔、低饱和）；舢板与撑篙人小画布重绘并拉长压暗倒影；水面逐行位移；云漂；鸟。
- 仍可改进：塔的笔触偏叠砖；人物仅剪影；缺 Guardi 特有的闪烁白点。


---

## FILE: references/风格配方/43_lorenzetti.md

# 43_lorenzetti · 安布罗焦·洛伦采蒂：可阅读的社会空间

状态：研究配方＋单场景工程试作；2026-10-15建立并实做。已附`scenes/43_lorenzetti.js`，用`render.py --film style_studies --solo 43_lorenzetti --from 0 --to 6`运行；尚未通过画风忠实度或跨场景验证，不能借此升级为成熟画风。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以城市叙事与其他空间性作品互相对照；不是把所有题材画成锡耶纳市政壁画。

## 可迁移的视觉语言

- 空间：建筑、道路、门洞和场所把多种生活活动连接起来；局部视点可服务阅读。
- 造型：人物虽小但动作与职业关系清楚，建筑有体积而非扁平图标。
- 色光：土色、矿物色与细节明暗保持整体统一，避免旧纸滤镜压暗所有信息。
- 叙事：多个事件可以同时存在，但有主次、路径和清楚的因果联系。

## 随需求变化的内容

不强制横长卷、城墙、中世纪服饰或密密麻麻的人；复杂度来自本次内容。

## 与近邻风格的区别

区别于波斯细密画：空间更强调城镇实体与生活活动的连续；不靠满铺几何花纹建立密度。

## 制作起点（待验证）

从本次场所的连接关系搭世界画布，为人物活动安排可见路径，再分层绘制。视线引导可用局部动作与镜头，不做一排彼此无关的小卡片。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 现代物流园：卸货、分拣、派送彼此关联。
- 单间诊所：小空间里也有可读的协作。
- 无人温室管网：没有人物时以实际设施连接叙事。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [意大利文化部：好政府的城市与乡野](https://catalogo.cultura.gov.it/approfondimento/l-allegoria-del-buon-governo-ambrogio-lorenzetti/il-buon-governo-citta-e-campagna)
- [乌菲齐《献耶稣于圣殿》：不同空间题材](https://www.uffizi.it/opere/presentazione-al-tempio)
- [完整壁画组：不同叙事情绪对照](https://en.wikipedia.org/wiki/The_Allegory_of_Good_and_Bad_Government)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：剖面图书馆；事件：红书下滑、落入书车、随车驶离；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。
- 实修：取消书的取模复位，书车先停住接书，书绑定车架后再驶离；复核未再出现飞回入口。

## v2 实做（2026-10-16，自评 ~72，不登记为实做）

- 人物重做（用户反馈「人物还需疯狂优化」）：头小身长、窄肩外撇长袍、褶线、左亮右暗、前脚探出下摆、3/4 侧；街上 20 人循环行走，近大远小。

- 原作锚定：《良政的效果·城市》《良政寓言》（仅两幅不同作品）。签名：建筑一栋叠一栋占上半、粉／灰／赭墙成排小拱窗、垛口塔、底层拱廊剖开露出作坊、街上一带小人各干各的、深褐边带。
- 路线：`scenes/43_lorenzetti.js`。形层（天→中景低楼→左右主楼→剖开的鞋匠作坊→街→台阶）→ `MEDIUM.fresco`；小人每帧后画（圈舞、驮骡、脚手架吊石、鞋匠、旗）。
- 第二轮修了：中间露出空白灰泥、人伸双臂像卡通、骡子压圈舞。
- 仍可改进：街面人流要翻几倍；墙面要有颜料层；小人需要更自然的比例与衣褶；加透视退远的街道。


---

## FILE: references/风格配方/44_cortona.md

# 44_cortona · 彼得罗·达·科尔托纳：巴洛克体量与流动群组

状态：研究配方＋单场景工程试作；2026-10-15建立并实做。已附`scenes/44_cortona.js`，用`render.py --film style_studies --solo 44_cortona --from 0 --to 6`运行；尚未通过画风忠实度或跨场景验证，不能借此升级为成熟画风。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以宏大装饰绘画和叙事画中的群组组织、色光与空间为主；天顶效果是应用分支。

## 可迁移的视觉语言

- 形体：饱满人物、织物和环境体量形成相互推拉的群组。
- 空间：斜向联系、前后穿插和局部越框造成连续感；构图为新事件重新生成。
- 色光：丰富暖色和冷色相互支撑，以亮暗把繁复内容分成可读层次。
- 材料：建筑、绘画与装饰可以接续，但要保留各自边界和物理触感。

## 随需求变化的内容

不强制满屏天使、云团、徽章、金边、仰拍或螺旋；日常场景也须先有清楚的事情。

## 与近邻风格的区别

区别于米开朗基罗的单体张力；区别于波佐以建筑透视错觉为主的路线。

## 制作起点（待验证）

先画三层大群组及其受光关系，用遮挡和色光控制密度；再加细节。若做越框与天顶，测观察点，不能让装饰盖住动作。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 大型剧场幕后同时换景：用真实活动形成群组。
- 维修厂起吊设备：主次体量与对角关系。
- 两人餐桌小场景：缩小规模后仍有丰沛但克制的组织。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [乌菲齐：皮蒂宫暖室四时代壁画，与天顶作品交叉对照](https://www.uffizi.it/en/artworks/stove-room)
- [Museum With No Frontiers：巴贝里尼天顶馆藏条目](https://baroqueart.museumwnf.org/database_item.php?id=monument%3BBAR%3Bit%3BMon11%3B18%3Bit&pageT=N)
- [画家与作品目录：继续对照非天顶作品](https://en.wikipedia.org/wiki/Pietro_da_Cortona)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：剧场换景；事件：悬吊道具与层叠幕布运动；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~70，不登记为实做）

- 原作锚定：《神意的寓言》巴贝里尼天顶、《劫掠萨宾妇女》（只有两幅不同作品，第三条与第一条同幅被去重丢弃）。签名：灰泥画框加镀金圆章、中心暖金放射光、云团堆体积、人群绕中心旋转、衣带与人漫出框。
- 路线：`scenes/44_cortona.js`。三层灰泥带＋蛋形纹＋四角金圆章 → 开口天空渐变加放射光 → 云团（整体凹凸轮廓，沿朝向中心的方向打光，外侧弧线勾团块）→ 人群（M.figure 旋转着绕中心）＋沿椭圆法线展开的红蓝绸带 → 中心白衣者与金光呼吸 → MEDIUM.fresco。
- 教训：逐个球形径向渐变叠云会读成肥皂泡；云要先成一个凹凸整体，再沿光向打光。衣带宽度要沿路径法线展开，固定角度会变成头发丝。
- 仍可改进：人物仍是钟形袍；缺强短缩与强明暗；高光弧线偏卡通。


---

## FILE: references/风格配方/45_renoir.md

# 45_renoir · 雷诺阿：暖冷交织与有温度的人物

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评 ~58、未经独立复核，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

优先1870年代至1880年代初的印象派语言；1880年代较线性的转向及晚期不同塑形须另注明，不强称全生涯统一。

## 可迁移的视觉语言

- 笔触：软硬边缘互相转换，色触可见但不把脸和手打碎。
- 色光：暖肤色与冷色反光相互作用，阴影保留色彩，不给整张画加统一橙色。
- 造型：圆润、具有触感的身体与衣料；亲近感来自人物关系，不是统一微笑脸。
- 空间：主体与环境共享光色，远近差异仍清楚；室内外按实际光照重新配置。

## 随需求变化的内容

不强制午宴、草帽、斑驳树影、法国花园、粉色肤色或特定人群；夜景也可研究迁移。

## 与近邻风格的区别

相较毕沙罗更强调人物、肤色与柔软塑形；相较西斯莱，风景空气不是唯一组织中心。

## 制作起点（待验证）

先用可靠角色素材建立结构，分区域做较细的肤色/手部笔触与较松的环境笔触；色光统一但保留材质差异。光斑只在光源和遮挡成立时使用。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 不同肤色的同事在办公室整理设备。
- 无人早餐桌：靠色彩与触感而非漂亮人物识别。
- 夜间小店的一次急促交接：避免暖光等于慢动作。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [菲利普斯《船上的午宴》](https://www.phillipscollection.org/collection/luncheon-boating-party)
- [芝加哥艺术博物馆《两姐妹》研究](https://publications.artic.edu/api/epub/paintingsanddrawings/135639/print_view)
- [芝加哥艺术博物馆《费尔南多马戏团的杂技演员》](https://publications.artic.edu/api/epub/paintingsanddrawings/135637/print_view)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：太空舱维修；事件：生成底稿上的手臂、管线局部形变与泄漏减弱；路线：生成底稿＋代码局部变形。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。
- 明确不足：局部网格位移不等于完整抓握/换手/转阀表演；复杂角色互动需姿态帧或层级绑定，不能依靠好看的底稿掩盖动作不足。

## v2 实做（2026-10-16，自评 ~58，未经独立复核）

- 路线：`scenes/45_renoir.js`。旧版是外部位图＋网格变形，已换成代码画法并备份旧版。形层＝树冠／叶隙天光／树干／沙地／桌／远景人群；`MEDIUM.broken` 重绘：树冠与地面斜向短笔、人群单独一层竖向细笔（人群若和地面共用横笔，会被抹成躺倒的样子）；光斑层（暖黄亮斑／蓝紫影）单独重绘缓存，两份错位淡入淡出摇曳，并以低透明度再落到人身上；近景一对舞者每帧小画布重绘。
- 教训：人与背景必须分层重绘、各用各的笔向；光斑层盖在人上要降透明度，否则人被盖成半截。
- 仍可改进：人像偏玩偶；缺暖粉肤色与衣料高光；中景人群太整齐。

---

## FILE: references/风格配方/46_pissarro.md

# 46_pissarro · 毕沙罗：生活流动与环境中的人物

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

优先其印象派城市、乡野语言；新印象派点彩阶段单独标注，不与松散笔触混在同一镜里。

## 可迁移的视觉语言

- 笔触：小而有方向的色触建立道路、建筑、植被和人物，不只是随机噪声。
- 色光：天气与时段统筹局部颜色；明暗中仍有环境反光。
- 空间：从较高观察点到地面视点都可使用，行人和活动嵌在可信环境中。
- 造型：人物常是生活事件的参与者，有位置、尺度和动作，而非散落装饰点。

## 随需求变化的内容

不强制巴黎林荫大道、鸟瞰、马车、农民或下雨；不同场景重定观察点。

## 与近邻风格的区别

区别于雷诺阿的人物柔软塑形，和西斯莱以天空/地面大关系统摄的风景；本卡关注环境中发生的生活活动。

## 制作起点（待验证）

让街道/室内表面笔触随方向和深度变化，人物运动保留稳定种子和区域遮罩；拥挤度来自故事，不靠加人掩盖空画面。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 共享办公区里多人收拾行李。
- 冬日仓库自动分拣：用设备活动替代行人。
- 乡间临时诊所开门：改变街景题材与视点。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [《夜晚的蒙马特大道》：城市与系列观察](https://www.nationalgallery.org.uk/paintings/camille-pissarro-the-boulevard-montmartre-at-night)
- [《西德纳姆大道》：不同城市空间](https://www.nationalgallery.org.uk/paintings/camille-pissarro-the-avenue-sydenham)
- [《猪肉商》：近距离劳动题材](https://www.nationalgallery.org.uk/paintings/camille-pissarro-the-pork-butcher)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：秋日果园；事件：背影推车，人物进入环境色触；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~75，品味项待花叔）

- 路线：`scenes/46_pissarro.js`。形层（天／远景教堂与丘陵／斑块田／小路／六棵树）→ `MEDIUM.broken`（天水平长笔、地面按地势走向、树冠多向短笔、暖亮冷暗互补抖动）→ 缓存；动态＝云漂、树冠顶层飘叶笔、行人（小画布→broken→贴回）沿路走近。
- 题材：集市日乡间小路，两位挑篮农妇与一个推车人；路把视线带进深处；树影横过路与田。
- 实测：qa 确定性 ✓、无跳变、18ms/帧。
- 仍可改进：人物脸是白团；教堂被近树盖住；树冠偏「毛球」，缺枝干透出；与西斯莱（47）的区分主要靠笔短、多向、绿里的橙粉跳动，仍待并排验证。


---

## FILE: references/风格配方/47_sisley.md

# 47_sisley · 西斯莱：空气、天气与连贯风景

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以其风景语言为主要已知基础；室内、角色近景和科幻是迁移实验，不称艺术家已有此类成熟范例。

## 可迁移的视觉语言

- 色光：天空和天气影响地面、建筑与水；不是所有画面都晴蓝绿。
- 笔触：较轻的断续色触依附表面方向，远处简化而近处仍可辨认。
- 空间：空气层次连续，地平与道路等结构引导观看，不只是一张水面背景。
- 造型：小人物和建筑维持风景尺度；大幅人物特写需要单独验证。

## 随需求变化的内容

不强制河流、桥、晴天、法国乡间；雪、洪水或阴天可用作变化对照。

## 与近邻风格的区别

区别于莫奈睡莲的近距离色光场；也不默认毕沙罗式密集活动或瓜尔迪式更松动的城市轮廓。

## 制作起点（待验证）

先统一环境光与深度，再分别处理天空、硬表面和有机物的笔触。新人物扩大时要重做结构与局部笔触密度，不能直接放大小点人。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 没有河水的冬季工业园。
- 雨后郊区公交站的一次上车。
- 室内温室维护：作为超出原风景范围的迁移压力测试。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [国家美术馆西斯莱馆藏与生平](https://www.nationalgallery.org.uk/artists/alfred-sisley)
- [《马尔利勒鲁瓦的饮马池》及雪景系列](https://www.nationalgallery.org.uk/paintings/alfred-sisley-the-watering-place-at-marly-le-roi)
- [苏格兰国家美术馆：雪景对照](https://www.nationalgalleries.org/art-and-artists/artists/alfred-sisley)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：雪野列车；事件：列车驶过连贯的雪地与天空；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~80，品味项待花叔）

- 路线：`scenes/47_sisley.js`。三层各自重绘并缓存：天（宽 2600 的积云：暖白本体＋淡紫灰阴面＋暖黄受光，`MEDIUM.broken` 水平长笔）、水（天光倒影＋被镜像压暗的房子/树/杆倒影，水平长笔）、水面之上的景（半淹客栈、白杨、电线杆、远岸）。动态＝云慢漂、水面逐行位移越近越大、摆渡船（小画布→broken→贴回）、船尾水纹。
- 题材：涨水后的村口，摆渡人撑船载木箱。
- 实测：qa 确定性 ✓、无跳变、14ms/帧。
- 已修：`broken` 外扩 14px 再糊，水面逐行位移的目标宽度加宽，消除左缘一排缺口小圆点。
- 仍可改进：房顶读成一块平板；船的倒影偏暗；人物只是剪影。


---

## FILE: references/风格配方/48_gauguin.md

# 48_gauguin · 高更：平面、轮廓与象征色

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

侧重综合主义和平面象征色的语言；不把布列塔尼、塔希提和不同媒介当作同一套固定题材。

## 可迁移的视觉语言

- 色彩：大面积色域承担情绪和结构，不机械复制自然色；颜色需有主题依据。
- 造型：简化形体与较明确轮廓相互支撑，仍能识别新主体。
- 空间：可压缩深度、提高地面视角或用叠放关系组织，但不是所有物体全平。
- 表面：大色面保持内部微妙变化，不能退化成统一黑边矢量填色。

## 随需求变化的内容

不强制热带植物、棕色皮肤、特定服装或「异域」装饰；文化题材来自用户需求，不作为画风捷径。

## 与近邻风格的区别

区别于普通扁平插画：色面有情绪与象征关系；区别于夏加尔：不必倒置、漂浮或打碎空间逻辑。

## 制作起点（待验证）

先用少量大色面安排新场景的心理重心，再细化轮廓、层叠和材质。动作可快可慢，色域随物体保持一致，禁止整帧随机换色。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 现代夜班便利店。
- 一组没有人物的维修工具。
- 办公室争论中的交接动作：不靠热带题材识别。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [大都会高更专题：跨媒介与象征主义](https://www.metmuseum.org/essays/paul-gauguin-1848-1903)
- [《午休》：人物与平面空间](https://www.metmuseum.org/art/collection/search/436449)
- [高更纽约馆藏展：绘画、雕塑、版画的差别](https://www.metmuseum.org/exhibitions/listings/2002/gauguin)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：黄昏染布院；事件：风鼓织物，象征色面相互支撑；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~65，品味项待花叔）

- 路线：`scenes/48_gauguin.js`。全部形走 `MEDIUM.flat`（同色块里顺笔向的短条＋深群青轮廓，宽度 5–8px）；朱红色场、黄赭坡、紫褐斜树干把画面劈开，前景三位戴白帽的妇人被画框裁掉，男孩牵山羊缩成远景（缩小是为了不放大幼稚的造型）。
- 实测：qa 确定性 ✓、无跳变、8ms/帧。
- 关键教训：折线人物读成表情包，一律用平滑闭合曲线（场景内 `smooth()`）；帽翼要画在脸后，脸不能被盖住。
- 仍可改进：男孩和山羊仍幼稚；树干过直；缺高更的大面积紫褐阴影与象征性小动物。


---

## FILE: references/风格配方/49_chagall.md

# 49_chagall · 夏加尔：记忆空间与情感色彩

状态：研究配方＋单场景工程试作；2026-10-15建立并实做。已附`scenes/49_chagall.js`，用`render.py --film style_studies --solo 49_chagall --from 0 --to 6`运行；尚未通过画风忠实度或跨场景验证，不能借此升级为成熟画风。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以绘画中的诗性空间为主；早期村庄、后期宗教画和舞台/玻璃媒介分别比较，不抹平其差别。

## 可迁移的视觉语言

- 空间：方向、尺度和邻接关系可以服从情感，但观众仍需读懂主要行动。
- 色彩：色域与局部形体共同表达情绪，不必固定某一组高饱和蓝红。
- 造型：人物、动物和器物保持可辨认的性格，夸张与变形有联系。
- 叙事：现实细节和记忆意象可以共存；意象来自新故事，而非现成象征清单。

## 随需求变化的内容

不强制漂浮情侣、提琴手、山羊、俄式村庄；没有飞行也可以研究这套空间和颜色关系。

## 与近邻风格的区别

区别于高更的大平面与轮廓；区别于达利的写实幻象，不能仅给写实物体做液化就称夏加尔。

## 制作起点（待验证）

先明确本次现实关系与情感关系，再决定哪里改变尺度或方向；所有变形保持角色身份与物体接触连续。动作节奏由叙事决定。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 两位远程同事跨时区协作。
- 无人房间里的搬家物品与记忆。
- 火车站的匆忙告别：避免自动添加飞天情侣。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [MoMA《我与村庄》](https://www.moma.org/collection/works/78984)
- [MoMA《生日》](https://www.moma.org/collection/works/79360/)
- [法国国家夏加尔博物馆：宗教主题收藏的边界](https://www.culture.gouv.fr/rechercher-une-publication-du-ministere-de-la-culture/repertoire-des-informations-publiques/Musees-des-Beaux-arts/musee-national-marc-chagall)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：搬家的记忆；事件：旧箱打开，花与信件飞向倒置空间；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。


---

## FILE: references/风格配方/50_ma_yuan.md

# 50_ma_yuan · 马远：偏置重心、留白与精练笔墨

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

以南宋马远山水和诗意小景为研究范围；「马一角」是组织倾向，不是固定左下角模板，也不等同所有中国水墨。

## 可迁移的视觉语言

- 空间：实景与未画出的空间相互建立尺度、方向和情境；空白不是待填背景。
- 笔墨：有骨力的轮廓、皴擦与浓淡变化形成近景质地，远景更简练。
- 构图：偏置重心和伸出画面的枝/岩等形成引导；可以更换方向、比例与主体。
- 色光：墨与节制设色协作；不是整画去色、模糊或加宣纸纹。

## 随需求变化的内容

不强制古人、山水、某一角、孤舟、梅花或大块空屏；现代场景的留白也必须表达空间和事件。

## 与近邻风格的区别

区别于范宽的巨嶂体量与细密皴点；区别于泛水墨写意，不靠墨晕扩散作为唯一识别特征。

## 制作起点（待验证）

先以实体和负形安排新事件，再用有方向的笔锋、干湿和远近浓淡解释结构。留白中的动态只能揭示故事需要，不能加粒子去「填空」。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 冬夜站台上一名等车的人。
- 无人工作台上被打开的折叠工具。
- 两人在门口快速传递雨伞：检验动作变化与留白的关系。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [大都会《月下赏梅》：视觉诗与情境](https://www.metmuseum.org/art/collection/search/44638)
- [故宫《山径春行》馆藏展示](https://south.npm.gov.tw/SelectionsDetailC004100.aspx?Cond=c693cd84-df8f-4e6f-8724-d7025ac43c20)
- [大都会《桃花源》图录：继续核对不同花鸟山水](https://resources.metmuseum.org/resources/metpublications/pdf/Peach_Blossom_Spring_Gardens_and_Flowers_in_Chinese_Painting.pdf)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：崖边雨棚；事件：纸伞随风越过留白；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，第二轮自评 ~78，第一轮独立复核 74，品味项待花叔）

- 原作锚定：《踏歌图》《梅石溪凫》《山径春行》。签名：绢底泛金褐、一角构图、斧劈皴（宽扁侧锋）、垂柳长枝、渺小的人看向空处、清墨渲远山无轮廓。
- 路线：`scenes/50_ma_yuan.js`。`MEDIUM.silk` 绢底（经纬线＋晕边）→ 远山 blur 渲染 → 岩石（多边形裁剪＋宽扁 `P.brush` 斧劈＋细硬皴＋断续轮廓）→ 老柳干（顿挫粗线）→ 动态：垂条（成簇、弯、长短不一，逐条 `P.brush`，风吹摆动）、书生（背影、一笔衣纹、留绢、抬袖指向远处）、舟、鸟、水纹 → 绢纹相乘罩。
- 实测：qa 确定性 ✓、无跳变、8ms/帧。
- 教训：等距竖线的垂条读成栅栏；人物不填满、背影＋衣纹最稳；雾带用径向渐变，矩形渐变会在边缘露接缝。
- 第二轮试验：树干分段变宽读成竹节、斧劈改多边形楔读成箭头，均已回退；现用一气粗线加树皮短笔、短宽毛笔斧劈。
- 仍可改进：岩石斧劈仍偏密；树干收笔偏钝；落款只有印没有字。


---

## FILE: references/风格配方/51_persian_miniature.md

# 51_persian_miniature · 波斯细密画：层叠空间与精密叙事

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

不是单一艺术家或单一时代。初始聚焦帖木儿晚期赫拉特与早期萨法维大不里士书画；制作前选定一个范围，不把所有波斯/莫卧儿绘画混用。

## 可迁移的视觉语言

- 空间：抬高视点、展开建筑和层叠景物，使多个事件可同时阅读；不硬套单点透视。
- 造型：细线、清楚姿态与精密小物共同叙事，人物不是图案填充。
- 色彩：矿物般饱满色域与细密纹样相互控制；金色用于合适的材料层。
- 构成：文字区、边饰、画面可互相呼应，也可在无文字的新场景中保留组织逻辑。

## 随需求变化的内容

不强制花园、宫殿、地毯、波斯文字、边框或骑马人物；不拼凑不同地区纹样充当历史准确性。

## 与近邻风格的区别

区别于莫卧儿自然观察卡的精细写生，也不同于洛伦采蒂的城市实体连续空间；不要把三者统称「精致东方画」。

## 制作起点（待验证）

为新题材重建多层场所和行动路线，主体分层与图案分层分开；纹样跟随表面，运动时不能漂移。字需确有内容和可靠字形，否则不伪造书法。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 多层城市图书馆的书籍流转。
- 现代食品工厂的完整协作过程。
- 单件机械的分层检修：不用花园或宫殿验证迁移。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [大都会：沙阿塔赫马斯普《列王纪》研究](https://www.metmuseum.org/essays/the-shahnama-of-shah-tahmasp)
- [大都会：《列王纪》跨时期馆藏说明](https://www.metmuseum.org/art/collection/search/446551)
- [大都会宫廷艺术教学材料：不同页画对照](https://www.metmuseum.org/learn/educators/curriculum-resources/~/media/Files/Learn/For%20Educators/Publications%20for%20Educators/Islamic%20Teacher%20Resource/Unit5.pdf)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：水利庭院；事件：层叠空间里的水轮与水流；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~80，品味项待花叔）

- 原作锚定：赫拉特《尤素福与祖莱哈》、花园浴女页、沙赫塔赫马斯普《列王纪》页。签名：地面像竖起的挂毯（俯视平铺）、建筑被切开露出内室、满铺几何瓷砖、金边＋青金石蓝边框、文字块进画、人小而侧身大头巾。
- 路线：`scenes/51_persian_miniature.js`，全程平涂＋深褐轮廓；星形瓷砖周期取模满铺；八角水池、折线水渠（金边＋青瓷）、树冠点叶；动态＝汲水轮转、渠水金波沿折线流、金鱼绕池、花瓣飘、园丁摇杆、读书人呼吸。
- 实测：qa 确定性 ✓、无跳变、3ms/帧。
- 仍可改进：人物偏小偏简；文字块是假连笔；地面缺层叠。


---

## FILE: references/风格配方/52_south_park.md

# 52_south_park · 南方公园：数字剪纸与有限表演

状态：研究配方；2026-10-16 已按 16 号协议重做演示（见文末「v2 实做」），自评与独立复核均未达 80，不登记为实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

研究该系列的主要数字剪纸视觉与表演语言；特殊集数的写实、动漫等画法不归为默认。官方2013年FAQ证明数字重建剪纸路线，不用它声称当前软件版本。

## 可迁移的视觉语言

- 造型：几何化、清楚的大剪影与少量关键五官；新角色有自己的比例和服饰识别点。
- 材料：平面纸片层级、克制纹理与遮挡，不能自动升级为光滑3D或厚重纸雕。
- 空间：背景为行动提供地点与接触，人物和道具共享平面尺度。
- 表演：嘴形、眼神、姿态切换和停顿承担信息；有限动作不等于角色全程木偶滑行。

## 随需求变化的内容

不复制四位主角、雪镇、校车或台词；学习视觉不等于必须加入冒犯性笑料。

## 与近邻风格的区别

区别于Rick & Morty的细描边与更灵活线性角色；区别于皮影的透光材料和杆件关节。

## 制作起点（待验证）

明确选择本风格时，镜头表写`画风：52_south_park 南方公园式数字剪纸`和`角色：原创语义SVG纸片角色`；可用原创语义SVG纸片角色，按部件/枢轴/表情状态组织；这是平面风格的窄例外，不推广到真人或其他画风。纸纹绑定部件坐标，脚步与接触有状态，不仅整组平移。需生帧时仍可走10号。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 新设计的成年物业人员讨论漏水。
- 无角色的自动售货机卡货：有限动作仍清楚。
- 多人疏散的快动作：检验受限造型是否保持可读。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [South Park Studios：数字重建剪纸官方FAQ](https://southpark.cc.com/news/712d55/faq-do-you-still-use-construction-paper-to-animate-the-show)
- [官方剧集入口：制作时选择不同场所与动作的片段对照](https://southpark.cc.com/)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：洗衣店意外；事件：原创成年角色按键、袜子飞出、惊讶反应；路线：代码绘制与动画。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。

## v2 实做（2026-10-16，自评 ~75，品味项待花叔）

- 签名：剪纸感（边缘抖动、纸纤维）、眼睛贴脸的两个白椭圆加黑点、梯形身体、黑短柱腿、平涂＋细黑轮廓、整块平移/绕枢轴转。
- 路线：`scenes/52_south_park.js`。每块形状用 `P.cut` 剪出抖动边缘；`kid()` 绕颈/肩枢轴动画；嘴是黑半椭圆开合；落雪 12fps 步进。题材换成公交站：校车滑入、车门啪地开、孩子排队跳上车。服装配色避开具名角色组合。
- 实测：qa 确定性 ✓、无跳变、6ms/帧、运动 5.3%。
- 仍可改进：孩子是同一个模子；上车只是平移加跳；缺嘴形配对白。


---

## FILE: references/风格配方/53_pixar.md

# 53_pixar · 皮克斯：形体、材质与表演的风格家族

状态：研究配方＋单场景工程试作；2026-10-15建立并实做。已附`scenes/53_pixar.js`，用`render.py --film style_studies --solo 53_pixar --from 0 --to 6`运行；尚未通过画风忠实度或跨场景验证，不能借此升级为成熟画风。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)，再读本卡。作品用于比对视觉语言，人物、物品、构图和镜头不直接搬用。下面的稳定特征是研究归纳，实施与迁移方案是待验证假设；不得伪称官方参数或已实测能力。

## 适用范围

皮克斯不是单一画风。先按需求选择一个影片级美术范围；《Luca》的图形化绘画感、《Soul》现实纽约与抽象灵魂世界等不能无说明混为一体。

## 可迁移的视觉语言

- 形体：先设计可辨认剪影和大小比例，再做表面细节；大眼睛、圆脸和光滑塑料不是通用定义。
- 材质：材质承担故事与性格，布、皮肤、金属等要有区别；反光不越过美术方向。
- 光色：光引导叙事焦点，可风格化地调整物理规律；不是固定金色轮廓光或蓝紫背景。
- 表演：姿态、重心、视线与预备/跟随动作连贯；情绪来自动作因果，不靠表情贴图乱换。

## 随需求变化的内容

不默认所有物体长脸、不套同一种萌脸；不复制已有角色或强制使用皮克斯软件。

## 与近邻风格的区别

区别于早期光追CGI卡的统一塑料和反射球；本卡将形体、不同材质和表演一起设计。不同影片之间也要辨明边界。

## 制作起点（待验证）

无脸物体场景可使用3D建模与物理/关键帧；人物与拟人角色当前遵循10号的帧库/合成路线。全3D角色建模绑定仍是待建设能力，不能绕过入口的角色规则或声称已获支持；只有经过画面验证后才能称某分支有效。纯代码要求不能以简单球柱人或一张AI背景冒充；先暴露建模、绑定、光照能力缺口。

动作速度、帧率、镜头和配乐按本次叙事确定；不把画面的安静气质等同慢动作。工程接入遵循[风格作者规范](../08-风格作者规范.md)，新渲染器实做后才登记引擎id。

## 跨场景验证题（不是固定模板）

- 原创成年修理员排查机器故障。
- 无人洗衣房里失衡的洗衣机：不加脸也有事件。
- 新设计的动物角色在湿滑地面搬物：核体量、接触和材质。

至少选不同题材/空间尺度/主体类型的测试；不要求每次完整跑一遍。静帧与动态验收分别记，未覆盖的范围继续标为待验证。

## 参考与证据边界

- [Pixar RenderMan：风格化贯穿造型、材质、光和特效](https://prod.renderman.pixar.com/stories/stylization-at-pixar)
- [Pixar《Luca》：影片级美术范围](https://www.pixar.com/luca)
- [Pixar《Soul》：现实环境分支](https://www.pixar.com/soul)
- [Pixar RenderMan：《Soul》的摄影、材质与光](https://renderman.pixar.com/stories/cinematography-with-soul)

一手馆藏/制作资料用于核查作品与方法；百科入口只辅助定位。开工仍需实际并看多幅原作或不同场景片段，记录稳定特征和例外；作品列表不等于已经完成多图视觉实验。

## 使用后回流

使用前查看本节最新已验证结论；当前有6秒单场景输出的技术检查；画风忠实度与跨场景视觉验证未完成。后续只记录影响结果的发现：日期、题材、采用路线、参考与输出路径/哈希、问题、修法、验证状态和适用范围。失效结论改原句，不追加矛盾规则。跨场景复现后才把研究假设升为实做配方；可重复的工程问题优先修工具并测试。用户偏好单独进入品味档案，不扩张授权。


### 2026-10-15 · 单场景试作回流

- 场景：无脸洗衣机；事件：滚筒受阻、机身晃动、开门后布料落地；路线：程序化3D。
- 检查：确定性复测、完整MP4解码及独立抽帧审片；短片快动指标按现有门禁降黄，不能推导长片达标。
- 边界：这次只证明该工程可运行并可观看；艺术家/工作室风格相似度仍有限，不能把几何、色板或纹理参数当最终标准。
- 实修：门的开启先于布料释放，衣布终点按地砖高度约束；独立复核销掉原时序和贴地感问题。这是解析网格，不是物理布料仿真。


---

## FILE: references/风格配方/55_dunhuang.md

# 55_dunhuang · 敦煌壁画（北朝）：干泥壁上的矿物色与横飞的线

状态：研究配方；2026-10-16 新增 v1 演示（见文末「v1 实做」），自评 ~72，未过 80，不登记为成熟实做。

## 起手必查

先读[跨场景风格提炼](../15-跨场景风格提炼.md)与[16 号协议](../16-风格演示95分协议.md)，再读本卡。原作只用于比对视觉语言，人物、构图和题材不直接搬用。下面「稳定特征」来自这次实际看过的原作，不是官方参数。

## 范围

先选定一个时期再做，不把北朝、盛唐、晚唐混成一张「敦煌风」：
- 北朝（257 窟鹿王本生、285 窟西魏飞天、428 窟北周）：土红地、白色走兽、锯齿山、青绿风叶、横飞的飞天。本卡 v1 做的是这一支。
- 盛唐（112 窟反弹琵琶、45 窟菩萨）：满铺的金碧、丰腴的人物、成组的乐舞。还没做。

## 稳定特征（原作观察）

- 地：257 是整面土红 #92342d 一类；285 是奶白 #e8dcc5；两者可以上下分栏，栏间一道多色横带（黑／白／青／赭）加联珠。
- 形：走兽是一整块白、轮廓一线、内部几乎无线；山是一排排窄高的锯齿三角，各涂一色、一侧压暗，大面积红地露在山与山之间；人物小、横向展开。
- 飞天（285 窟）：水平横飞，头在前，披帛向后扬，下身化成一条拖到身后的长裙；脸小，眉眼细长，颊有红晕；线是红褐的铁线／兰叶描。
- 风叶：逗号形的青绿卷叶，成群向后翻。
- 色：石青 #3e919c、石绿 #577f7a、朱、赭、铅白；铅白年久氧化发暗，428 窟的肌肤发灰蓝。
- 壁面：龟裂、起甲露出底层、盐碱泛白、泥壁颗粒；裂缝穿过画中的人和兽。顶部菱格带、底部垂幔三角带。

## 与近邻风格的区别

不是波斯细密画（满铺、精密、金线）；不是乔托（湿壁画的灰泥罩白）；不是国风插画（那种是光洁的渐变和云纹）。敦煌的质感是「干、旧、裂」，颜色是矿物不是颜料。

## 制作路线（v1 用的）

`scenes/55_dunhuang.js`：墙底（P.texture 泥质）→ 上下两栏＋横带＋顶部菱格＋底部垂幔（缓存）→ 锯齿山（缓存）→ 动态：风叶按速度分层向左翻、飞天（`apsara()`，变宽飘带 `ribbon()`）、散花、白鹿奔跑（`deer()`，腾空—收拢两拍）、蹄尘 → 覆盖层（龟裂、起甲、盐碱，盖在画上面）→ 泥壁颗粒相乘。

## v1 实做（2026-10-16，自评 ~72，品味项待花叔）

- 原作锚定：257 窟鹿王本生、285 窟西魏飞天、428 窟北周飞天、112 窟反弹琵琶（来源见 fetch_reference 生成的参考.md；112 窟和 257 窟的图是拼图翻拍，只取色板与构图，不临摹）。
- 动态：风叶后翻、飞天上下浮动与飘带摆动、散花下落、白鹿与小鹿奔跑、蹄尘、漂尘。
- 已知不足：山仍偏几何三角、缺 257 窟那种层层叠压的节奏；飞天躯干偏平、缺半侧身的立体；颜色未做铅白氧化变暗；未做盛唐一支。
- 尚未验证：跨题材（把飞天换成别的主体）、竖屏、与口播片的合成。

## 使用后回流

使用前先看本节最新结论。有新发现只记：日期、题材、做法、问题、修法、验证状态、适用范围。失效结论改原句，不追加矛盾规则；跨场景复现后才把研究假设升为实做配方。


---

## FILE: references/风格配方/INDEX.md

# 风格总索引（36种既有实做＋16种研究配方，2026-10-15更新）

> **先读这一句：35 张样片是同一个构图**（窗在左上、猫在左下、少女在右侧端杯；`assets/全风格总览.jpg` 也是）。那是艺术史速通那支片子的机制——风格在变、场景不变——不是这些风格的构图。做新题材要为题材重新构图：卡里的渲染器、笔法、色彩逻辑、母题动法可以拿走，房间里的坐标、角色、家具不要搬过去。

选风格先看下面的状态与分类表，再打开对应卡片。「质量」是当前实做水平（★★★ 一眼认得、可直接用；★★ 认得出但有明显短板；★ 要重做），不是风格本身的难度。短板就是下一次做这个风格时该先超越的地方。

风格分两层。**材料层**：笔法、材质、光和色的处理，可以盖在任何题材上（讲产品、讲数据、讲故事都行）。**时代标本**：当前样片把时代或艺术家母题做得很突出，直接搬用适合速通、穿越、致敬；移到新题材应重新提炼视觉语言和构图，不把样片局限当成艺术家本身的限制。拿不准的放在材料层，同一种风格两边都沾时（如霍珀的硬边光块是可迁移的光照处理）按你的用法判断。

## 先看状态与迁移范围

新增研究卡已附单场景工程试作（`--film style_studies`），可观看，但未通过画风忠实度与跨场景验证；下方既有卡的星级不适用于它们。首次跨题材使用读[15号方法](../15-跨场景风格提炼.md)。材料层/时代标本是既有样片的组织方式，不是对艺术家整体风格可用题材的永久限制；能否迁移由新场景验证。名作中的内容和固定坐标不进入风格定义。

## 新增研究配方（17种；2026-10-16 起按 16 号协议逐个重做）

**重做状态**：38 乔托、42 瓜尔迪、45 雷诺阿、46 毕沙罗、47 西斯莱、48 高更、50 马远、51 波斯细密画、52 南方公园已按[16号协议](../16-风格演示95分协议.md)重做演示（原作锚定＋`lib/medium.js` 媒介通道）。自评 65–82、独立复核 53–74（42、45 未复核），**没有一个到 80，所以全部仍是「研究配方」，不是实做**，品味项待花叔看；其余 8 个仍是 10-15 的旧试作（质量约 35–55，不要当可用实做）。进度与各自短板见[_重做进度](_重做进度.md)。旧版备份在 skill 根目录 `_archive/scenes_20261016/`。

| 卡片 | 研究范围 | 实现状态 |
|---|---|---|
| [38_giotto](38_giotto.md) | 乔托：体块与叙事关系 | 研究配方；有单场景原型 |
| [39_piero](39_piero.md) | 皮耶罗：几何秩序与清明体积 | 研究配方；有单场景原型 |
| [40_raphael](40_raphael.md) | 拉斐尔：和谐组织与自然联系 | 研究配方；有单场景原型 |
| [41_michelangelo](41_michelangelo.md) | 米开朗基罗：雕塑性与姿态张力 | 研究配方；有单场景原型 |
| [42_guardi](42_guardi.md) | 瓜尔迪：空气、碎光与松动边缘 | 研究配方；有单场景原型 |
| [43_lorenzetti](43_lorenzetti.md) | 安布罗焦·洛伦采蒂：可阅读的社会空间 | 研究配方；有单场景原型 |
| [44_cortona](44_cortona.md) | 彼得罗·达·科尔托纳：巴洛克体量与流动群组 | 研究配方；有单场景原型 |
| [45_renoir](45_renoir.md) | 雷诺阿：暖冷交织与有温度的人物 | 研究配方；有单场景原型 |
| [46_pissarro](46_pissarro.md) | 毕沙罗：生活流动与环境中的人物 | 研究配方；有单场景原型 |
| [47_sisley](47_sisley.md) | 西斯莱：空气、天气与连贯风景 | 研究配方；有单场景原型 |
| [48_gauguin](48_gauguin.md) | 高更：平面、轮廓与象征色 | 研究配方；有单场景原型 |
| [49_chagall](49_chagall.md) | 夏加尔：记忆空间与情感色彩 | 研究配方；有单场景原型 |
| [50_ma_yuan](50_ma_yuan.md) | 马远：偏置重心、留白与精练笔墨 | 研究配方；有单场景原型 |
| [51_persian_miniature](51_persian_miniature.md) | 波斯细密画：层叠空间与精密叙事 | 研究配方；有单场景原型 |
| [52_south_park](52_south_park.md) | 南方公园：数字剪纸与有限表演 | 研究配方；有单场景原型 |
| [53_pixar](53_pixar.md) | 皮克斯：形体、材质与表演的风格家族 | 研究配方；有单场景原型 |
| [55_dunhuang](55_dunhuang.md) | 敦煌壁画（北朝）：干泥壁上的矿物色与横飞的线 | 研究配方；有单场景原型（v1，~72） |

吉卜力不是新增计数：[25_ghibli](25_ghibli.md)保留原水彩背景实做，并新增整体视觉与表演研究；后者不能借用旧场景的实测成绩。

## 材料层（可盖在任何题材上）

| id | 风格 | 核心渲染器 / 手法 | 母题动作（画怎么活） | 签名转场（进入它） | 质量 | 当前短板 |
|---|---|---|---|---|---|---|
| 09_postimp | 梵高 | 流场笔触三遍（墙竖长/地透视/其余）＋区域色板＋描边；道具层；visibleLines 补线 | 星空漩涡、灯晕环外扩、方向场火苗般摇曳、漩涡猫 | 星空漩涡卷入 | ★★★（标杆） | 每帧 120ms 最重 |
| 08_impressionism | 印象派 | 区域粉彩色板短笔触（位置固定）、窗景细笔 | 光斑漂移明灭、罂粟摇、云走、丝带飘 | 笔触色点铺满 | ★★ | 脸和手被笔触打碎 |
| 29_seurat | 修拉点彩 | 视觉混色：21 色纯色板按比例并置、补色点、等大点 | 光渗、点在呼吸 | 画面结晶成圆点 | ★★ | 偏静；网格规整 |
| 25_ghibli | 吉卜力（既有水彩背景＋整体语言研究） | 水彩洗染（透明叠色＋水痕边）、赛璐璐月牙影 | 纱帘被风鼓起、草叶成片摆、树影光斑 | 湿纸晕开 | ★★ | 人物不如背景 |
| 17_ink | 中国水墨写意 | 毛笔笔锋飞白、墨晕 blur 洇开、留白、钤印 | 开场笔触自己写出、墨晕扩散、虾须动 | （速通里开场） | ★★ | 人物不够写意（审片 6/10） |
| 13_pop | 利希滕斯坦波普 | 本戴点 createPattern、粗黑描边 | 沃霍尔四格换色、思考点闪、猫扭臀、拟声框抖 | 闪电＋网点化 | ★★★ | — |
| 14_8bit | 8-bit 像素 | 240×135 逐像素、14 色板、部件 1px 黑边 | 尾巴、HUD 心闪、问号块顶金币（15–30fps 步进） | 像素块放大缩小 | ★★★ | 猫头压窗台 |
| 26_vaporwave | 蒸汽波/赛博霓虹 | 霓虹双色辉光、透视网格、VHS 通道分离后期、路径画灯管假名 | 落日横条上移、网格前滚、招牌闪、跟踪噪声带 | VHS 撕裂＋上滚 | ★★★ | 部件交界也发光 |
| 35_shinkai | 新海诚光影 | 积雨云、丁达尔光柱、赛璐珞硬阴影带、光晕 | 光粒飘、云移 | 斜向扫光 | ★★ | 室内背景密度不够 |
| 32_rembrandt | 伦勃朗明暗 | 光照图整幅相乘、窗光＋烛光 | 光柱浮尘、云影让窗光明暗 | 老胶片光圈收放 | ★ | 人物扁平（审片 5/10），最该重做 |
| 11_cubism | 分析立体主义 | 半透明渐变面叠空间、切面器（三角不裁剪）、毕加索式双视角脸 | CAFÉ 字母跳换、窗格碎面滑、报纸颤 | 几何碎片错位拼合 | ★★ | 偏亮，深褐大面不够 |
| 30_matisse | 马蒂斯剪纸 | 剪刀边不规则、钉纸投影、饱和平涂 | 纸片飘动、海藻摆 | 钉着剪纸的蓝纸扫过 | ★★★ | 水粉刷痕偏重 |
| 16_2026 | 当代扁平插画 | 颗粒点彩密度函数、无描边色块 | 角色表演（跳/拍杯/碎裂/惊呼/签名）、阻尼二次动作 | 三色同心环光圈 | ★★★ | — |
| 22_constructivism | 俄国构成主义（窄用途） | 灰度照片网点（可变点径 45°）、红楔黑圆、路径画西里尔方块字 | 标语逐字盖章再波浪跳 | （B 片开场） | ★★★ | 缺喇叭形文字锥 |
| 12_bauhaus | 包豪斯（窄用途） | 纯几何构成、施莱默人偶关节盘 | 指针杆转陡、蒙德里安格换色、猫拨球 | 红黄蓝几何旋转放大 | ★★★ | 猫头偏离骨架位 |
| 04_roman | 庞贝马赛克（窄用途） | 距离场沿轮廓排石块、加权 L∞ Voronoi 灰浆、布局一次算颜色每帧流过 | 波浪纹边框顺时针流、维苏威冒烟溅火星 | 马赛克砖从猫处翻面扩散 | ★★★ | 小尺度下脸部细节少 |
| 15_raytrace | 早期光追 CGI（窄用途） | 统一塑料着色、逐像素棋盘倒影、铬球环境映射 | 紫环旋转、镜头光晕、猫眼绿光 | 绿色线框→扫描线渲染 | ★★ | 猫腿直柱、脸像面具 |

## 时代标本（适合速通、穿越、致敬类）

| id | 风格 | 核心渲染器 / 手法 | 母题动作（画怎么活） | 签名转场（进入它） | 质量 | 当前短板 |
|---|---|---|---|---|---|---|
| 01_cave | 洞穴岩画 | 噪声浮雕岩壁＋炭点毛边＋赭石吃进岩面 | 动物两姿态交替奔跑、火光摇曳、余烬 | （开场） | ★★★ | 人形太卡通，不够原始 |
| 02_egypt | 埃及墓室壁画 | 侧脸正面眼程式、平涂细勾线、24 个手写象形字 | 圣甲虫推日、阿顿光线小手开合、象形字逐笔重写 | 挂毯竖条落下回弹 | ★★★ | 端杯肘偏僵 |
| 03_greek | 阿提卡黑绘 | 黑剪影＋陶土色刻线＋紫红带白点 | 回纹带反向滚动、船起伏海豚跃、里拉琴摆 | 陶瓶滚筒转面 | ★★★ | 裙摆偏厚 |
| 05_gothic | 哥特泥金手抄本 | 逐像素金箔（拉丝＋压花错 1px 亮线）、金色度遮罩高光 | 金箔斜向高光扫过、藤蔓摇、蜗牛爬、老鼠跑 | 羊皮纸翻页 | ★★★ | 金发像兜帽 |
| 06_renaissance | 文艺复兴晕涂 | 整层轻模糊＋高不透明清晰层、龟裂纹/画布纹/黄釉 | 达芬奇扑翼机飞过、河面碎光、浮尘 | 窗口神光 | ★★ | 猫偏卡通；整体偏静 |
| 10_nouveau | 慕夏新艺术 | 可变线宽路径（外粗内细）、剪影错位垫底 | 太阳升起、光环转、花摇、S 形热气、卷发波 | 金边有机形生长 | ★★★ | 猫姿势僵 |
| 18_klimt | 克里姆特金色时期 | 复用哥特金箔、螺旋/眼形纹样、写实脸配平面金袍 | 袍上眼形纹轮流眨、金屑飘 | 金箔从头部螺旋铺开 | ★★★ | 桌上的手没接袖子 |
| 19_munch | 蒙克表现主义 | 长弯流线笔（沿流场走 20–30 步）、按行正弦 warp 整个世界 | 整幅画扭动、血色天空流 | 呐喊色带从上往下压 | ★★ | 墙面曾被读成梵高 |
| 20_dunhuang | 敦煌壁画 | 土红底矿物色、剥落斑（只在背景）、saturation 褪色 | 飞天飘带、天花飘、灯焰 | 飘带扫过、旧画剥落下落 | ★★ | 飞天造型粗 |
| 21_kusama | 草间弥生波点 | 手绘不规则圆、六角网格按真实周期取模 | 波点从猫处一圈圈胀缩、南瓜、无限镜屋 | 波点长出 clip 新画 | ★★★ | 人物与墙同色靠轮廓撑 |
| 23_dali | 达利超现实 | 软钟变形、长影子剪切仿射 | 钟往下流、长腿象走、蚂蚁绕表、影子变长 | 新画带圆头液滴往下流 | ★★ | 人物偏矢量插画 |
| 24_hopper | 霍珀美国现实主义 | 双版本光影裁切（亮版/暗版按光块 clip）、硬边光斑 | 光斑缓移扫过脸、墙上人影同步喝茶 | 硬边阳光扫过 | ★★★ | 猫全程在阴影里 |
| 27_kirby | 漫威 Kirby 银河时代 | 四色网点、套色错位、黑块阴影羽化排线、krackle 能量点 | 拟声大字、分格猫眼特写、能量点 | （C 片开场） | ★★ | 更像利希滕斯坦，缺 Kirby 透视与方块手 |
| 28_monet | 莫奈睡莲与日本桥 | 短笔触水面倒影、光在水面颤动 | 睡莲漂、柳影晃、涟漪扩散 | 水波荡开 | ★★ | 墙是池水、地是木头的空间别扭 |
| 31_haring | 凯斯·哈林 | 粗黑等宽线、放射动作线 | 小人按 8fps 硬切跳舞、一切跟 BPM 弹跳 | 跳舞小人放大、身体里是新画 | ★★★ | 少女不够哈林 |
| 33_rubberhose | 1930 橡皮管卡通 | 派切眼、面条臂、白手套、12fps 步进、胶片划痕闪烁 | 一切按节拍弹跳 | （幕后点灯前的老片） | ★★★ | 运动大半是胶片噪声 |
| 34_shadowpuppet | 中国皮影 | 半透明牛皮镂空、铆钉关节、10fps 步进、幕后油灯 | 杆子操控僵直关节、手腕甩 | 幕后点灯 | ★★★ | 重叠处相乘发黑；121ms 偏慢 |
| 36_picasso_blue | 毕加索蓝色时期 | 单色蓝调、宽笔触、普鲁士蓝粗轮廓、人体拉长 | 缓慢呼吸 | 颜色抽成蓝再宽笔刷过 | ★★ | 造型不够忧郁 |
| 37_rick_morty | [Rick & Morty](37_rick_morty.md) | SVG圆角深灰细描边、平涂、背景斑驳 | 端杯、眨眼、目光、摆尾 | 按叙事另定 | ★★ | 独立SVG预览/渲染，不在旧35种Canvas gallery内；无行走rig |

## 既有36种实做的质量分布与下一步

- ★★★ 20 种、★★ 15 种、★ 1 种。
- **最普遍的短板是角色**：背景过了风格渲染器就像那个风格，角色只用矢量骨架平涂就像贴上去的（正面经验第 8 条）。下一轮提质先从「角色也过同一个渲染器／按该风格重塑造型」做起：伦勃朗、毕加索蓝、水墨、吉卜力、达利、漫威。
- 转场合集：`_转场_迁移测试.md`（A–D 新增 19 个）＋各卡内说明。


---

## FILE: references/风格配方/_转场_迁移测试.md

# 迁移测试新增转场（A–D）

<!-- 来自迁移测试 A -->
## 转场（`transitions.js` 末尾的新块）

| 转场 | 进入 | 手法与参数 |
|---|---|---|
| `goldLeaf` 0.5s | 克里姆特 | 72px 方块。次序 key＝离少女头部 (1300,380) 的距离×0.78＋方位角×0.12＋随机×0.08，所以金箔是螺旋铺开的。每块 q＝(1.32p−key)/0.32：q<0.5 时一片金箔从 1.3 倍带旋转落位，金色渐变高光随 q 移动，压螺旋、眼形或同心圆暗纹；0.5<q<1 时露出 B，金箔淡出。 |
| `screamWarp` 0.5s | 蒙克 | 旧画按行正弦扭曲，幅度 70e。波浪前沿 `y = lerp(−180, H+220, e) + 80sin(x·.0055 + 7p)` 从上往下推，前沿以上是新画（扭曲幅度 60(1−e) 逐渐平复）。前沿压 4 道 26px 色带：`#b82a1e #e2541c #f08a24 #f4c03a`。 |
| `apsara` 0.5s | 敦煌 | 前沿 `x = lerp(W+260, −300, e) + 110sin(y·.006 + 5p)` 从右往左扫，右侧是新画。前沿上 3 条飘带（石绿、土红、石青，宽 44/38/32，行波，白虚线描花）。前沿左侧，旧画的碎片（直接取 A 的像素块）翻转、抛物线落下，就是「旧画剥落」。 |
| `dotBloom` 0.48s | 草间 | 58px 六角网格，从猫 (540,760) 按距离依次长出圆点（outBack，最大到 0.74 倍间距，正好铺满），点里 clip 出新画。未长满的点有白色描边，逐渐淡出。 |

---

<!-- 来自迁移测试 B -->
## 转场 `transitions_b.js`

| 进入 | 名称 | 手法 | 参数 | 每帧 |
|---|---|---|---|---|
| 达利 | `melt` | 旧画面逐 4px 竖列下垂（`sag = 0.22·edge·e`，并拉长 0.3）；新画面在液面 edge(x) 以上，edge = 整体下落线（−160 → H+40，easeInOut）＋ 26 个圆头液滴（宽 10–32、长 60–280，剖面 `(1−u²)^0.3`，各自起始相位）＋ sin 波；液面描暗边（blur 3）＋高光 | 0.36s | 86ms |
| 霍珀 | `sunShaft` | 旧画面 `multiply` 冷绿 `rgba(70,120,110, 0.7·min(1,2p))` 沉进阴影；斜边光块（斜度 260px）右缘扫过全屏，里面是新画面＋`screen` 暖光（0.45 → 0 在 p 0.6–1 内退）＋一根跟着走的窗棂斜影；前缘一道亮边 | 0.34s | 76ms |
| 吉卜力 | `bleed` | 5 团色晕按 t0 先后绽开（窗口先开），半径 `q·1400·k`、q=easeInOut(seg(p,t0,t0+0.66))，边界 `R·(1 + 0.28·fbm(角度) + 0.05·sin 9a)`；外侧 70px blur 18 的亮晕（水先到）、内部是新画面、边缘 5px `multiply` 褐色水痕。亮晕和水痕 α 都乘 (1−q) | 0.38s | 127ms |
| 蒸汽波 | `vhs` | 前半旧、后半新；p 0.38–0.62 段「场同步丢失」整幅上滚＋40px 黑条；随机高度 6–54px 的撕裂带从 A/B 取（取 B 的概率 = p），横向错位 ±130·sin(πp)；洋红/青两份单通道副本以 `screen` 错位 ±14；160 条雪花线 | 0.30s | 88ms |

共同点：每个转场都是「新风格的物理过程」，不是通用的擦除——融化是液体、霍珀是光、水彩是水、VHS 是磁带。设计时先问一句：「这个风格的画面会以什么物理方式出现？」

---

<!-- 来自迁移测试 C -->
## 转场（`transitions_c.js`）

| 进入 | 名 | 手法与参数 |
|---|---|---|
| 莫奈 | `ripple` | （距离分母 1700、p>.7 开始补淡入，保证 p≈.85 时四角已清）旧画面按 6px 行条横向正弦错位，`dx=sin(0.045y−26p)·46·sin(π·min(1,1.2p))·(0.4+|y−cy|/H)`，像倒影被搅乱。新画面由 3600 个**横向短笔椭圆**（长 40–110、高 9–17）组成的 clip 露出来，按到杯子 (1000,600) 的椭圆距离（y×1.9）一圈圈荡开。前沿 3 圈浅色虚线椭圆，dashOffset 跟 p 走；中段 140 根水光横线闪。p>.85 补一层淡入。 |
| 修拉 | `pointill` | 网格 pitch 14：点从 0 长到 r=6.4（前 30%），点下的旧画面淡成纸色。每个点的换色时刻 `0.5·(0.6x/W+0.4y/H)+0.25·hash+0.15`，左上先、带随机；换色的瞬间点放大 1.35 倍「跳」一下。p>.6 新画面在点下面显影，p>.7 点收回。每帧要对 A、B 各做一次 getImageData。 |
| 马蒂斯 | `cutouts` | 一张宽 1100px 的钴蓝纸（左右缘是 sin 不规则剪边）从右往左扫过，投影 (14,10) blur 12。纸上有 260 道水粉刷痕，钉着白/黄海藻（茎＋7 指）、黄/粉 6 角星（随 p 转）、红圆片，各带投影。纸右缘之后已经换成新画面。 |
| 哈林 | `radiant` | V 字跳舞小人，比例 `s=0.15·320^easeInOut(p)`，以杯子为原点放大。先「描 30px 黑＋填黑」画出外轮廓，再在离屏里把肢体填白、`source-in` 新画面，得到身体里的新画面；外圈 16 根放射线 8fps 跳；p>.82 开始补淡入。第一版指数太慢（`0.08·40^…`，前 80% 时间只有 300px 高，最后硬切）；第二版 `0.15·120^…` 在结尾仍有空隙，只能靠约 1 帧的淡入收尾，被审片判为闪帧；定稿用 `s=0.15·320^easeInOut(p)`。 |

**转场的通用经验**：
- 需要像素的转场（点彩、水波）每帧对 A/B 做 getImageData，一次约 10ms，可以接受。
- 「新画面藏在一个形状里」这类转场，形状一旦是多段并集，就不要 `clip(并集 Path2D)`：子路径绕向不一致会抵消成洞。改用离屏填白，再 `source-in`。

<!-- 来自迁移测试 D -->
## 转场（`transitions.js` 末尾 D 段）

| 转场 | 新风格的签名 | 手法与参数 |
|---|---|---|
| `irisFilm` 伦勃朗→橡皮管 | 30 年代卡通的光圈收放＋老胶片 | ①p<0.5：旧画逐步加 `sepia(q) grayscale(0.7q) contrast(1+0.3q)`，黑色光圈收到杯口 (1236,420)，R = R0·(1 − easeIn(q))，R0 取到最远角的距离 ②p≥0.5：新画按 R0·outBack(q) 弹开 ③圆周 48 段，按 12fps 加 ±1.5% 的手抖 ④全程叠胶片闪烁、划痕、灰尘 |
| `lampGlow` 橡皮管→皮影 | 幕后点灯 | ①旧画 multiply rgba(70,34,12, min(1, 2.2p))，像灯灭一样压暗 ②新画用 destination-in 径向蒙版（内 0.55R 实、外缘透）露出，R = 1500·inOut(seg(p, .12, 1))，带灯焰抖动 ±7% ③lighter 暖光晕 sin(πp) 加一朵小火苗 |
| `flareSweep` 皮影→新海诚 | 漏光、扫光 | 斜向（k=0.35）分界线从 −500 扫到 W+700（inOut）。左边是新画，右边是旧画。分界上叠 3 层 lighter 光带：宽 520 α0.55 暖色、160 α0.85 白、60 α0.6 青。另有横丝、40 颗光粒、3 个六边形光斑 |
| `blueBrush` 新海诚→蓝色时期 | 颜色被抽走＋宽干笔 | ①旧画 `color` 混合叠 rgba(45,90,148, min(1, 2.2p))，只剩蓝；再 multiply 压暗 ②6 道宽笔（每道高 H/6+90）交错倾斜 ±18，依次从左刷到右，启动时间错开 0.07。笔头是一段二次曲线，上下边带 6–7px 正弦抖动 ③笔头后 80–280px 内有 26 条深/浅渐变鬃毛线（颜料还没刷匀）|

转场设计的一般步骤（建议写进 02 号第 3 层）：找新风格里会"出现、点亮、扫过"的那个物理过程 → 用它先"污染"旧画 → 新画从这个过程的形状里露出来 → 拍点上叠一个短暂的高亮或过冲。


---

## FILE: references/风格配方/_重做进度.md

# 新增风格演示重做进度（2026-10-16 起，协议见 16 号）

旧场景（2026-10-15 版）备份在 `_archive/scenes_20261016/`。重做的新场景直接覆盖 `scripts/engine/scenes/<id>.js`，同 id、同 `--film style_studies`。
原作参考本体不入库（需要时重跑 `fetch_reference.py`）；总览图和并排图存在 `assets/新风格v2_证据/`，后人可复核打分。

自评分是排序用的（协议第 6 步），品味项归花叔。

| id | 风格 | 状态 | 自评 | 独立复核 | 现在的短板（下一轮先超越） |
|---|---|---|---|---|---|
| 38 | 乔托 | 研究配方（人物重做后） | ~70 | ~53（第一轮） | 三人轮廓拉开（袍宽不同）、手改掌＋指、交接时两手真正托箱；仍缺群像密度，灰泥偏颗粒 |
| 42 | 瓜尔迪 | 研究配方（v2 演示已做，未经独立复核） | ~78 | — | 塔笔触偏叠砖；人物仅剪影；缺闪烁白点 |
| 46 | 毕沙罗 | 研究配方（v2 演示已做，未达 80） | ~75 | ~58 | 树冠像花椰菜、树干像棕榈；人物小了帽但脸仍简；已删挡教堂的树 |
| 47 | 西斯莱 | 研究配方（v2 演示已做，未达 80） | ~80 | ~68 | 房屋像平板、窗成黑块；白杨像海草；已修左缘缺口、电线杆、货物改麻袋 |
| 48 | 高更 | 研究配方（妇人头部重画后） | ~74 | — | 妇人改侧脸＋高白帽冠＋白披领，小牛改带斑；男孩仍偏简单，树干体量偏大 |
| 50 | 马远 | 研究配方（v2 第二轮，最接近 80） | ~78（第二轮自评，未独立复核） | ~74（第一轮） | 斧劈改短宽楔笔后仍偏密；树干用一气粗线（分段读成竹节、多边形斧劈读成箭头，两次试验已弃）；落款只有印；qa 因机器高负载加载超时，改以多时刻静帧确认无报错有动态 |
| 51 | 波斯细密画 | 研究配方（人物重做后） | ~72 | ~63（第一轮） | 人物改萨法维式：修长、小头、高头巾加红冠杆、束腰长袍、小花散点；读书人偏小、脸无表情 |
| 52 | 南方公园式剪纸 | 研究配方（v2 演示已做，未达 80） | ~75 | ~63 | 已修：单列依次上车不叠、站牌不再被挡、换掉近似 Cartman 的帽色；仍是原剧片头式题材 |
| 39–41, 43, 44 | 皮耶罗、拉斐尔、米开朗基罗、洛伦采蒂、科尔托纳 | 未重做 | 旧版 ~35 | — | 39/40/43/44 走壁画通道（但壁画通道目前只有 38 一例，自身只有 ~53，不要当成熟能力）；41 要雕塑感人物 |
| 45 | 雷诺阿 | 研究配方（人物重做后） | ~72 | — | 人物改修长身形（窄肩收腰钟形裙、小头、弯臂），前景一对相拥华尔兹（女在前）；背景人群仍小且排得偏齐；缺原作的粉彩肤光 |
| 49 | 夏加尔 | 未重做 | 旧版 ~40 | — | 记忆空间：漂浮、倾斜、色块情感 |
| 53 | 皮克斯 | 未重做 | 旧版 ~55 | — | 材质与次表面光；three.js 路线 |
| 54 | 吉卜力方向 | 未重做 | 旧版 ~45 | — | 云、风、水彩背景密度 |

「独立复核」来自 2026-10-16 一个没参与制作的审查 agent 按 16 号评分表打的分（它的完整报告没落盘，要点已吸收进上表与协议）。自评与复核差 7–17 分；以较低者为准。**没有一个到 80，所以全部写「研究配方」，不登记为实做**——这是协议第 6 步自己的规则。

证据（总览图、六张原作并排图）：`assets/新风格v2_证据/`。

## 下一轮的做法（照搬这轮跑通的流程）

1. `fetch_reference.py` 拉 3 幅原作 → 看接触表 → 写 5 条签名（必须有／加分／禁忌）。
2. 题材按风格自己的构图规则重定；形层 → `lib/medium.js` 通道。
3. 一帧先行 → `side_by_side.py` 并排 → 打分。最多两轮。
4. 做完补进本表，并把配方卡「状态」「仍可改进」改成实测结论。
| 43 | 洛伦采蒂 | 研究配方（v2 三轮，人物重做后） | ~72 | — | 人物已改修长长袍3/4侧身并有 20 人人流；仍缺原作的颜料层厚度与透视纵深；只有两幅不同原作 |
| 40 | 拉斐尔 | 研究配方（v2 一轮，人物沿用 figure） | ~70 | — | 透视拱顶藻井与棋盘地成立、三组人手眼互相咬合；人物仍是钟形袍、脸雷同；缺原作的肤色与衣料光泽 |
| 41 | 米开朗基罗 | 研究配方（v2 两轮，红粉笔素描路线） | ~70 | — | S 形扭转、长臂、肩胛背阔肌明暗成立；头仍偏圆、缺手的细节；亮处留纸对比可再强 |
| 44 | 科尔托纳 | 研究配方（v2 三轮：云团重做） | ~70 | — | 画框＋金圆章＋中心放射金光＋云团＋人群旋转＋红蓝衣带成立；人物仍是钟形袍，缺巴洛克的强短缩与强明暗；云的高光弧线偏卡通；只有两幅不同原作 |


---

## FILE: references/风格配方/_音轨_艺术史速通.md

# 音轨方法 · 速通片的代码合成配乐（拆解方法＋原创示例）

这一页是从一次拆解里沉淀的方法：参考片是 X 用户 Tak（@cherry_mx_reds）的 15 秒《Art History Speedrun》，它的配乐本身就是代码合成的。这里只保留**怎么拆、怎么写、怎么混**，不保留对原曲的逐音转录。

配套脚本：`scripts/audio/synth_艺术史速通.py`。乐谱是一段**原创示例**（D 小调，和声 Dm–B♭–F–C），段落结构和画面的 `scripts/engine/eras.js` 一致，乐器库和混音链可以直接复用，换成你自己的乐谱即可。

---

## 0. 一句话结论

速通类短片的配乐可以是**一张严格的 BPM 网格上的程序化编曲**：17 个时代按「八分音符个数」排布（6,4,4,4,4,4,3,3,3,3,2,2,2,1,1,1,9），越往后每段越短，靠「段落变短」制造加速感，速度本身不变。每段换一套该时代的代表乐器，一个三音动机随和弦移调贯穿全片。音乐在网格上停住后，接一串卡通音效（叮、滑哨坠落、碎裂、猫叫、收尾拨弦）完成结尾笑点。

---

## 1. 怎么拆一条参考配乐

| 量什么 | 方法 | 精度/可信度 |
|---|---|---|
| 拍速与网格 | 对 STFT 做 superflux 式频谱通量（hop 2.5ms），取峰值作起音，再用最小二乘拟合 `t = t0 + n·E`（共 28 个起音） | E = 0.23431s（八分音符）→ **128.04 BPM**，网格零点 t0 = 0.028s。残差全部在 ±4ms 内，人手演奏做不到，可以断定是代码排程 |
| 时代边界 | 三路互证：①网格位置；②MFCC 新奇度曲线（前后各 0.2s 均值的距离）的峰值；③视频逐帧差分的峰值 | 音频边界（网格）与 MFCC 峰值的偏差 ≤20ms。画面转场比音频晚 0–0.2s（画面用 0.1–0.2s 的擦除/变形转场） |
| 音高 | ①Spotify basic-pitch 复音转录（ONNX，Python 3.11 临时环境）；②在 16 分音符网格上取 85ms FFT 峰值，起音前后增益 >6dB 判为新音；③自写 CQT 半音能量图人工核读 | 旋律主音的可信度高（两种方法一致）。和声内声部、浮世绘和梵高两段的细节可信度中等 |
| 音色 | 对每个旋律音取起音后 20–220ms 的谐波幅度（H1–H8，±1.5% 窄带），再测窄带包络的起音时间和衰减（+50/100/200ms 相对峰值） | 复音会混进别的声部，谐波比只能当倾向看 |
| 打击乐 | 逐 16 分音符测 >6kHz（噪声类）和 <150Hz（鼓类）的能量跳变 | 高 |
| 音效 | 对 13–15s 用 20ms 步长的 FFT 峰值追踪频率轨迹，配合 2.1s 的画面接触表（每 0.1s 一帧）对齐事件 | 高 |
| 响度 | ffmpeg ebur128；分段用 BS.1770 K 加权、不加门限的均方 | 整体 **-14.3 LUFS，LRA 0.9 LU，真峰 -2.4 dBTP**（常听到的「平均 -16.6dB」是 RMS 均值，口径不同） |
| 全模态模型「听」 | 用一个全模态模型整片听一遍，按作曲家视角自定义提问 | 只当候选，逐条回校，见第 4 节 |

---


另外两条经验：音色判断看「起音后 20–220ms 的谐波幅度＋窄带包络衰减」最稳；判断「是不是代码合成」看三件事——时间残差是否在 ±5ms 内、音色是否都是正弦/方波/锯齿/指数衰减这类教科书构件、静处有没有录音底噪。

---

## 2. 原创示例乐谱（脚本里的 `era()` 块）

时间单位是八分音符，起点 = `t0 + n·E`。动机 ♪♪♩ 标为「动机」。

| # | 时代 | 长度 | 配器 | 示例写的音 |
|---|---|---|---|---|
| 1 | 洞穴 | 6 | 骨笛＋手鼓＋弱拍敲击 | 下行扩大版 A4–G4–D4 |
| 2 | 埃及 | 4 | 竖琴＋叉铃 | Dm→B♭ 分解；动机 F5–G5–D5 |
| 3 | 希腊黑绘 | 4 | 里拉琴＋双管 aulos | B♭ 和弦；D5 → F5 |
| 4 | 罗马 | 4 | 号角＋战鼓 | 动机 C5–D5–A4，F→C→Dm |
| 5 | 哥特 | 4 | 管风琴 | Dm → Gm/D，D2 踏板 |
| 6 | 文艺复兴 | 4 | 羽管键琴＋低音维奥尔 | 动机 B♭5–C6–G5，Gm→F |
| 7 | 浮世绘 | 3 | 筝＋太鼓＋拍子木 | D 都节音阶（D–E♭–G–A–B♭）的十六分拨奏 |
| 8 | 印象派 | 3 | 柔和钢琴 | 动机变体 A5–C6–G5，Fmaj7 → B♭ → Dm9 |
| 9 | 梵高 | 3 | 明亮拨弦＋风声 | D2 低音律动，高处零散 A5/F5/D6/E5 |
| 10 | 新艺术 | 3 | 钢片琴 | 动机 D5–E5–A4，B♭→C→Dm |
| 11 | 立体主义 | 2 | 钢琴式击弦 | 刻意不协和：D–G♯–C♯ → E♭–A–B♭–E |
| 12 | 包豪斯 | 2 | 马林巴式短音＋机械滴答 | D 五个八度叠置 → F/A → D |
| 13 | 波普 | 2 | 鼓机＋卡通短音 | 底鼓、反拍拍手、D/F 短音 |
| 14 | 像素 | 1 | 方波 | F 大三三十二分琶音 |
| 15 | 光追 | 1 | 超级锯齿 | B♭ 和弦 |
| 16 | 孟菲斯 | 1 | 超级锯齿持续和弦＋底鼓＋上滑音（猫跳上桌） | C 大三挂过段尾 |
| 17 | 2026 | 9 | 128BPM 浩室：四拍底鼓、反拍开镲、锯齿低音、方波系拨奏、pad | 转到 D 大调 add9：F♯5 A5 D6 E6 F♯6 E6 D6 B5 A5 |

写自己的乐谱时：先定和声循环和一个三音动机，再按段落表把每段的「代表乐器＋动机移调」填进去；「出格」的段（异国、前卫）只换调式或加三全音，节奏和网格不动。

---

## 3. 结尾音效（按「停—悬—砸—反应—收」）

| 事件 | 合成方法（脚本里的函数） |
|---|---|
| 音乐停 | 低音约 150ms 快速衰减，不硬切 |
| 爪子碰杯「叮」 | 几个 5–7kHz 的非谐波振铃＋一点 1.5kHz（`tink`），同时一道高频嗖声（`swipe`） |
| 杯子坠落 | 纯正弦指数下滑约 1550→325Hz、0.35s（`slide_whistle`） |
| 落地碎裂 | 80Hz 左右闷击＋宽带噪声（质心 5–7kHz、约 0.45s 衰减）＋陶瓷非谐泛音＋几颗碎片小碰撞（`crash`） |
| 猫叫 | 线性折线音高（上行再下行）的谐波合成＋两个共振峰，整段最响（`meow`） |
| 签名出现 | 两下 ~90Hz 轻「啵」叠一点亮点（`end_thump`） |
| 收尾 | 落在主音的低音拨弦 |

时间点全部从画面接触表（每 0.1s 一帧）对齐到画面事件。

---

## 4. 混音做法（脚本后半段，原样可用）

1. 0.5s 小空间混响，12ms 预延迟，湿声 9%
2. 逐段低频暖底：按段的和弦根音（`BED_ROOT`）铺「三角波＋下八度正弦，250Hz 低通」，电平按「地板比段响度」的相对值自动算，已经够的段不加
3. 逐段 2–6kHz 动态 EQ（`MID_ORIG`）
4. 逐段补 >6kHz 的空气噪声（`HF_ORIG`）
5. 逐段 K 加权响度对齐 `target`，迭代 4 次，10ms 平滑增益防拉链声
6. 可选：15.8kHz 陡峭低通，模拟流媒体 AAC
7. 整体对齐 LUFS，再做前视峰值限幅

有参考片时，`target / MID_ORIG / HF_ORIG / LOW_FLOOR_ORIG` 填参考片逐段量出来的值（用第 1 节的方法）；没有参考片时，示例里的「统一相对值」就够用。

起音软化的经验：拨弦模型 2ms 硬起音听起来太「点」，改成 10ms 线性起音、高次谐波起音更晚（每升一次谐波 ×1.6，上限 35ms）、起音噪声减半并加 7kHz 低通，整体会连贯很多。

示例的产出：48k 立体声，15.06s，-14.0 LUFS，真峰 -1.5 dBTP。

```
uv run --with numpy --with scipy --with soundfile python scripts/audio/synth_艺术史速通.py
```

---

## 5. 可复用规律：给任何动画做代码合成配乐

下面这些可以直接照抄。

1. **先定一张 BPM 网格，所有东西都对齐到它上面**。128 BPM（八分音符 0.234s）适合「速通、蒙太奇」这类节奏；剪辑点、音乐起音、音效落点全部取 `t0 + n·E`。好处是画面怎么剪，音乐都不会显得乱。参考片的时间残差只有 ±4ms，这种「机器般的准」本身就是风格的一部分。
2. **用「每段八分音符数递减」做加速，不要提速**。本片是 6 → 4×5 → 3×4 → 2×3 → 1×3，到最后一段再放长（9）让观众喘口气、给笑点留位置。速度不变，听感却越来越急；而且每段都落在网格上，和画面切点天然同步。做法：先列出画面每段的时长，四舍五入到八分音符，再整体微调，让递减变得规律。
3. **一个三音动机，换乐器、随和弦移调重复**。选一个短小、节奏鲜明的细胞（示例乐谱是 ♪♪♩「级进上行、再下跳」），每个场景用该时代或风格的代表乐器演奏一遍，音高跟着当段和弦走。和声骨架用一个四和弦循环（示例是 Dm–B♭–F–C）就够；想做「出格感」的段（异国、前卫）只换调式或加三全音，节奏和网格不动。开场可以用动机的倒影或扩大版（示例洞穴段是下行的附点四分）先立住。
4. **段间不做交叉淡化**。新段在网格上硬起音，上一段的音符保留自己的自然尾音（拨弦 30–300ms，持续音约 150ms 的 release），可以让一个低音持续音跨段延续来「缝」两段。这样每次换场都有清楚的「咔」，又不会断。不需要每段都加转场嗖声（参考片一个都没有）。
5. **结尾音效按「停—悬—砸—反应—收」设计**：
   - 停：音乐在网格上停住，用约 150ms 的快速衰减，不要硬切
   - 悬：一个小「叮」作为引子，接下滑哨（纯正弦指数扫频，约 0.35s、2 个八度多）
   - 砸：闷击 + 宽带噪声 + 非谐泛音 + 几颗碎片小碰撞，约 0.45s 衰减完
   - 反应：角色发声，比如线性折线音高的「喵」，放在砸之后约 0.5s，整段最响
   - 收：一两下轻「啵」配签名，最后一个落在主音或属音上的低音拨弦
   全部按事件时间点从画面接触表（每 0.1s 一帧）对齐。
6. **响度对齐方法**：
   1. 先量参考片的整体值（ffmpeg ebur128：积分 LUFS、LRA、真峰）
   2. 再按段量 K 加权响度，以及 2–6kHz、>6kHz、40–220Hz 地板相对段响度的差值
   3. 合成后依次做：逐段低频暖底 → 逐段中高频动态 EQ → 逐段空气噪声 → 逐段响度迭代对齐（3–4 次，10ms 平滑增益，防止拉链声）
   4. 如果参考是 AAC，再加 16kHz 低通
   5. 最后整体对齐 LUFS，并做前视峰值限幅
   全程用「相对段响度」的差值，不用绝对值，这样换素材、换整体响度都不用重标。
7. **synth.py 改成通用模板的方式**（结构不动，只换四块数据）：
   - `T0, E`：网格零点与八分音符时长（BPM → `E = 60 / BPM / 2`）
   - `edges / target / MID_ORIG / HF_ORIG / LOW_FLOOR_ORIG / BED_ROOT`：段落边界和逐段参考值；没有参考片时，`target` 统一填一个值即可（比如 -14），其余三项填「不补」
   - `era(n0, items)` 的乐谱块：每段一行列表，元素是 `(相对八分位置, 乐器函数, 增益, 声像)`。乐器函数库（`pluck` 拨弦族、`additive` 持续音族、`kick / clap / hat / taiko` 鼓族、`chip / supersaw` 合成器族）可以直接复用，新风格一般只要调 `pluck` 的谐波表和衰减参数
   - 音效块：按事件时间调用 `tink / slide_whistle / crash / meow / end_thump`，参数（频率、时长）从参考片测得，或按第 5 条的模板自己定
   后半段混音链（暖底 → EQ → 空气 → 响度迭代 → 低通 → 限幅）原样保留。
8. **分析流程的顺序**：
   1. 起音通量拟合网格，先拿到 BPM 和 t0
   2. 在 16 分音符网格上逐格做 FFT 新音检测，再用 basic-pitch 复音转录交叉验证
   3. 用窄带谐波比和包络判断音色
   4. 用高频、低频能量跳变判断打击乐
   5. 全模态模型只当候选，逐条回校。实测它在乐器判断上可靠，在拍速（说 120，实测 128）、动机音数、「转场嗖声」、音效时间上都错了

