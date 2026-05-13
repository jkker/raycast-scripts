# Repository Instructions

This repo is a Windows-focused Raycast Script Commands folder built with Vite+.

## Skills

Use these local skills before editing:

- `.agents/skills/typescript/SKILL.md` for TypeScript, Vite+, `vp`, tests, and package/tooling conventions.
- `.agents/skills/raycast-script-commands/SKILL.md` for Raycast metadata, output modes, arguments, Windows runtime behavior, and script-command ergonomics.

Do not duplicate those guides here. This file should stay small and repo-specific.

## Project Rules

- Make Raycast-facing commands `.ps1` wrappers that call TypeScript implementations with `vp node`.
- Keep TypeScript files in `src/` as implementation modules; do not rely on Windows honoring `.ts` shebangs.
- Prefer cross-platform Node packages such as `clipboardy` and `zx`.
- Avoid macOS-only commands and APIs including `pbpaste`, `pbcopy`, `open`, `osascript`, AppleScript, Finder, Homebrew paths, and absolute Unix user paths.
- Keep Raycast metadata at the top of every command script and use `packageName` so commands group clearly.
- Use Windows-safe paths in examples and docs; prefer forward slashes when writing paths meant for copy/paste.
- Keep command output short unless the command uses `fullOutput`.

## Vite+

- Run `vp install` after pulling remote changes or when dependencies change.
- Run `vp check` and `vp test` before handing off changes.
- Check `vite.config.ts` tasks and `package.json` scripts; run project scripts through `vp run <script>`.
- Use `vp help` and `vp <command> --help` when command behavior is unclear.
