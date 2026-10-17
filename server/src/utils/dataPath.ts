import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

/**
 * Deterministically resolve a data file path relative to the server package root.
 *
 * Anchors path resolution to the location of this module file (import.meta.url),
 * guaranteeing consistent resolution whether running:
 * - In development mode via tsx (from src/)
 * - In production mode via compiled JavaScript (from dist/)
 * - From monorepo root directory (e.g. npm run dev)
 * - From the server/ directory (e.g. cd server && npm run dev)
 * - From any external process working directory
 */
export function resolveDataFilePath(filename: string): string {
  const currentDir = path.dirname(fileURLToPath(import.meta.url));

  // In both src/utils and dist/utils, the server package root is two levels up (../..)
  // Hence the canonical data directory is ../../data
  const canonicalDataDir = path.resolve(currentDir, '../../data');
  const canonicalPath = path.join(canonicalDataDir, filename);

  if (fs.existsSync(canonicalPath)) {
    return canonicalPath;
  }

  // Fallback candidate locations for edge cases (e.g. custom container flattening or alternate layouts)
  const fallbackCandidates = [
    path.resolve(currentDir, '../data', filename),
    path.resolve(process.cwd(), 'server/data', filename),
    path.resolve(process.cwd(), 'data', filename),
  ];

  for (const candidate of fallbackCandidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  // Return canonicalPath as default (even if file does not yet exist on disk, e.g. for write operations)
  return canonicalPath;
}
