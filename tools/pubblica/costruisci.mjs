// Costruisce il sito pubblicato di GT Tractor in _site/ (lo usa .github/workflows/pubblica.yml a ogni merge,
// e app-android/prepara.sh per l'APK). I sorgenti nel repository non cambiano: si lavora come sempre su src/ e
// sui PNG, e questo script prepara la versione leggera per i telefoni.
//
//   1. un solo file di codice minificato (gioco.<impronta>.js) al posto dei ~140 moduli di src/ + three.js
//   2. gli atlanti degli sprite in WebP (circa 5 volte più leggeri, differenza a occhio nulla, trasparenza identica)
//   3. un service worker con l'elenco di tutti i file e una versione: il telefono parte dalle copie salvate e
//      riscarica solo quando esce una versione nuova (vedi tools/pubblica/sw.js)
//
// Uso:  cd tools/pubblica && npm ci && node costruisci.mjs [--senza-sw]
//       (--senza-sw per l'APK, dove il service worker non serve)
import { build } from 'esbuild';
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const QUI = path.dirname(fileURLToPath(import.meta.url));
const RADICE = path.resolve(QUI, '../..');
const FINALE = path.join(RADICE, '_site');
const OUT = FINALE + '.nuovo';   // si costruisce a parte e si scambia alla fine: mai un sito a metà
const SENZA_SW = process.argv.includes('--senza-sw');

// atlanti da convertire: nome -> opzioni WebP. Il kit ha le lettere delle insegne, ricolorate al volo cercando i
// pixel chiari (src/hd/kit_edifici.js): lì niente compressione con perdita, solo «quasi senza perdita».
const ATLANTI = {
  facciate: {}, fogli: {}, interni: {}, esterni: {}, nemici: {}, extra: {}, personaggi: {},
  kit: { nearLossless: true, quality: 60 },
  pannello1: { nearLossless: true, quality: 60 },   // cornici dell'HUD (src/hd/pannelli.js)
};
const WEBP = { quality: 92, alphaQuality: 100, smartSubsample: true, effort: 6 };

// cosa NON finisce nel sito
const ESCLUSI = new Set(['.git', '.github', 'app-android', 'node_modules', '_site', '_site.nuovo', 'tools/pubblica', 'assets/sprites/originali']);

const impronta = buf => createHash('sha256').update(buf).digest('hex').slice(0, 10);
const kb = n => (n / 1024).toFixed(0) + ' KB';

