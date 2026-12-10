// Single source of truth for size limits. Study Pack validation and stored-record
// validation must share these, or a valid pack could fail after import.
// Only ever raise these: stored data and backups made under lower limits stay valid.
export const LIMITS = {
  /** Free text such as notes, descriptions, explanations (characters). */
  text: 5_000_000,
  /** Card fronts/backs and question prompts (characters). */
  prompt: 100_000,
  /** Serialized pack JSON kept with an imported pack (characters). */
  json: 20_000_000,
  /** Items in an id list. */
  ids: 100_000,
  /** Topics, notes, references in one pack. */
  structure: 50_000,
  /** Flashcards, questions, relationships in one pack. */
  items: 200_000,
  /** Rows per table in a backup or snapshot. */
  rows: 1_000_000,
  /** Study Pack file size (MB); backups are larger because they hold everything. */
  packFileMb: 100,
  backupFileMb: 500,
} as const;
