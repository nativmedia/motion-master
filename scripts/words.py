#!/usr/bin/env python3
"""
words.py — timestamp per kata dari VO (untuk caption karaoke & kinetic typography sinkron).

  python words.py vo.wav                      -> vo.words.json + vo.srt
  python words.py vo.wav --lang id --model large-v3 --max-words 4

Memakai WhisperX (alignment ms-presisi). Bila WhisperX tidak terpasang, jatuh ke faster-whisper
(word_timestamps=True). Instal (pilih salah satu):
  pip install whisperx            # GPU NVIDIA disarankan
  pip install faster-whisper      # lebih ringan, CPU ok

Output words.json: [{"word": "halo", "start": 0.31, "end": 0.58}, ...]  (detik)
Di scene:  const words = await (await fetch('vo.words.json')).json();
           captions(scene, cuesFromWords(words));
"""
import argparse, json, os, sys


def via_whisperx(path, lang, model_name, device):
    import whisperx  # noqa
    compute = "float16" if device == "cuda" else "int8"
    model = whisperx.load_model(model_name, device, compute_type=compute, language=lang)
    audio = whisperx.load_audio(path)
    result = model.transcribe(audio, batch_size=16, language=lang)
    align_model, meta = whisperx.load_align_model(language_code=result.get("language", lang), device=device)
    result = whisperx.align(result["segments"], align_model, meta, audio, device, return_char_alignments=False)
    words = []
    for seg in result["segments"]:
        for w in seg.get("words", []):
            if "start" in w and "end" in w:
                words.append({"word": w["word"].strip(), "start": round(w["start"], 3), "end": round(w["end"], 3)})
    return words


def via_faster_whisper(path, lang, model_name, device):
    from faster_whisper import WhisperModel
    compute = "float16" if device == "cuda" else "int8"
    model = WhisperModel(model_name, device=device, compute_type=compute)
    segments, _ = model.transcribe(path, language=lang, word_timestamps=True, vad_filter=True)
    words = []
    for seg in segments:
        for w in seg.words or []:
            words.append({"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
    return words


def to_srt(words, max_words=4, max_gap=0.6):
    lines, cur = [], []
    for w in words:
        if cur and (len(cur) >= max_words or w["start"] - cur[-1]["end"] > max_gap):
            lines.append(cur); cur = []
        cur.append(w)
    if cur:
        lines.append(cur)

    def ts(t):
        h, r = divmod(t, 3600); m, s = divmod(r, 60)
        return f"{int(h):02}:{int(m):02}:{int(s):02},{int(round((s - int(s)) * 1000)):03}"

    out = []
    for i, ln in enumerate(lines, 1):
        out.append(f"{i}\n{ts(ln[0]['start'])} --> {ts(ln[-1]['end'])}\n{' '.join(w['word'] for w in ln)}\n")
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("--lang", default="id")
    ap.add_argument("--model", default="large-v3")
    ap.add_argument("--device", default=None, help="cuda / cpu (otomatis)")
    ap.add_argument("--max-words", type=int, default=4)
    a = ap.parse_args()

    device = a.device
    if not device:
        try:
            import torch
            device = "cuda" if torch.cuda.is_available() else "cpu"
        except Exception:
            device = "cpu"

    try:
        words = via_whisperx(a.audio, a.lang, a.model, device)
        engine = "whisperx"
    except ImportError:
        try:
            words = via_faster_whisper(a.audio, a.lang, a.model, device)
            engine = "faster-whisper"
        except ImportError:
            sys.exit("Pasang dulu: pip install whisperx   (atau: pip install faster-whisper)")

    base = os.path.splitext(a.audio)[0]
    with open(base + ".words.json", "w", encoding="utf-8") as f:
        json.dump(words, f, ensure_ascii=False, indent=1)
    with open(base + ".srt", "w", encoding="utf-8") as f:
        f.write(to_srt(words, a.max_words))
    print(f"✔ {len(words)} kata ({engine}) -> {base}.words.json, {base}.srt")
    print("  CEK EJAAN nama/merek di words.json sebelum render — ASR sering salah di nama diri.")


if __name__ == "__main__":
    main()
