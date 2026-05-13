# @raycast.schemaVersion 1
# @raycast.title JSON/YAML Array ↔ Markdown Bullets
# @raycast.mode compact
# @raycast.packageName Text Processing
# @raycast.icon 🔄
# @raycast.description Bidirectional conversion between JSON arrays, YAML, and markdown bullet lists
# @raycast.argument1 { "type": "dropdown", "placeholder": "Convert to", "data": [{ "title": "Markdown Bullets", "value": "markdown" }, { "title": "JSON Array", "value": "json" }, { "title": "YAML Array", "value": "yaml" }] }
# @raycast.author auto

$ErrorActionPreference = 'Stop'

$command = Get-Command vp -ErrorAction SilentlyContinue
$vp = if ($command) { $command.Source } else { Join-Path $HOME '.vite-plus/bin/vp.exe' }

if (-not (Test-Path -LiteralPath $vp)) {
  Write-Output 'vp not found. Add Vite+ to PATH or install it at ~/.vite-plus/bin/vp.exe.'
  exit 1
}

& $vp node "$PSScriptRoot/convert-json-yaml-markdown.ts" @args
exit $LASTEXITCODE
