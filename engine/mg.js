/**
 * mg.js — runtime motion grafis di atas Anime.js v5 untuk render video frame-akurat.
 *
 * Satu file HTML = satu scene. Semua animasi masuk ke SATU timeline master (scene.tl)
 * yang tidak pernah autoplay; renderer memanggil window.__MG.seek(ms) per frame,
 * sehingga hasil render identik di setiap mesin dan setiap urutan frame.
 *
 * Mode:
 *   preview  : buka lewat http://localhost/...  → stage di-scale pas jendela + kontrol
 *              (Space play/pause, ←/→ 1 frame, Shift+←/→ 1 detik, S safe-zone, Home awal)
 *   render   : ?render=1           → stage W×H asli, tanpa UI (dipakai scripts/render.mjs)
 *   alpha    : ?render=1&alpha=1   → latar transparan (overlay ProRes 4444)
 */
import * as anime from './anime.esm.min.js';
export * from './anime.esm.min.js';

const { createTimeline, engine, splitText, stagger, createDrawable, utils } = anime;

export const FORMATS = {
  '9:16': [1080, 1920],
  '16:9': [1920, 1080],
  '4:5': [1080, 1350],
  '1:1': [1080, 1080],
};

/** Zona aman UI Reels/TikTok/Shorts untuk 1080×1920 (px dari tepi). */
export const SAFE_9x16 = { top: 220, bottom: 420, left: 60, right: 160 };

const params = new URLSearchParams(location.search);
export const IS_RENDER = params.has('render');
export const IS_ALPHA = params.has('alpha');

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

/**
 * @param {Object} o
 * @param {'9:16'|'16:9'|'4:5'|'1:1'} [o.format='9:16']
 * @param {number} [o.fps=30]
 * @param {number} [o.duration]   total durasi (ms). Default: durasi timeline + tail.
 * @param {number} [o.tail=400]   jeda di akhir bila duration tidak diisi (ms)
 * @param {string} [o.background] CSS background stage (diabaikan saat alpha)
 * @param {string} [o.audio]      file VO/musik untuk PREVIEW saja (tidak ikut render)
 * @param {Object} [o.defaults]   defaults timeline anime.js
 */
export function createScene(o = {}) {
  const format = o.format || '9:16';
  const [W, H] = FORMATS[format] || format;
  const fps = o.fps || 30;

  engine.pauseOnDocumentHidden = false;

  const root = document.documentElement;
  root.style.setProperty('--W', W + 'px');
  root.style.setProperty('--H', H + 'px');
  document.body.classList.add(IS_RENDER ? 'mg-render' : 'mg-preview');
  if (IS_ALPHA) document.body.classList.add('mg-alpha');

  let stage = document.querySelector('.mg-stage');
  if (!stage) {
    stage = document.createElement('div');
    stage.className = 'mg-stage';
    document.body.appendChild(stage);
  }
  if (o.background && !IS_ALPHA) stage.style.background = o.background;

  const tl = createTimeline({
    autoplay: false,
    defaults: { ease: 'outExpo', duration: 700, ...(o.defaults || {}) },
  });

  const scene = {
    W, H, fps, format, tl, stage,
    safe: format === '9:16' ? SAFE_9x16 : { top: 80, bottom: 80, left: 80, right: 80 },
    /** Buat elemen dari string HTML dan tempel ke stage (atau parent). */
    el(html, parent = stage) {
      const t = document.createElement('template');
      t.innerHTML = html.trim();
      const node = t.content.firstElementChild;
      parent.appendChild(node);
      return node;
    },
    get duration() {
      return o.duration ?? Math.ceil(tl.duration + (o.tail ?? 400));
    },
    /** Total frame. */
    get frames() {
      return Math.round((this.duration / 1000) * fps);
    },
    seek(ms) {
      tl.seek(Math.min(ms, tl.duration));
    },
  };

  // Font harus siap sebelum splitText mengukur baris.
  const ready = (async () => {
    await document.fonts.ready;
    await new Promise(r => requestAnimationFrame(() => r()));
  })();

  window.__MG = {
    ready,
    fps,
    width: W,
    height: H,
    get duration() { return scene.duration; },
    get frames() { return scene.frames; },
    seek: ms => scene.seek(ms),
  };

  scene.ready = ready;
  /** Panggil setelah semua animasi ditambahkan. */
  scene.start = async () => {
    await ready;
    scene.seek(0);
    if (!IS_RENDER) mountPreview(scene, o.audio);
    window.__MG.started = true;
  };
  return scene;
}

