# Third-party notices

Motion Master menggabungkan karya pihak ketiga berikut. Setiap karya tetap di bawah lisensi aslinya; salinan
lisensi ada di folder masing-masing. Lisensi-lisensi ini mengizinkan penggunaan komersial dan distribusi ulang
dengan syarat pemberitahuan hak cipta & lisensi ikut disertakan. Nama proyek dan pemiliknya tidak boleh dipakai
untuk mengesankan dukungan/endorsement atas produk ini.

## Dibundel di dalam skill
| Komponen | Pemilik | Lisensi | Lokasi | Perubahan |
|---|---|---|---|---|
| Anime.js v5.0.0 | Julian Garnier | MIT | `engine/anime.esm.min.js`, `engine/LICENSE-animejs.md` | tidak diubah (bundle ESM minified) |
| Inter | Rasmus Andersson | SIL OFL 1.1 | `engine/fonts/` | subset latin dari Fontsource |
| Space Grotesk | Florian Karsten | SIL OFL 1.1 | `engine/fonts/` | subset latin dari Fontsource |
| Anton | Vernon Adams | SIL OFL 1.1 | `engine/fonts/` | subset latin dari Fontsource |
| JetBrains Mono | JetBrains | SIL OFL 1.1 | `engine/fonts/` | subset latin dari Fontsource |
| reanimate | Niaz Morshed | MIT | `vendor/reanimate/` | SKILL.md → UPSTREAM-SKILL.md; references digabung ke REFERENCES.md; scripts & media tidak disertakan |
| motion-design-skill | LottieFiles | MIT | `vendor/motion-design/` | SKILL.md → UPSTREAM-SKILL.md |
| motionmaxxing | Tejas Makwana | Apache-2.0 (+ NOTICE) | `vendor/motionmaxxing/` | hanya SKILL/references/taste/templates/scripts; SKILL.md → UPSTREAM-SKILL.md; media & berkas > 400 KB dihapus |
| cinetic | Leonxlnx | MIT | `vendor/cinetic/` | hanya SKILL.md + references (tanpa kit); SKILL.md → UPSTREAM-SKILL.md |
| mg-styles-15 | Vincentwei1021 | MIT | `vendor/mg-styles-15/` | hanya prompts, rubric, template, README |
| huashu-art-motion | alchaincyf (花叔) | MIT | `vendor/huashu-art-motion/` | hanya SKILL.md + references + README.id; media dihapus |
| anidoodle | Alex Greenshpun | Apache-2.0 (+ NOTICE) | `vendor/anidoodle/` | hanya SKILL.md + references + styles (tanpa engine & sound pack); media dihapus |
| blender-skills | EL4CTEO | MIT | `vendor/blender-skills/` | hanya SKILL.md tiap skill |

Untuk semua modul vendor: SKILL.md asli diganti nama menjadi UPSTREAM-SKILL.md dan seluruh berkas teks referensinya
digabung (isi tidak diubah) ke REFERENCES.md / SKILLS.md dengan penanda `## FILE: <path asli>`; kode, aset media,
dan berkas > 400 KB tidak disertakan.

Ringkasan, adaptasi, dan terjemahan di `references/*.md` adalah karya turunan dari sumber-sumber di atas.
Font OFL boleh dibundel dengan perangkat lunak (termasuk yang dijual) tetapi tidak boleh dijual sendiri-sendiri.

## Dirujuk, tidak dibundel (dipasang/diunduh pengguna sendiri)
| Proyek | Lisensi | Catatan |
|---|---|---|
| FFmpeg | LGPL-2.1+ / GPL (tergantung build) | dipanggil sebagai program terpisah |
| Playwright | Apache-2.0 | `npm i playwright-core` |
| Manim Community | MIT | opsional |
| three.quarks | MIT | opsional |
| react-postprocessing | MIT | opsional |
| Tweakpane | MIT | opsional |
| EffectCraft | MIT / Apache-2.0 | opsional |
| librosa | ISC | opsional (`scripts/beats.py`) |
| WhisperX | BSD-2-Clause | opsional (`scripts/words.py`) |
| faster-whisper | MIT | opsional |
| Blender | GPL | opsional, aplikasi terpisah |
| Remotion Skills / Remotion | lisensi Remotion | gratis untuk individu & organisasi ≤ 3 orang; selebihnya butuh Company License. Tidak dibundel. |
| Openverse | API; tiap media punya lisensi CC sendiri | cek lisensi & atribusi tiap file |
