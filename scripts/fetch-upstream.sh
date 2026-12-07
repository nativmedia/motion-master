#!/usr/bin/env bash
# fetch-upstream.sh — versi macOS/Linux dari fetch-upstream.ps1.
#   bash fetch-upstream.sh [tujuan] [nama ...]
set -e
DEST="${1:-$HOME/motion-upstream}"; shift || true
declare -A R=(
  [anime]=juliangarnier/anime [reanimate]=NiazMorshed2007/reanimate [motion-design-skill]=LottieFiles/motion-design-skill
  [mg-styles-15]=Vincentwei1021/mg-styles-15 [huashu-art-motion]=alchaincyf/huashu-art-motion [anidoodle]=alexgreensh/anidoodle
  [cinetic]=Leonxlnx/cinetic [motionmaxxing]=Tejashmakwana/motionmaxxing [manim]=ManimCommunity/manim
  [blender-skills]=EL4CTEO/blender-skills [three.quarks]=Alchemist0823/three.quarks [react-postprocessing]=pmndrs/react-postprocessing
  [tweakpane]=cocopon/tweakpane [effectcraft]=storytold/effectcraft [librosa]=librosa/librosa [whisperX]=m-bain/whisperX
  [remotion-skills]=remotion-dev/skills
)
mkdir -p "$DEST"
NAMES=("$@"); [ ${#NAMES[@]} -eq 0 ] && NAMES=("${!R[@]}")
for n in "${NAMES[@]}"; do
  if [ -d "$DEST/$n" ]; then git -C "$DEST/$n" pull --ff-only; else git clone --depth 1 "https://github.com/${R[$n]}" "$DEST/$n"; fi
done
echo "Selesai -> $DEST"