/* ------------------------------------------------------------------ */
/* Preview player                                                      */
/* ------------------------------------------------------------------ */

function mountPreview(scene, audioSrc) {
  const fit = () => {
    const s = Math.min((innerWidth - 40) / scene.W, (innerHeight - 110) / scene.H);
    scene.stage.style.transform = `scale(${s})`;
    document.querySelector('.mg-holder').style.width = scene.W * s + 'px';
    document.querySelector('.mg-holder').style.height = scene.H * s + 'px';
  };
  const holder = document.createElement('div');
  holder.className = 'mg-holder';
  scene.stage.replaceWith(holder);
  holder.appendChild(scene.stage);

  const safe = document.createElement('div');
  safe.className = 'mg-safe';
  Object.assign(safe.style, {
    top: scene.safe.top + 'px', bottom: scene.safe.bottom + 'px',
    left: scene.safe.left + 'px', right: scene.safe.right + 'px',
  });
  scene.stage.appendChild(safe);

  const bar = document.createElement('div');
  bar.className = 'mg-bar';
  bar.innerHTML = `<button class="mg-play">▶</button>
    <input class="mg-scrub" type="range" min="0" max="${scene.duration}" step="1" value="0">
    <span class="mg-time">0.00s / ${(scene.duration / 1000).toFixed(2)}s · f0</span>`;
  document.body.appendChild(bar);

  const audio = audioSrc ? new Audio(audioSrc) : null;
  const scrub = bar.querySelector('.mg-scrub');
  const label = bar.querySelector('.mg-time');
  const btn = bar.querySelector('.mg-play');
  let t = 0, playing = false, last = 0;

  const show = ms => {
    t = Math.max(0, Math.min(ms, scene.duration));
    scene.seek(t);
    scrub.value = t;
    label.textContent = `${(t / 1000).toFixed(2)}s / ${(scene.duration / 1000).toFixed(2)}s · f${Math.round(t / 1000 * scene.fps)}`;
  };
  const loop = now => {
    if (!playing) return;
    if (audio && !audio.paused) t = audio.currentTime * 1000;
    else t += now - last;
    last = now;
    if (t >= scene.duration) { t = 0; if (audio) audio.currentTime = 0; }
    show(t);
    requestAnimationFrame(loop);
  };
  const toggle = () => {
    playing = !playing;
    btn.textContent = playing ? '❚❚' : '▶';
    if (audio) { audio.currentTime = t / 1000; playing ? audio.play() : audio.pause(); }
    last = performance.now();
    if (playing) requestAnimationFrame(loop);
  };
  btn.onclick = toggle;
  scrub.oninput = () => { show(+scrub.value); if (audio) audio.currentTime = t / 1000; };
  const frame = 1000 / scene.fps;
  addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    if (e.code === 'ArrowRight') show(t + (e.shiftKey ? 1000 : frame));
    if (e.code === 'ArrowLeft') show(t - (e.shiftKey ? 1000 : frame));
    if (e.code === 'Home') show(0);
    if (e.code === 'KeyS') safe.classList.toggle('on');
  });
  addEventListener('resize', fit);
  fit();
  show(0);
}

/* ------------------------------------------------------------------ */
/* Util                                                                */
/* ------------------------------------------------------------------ */

/** Ubah "1.5s" / "800ms" / "00:01.200" / angka (ms) → ms. */
export const ms = v => {
  if (typeof v === 'number') return v;
  const s = String(v).trim();
  if (s.endsWith('ms')) return parseFloat(s);
  if (s.endsWith('s')) return parseFloat(s) * 1000;
  if (s.includes(':')) {
    const parts = s.replace(',', '.').split(':').map(Number);
    return parts.reduce((acc, p) => acc * 60 + p, 0) * 1000;
  }
  return parseFloat(s);
};

/** Format angka gaya Indonesia: 1250000 → "1.250.000", desimal pakai koma. */
export const formatID = (n, decimals = 0) =>
  Number(n).toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Parse SRT / VTT → [{start, end, text}] dalam ms. */
