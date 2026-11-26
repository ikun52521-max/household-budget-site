// Hearth & Ledger — the entry program (Node 22, standard library only).
//
// The site itself lives in app/ as plain static files: index.html, one
// stylesheet, and small ES modules for the data, the charts and the views.
// It opens in a browser with no build step and no network request, on a
// desktop and on a phone. This program hands the site in: it copies app/
// and screenshots/ beside this file into the output directory and writes
// dossier.json there, the summary the judge reads, using the vendored
// make.fun library. vendor/makefun-frontend.ts is the kit's copy, unchanged:
// the scorer rebuilds the dossier with its own copy and compares the two
// byte for byte, so this program must not edit the library or the caps.
//
// Safety rule for the grader: the output directory is a mount point there,
// so this program never removes it. It only clears the children it owns
// (app, screenshots, dossier.json) and recreates them.
//
// Run it outside the grader with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice and the two out/ trees are byte for byte identical.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The caps the gate applies: the dossier text is capped at 160 KiB, at most
// four screenshots of at most 256 KiB each, app/ at most 993 entries and
// 16 MiB. They match the scorer's reference, so a dossier built here is
// the dossier the gate expects.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// Children of the output directory this program owns and may replace.
const OWNED_CHILDREN = ['app', 'screenshots', 'dossier.json'];

function clearOwnedChildren(outDir: string): void {
  for (const child of OWNED_CHILDREN) {
    const path = join(outDir, child);
    if (existsSync(path)) {
      rmSync(path, { recursive: true, force: true });
    }
  }
}

function checkScreenshots(entryDir: string): void {
  const shotsDir = join(entryDir, 'screenshots');
  if (!existsSync(shotsDir)) {
    throw new Error('screenshots/ is missing: the entry needs 3 or 4 screenshots of the site');
  }
  const shots = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`screenshots/ holds ${shots.length} images, expected 3 or 4`);
  }
  for (const name of shots) {
    const bytes = statSync(join(shotsDir, name)).size;
    if (bytes > DOSSIER_CAPS.screenshots.max_bytes) {
      throw new Error(`screenshots/${name} is ${bytes} bytes, over the 256 KiB cap`);
    }
  }
}

function handIn(entryDir: string, outDir: string): void {
  checkScreenshots(entryDir);
  mkdirSync(outDir, { recursive: true });
  clearOwnedChildren(outDir);
  cpSync(join(entryDir, 'app'), join(outDir, 'app'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(join(entryDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  const dossier = buildDossier(outDir, DOSSIER_CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
handIn(entryDir, outDir);
console.log(`Hearth & Ledger handed in: app/ and screenshots/ copied to ${outDir}, dossier.json written.`);
