# Changelog

All notable changes are recorded here. Versions follow [Semantic Versioning](https://semver.org/).

## 1.0.2

### Changed

- Large Study Pack imports: all size limits now live in one place and are much higher (free text up to 5M characters, card text up to 100k, 200k cards and questions per pack, 100 MB pack files, 500 MB backups). Existing data and backups remain valid; no migration is needed.

## 1.0.1

### Fixed

- Saving availability, and any other record, no longer fails with a "string too big, max 100000" error after importing a large Study Pack. Pack metadata and import history limits were raised; no data migration is needed.
- Importing a pack now validates the records it stores, so a bad record cancels the import instead of breaking later saves.
- Validation errors are shown as readable messages instead of raw JSON.

### Changed

- CI on every pull request (format, lint, tests, schema freshness, build); the Pages deploy now runs tests first.
- Dependabot, contribution guide, issue and pull request templates, and a full README.

## 1.0.0

### Added

- Delete flashcards individually, by selection, or in bulk.
- Invalid Study Pack imports list every problem and offer a copyable fix request for the generating assistant.

## Initial release

- Local-first study planner, flashcards with FSRS, practice, progress, backups, Study Packs, and installable PWA on GitHub Pages.