export function parseSRT(src) {
  const out = [];
  const blocks = src.replace(/\r/g, '').split(/\n\n+/);
  for (const b of blocks) {
    const m = b.match(/(\d[\d:.,]+)\s*-->\s*(\d[\d:.,]+)/);
    if (!m) continue;
    const lines = b.split('\n');
    const i = lines.findIndex(l => l.includes('-->'));
    out.push({ start: ms(m[1]), end: ms(m[2]), text: lines.slice(i + 1).join(' ').trim() });
  }
  return out;
}

/**
 * Kata ber-timestamp (scripts/words.py → words.json, detik) → cue caption per baris pendek.
 * @param {Array<{word:string,start:number,end:number}>} words
 * @param {Object} o {maxWords=4, maxChars=22, maxGap=0.6 (detik jeda yang memutus baris), offset=0 (ms)}
 */
export function cuesFromWords(words, o = {}) {
  const maxW = o.maxWords ?? 4, maxC = o.maxChars ?? 22, gap = o.maxGap ?? 0.6, off = o.offset ?? 0;
  const cues = []; let cur = null;
  for (const w of words) {
    if (w.start == null) continue;
    const text = String(w.word).trim(); if (!text) continue;
    const brk = !cur || cur.words.length >= maxW || (cur.text + ' ' + text).length > maxC || w.start - cur.lastEnd > gap;
    if (brk) { cur = { words: [], text: '', lastEnd: w.end }; cues.push(cur); }
    cur.words.push({ text, start: w.start * 1000 + off, end: w.end * 1000 + off });
    cur.text = cur.text ? cur.text + ' ' + text : text; cur.lastEnd = w.end;
  }
  return cues.map(c => ({ start: c.words[0].start, end: c.words[c.words.length - 1].end, text: c.text, words: c.words }));
}

/** beats.json (scripts/beats.py) → ms. Pakai untuk menaruh cut/hit tepat di ketukan. */
export const beatsMs = (json, key = 'beats') => (json[key] || []).map(t => Math.round(t * 1000));

/** Ambil ketukan terdekat dari waktu t (ms) — "snap ke beat". */
export const snapToBeat = (t, beats) => beats.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a), beats[0] ?? t);

const pos = (scene, at) => (at === undefined ? undefined : typeof at === 'string' && /^[<+\-]|^[a-z]/i.test(at) && !/^\d/.test(at) ? at : ms(at));

/* ------------------------------------------------------------------ */
/* Komponen                                                            */
/* ------------------------------------------------------------------ */

const IN_STYLES = {
  // naik dari balik mask — paling "premium" untuk judul
  rise: { from: { y: '110%' }, to: { y: '0%' }, ease: 'outExpo', dur: 900, gap: 55 },
  // pop dengan pegas
  pop: { from: { scale: 0.4, opacity: 0 }, to: { scale: 1, opacity: 1 }, ease: 'outBack(2)', dur: 600, gap: 45 },
  // hantam besar → normal, untuk kata kunci
  slam: { from: { scale: 2.6, opacity: 0, filter: 'blur(14px)' }, to: { scale: 1, opacity: 1, filter: 'blur(0px)' }, ease: 'outExpo', dur: 550, gap: 80 },
  // fokus dari blur
  blur: { from: { opacity: 0, filter: 'blur(24px)', y: 30 }, to: { opacity: 1, filter: 'blur(0px)', y: 0 }, ease: 'outQuart', dur: 900, gap: 60 },
  // mesin ketik (per huruf)
  type: { from: { opacity: 0 }, to: { opacity: 1 }, ease: 'steps(1)', dur: 1, gap: 38 },
  // geser dari kiri
  slide: { from: { x: -80, opacity: 0 }, to: { x: 0, opacity: 1 }, ease: 'outQuint', dur: 800, gap: 50 },
};

