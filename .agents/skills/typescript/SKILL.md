---
name: typescript
description: >-
  TypeScript and JavaScript execution standards for Vite+ projects. Use when
  writing or reviewing TS/TSX/JS/JSX, configuring Vite+ `vp`, designing strict
  public APIs, adding tests with TDD, writing TSDoc, or creating zx-based Node
  scripts. Triggers: TypeScript, JavaScript, Vite+, vp, TSDoc, browser tests,
  zx, strict typing.
---

# TypeScript

## Non-Negotiable

- Be extremely concise. Brevity > grammar.
- Before action: relevant skill -> Context7 / `find-docs` -> CLI `--help` -> repo docs -> code.
- Verify after changes. Prefer real behavior via `playwright-cli`, browser tests, `vp test`, and `vp run ready` when practical.
- If the task has `plan.md`, execute it in order and update it as working memory. If the work is multi-step and no plan exists, create one.
- Keep code, tests, and docs in sync.

## Standards

### Imports

- Use Node subpath imports from `package.json#imports` only.
- Prefer `#/components/ui/button`, `#/lib/utils`, `#/...`.
- Do not add `tsconfig` `paths` or Vite `resolve.alias`.

### TypeScript

- Strict mode. Zero `any`, `as unknown as`, `@ts-ignore`.
- Inference > explicit types > assertions.
- Redesign types before asserting.
- Public APIs should infer cleanly with strong autocomplete and no normal-use manual annotations.
- Internal code can be more explicit when it improves readability.
- Use utility types, discriminated unions, declaration merging, module augmentation, `satisfies`, and `as const` for DX.

### Testing

- Use the `tdd` skill for new features and bug fixes.
- Test behavior top-down. E2E / integration > mocked unit tests.
- Mock as little as possible.
- Never write trivial tests for coverage.
- For UI changes, prefer `playwright-cli` or Vitest browser coverage when available.

### TSDoc

- Self-documenting code first.
- Add TSDoc for public APIs, complex logic, and non-obvious decisions.
- Explain why and how, not what.
- Prefer `@remarks`, `@example`, `@see`.
- Do not restate types.

## Tools

- This stack uses Vite+ through `vp`.
- Check command surfaces first: `vp help`, `vp <command> --help`.
- `vp lint`, `vp dev`, `vp build`, `vp test`, etc. run the built-in Vite+ tools.
- Use `vp run <script>` for `package.json` scripts or Vite Task entries.
- Do not install `vitest`, `oxlint`, `oxfmt`, or `tsdown` directly.
- Import config and test APIs from `vite-plus`, never `vite` or `vitest`.
- Use `vpx`, not `npx` or `pnpx`.
- Use `vp i` for installs.
- Use `vp check` for formatting, linting, and type-checking. Never run `tsc` directly.
- If the repo defines a `ready` task, use `vp run ready` for broad verification.

## Workflow

1. Plan
   - Clarify intent.
   - Load relevant skills.
   - Resolve external docs with `find-docs` / Context7.
   - Read repo docs and local code.
   - Create or update `plan.md`.
2. Implement
   - Make the smallest coherent change.
   - Run `vp check --fix`.
   - Fix issues.
3. Review
   - Re-read changed paths.
   - Run targeted tests, then broader verification.
4. Ship
   - If committing, use atomic conventional commits.

## Scripting

- Use `zx` for shell-heavy scripts.
- Always import from `zx`. Do not use `zx/globals`.
- Prefer `.ts` scripts executed with plain `node`; modern LTS Node strips types.
- Use `zx` helpers directly for processes and `fs-extra` access.

```ts
import { $, fs } from 'zx'

const pkg = await fs.readJson('./package.json')
await $`vp check`
console.log(pkg.name)
```

- `$` escapes interpolated values automatically.
- Use arrays or template interpolation instead of manual shell quoting.
- Commands throw on non-zero exit; catch expected failures and inspect `exitCode`, `stdout`, and `stderr`.
- Prefer `fs` from `zx` before ad-hoc shell file manipulation.
- If runtime behavior is unclear, check `node --help` and run a minimal script.
