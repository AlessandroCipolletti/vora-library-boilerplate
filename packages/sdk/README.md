# vora-library-boilerplate

Starter repo for a **Vora family npm SDK** (library), with the same automation the family uses today:

- **Husky** pre-commit → `pnpm run ci` (no tests)
- **`ci`** vs **`verify`** vs **`test`** scripts
- **GitHub Actions** (`ci` on main/PR, `monthly` verify)
- **Release** script (`pnpm release`, version sites, npm pack guard)

There is almost no product code: `packages/sdk` exports `ping()` and `PACKAGE_VERSION` so the toolchain runs end-to-end.

## Quick start

```bash
pnpm install
pnpm run ci
pnpm run verify
```

## Start a real SDK

Read **[docs/NEW_SDK_CHECKLIST.md](docs/NEW_SDK_CHECKLIST.md)** — rename the npm package, `packages/sdk`, integration JSON, `scripts/release-lib.ts` constants, and grow `capabilities.json`, tests, and recipes.

## Scripts

| Command | When |
|---------|------|
| `pnpm run ci` | Every commit (hook) and every push to `main` on GitHub |
| `pnpm run verify` | Before a pull request; monthly on GitHub |
| `pnpm run recipes` | Stub; add runnable scenarios like PayVora/Filevora |
| `pnpm release:dry patch` | Dry-run a release (needs clean git on `main`) |
| `pnpm release patch` | Maintainer publish (needs `NPM_TOKEN`) |

Agent-oriented detail: [AGENTS.md](AGENTS.md).