/**
 * Kinetic typography.
 * @param {Object} scene
 * @param {string} text           boleh berisi <em>kata</em> untuk aksen warna
 * @param {Object} o
 * @param {number|string} o.at    posisi di timeline (ms, "1.2s", label, "<", "+=200")
 * @param {'rise'|'pop'|'slam'|'blur'|'type'|'slide'} [o.style='rise']
 * @param {'words'|'chars'|'lines'} [o.by='words']
 * @param {number|string} [o.hold] lama tampil sebelum keluar; kosong = tidak keluar
 * @param {string} [o.className]  kelas tambahan (mis. 'mg-h1 mg-center')
 * @param {Object} [o.style_]     style inline tambahan
 * @param {HTMLElement} [o.parent]
 * @param {Array<number>} [o.cues] waktu absolut (ms) tiap kata — untuk sinkron VO
 */
export function kinetic(scene, text, o = {}) {
  const node = scene.el(`<div class="mg-text ${o.className || 'mg-h1'}">${text}</div>`, o.parent);
  if (o.css) Object.assign(node.style, o.css);
  if (o.style === 'scramble') {
    // teks "di-decode" acak → asli (seed tetap supaya render konsisten)
    scene.tl.set(node, { opacity: 0 }, 0);
    scene.tl.add(node, {
      opacity: { to: 1, duration: 1 },
      innerHTML: anime.scrambleText({ seed: o.seed ?? 7, duration: o.duration ?? 900, from: o.from || 'left', cursor: '▓', override: ' ', chars: o.chars || 'uppercase' }),
      ease: 'linear',
    }, pos(scene, o.at ?? 0));
    if (o.hold !== undefined) scene.tl.add(node, { opacity: 0, filter: 'blur(10px)', duration: 400, ease: 'inQuad' }, `<+=${ms(o.hold)}`);
    return node;
  }
  const s = IN_STYLES[o.style || 'rise'];
  const by = o.by || (o.style === 'type' ? 'chars' : 'words');
  const split = splitText(node, { words: { wrap: o.style === 'rise' ? 'clip' : false }, chars: by === 'chars' });
  const parts = by === 'chars' ? split.chars : split.words;
  scene.tl.set(parts, s.from, 0);
  const at = pos(scene, o.at ?? 0);
  if (o.cues && o.cues.length) {
    parts.forEach((p, i) => scene.tl.add(p, { ...s.to, ease: s.ease, duration: s.dur }, o.cues[Math.min(i, o.cues.length - 1)]));
  } else {
    scene.tl.add(parts, { ...s.to, ease: s.ease, duration: s.dur, delay: stagger(o.gap ?? s.gap) }, at);
  }
  if (o.hold !== undefined) {
    scene.tl.add(node, { opacity: 0, y: -40, filter: 'blur(10px)', duration: 450, ease: 'inQuad' }, `<+=${ms(o.hold)}`);
  }
  return node;
}

/**
 * Angka berjalan (counter) format Indonesia.
 * @param {Object} o {to, from=0, at, duration=1600, prefix='', suffix='', decimals=0, className}
 */
export function counter(scene, o) {
  const node = scene.el(`<div class="mg-counter ${o.className || ''}"></div>`, o.parent);
  if (o.css) Object.assign(node.style, o.css);
  const state = { v: o.from ?? 0 };
  const paint = () => { node.textContent = `${o.prefix || ''}${formatID(state.v, o.decimals || 0)}${o.suffix || ''}`; };
  paint();
  scene.tl.set(node, { opacity: 0, y: 40 }, 0);
  const at = pos(scene, o.at ?? 0);
  scene.tl.add(node, { opacity: 1, y: 0, duration: 500, ease: 'outQuart' }, at);
  scene.tl.add(state, { v: o.to, duration: o.duration ?? 1600, ease: o.ease || 'outExpo', onRender: paint }, '<<');
  return node;
}

/**
 * Bar chart horizontal yang tumbuh + label angka berjalan.
 * @param {Array<{label:string,value:number,color?:string}>} data
 * @param {Object} o {at, max, suffix, prefix, width=820, decimals}
 */
