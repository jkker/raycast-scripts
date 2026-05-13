# @raycast.schemaVersion 1
# @raycast.title Front Matter/YAML ↔ JSON
# @raycast.mode compact
# @raycast.packageName Text Processing
# @raycast.icon 🔄
# @raycast.description Convert Markdown front matter or YAML to JSON, and JSON back to YAML/front matter
# @raycast.argument1 { "type": "dropdown", "placeholder": "Convert to", "data": [{ "title": "JSON", "value": "json" }, { "title": "YAML", "value": "yaml" }, { "title": "Markdown Front Matter", "value": "frontmatter" }] }
# @raycast.author auto

$ErrorActionPreference = 'Stop'

$command = Get-Command vp -ErrorAction SilentlyContinue
$vp = if ($command) { $command.Source } else { Join-Path $HOME '.vite-plus/bin/vp.exe' }

if (-not (Test-Path -LiteralPath $vp)) {
  Write-Output 'vp not found. Add Vite+ to PATH or install it at ~/.vite-plus/bin/vp.exe.'
  exit 1
}

& $vp node "$PSScriptRoot/convert-frontmatter-yaml-json.ts" @args
exit $LASTEXITCODE
