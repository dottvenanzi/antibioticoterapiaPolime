// Copia nella cartella www/app la versione corrente dell'app (copia offline di riserva).
// La cartella del repository è quella sopra a mobile/.
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "..", "..");
const dest = join(here, "..", "www", "app");
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
const keep = (f) => f === "index.html" || f === "manifest.webmanifest" || /^icon-\d+\.png$/.test(f) || /^alg-.*\.webp$/.test(f) || /^algoritmo-.*\.svg$/.test(f);
let n = 0;
for (const f of readdirSync(repo)) if (keep(f)) { cpSync(join(repo, f), join(dest, f)); n++; }
console.log(`Copia offline aggiornata: ${n} file in www/app`);