export function barChart(scene, data, o = {}) {
  const max = o.max ?? Math.max(...data.map(d => d.value));
  const wrap = scene.el(`<div class="mg-bars" style="width:${o.width || 820}px"></div>`, o.parent);
  if (o.css) Object.assign(wrap.style, o.css);
  const at = pos(scene, o.at ?? 0);
  const rows = data.map((d, i) => {
    const row = scene.el(`<div class="mg-bar-row">
        <div class="mg-bar-label">${d.label}</div>
        <div class="mg-bar-track"><div class="mg-bar-fill" style="${d.color ? `background:${d.color}` : ''}"></div></div>
        <div class="mg-bar-value"></div></div>`, wrap);
    const fill = row.querySelector('.mg-bar-fill');
    const val = row.querySelector('.mg-bar-value');
    const st = { v: 0 };
    const paint = () => { val.textContent = `${o.prefix || ''}${formatID(st.v, o.decimals || 0)}${o.suffix || ''}`; };
    paint();
    scene.tl.set(row, { opacity: 0, x: -40 }, 0);
    scene.tl.set(fill, { scaleX: 0 }, 0);
    const t0 = (typeof at === 'number' ? at : 0) + i * 140;
    scene.tl.add(row, { opacity: 1, x: 0, duration: 600, ease: 'outQuart' }, typeof at === 'number' ? t0 : at);
    scene.tl.add(fill, { scaleX: d.value / max, duration: 1200, ease: 'outExpo' }, '<<+=120');
    scene.tl.add(st, { v: d.value, duration: 1200, ease: 'outExpo', onRender: paint }, '<<');
    return row;
  });
  return { wrap, rows };
}

/**
 * Gambar garis SVG (line drawing) — explainer.
 * @param {string|SVGElement} svg  string <svg>…</svg> atau elemen yang sudah ada
 * @param {Object} o {at, duration=1400, stagger=120, fill=true (isi warna muncul setelah garis)}
 */
export function drawSVG(scene, svg, o = {}) {
  const node = typeof svg === 'string' ? scene.el(`<div class="mg-svg">${svg}</div>`, o.parent) : svg;
  if (o.css) Object.assign(node.style, o.css);
  const shapes = node.querySelectorAll('path, line, polyline, polygon, circle, rect, ellipse');
  const fills = [...shapes].map(s => s.getAttribute('fill'));
  shapes.forEach(s => { if (o.fill !== false) s.style.fillOpacity = 0; });
  const drawables = createDrawable(shapes);
  scene.tl.set(drawables, { draw: '0 0' }, 0);
  const at = pos(scene, o.at ?? 0);
  scene.tl.add(drawables, { draw: '0 1', duration: o.duration ?? 1400, ease: 'inOutQuart', delay: stagger(o.stagger ?? 120) }, at);
  if (o.fill !== false && fills.some(f => f && f !== 'none')) {
    scene.tl.add(shapes, { fillOpacity: 1, duration: 600, ease: 'outQuad', delay: stagger(60) }, '<-=300');
  }
  return node;
}

/**
 * Lower-third (nama/judul + subjudul) dengan aksen bar.
 * @param {Object} o {title, subtitle, at, hold=3000, accent}
 */
