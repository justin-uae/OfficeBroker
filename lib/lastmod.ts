import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";
import path from "node:path";

// Build-time only (used by app/sitemap.ts). A page's lastmod is the newest last-change date
// among the source files that produce it — not the build time, which would tell crawlers every
// URL changed on every deploy and teach them to ignore lastmod entirely.
//
// Source of truth is the last git commit touching each file; if git isn't available where
// `next build` runs (e.g. a cPanel copy without .git), it falls back to the file's mtime.

const cache = new Map<string, Date | undefined>();

function fileDate(file: string): Date | undefined {
  if (cache.has(file)) return cache.get(file);
  let date: Date | undefined;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (out) date = new Date(out);
  } catch {
    // git missing or not a repository — fall through to mtime.
  }
  if (!date) {
    try {
      date = statSync(path.join(process.cwd(), file)).mtime;
    } catch {
      date = undefined;
    }
  }
  cache.set(file, date);
  return date;
}

/** Newest change date across the given repo-relative source files, or undefined if none is known. */
export function lastModified(...files: string[]): Date | undefined {
  const dates = files.map(fileDate).filter((d): d is Date => d instanceof Date && !isNaN(d.getTime()));
  if (dates.length === 0) return undefined;
  return new Date(Math.max(...dates.map((d) => d.getTime())));
}
