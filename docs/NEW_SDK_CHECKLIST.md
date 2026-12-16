# New Vora library SDK checklist

Copy this repo (or use it as a GitHub template), then rename and extend.

## 1. Identity

- [ ] Choose npm package name (e.g. `myvora`).
- [ ] Rename `packages/sdk` if you want a different folder name (update all paths below).
- [ ] Update `packages/sdk/package.json` (`name`, `description`, `repository`, `exports`, `files`, `bin` if needed).
- [ ] Rename `vora-sdk.integration.json` → `<name>.integration.json` at repo root and under `packages/sdk/`.
- [ ] Update `scripts/release-lib.ts`: `NPM_PACKAGE_NAME`, `INTEGRATION_BASENAME`, `SDK_DIR`, `VERSION_FILES`, `REQUIRED_PACK_FILES`, `rewriteVersionFile` cases.

## 2. Manifest

- [ ] Edit `docs/agents/capabilities.json` and keep `packages/sdk/capabilities.json` identical (`pnpm manifest:check`).
- [ ] Add `docs/agents/host-integration.md`, `llms.txt`, and other agent pages as the SDK grows.

## 3. Tooling (already wired — verify after renames)

- [ ] `pnpm run ci` — static gate, no tests.
- [ ] `pnpm run verify` — add heavier tests; optional `test:docker` if you need compose (see Filevora).
- [ ] `.husky/pre-commit` → `pnpm run ci`.
- [ ] `.github/workflows/ci.yml` → `pnpm run ci` on `main` / PR.
- [ ] `.github/workflows/monthly.yml` → `pnpm run verify` (add Redis/services when tests need them).

## 4. Code

- [ ] Replace `packages/sdk/src/index.ts` with real exports.
- [ ] Add `packages/sdk/test/*.test.ts`.
- [ ] Replace `scripts/recipes.mjs` with real recipes.

## 5. GitHub

- [ ] Branch protection on `main`: PR required; only owner can push directly.
- [ ] Optionally add Dependabot and `dependabot-auto-merge` (see PayVora).