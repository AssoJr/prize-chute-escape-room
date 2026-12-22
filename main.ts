// PRIZE CHUTE — grader entrypoint.
// `node main.ts` copies game/ and screenshots/ into /output (or
// $MAKEFUN_OUTPUT_DIR) and writes dossier.json via vendor/makefun-game.ts.
// Deterministic: same repository in, same bytes out, every run.
// One room, one frame: you are the last snack in a vending machine.
// 3 locks, 12 coils, 9 items, 3 endings, 2 modes — and coins that are
// both money and counterweight, so every purchase tilts your prison.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const dir of ['game', 'screenshots']) {
  rmSync(join(out, dir), { recursive: true, force: true });
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}

// Fail loudly rather than ship a screenshot the brief would reject:
// 3-4 shots, each <= 262144 bytes (256 KiB, verified locally 22 Dec).
const shots = readdirSync(join(root, 'screenshots'));
if (shots.length < 3 || shots.length > 4)
  throw new Error(`screenshots: expected 3-4, got ${shots.length}`);
for (const f of shots) {
  const size = statSync(join(root, 'screenshots', f)).size;
  if (size > 262144) throw new Error(`screenshot ${f} is ${size} bytes (> 262144)`);
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
for (const dir of ['game', 'screenshots']) {
  const files = readdirSync(join(out, dir));
  const bytes = files.reduce((n, f) => n + statSync(join(out, dir, f)).size, 0);
  console.log(`${dir}/: ${files.length} file(s), ${bytes} bytes`);
}
console.log(`dossier.json written: ${dossier.length} bytes -> ${join(out, 'dossier.json')}`);
console.log('PRIZE CHUTE: the last snack escapes — 3 locks, 12 coils, 3 endings.');
