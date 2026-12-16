# Agents working in this repository

This repo is a **boilerplate** for the next **Vora family library SDK** (AuthVora / PayVora / Filevora style). It is not a product app. There is no hosted control plane.

When you copy this skeleton into a real library, follow [docs/NEW_SDK_CHECKLIST.md](docs/NEW_SDK_CHECKLIST.md).

## Commands

From the repository root, with pnpm and Node `>=22.13`:

```bash
pnpm install
pnpm run ci
pnpm run verify
```

| Script | Purpose |
|--------|---------|
| `pnpm run ci` | Typecheck, ESLint, branding check, `manifest:check`. **No tests.** Husky pre-commit runs this. |
| `pnpm run verify` | `ci` + package tests + `test:release` + `recipes`. Run before opening a PR. |
| `pnpm test` | Package tests under `packages/sdk/test/`. |
| `pnpm run recipes` | Stub today; replace with real host scenarios. |
| `pnpm release` / `pnpm release:dry` | Maintainer publish flow (see [docs/releasing.md](docs/releasing.md)). |

GitHub Actions: **`.github/workflows/ci.yml`** runs `pnpm run ci` on push/PR to `main` or `master`. **`.github/workflows/monthly.yml`** runs `pnpm run verify` on a schedule.

## Layout

- `packages/sdk` — the publishable package placeholder (`vora-sdk`). Rename when you start a real SDK.
- `docs/agents/capabilities.json` — agent-facing manifest; must match `packages/sdk/capabilities.json` (`pnpm manifest:check`).
- `scripts/release-lib.ts` — `VERSION_FILES`, `NPM_PACKAGE_NAME`, and tarball rules; update when renaming.
- `scripts/check-branding.js` — fails if the wrong product name appears in tracked files.

## Git and collaboration

- Direct pushes to `main` or `master` are for the repository owner only. Other contributors use pull requests.
- On GitHub, protect the default branch: require a PR before merge and restrict who can push (owner only).

## Safety

- Never log secrets. Do not commit `.env.release.local`.
- Run `pnpm release` / `pnpm release:dry` only when the user explicitly asks for a release.