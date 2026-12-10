# Contributing

## Workflow

1. Branch from `main` (`feature/…`, `fix/…`, `chore/…`). Never commit directly to `main`: merging to it deploys the live site.
2. Make the smallest complete change. Do not add dependencies, abstractions, or folders until a real feature needs them.
3. Run `npm run check` (format check, lint, tests, build). Fix formatting with `npm run format`.
4. Open a pull request using the template. CI must pass before merging.
5. Tag releases `vX.Y.Z`, bump `package.json`, and add a [changelog](CHANGELOG.md) entry.

## Standards

- Strict TypeScript, semantic HTML, accessible interactions, native browser APIs where possible.
- Organize by feature under `src/features/`; keep pure logic in `src/engine/`.
- Add or update tests for behavior changes. Report what you verified honestly: a passing build is not browser or visual proof.
- Update the relevant [`context/`](context/README.md) document when a product contract, architecture decision, data model, or delivery status changes.

## Data safety

Users already have data in their browsers. Schema changes need a forward Dexie migration with a test using existing-data fixtures; validation may be relaxed but never tightened without repairing stored rows. After editing Zod schemas run `npm run schemas` and commit the regenerated files (CI checks this).
