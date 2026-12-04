// Impacchetta la webapp (cartella padre) in www/ per Capacitor.
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const www = join(here, 'www');

const files = ['index.html', 'logo.png', 'apple-touch-icon.png', 'preload_bimestri.json', 'sw.js'];

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of files) {
  cpSync(join(root, f), join(www, f));
  console.log('copiato', f);
}
// data di impacchettamento della webapp, mostrata nella riga "versione" dell'app
const idx = join(www, 'index.html');
writeFileSync(idx, readFileSync(idx, 'utf8').replace("const BUILD_WWW='';", `const BUILD_WWW='${new Date().toISOString()}';`));
console.log('www/ pronta');
