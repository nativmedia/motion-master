#!/usr/bin/env python3
"""
beats.py — cari ketukan musik untuk "cut di beat" (librosa).

  python beats.py musik.mp3            -> musik.beats.json
  python beats.py musik.mp3 --offset 0.0 --duration 30

Instal: pip install librosa soundfile
Output (detik):
  {"tempo": 118.4, "beats": [...], "downbeats": [...], "onsets": [...], "accents": [...]}
  - beats     : setiap ketukan
  - downbeats : perkiraan ketukan pertama tiap bar (tiap 4 beat, dari beat terkuat)
  - onsets    : semua transien (hit, snare) — untuk SFX/pop kecil
  - accents   : 12 onset terkuat — kandidat momen besar (slam, wipe, reveal)
Di scene: const b = await (await fetch('musik.beats.json')).json();
          const beats = beatsMs(b); const at = snapToBeat(3000, beats);
"""
import argparse, json, os

import numpy as np


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("--offset", type=float, default=0.0)
    ap.add_argument("--duration", type=float, default=None)
    ap.add_argument("--accents", type=int, default=12)
    a = ap.parse_args()

    import librosa
    y, sr = librosa.load(a.audio, sr=22050, mono=True, offset=a.offset, duration=a.duration)
    onset_env = librosa.onset.onset_strength(y=y, sr=sr)
    tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr)
    beats = librosa.frames_to_time(beat_frames, sr=sr)

    # downbeat kira-kira: fase 0..3 dengan energi onset terbesar
    down = []
    if len(beat_frames) >= 4:
        strength = onset_env[beat_frames]
        phase = int(np.argmax([strength[p::4].mean() for p in range(4)]))
        down = beats[phase::4]

    onset_frames = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, backtrack=False)
    onsets = librosa.frames_to_time(onset_frames, sr=sr)
    top = np.argsort(onset_env[onset_frames])[::-1][: a.accents] if len(onset_frames) else []
    accents = sorted(onsets[top].tolist()) if len(top) else []

    r = lambda xs: [round(float(x) + a.offset, 3) for x in xs]
    out = {"tempo": round(float(np.atleast_1d(tempo)[0]), 2), "beats": r(beats), "downbeats": r(down),
           "onsets": r(onsets), "accents": r(accents)}
    path = os.path.splitext(a.audio)[0] + ".beats.json"
    with open(path, "w") as f:
        json.dump(out, f, indent=1)
    print(f"✔ tempo {out['tempo']} BPM · {len(out['beats'])} beat · {len(out['onsets'])} onset -> {path}")


if __name__ == "__main__":
    main()
