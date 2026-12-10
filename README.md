# StudyOS

Local-first personal study operating system built with React, TypeScript, Vite, and Tailwind CSS.

The current repository contains the application foundation. The product contract and engineering plan live in [`context/README.md`](context/README.md).

```bash
npm install
npm run dev
```

Run `npm run check` before committing. Use `npm run build` for a production bundle and `npm run preview` to serve it locally.

## Status

StudyOS is a finished, in-use app. Real user data lives in browsers' IndexedDB, so every change must be forward-compatible: never remove or rename stored fields or tables without a Dexie `version(n+1)` upgrade that preserves existing records.

## Workflow

Work on a feature branch; merging to `main` deploys the GitHub Pages site. Run `npm run check` before committing.
