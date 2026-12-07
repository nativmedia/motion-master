# fetch-upstream.ps1 — unduh kit LENGKAP repo sumber (kode, aset, runtime) bila sebuah modul membutuhkannya.
# Master skill sudah membawa teks inti (vendor/). Kit penuh ini besar, jadi hanya diambil saat perlu.
#
#   powershell -ExecutionPolicy Bypass -File fetch-upstream.ps1 -Dest "D:\motion-upstream" -Only cinetic,reanimate
#   powershell -ExecutionPolicy Bypass -File fetch-upstream.ps1 -Dest "D:\motion-upstream"          (semua)
param(
  [string]$Dest = "$HOME\motion-upstream",
  [string[]]$Only = @()
)
$repos = [ordered]@{
  'anime'                  = 'https://github.com/juliangarnier/anime'
  'reanimate'              = 'https://github.com/NiazMorshed2007/reanimate'
  'motion-design-skill'    = 'https://github.com/LottieFiles/motion-design-skill'
  'mg-styles-15'           = 'https://github.com/Vincentwei1021/mg-styles-15'
  'huashu-art-motion'      = 'https://github.com/alchaincyf/huashu-art-motion'
  'anidoodle'              = 'https://github.com/alexgreensh/anidoodle'
  'cinetic'                = 'https://github.com/Leonxlnx/cinetic'
  'motionmaxxing'          = 'https://github.com/Tejashmakwana/motionmaxxing'
  'manim'                  = 'https://github.com/ManimCommunity/manim'
  'blender-skills'         = 'https://github.com/EL4CTEO/blender-skills'
  'three.quarks'           = 'https://github.com/Alchemist0823/three.quarks'
  'react-postprocessing'   = 'https://github.com/pmndrs/react-postprocessing'
  'tweakpane'              = 'https://github.com/cocopon/tweakpane'
  'effectcraft'            = 'https://github.com/storytold/effectcraft'
  'librosa'                = 'https://github.com/librosa/librosa'
  'whisperX'               = 'https://github.com/m-bain/whisperX'
  'remotion-skills'        = 'https://github.com/remotion-dev/skills'
}
New-Item -ItemType Directory -Force -Path $Dest | Out-Null
foreach ($name in $repos.Keys) {
  if ($Only.Count -and -not ($Only -contains $name)) { continue }
  $dir = Join-Path $Dest $name
  if (Test-Path $dir) { Write-Host "update  $name"; git -C $dir pull --ff-only }
  else { Write-Host "clone   $name"; git clone --depth 1 $repos[$name] $dir }
}
Write-Host "Selesai -> $Dest   (FFmpeg dipasang lewat winget, bukan di-clone; Openverse = API, tidak perlu diunduh)"
