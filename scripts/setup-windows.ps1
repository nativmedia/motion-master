# setup-windows.ps1 — siapkan PC Windows untuk Motion Master.
#
#   powershell -ExecutionPolicy Bypass -File setup-windows.ps1 -Project "D:\Video\proyek-a"
#   powershell -ExecutionPolicy Bypass -File setup-windows.ps1 -Project "D:\Video\proyek-a" -Full
#
# Wajib : Node.js LTS, FFmpeg, Google Chrome (winget) + playwright-core di folder proyek.
# -Full : + Python 3.12, WhisperX/faster-whisper, librosa, Git (untuk fetch-upstream), Blender, Manim.
param(
  [Parameter(Mandatory = $true)][string]$Project,
  [switch]$Full
)
$ErrorActionPreference = 'Stop'

function Install-Winget($id) {
  $found = winget list --id $id -e 2>$null | Select-String $id
  if ($found) { Write-Host "  sudah ada: $id" -ForegroundColor DarkGray }
  else { Write-Host "  memasang: $id" -ForegroundColor Cyan; winget install --id $id -e --accept-source-agreements --accept-package-agreements }
}

Write-Host "== Wajib ==" -ForegroundColor Yellow
Install-Winget 'OpenJS.NodeJS.LTS'
Install-Winget 'Gyan.FFmpeg'
Install-Winget 'Google.Chrome'

if ($Full) {
  Write-Host "== Opsional (-Full) ==" -ForegroundColor Yellow
  Install-Winget 'Git.Git'
  Install-Winget 'Python.Python.3.12'
  Install-Winget 'BlenderFoundation.Blender'
}

# muat ulang PATH sesi ini agar node/ffmpeg/python yang baru terpasang langsung dikenali
$env:Path = [System.Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path', 'User')

New-Item -ItemType Directory -Force -Path $Project | Out-Null
Push-Location $Project
if (-not (Test-Path 'package.json')) { npm init -y | Out-Null }
npm i playwright-core
if ($Full) {
  python -m pip install --upgrade pip
  python -m pip install librosa soundfile faster-whisper manim
  Write-Host "  WhisperX (butuh GPU NVIDIA + PyTorch CUDA untuk cepat): python -m pip install whisperx" -ForegroundColor DarkGray
}
Pop-Location

Write-Host "`n== Cek ==" -ForegroundColor Yellow
node -v; ffmpeg -hide_banner -version | Select-Object -First 1
Write-Host "Siap. Uji: node <skill>\scripts\render.mjs <skill>\examples\demo-narasi.html --out demo.mp4  (jalankan dari $Project)" -ForegroundColor Green