export function lowerThird(scene, o) {
  const node = scene.el(`<div class="mg-l3">
      <div class="mg-l3-accent" style="${o.accent ? `background:${o.accent}` : ''}"></div>
      <div class="mg-l3-box"><div class="mg-l3-title">${o.title}</div>${o.subtitle ? `<div class="mg-l3-sub">${o.subtitle}</div>` : ''}</div>
    </div>`, o.parent);
  if (o.css) Object.assign(node.style, o.css);
  const accent = node.querySelector('.mg-l3-accent');
  const box = node.querySelector('.mg-l3-box');
  const lines = node.querySelectorAll('.mg-l3-title, .mg-l3-sub');
  scene.tl.set(accent, { scaleY: 0 }, 0);
  scene.tl.set(box, { clipPath: 'inset(0% 100% 0% 0%)' }, 0);
  scene.tl.set(lines, { x: -30, opacity: 0 }, 0);
  const at = pos(scene, o.at ?? 0);
  scene.tl.add(accent, { scaleY: 1, duration: 450, ease: 'outExpo' }, at);
  scene.tl.add(box, { clipPath: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'], duration: 800, ease: 'inOutQuart' }, '<-=200');
  scene.tl.add(lines, { x: 0, opacity: 1, duration: 600, ease: 'outQuart', delay: stagger(90) }, '<-=450');
  scene.tl.add(box, { clipPath: ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 100%)'], duration: 600, ease: 'inQuart' }, `<+=${ms(o.hold ?? 3000)}`);
  scene.tl.add(accent, { scaleY: 0, duration: 350, ease: 'inQuart' }, '<-=150');
  return node;
}

/**
 * Caption karaoke dari cue (SRT/whisper). Kata aktif disorot, satu baris per cue.
 * @param {Array<{start,end,text}>} cues  waktu ms
 * @param {Object} o {highlight='#FFD43B', className}
 */
export function captions(scene, cues, o = {}) {
  const box = scene.el(`<div class="mg-captions ${o.className || ''}"></div>`, o.parent);
  if (o.css) Object.assign(box.style, o.css);
  cues.forEach(c => {
    const line = scene.el(`<div class="mg-cap-line"></div>`, box);
    // c.words (dari cuesFromWords / WhisperX) = waktu per kata yang presisi; tanpa itu dibagi rata
    const words = c.words || c.text.split(/\s+/).filter(Boolean).map((w, i, a) => {
      const per = (c.end - c.start) / a.length;
      return { text: w, start: c.start + i * per, end: c.start + (i + 1) * per };
    });
    const spans = words.map(w => scene.el(`<span class="mg-cap-word">${w.text}</span>`, line));
    scene.tl.set(line, { opacity: 0, scale: 0.92, y: 20 }, 0);
    scene.tl.add(line, { opacity: 1, scale: 1, y: 0, duration: 220, ease: 'outBack(1.6)' }, c.start);
    spans.forEach((sp, i) => {
      const w = words[i];
      scene.tl.add(sp, { color: o.highlight || '#FFD43B', scale: [1, 1.12, 1], duration: Math.max(w.end - w.start, 120), ease: 'outQuad' }, w.start);
    });
    scene.tl.set(line, { opacity: 0 }, c.end);
  });
  return box;
}

/**
 * Transisi wipe penuh layar (blok warna menyapu) — penutup antar-bagian.
 * @param {Object} o {at, color, direction:'up'|'left'}
 */
export function wipe(scene, o = {}) {
  const node = scene.el(`<div class="mg-wipe" style="background:${o.color || 'var(--accent)'}"></div>`, o.parent);
  const vertical = (o.direction || 'up') === 'up';
  const hidden = vertical ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 0% 100%)';
  const full = 'inset(0% 0% 0% 0%)';
  const gone = vertical ? 'inset(0% 0% 100% 0%)' : 'inset(0% 100% 0% 0%)';
  scene.tl.set(node, { clipPath: hidden }, 0);
  const at = pos(scene, o.at ?? 0);
  scene.tl.add(node, { clipPath: [hidden, full], duration: 500, ease: 'inOutQuart' }, at);
  scene.tl.add(node, { clipPath: [full, gone], duration: 500, ease: 'inOutQuart' }, '<+=80');
  return node;
}

/* ATURAN POSISI: '+=' / '-=' di anime.js dihitung dari AKHIR timeline, yang bisa sudah 15 detik
 * karena tween ambient. Di dalam komponen selalu pakai '<' (akhir tween sebelumnya), '<<' (awalnya),
 * '<+=n', '<-=n', atau ms absolut. */
/* CATATAN: browser menyingkat 'inset(0% 0% 0% 0%)' → 'inset(0%)', jadi tween clipPath/filter
 * kompleks SELALU ditulis [from, to] eksplisit agar jumlah angkanya sama. */

/** Shortcut: tampilkan/hilangkan elemen sederhana. */
export function enter(scene, target, at, from = { opacity: 0, y: 60 }, o = {}) {
  scene.tl.set(target, from, 0);
  const to = {};
  for (const k in from) to[k] = k === 'opacity' ? 1 : k.startsWith('scale') ? 1 : k === 'filter' ? 'blur(0px)' : 0;
  scene.tl.add(target, { ...to, duration: o.duration ?? 800, ease: o.ease || 'outExpo', delay: o.stagger ? stagger(o.stagger) : 0 }, pos(scene, at));
}
export function exit(scene, target, at, to = { opacity: 0, y: -40 }, o = {}) {
  scene.tl.add(target, { ...to, duration: o.duration ?? 450, ease: o.ease || 'inQuad' }, pos(scene, at));
}

export { anime, utils };
