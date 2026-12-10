<p align="center">
  <img src="public/icon.svg" alt="StudyOS" width="96" height="96" />
</p>

<h1 align="center">StudyOS</h1>

<p align="center">
  A local-first personal study operating system.<br />
  Plan realistically, study actively, and keep your learning on your device.
</p>

<p align="center">
  <a href="https://github.com/markbakos/studyos/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/markbakos/studyos/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/markbakos/studyos/releases"><img alt="Release" src="https://img.shields.io/github/v/release/markbakos/studyos" /></a>
  <a href="https://markbakos.github.io/studyos/"><img alt="Live app" src="https://img.shields.io/badge/app-live-5268d9" /></a>
</p>

<p align="center">
  <a href="https://markbakos.github.io/studyos/"><strong>Open StudyOS →</strong></a>
</p>

---

## What it does

StudyOS answers the questions a student asks every day: _What should I study today? What is coming up? Where am I weak? Am I on track?_

| Area                        | Highlights                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Today**                   | Next exam countdown, readiness signals, ordered study tasks, reviews due, and a one-click study session.                                    |
| **Subjects & topics**       | Hierarchical topics with prerequisites, exams with topic coverage, assignments with subtasks, notes, materials.                             |
| **Calendar & availability** | Weekly study windows, one-off exceptions and daily caps, events, and week/month/term projections.                                           |
| **Deterministic planner**   | Tested, explainable scheduling from deadlines, workload, difficulty, mastery, and availability. Missed work is redistributed without guilt. |
| **Flashcards**              | FSRS spaced repetition, multiple card types, filtering, and single, selected, or bulk delete.                                               |
| **Practice**                | Question practice with mastery tracking that feeds the planner.                                                                             |
| **Progress**                | Mastery and readiness with the reasons behind each signal. It never predicts a grade.                                                       |
| **Create with AI**          | Builds a prompt for any external model and imports the JSON it returns. StudyOS never calls a model provider.                               |
| **Backup & restore**        | Versioned, checksummed full backups with safe, explicit restore.                                                                            |

## Principles

- **Local first.** Everything lives in your browser's IndexedDB. No account, no backend, works offline as an installable PWA.
- **AI optional.** The app is complete without it. AI only helps author portable Study Packs.
- **Deterministic planning.** Algorithms, not language models, decide your day.
- **Data safety before convenience.** Imports are transactional and validated, restores are explicit, and stored data only ever migrates forward.

## Study Packs

A Study Pack is a portable, versioned JSON file of subjects, topics, notes, flashcards, and practice questions. Generate one with any AI assistant using the prompt built by **Create** in the app, then paste or select the result. StudyOS previews the content, blocks duplicates unless you ask for a copy, and if the pack is invalid it lists every problem with a **Copy fix request** button to send back to the assistant.

Validate a pack from the command line:

```bash
npm run validate:pack -- path/to/file.study.json
```

See [`study-generator/`](study-generator/README.md) for the schema and generation guidance, and [`context/STUDY_PACK.md`](context/STUDY_PACK.md) for the format contract.

## Tech stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS 4 · Dexie (IndexedDB) · Zod + Ajv · ts-fsrs · react-router (hash routing) · vite-plugin-pwa · Oxlint · Prettier.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

| Script                  | Purpose                                                          |
| ----------------------- | ---------------------------------------------------------------- |
| `npm run dev`           | Start the Vite dev server.                                       |
| `npm run check`         | Everything CI runs: format check, lint, tests, build.            |
| `npm test`              | Run domain and planner tests (Node test runner, fake-indexeddb). |
| `npm run lint`          | Oxlint.                                                          |
| `npm run format`        | Format the repository with Prettier.                             |
| `npm run build`         | Type-check and produce the production bundle.                    |
| `npm run preview`       | Serve the production build locally.                              |
| `npm run schemas`       | Regenerate the Study Pack and backup JSON Schemas.               |
| `npm run validate:pack` | Validate a Study Pack file.                                      |

## Project structure

```text
src/
├── app/          application shell
├── components/   shared UI building blocks
├── db/           Dexie database, versioned schema, backup schema
├── engine/       pure logic: planner, FSRS learning, mastery and readiness, integrity checks
├── features/     academic, planning, learning, generation, portability, search, settings
├── hooks/        shared hooks
└── types/        Zod schemas and inferred model types
tests/            domain and planner tests
context/          product, architecture, data model, and decision records
study-generator/  Study Pack schema and generation prompts
```

Product and engineering documentation lives in [`context/`](context/README.md). Start with the [product contract](context/PRODUCT.md), the [architecture](context/ARCHITECTURE.md), and the [data model](context/DATA_MODEL.md).

## Data safety

Real user data lives in each person's browser, so changes must be forward-compatible. Never remove or rename stored fields or tables without a Dexie `version(n+1)` upgrade that preserves existing records, and only ever relax validation limits, not tighten them, unless a migration repairs existing rows. Backups from earlier versions must keep restoring.

## Delivery

- **CI** ([`ci.yml`](.github/workflows/ci.yml)) runs on every pull request and push to `main`: format check, lint, tests, a check that generated schemas are current, and a production build.
- **Deploy** ([`deploy-pages.yml`](.github/workflows/deploy-pages.yml)) tests, builds, and publishes `main` to GitHub Pages.
- **Releases** are tagged `vX.Y.Z` with notes in the [changelog](CHANGELOG.md).
- Dependabot proposes weekly dependency and Actions updates.

## Contributing

Work happens on branches and lands on `main` through pull requests, since merging to `main` deploys. See [CONTRIBUTING.md](CONTRIBUTING.md).
