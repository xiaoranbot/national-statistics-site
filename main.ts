// Japan by Numbers — the hand-in program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser can
// open at app/index.html (ES-free scripts, one stylesheet, no build step,
// nothing loaded over the network). This program copies app/ and
// screenshots/ into the output directory and writes dossier.json, the
// summary the judge reads, using the vendored make.fun library.
//
// vendor/makefun-frontend.ts is copied from the kit unchanged: the scorer
// requires dossier.json to be byte for byte what its own copy writes.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader's container MAKEFUN_OUTPUT_DIR is unset and /output is used.
// The program never removes the output directory itself: /output is a
// mounted volume there, and deleting it would fail the run. It only
// replaces the app/ and screenshots/ trees inside it.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });

// Clear only the trees this program owns, never the output directory itself.
for (const name of ['app', 'screenshots']) {
  const target = join(out, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots, each at most 256 KiB; app/ at
// most 993 files and directories and 16 MiB; dossier text capped at 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log('hand-in written to ' + out);
for (const name of ['app', 'screenshots', 'dossier.json']) {
  const target = join(out, name);
  if (!existsSync(target)) continue;
  const st = statSync(target);
  if (st.isDirectory()) {
    console.log(`  ${name}/: ${readdirSync(target, { recursive: true }).length} entries`);
  } else {
    console.log(`  ${name}: ${st.size} bytes`);
  }
}