async function main() {
  const t0 = Date.now();
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  // 0. copia di tutto il sito così com'è (pagine di prova in tools/, documenti, musica...)
  const filter = src => !ESCLUSI.has(path.relative(RADICE, src).split(path.sep).join('/'));
  for (const voce of await readdir(RADICE)) {
    if (ESCLUSI.has(voce)) continue;
    await cp(path.join(RADICE, voce), path.join(OUT, voce), { recursive: true, filter });
  }

  // 1. atlanti in WebP, col nome che porta l'impronta del contenuto (così le copie vecchie non si confondono)
  const sostituzioni = {};   // 'assets/sprites/x.png' -> 'assets/sprites/x.webp?v=...'
  for (const [nome, opz] of Object.entries(ATLANTI)) {
    const png = `assets/sprites/${nome}.png`;
    const sorgente = await readFile(path.join(RADICE, png));
    const webp = await sharp(sorgente).webp({ ...WEBP, ...opz }).toBuffer();
    await writeFile(path.join(OUT, `assets/sprites/${nome}.webp`), webp);
    sostituzioni[png] = `assets/sprites/${nome}.webp?v=${impronta(webp)}`;
    console.log(`  ${png.padEnd(32)} ${kb(sorgente.length).padStart(8)} -> ${kb(webp.length).padStart(7)} WebP`);
  }

  // 2. bundle unico minificato. I fogli di stile caricati dal codice con new URL('./x.css', import.meta.url)
  //    puntano al loro file in src/ (che resta nel sito), con l'impronta.
  const impronteCss = {};
  const plugin = {
    name: 'garonio',
    setup(b) {
      b.onResolve({ filter: /^three$/ }, () => ({ path: path.join(RADICE, 'lib/three.module.min.js') }));
      b.onLoad({ filter: /[\\/]src[\\/].*\.js$/ }, async args => {
        let codice = await readFile(args.path, 'utf8');
        codice = codice.replace(/new URL\((['"])\.\/([^'"]+\.css)\1,\s*import\.meta\.url\)/g, (_, __, file) => {
          const rel = path.relative(RADICE, path.join(path.dirname(args.path), file)).split(path.sep).join('/');
          return `new URL(${JSON.stringify(`./${rel}?v=${impronteCss[rel] ||= '__CSS__' + rel}`)}, document.baseURI)`;
        });
        for (const [da, a] of Object.entries(sostituzioni)) codice = codice.split(`'${da}'`).join(`'${a}'`).split(`"${da}"`).join(`"${a}"`);
        return { contents: codice, loader: 'js' };
      });
    },
  };
  const res = await build({
    entryPoints: [path.join(RADICE, 'src/main.js')],
    bundle: true, minify: true, format: 'esm', target: ['safari15', 'chrome100', 'firefox100'],
    write: false, legalComments: 'none', plugins: [plugin], logLevel: 'warning',
  });
  let codice = res.outputFiles[0].text;
  for (const rel of Object.keys(impronteCss)) {
    const h = impronta(await readFile(path.join(RADICE, rel)));
    impronteCss[rel] = h;
    codice = codice.split('__CSS__' + rel).join(h);
  }
  for (const da of Object.keys(sostituzioni)) if (codice.includes(da)) throw new Error(`nel bundle è rimasto ${da}`);
  const nomeBundle = `gioco.${impronta(codice)}.js`;
  await writeFile(path.join(OUT, nomeBundle), codice);
  console.log(`  bundle ${nomeBundle} ${kb(codice.length)}`);

  // 3. pagina: niente importmap, il bundle al posto di src/main.js, foglio di stile con l'impronta
  let html = await readFile(path.join(RADICE, 'index.html'), 'utf8');
  const cssPrincipale = `style.css?v=${impronta(await readFile(path.join(RADICE, 'style.css')))}`;
  const prima = html;
  html = html.replace(/\s*<script type="importmap">[\s\S]*?<\/script>/, '')
    .replace(/<script type="module" src="src\/main\.js"><\/script>/, `<script type="module" src="${nomeBundle}"></script>`)
    .replace(/href="style\.css"/, `href="${cssPrincipale}"`);
  if (html === prima || !html.includes(nomeBundle) || html.includes('src/main.js')) throw new Error('index.html: non trovo lo script o l\'importmap da sostituire');
  await writeFile(path.join(OUT, 'index.html'), html);

  // 4. service worker con l'elenco dei file e la versione
  if (SENZA_SW) await rm(path.join(OUT, 'sw.js'), { force: true });
  else {
    // [url, impronta del contenuto]: il service worker riscarica solo i file la cui impronta è cambiata
    const file = [];
    const aggiungi = async u => file.push([u, impronta(await readFile(path.join(OUT, u.split('?')[0])))]);
    for (const u of ['index.html', 'manifest.webmanifest', nomeBundle, cssPrincipale, ...Object.keys(impronteCss).map(r => `${r}?v=${impronteCss[r]}`), ...Object.values(sostituzioni)]) await aggiungi(u);
    // immagini piccole che il gioco o la pagina usano così come sono (ritratti, sfondi, icone)
    for (const dir of ['assets/icone', 'assets/sfondi']) for (const f of await readdir(path.join(OUT, dir))) await aggiungi(`${dir}/${f}`);
    for (const f of ['assets/sprites/garonio.png', 'assets/sprites/garonio_ritratto.png', 'assets/music/playlist.json']) {
      if (await stat(path.join(OUT, f)).catch(() => null)) await aggiungi(f);
    }
    const versione = impronta(JSON.stringify(file));
    const sw = (await readFile(path.join(QUI, 'sw.js'), 'utf8'))
      .replace("'__VERSIONE__'", JSON.stringify(versione))
      .replace('__FILE__', JSON.stringify(file));
    await writeFile(path.join(OUT, 'sw.js'), sw);
    let peso = 0;
    for (const [u] of file) peso += (await stat(path.join(OUT, u.split('?')[0]))).size;
    console.log(`  service worker: versione ${versione}, ${file.length} file da tenere offline (${(peso / 1e6).toFixed(1)} MB)`);
  }
  await rm(FINALE, { recursive: true, force: true });
  await rename(OUT, FINALE);
  console.log(`Sito pronto in _site/ (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
}

main().catch(e => { console.error(e); process.exit(1); });
