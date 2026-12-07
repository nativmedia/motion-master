# Anime.js v5 — contekan untuk render video

Versi terbundel: `engine/anime.esm.min.js` **v5.0.0** (MIT, Julian Garnier). Semua yang ada di sini diperiksa
terhadap source v5. `engine/mg.js` me-re-export semuanya, jadi cukup `import { … } from '../engine/mg.js'`.

## Aturan emas render frame-akurat
1. **Satu timeline master** `scene.tl` (`createTimeline({ autoplay: false })`). Jangan `animate()` lepas yang autoplay —
   renderer hanya memanggil `__MG.seek(ms)`; apa pun yang tidak ada di `tl` tidak ikut ter-render dengan benar.
2. **Tanpa waktu nyata.** Dilarang `setTimeout`, `setInterval`, `Date.now()`, `performance.now()`, `requestAnimationFrame`
   untuk menggerakkan sesuatu. Gerakan "terus-menerus" = tween panjang dari 0 sampai akhir (ambient).
3. **Acak harus ber-seed.** `utils.createSeededRandom(seed)`, `stagger(…, { from: 'random', seed: 7 })`,
   `scrambleText({ seed: 7 })`. `Math.random()` membuat frame berbeda antar-worker.
4. **Font dulu, ukur kemudian.** `createScene` menunggu `document.fonts.ready` sebelum `start()`. `splitText` dengan
   `lines: true` harus dipanggil setelah font siap (mg.js sudah mengurus untuk komponen bawaan).
5. **Posisi relatif.** `'+=200'` / `'-=200'` dihitung dari **akhir timeline** (bisa sudah 15 detik karena ambient).
   Pakai ms absolut, `'<'` (akhir tween sebelumnya), `'<<'` (awal tween sebelumnya), `'<+=200'`, `'<<+=200'`, atau label.
6. **Nilai kompleks eksplisit.** Browser menyingkat `inset(0% 0% 0% 0%)` → `inset(0%)`; tulis `clipPath: [from, to]`
   dan `filter: ['blur(20px)', 'blur(0px)']` dengan jumlah angka sama.
7. **Warna** pakai hex/rgb saat di-tween; `var(--x)` tidak bisa diinterpolasi (boleh untuk properti statis).

## API inti
```js
import { createTimeline, animate, stagger, splitText, scrambleText, createDrawable, morphTo,
         createMotionPath, spring, cubicBezier, steps, irregular, utils, eases } from '../engine/mg.js';

const tl = createTimeline({ autoplay: false, defaults: { ease: 'outExpo', duration: 700 } });
tl.add(target, params, position);        // tween
tl.set(target, { opacity: 0 }, 0);       // nilai instan
tl.call(() => {…}, 1200);                // callback (hindari efek samping yang tidak idempoten)
tl.label('reveal', 2400);                // lalu posisi 'reveal', 'reveal+=300'
tl.sync(otherTimeline, 3000);            // tempel timeline lain (sub-scene)
tl.seek(ms);                             // dipakai renderer
```

### Target & properti
Target: selector, elemen, NodeList, array, atau objek JS biasa (`{ v: 0 }` → pakai `onRender` untuk menulis ke DOM).
Transform pendek: `x y z rotate rotateX rotateY scale scaleX scaleY skew` (px default untuk x/y).
CSS apa pun yang numerik: `opacity`, `width`, `borderRadius`, `letterSpacing`, `fontVariationSettings`, `clipPath`, `filter`.
Atribut SVG: `cx r d points strokeWidth …`. Variabel CSS: `'--progress': 1`.

### Bentuk nilai
```js
x: 200                          // ke 200
x: [-100, 200]                  // dari → ke
x: { from: -100 }               // dari -100 ke nilai sekarang
x: '+=50'                       // relatif terhadap nilai sekarang
scale: [1, 1.12, 1]             // keyframe nilai (dibagi rata)
x: [{ to: 100, duration: 300 }, { to: 0, ease: 'outBack' }]   // keyframe per tahap
opacity: { to: 1, duration: 200, ease: 'linear' }             // parameter per properti
x: (el, i, total) => i * 40     // nilai fungsi
```

### Easing (string)
`linear`, lalu `in|out|inOut|outIn` + `Quad Cubic Quart Quint Sine Circ Expo Bounce Back Elastic`
→ `'outExpo'`, `'inOutQuart'`, `'outBack(1.7)'`, `'outElastic(1, .4)'`, `'out(3)'` (power kustom).
Fungsi: `cubicBezier(.2, 0, 0, 1)`, `steps(8)`, `irregular(10, .5)`, `spring({ bounce: .3, duration: 600 })`
atau `spring({ mass: 1, stiffness: 100, damping: 10, velocity: 0 })`.

### Stagger
```js
delay: stagger(60)                                  // 0, 60, 120…
delay: stagger(60, { from: 'center' })              // 'first' | 'center' | 'last' | 'random' | index
delay: stagger(40, { grid: [10, 6], from: 'center', axis: 'x' })
delay: stagger([0, 600], { ease: 'outQuad' })       // rentang total dibagi dengan easing
x: stagger([-200, 200])                             // nilai yang di-stagger
delay: stagger(50, { from: 'random', seed: 3 })     // acak deterministik
```

### Teks
```js
const s = splitText(el, { words: { wrap: 'clip' }, chars: true, lines: true });
s.words / s.chars / s.lines           // array elemen
// wrap: 'clip' = pembungkus overflow → efek naik dari balik mask (y: '110%' → 0)
// clone: 'top'|'bottom'|… = duplikat untuk efek gulung (roll)
tl.add(el, { innerHTML: scrambleText({ seed: 7, duration: 900, from: 'center', cursor: '▓', chars: 'uppercase' }) }, t);
```
Span hasil split bersifat inline: mg.css sudah memberi `.mg-text span { display: inline-block }` supaya transform jalan.

### SVG
```js
tl.add(createDrawable('path'), { draw: ['0 0', '0 1'] }, t);   // gambar garis
tl.add(createDrawable('path'), { draw: ['0 1', '1 1'] }, t);   // hapus garis ke depan
tl.add('#a', { d: morphTo('#b') }, t);                         // morph bentuk (jumlah titik disamakan otomatis)
const { translateX, translateY, rotate } = createMotionPath('#jalur');
tl.add('.mobil', { x: translateX, y: translateY, rotate, ease: 'inOutSine' }, t);   // ikut jalur
```

### Util berguna
`utils.round(0)`, `utils.clamp(v, a, b)`, `utils.mapRange(v, a, b, c, d)`, `utils.lerp`, `utils.wrap`,
`utils.createSeededRandom(seed)`, `utils.shuffle(arr, rng)`, `utils.set(target, props)`, `utils.get(target, prop)`.

## Yang TIDAK dipakai untuk video
`createDraggable`, `onScroll`, `createAnimatable`, `waapi.animate` (WAAPI tidak bisa di-seek per frame dengan andal),
`engine` loop real-time. Untuk web interaktif boleh; untuk render video tidak.

## Canvas / WebGL / Three.js
Anime bisa men-tween objek JS apa pun. Pola: `const cam = { z: 10 }; tl.add(cam, { z: 4, onRender: draw }, 0)` dan
`draw()` merender ulang kanvas dari state. Atau tulis `window.renderAt = t => {…}` sendiri (render.mjs mendukung kedua
kontrak: `__MG.seek(ms)` dan `renderAt(detik)` + `window.__FILM = { width, height, fps, duration }`).
Three.js: pakai `preserveDrawingBuffer: true`, panggil `renderer.render(scene, camera)` di `onRender`/`renderAt`.
