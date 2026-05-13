# @raycast.schemaVersion 1
# @raycast.title HTML → Markdown with Defuddle
# @raycast.mode compact
# @raycast.packageName Text Processing
# @raycast.icon 📝
# @raycast.description Extract readable Markdown from HTML in the clipboard
# @raycast.author auto

$ErrorActionPreference = 'Stop'

$command = Get-Command vp -ErrorAction SilentlyContinue
$vp = if ($command) { $command.Source } else { Join-Path $HOME '.vite-plus/bin/vp.exe' }

if (-not (Test-Path -LiteralPath $vp)) {
  Write-Output 'vp not found. Add Vite+ to PATH or install it at ~/.vite-plus/bin/vp.exe.'
  exit 1
}

& $vp node "$PSScriptRoot/defuddle.ts" @args
exit $LASTEXITCODE
