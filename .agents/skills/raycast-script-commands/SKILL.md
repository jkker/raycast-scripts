---
name: raycast-script-commands
description: Create, edit, and troubleshoot Raycast Script Commands on Windows, especially TypeScript/Node commands run with Vite+ `vp node`. Covers metadata, arguments, output modes, clipboard handling, dependencies, and Windows-safe portability.
---

# Raycast Script Commands on Windows

Use this skill when creating, editing, or reviewing Raycast Script Commands in this repo.

Official references:

- Raycast Manual: https://manual.raycast.com/script-commands
- Metadata: https://github.com/raycast/script-commands#metadata
- Arguments: https://github.com/raycast/script-commands/blob/master/documentation/ARGUMENTS.md
- Output modes: https://github.com/raycast/script-commands/blob/master/documentation/OUTPUTMODES.md

## Repo Defaults

- This is a Windows Raycast script folder.
- Prefer PowerShell Raycast command wrappers that execute TypeScript implementations through Vite+: `vp node path/to/script.ts`.
- Use `vp node`, `vp check`, and `vp test`; do not call `node`, `npx`, `pnpm`, `tsc`, `vitest`, or Vite directly unless investigating a tool problem.
- Prefer cross-platform packages such as `clipboardy`, `zx`, `open`, `fs-extra`, and standard Node APIs.
- Do not use macOS-only commands or APIs such as `pbpaste`, `pbcopy`, `open`, `osascript`, AppleScript, Finder, or Homebrew paths.
- Avoid platform-native APIs unless the command is intentionally Windows-only and the script says so clearly.

## Raycast Metadata

Raycast reads metadata comments at the top of each script. Use `//` for TypeScript/JavaScript and `#` for PowerShell/Python/shell.

Recommended Windows layout:

```text
src/
  command-name.ps1  # Raycast metadata and wrapper
  command-name.ts   # TypeScript implementation
```

Required metadata goes in the Raycast-facing `.ps1` wrapper:

```powershell
# @raycast.schemaVersion 1
# @raycast.title Command Name
# @raycast.mode compact
# @raycast.packageName Text Processing

$command = Get-Command vp -ErrorAction SilentlyContinue
$vp = if ($command) { $command.Source } else { Join-Path $HOME '.vite-plus/bin/vp.exe' }
& $vp node "$PSScriptRoot/command-name.ts" @args
exit $LASTEXITCODE
```

Optional metadata:

```powershell
# @raycast.icon 🔧
# @raycast.description Short user-facing summary
# @raycast.author auto
```

Metadata rules:

- `schemaVersion` is currently `1`.
- `title` is the root-search display name.
- `mode` is one of `silent`, `compact`, `fullOutput`, or `inline`.
- `packageName` is optional to Raycast, but use it in this repo so commands group cleanly.
- `icon` can be an emoji, a relative or absolute file path, or an `https` URL. Use small PNG/JPEG image icons when using files.
- `currentDirectoryPath` changes the working directory; omit it unless the script truly depends on a specific folder.
- `needsConfirmation true` is required for destructive or irreversible actions.
- `refreshTime` is required for `inline` commands. Minimum interval is `10s`.

## Output Modes

- `silent`: Raycast closes; the last stdout line may appear as a HUD toast. Use for quick actions.
- `compact`: the last stdout line appears in a toast. Use for short async work.
- `fullOutput`: stdout appears in a separate view. Use for reports, logs, and multi-line output.
- `inline`: the first stdout line appears in the command item and refreshes by `refreshTime`. Use for dashboard-style commands.

Error handling:

- Exit `0` for success and non-zero for failure.
- In `compact` and `inline`, Raycast uses the last output line as the error message when the script fails.
- Print concise, user-facing messages; do not dump stack traces unless `fullOutput` is intended for debugging.

## Arguments

Raycast supports up to three arguments:

```ts
// @raycast.argument1 { "type": "text", "placeholder": "Query", "percentEncoded": true }
// @raycast.argument2 { "type": "password", "placeholder": "Token", "optional": true }
// @raycast.argument3 { "type": "dropdown", "placeholder": "Mode", "data": [{ "title": "Fast", "value": "fast" }, { "title": "Safe", "value": "safe" }] }
```

Rules:

- Supported types are `text`, `password`, and `dropdown`.
- Arguments are required unless `"optional": true` is set.
- Use `percentEncoded` only when the argument is inserted directly into a URL.
- In Node/TypeScript, read arguments from `process.argv.slice(2)`.

## Windows Runtime Notes

- Raycast for Windows runs scripts with interpreters available on `PATH`.
- Do not rely on Windows honoring a shebang in `.ts` files. Use `.ps1` Raycast wrappers that call `vp node` explicitly.
- In wrappers, try `Get-Command vp` first and fall back to `$HOME/.vite-plus/bin/vp.exe` so the command does not depend on whether Raycast loads the user's PowerShell profile.
- If `.ps1` scripts fail on a machine, check `Get-ExecutionPolicy`; `RemoteSigned` is the usual personal-machine setting.
- Prefer forward slashes in documented paths because they paste cleanly across shells.

## Clipboard Pattern

Use `clipboardy`; do not shell out to `pbpaste`, `pbcopy`, `clip.exe`, or PowerShell clipboard cmdlets unless there is a strong reason.

```ts
import clipboard from 'clipboardy'

const input = (await clipboard.read()).trim()
if (!input) {
  console.log('No text in clipboard')
  process.exit(1)
}

await clipboard.write('new text')
console.log('Copied to clipboard')
```

## Dependency Pattern

- Prefer direct package imports over shelling out.
- Use `zx` for shell-heavy workflows and import from `zx`, not `zx/globals`.
- If a command depends on an external binary, check it at runtime and print the install hint.
- Keep dependencies in `package.json`; install through `vp add` or `vp install`.

## Review Checklist

- Metadata is complete and valid for Raycast.
- The command runs through `vp node` or a Windows-safe wrapper.
- No macOS-only commands or absolute user paths remain.
- Clipboard, file paths, process execution, and browser launching are cross-platform.
- Output mode matches the amount of output.
- Failures print one useful final line and exit non-zero.
- `vp check` and relevant tests pass.
