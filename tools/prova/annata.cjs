// Prova automatica di Garonio: gioca da solo un'annata veloce e cerca i problemi.
//
// Uso (dalla cartella del gioco, serve Node con Playwright e Chromium):
//   node tools/prova/annata.cjs [giorni] [file.json]
//   es. node tools/prova/annata.cjs 30 /tmp/prova.json
//
// Ogni giorno: parla col Gigante e con tutti i personaggi, fa la missione (ogni 4 giorni la sbaglia
// apposta, per vedere Mister Mountain), va al bar la sera e poi a dormire. Alla fine entra in tutti gli interni.
// Controlla:
//   - errori del gioco (console, eccezioni, segnalaErrore)
//   - missioni impossibili (piante che non ci sono, annaffiare quando piove)
//   - la stessa missione due giorni di fila (il recupero di una missione fallita non conta)
//   - avvisi ripetuti troppe volte nello stesso giorno
//   - giornate o interni che restano bloccati
// Scrive il resoconto completo nel file .json (dialoghi, avvisi, problemi) e un riassunto a schermo.
// Esce con codice 1 se ha trovato problemi.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const GIORNI = +(process.argv[2] || 28);
const OUT = process.argv[3] || path.join(ROOT, 'tools', 'prova', 'resoconto.json');
const AVVISI_MAX = 3;          // lo stesso avviso più di così in un giorno è un problema
const AVVISI_NORMALI = /^(Stress|Fiducia|Energia|Sonno|XP|Soldi)\s*[+−-]|^[+−-]\s*\d/;  // numeri che cambiano: non contano
const TIPI = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.webmanifest': 'application/json', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml' };
const conTempo = (pr, ms) => Promise.race([pr, new Promise(r => setTimeout(() => r('BLOCCATO'), ms))]);

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 }, serviceWorkers: 'block' });
  // i file del gioco vengono letti dal disco: niente server da avviare
  await ctx.route('http://garonio.test/**', async r => {
    let f = decodeURIComponent(new URL(r.request().url()).pathname); if (f === '/') f = '/index.html';
    const fp = path.join(ROOT, f);
    if (!fp.startsWith(ROOT) || !fs.existsSync(fp)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ status: 200, body: fs.readFileSync(fp), contentType: TIPI[path.extname(fp)] || 'application/octet-stream' });
  });
  await ctx.route(/fonts\.(googleapis|gstatic)/, r => r.fulfill({ status: 200, body: '' }));
  const p = await ctx.newPage();
  const problemi = [];
  const P = (tipo, giorno, testo) => problemi.push({ tipo, giorno, testo });
  p.on('pageerror', e => P('errore', null, e.message));
  p.on('console', m => { if (m.type() === 'error' && !/GL Driver|willReadFrequently/.test(m.text())) P('errore', null, m.text().slice(0, 300)); });

  await p.goto('http://garonio.test/index.html');
  await p.waitForFunction(() => window.garonio && document.getElementById('btn-new'), null, { timeout: 240000 });
  console.log('gioco caricato in', ((Date.now() - t0) / 1000).toFixed(0), 's');
  // i dialoghi si leggono e si chiudono da soli; avvisi ed errori finiscono nel registro
  await p.evaluate(() => {
    const g = window.garonio, ui = g.ui;
    window.__log = []; window.__day = 0;
    const L = (tipo, testo) => window.__log.push({ d: window.__day, h: Math.floor((g.s?.minutes || 0) / 60), tipo, testo });
    window.__L = L;
    ui.dialog = async pages => {
      const q = [...pages]; let chiac = 0;
      while (q.length) {
        const pg = q.shift(); if (!pg) continue;
        L('dialogo', (pg.name ? pg.name + ': ' : '') + pg.text + (pg.choices ? '  [scelte: ' + pg.choices.map(c => c.label).join(' | ') + ']' : ''));
        if (pg.choices) {
          let c = chiac < 2 ? pg.choices.find(c => c.label === 'Chiacchiera') : null;
          if (c) chiac++;
          if (!c) c = pg.choices.find(c => /^Tengo la giornata/.test(c.label));
          if (c?.fn) { try { const more = c.fn(); if (Array.isArray(more)) q.unshift(...more); } catch (e) { L('errore', 'scelta «' + c.label + '»: ' + e.message); } }
        }
      }
      return null;
    };
    const t = ui.toast.bind(ui); ui.toast = (x, k) => { if (k !== 'small') L('avviso', String(x)); return t(x, k); };
    const se = g.segnalaErrore.bind(g); g.segnalaErrore = (chi, e) => { L('errore', chi + ': ' + (e?.stack || e).toString().slice(0, 400)); return se(chi, e); };
  });
  await p.click('#btn-new').catch(() => {});
  await p.waitForFunction(() => window.garonio.s?.mission, null, { timeout: 60000 });
  await p.waitForTimeout(1500);
  await p.evaluate(() => { window.garonio.combat.start = async o => { window.__L('scontro', JSON.stringify(o?.enemies || o)); return 'win'; }; });

  let ieri = null;
  for (let d = 1; d <= GIORNI; d++) {
    const r = await conTempo(p.evaluate(async d => {
      const g = window.garonio, s = g.s, L = window.__L, PNG = (await import('/src/data/png.js')).PNG;
      const wait = ms => new Promise(r => setTimeout(r, ms));
      window.__day = s.day;
      const info = g.stagioni.info(), m0 = s.mission;
      const mattina = { giorno: s.day, meteo: info.meteo, id: m0?.id, recupero: !!m0?.recupero, testo: m0?.text, fattibile: m0 ? g.missioneFattibile(m0.id) : true };
      L('stato', `giorno ${s.day} · ${info.nome} g${info.giorno} · meteo ${info.meteo} · missione «${m0?.text}» · soldi ${Math.floor(s.money)} · fiducia ${info.fiducia}`);
      s.minutes = 9 * 60; await wait(200);
      await g.talkGigante();
      s.minutes = [9, 14, 19][d % 3] * 60;
      for (const id of Object.keys(PNG)) { try { await g.png.parla(id); } catch (e) { L('errore', 'parla ' + id + ': ' + e.message); } }
      for (const pp of g.vita?.paesani || []) { try { await g.imprevisti._attaccaBottone(pp); } catch (e) { L('errore', 'paesano ' + pp.id + ': ' + e.message); } }
      s.minutes = 12 * 60;
      const m = s.mission;
      if (m && d % 4 !== 0) { s.today[m.stat] = (m.base || 0) + m.n; g._checkMission(); await wait(100); }
      else if (m) { s.minutes = m.deadline + 1; g._checkMission(); await wait(1500); }
      await g.talkGigante();
      s.minutes = 20 * 60;
      try { await g._barMenu(true); } catch (e) { L('errore', 'bar: ' + e.message); }
      await wait(300);
      s.minutes = 21 * 60; s.tired = 60;
      await g.sleep(false);
      await wait(800);
      return mattina;
    }, d), 60000);
    if (r === 'BLOCCATO') { P('bloccato', d, 'la giornata non finisce (più di 60 secondi)'); await p.evaluate(() => { window.garonio.locked = false; }); ieri = null; continue; }
    if (!r.fattibile) P('missione impossibile', r.giorno, r.testo);
    if (r.meteo === 'pioggia' && /annaff|irrig/i.test(r.id || '')) P('missione inutile', r.giorno, `«${r.testo}» con la pioggia`);
    if (ieri && r.id === ieri && !r.recupero) P('missione ripetuta', r.giorno, `«${r.testo}» anche ieri`);
    ieri = r.id;
    if (d % 7 === 0) console.log('giorno', d, '· problemi finora:', problemi.length);
  }

  // tutti gli interni, uno per uno, all'ora in cui sono aperti
  const interni = await p.evaluate(() => Object.keys(window.garonio.interni?.defs || {}));
  for (const id of interni) {
    const r = await conTempo(p.evaluate(async id => {
      const g = window.garonio, I = g.interni, o = I.defs[id].orari;
      g.s.minutes = Math.floor(g.s.minutes / 1440) * 1440 + 60 * (o ? Math.min(o[0] + 1.5, o[1] - 0.5) : 12);
      try { await I.entra(id); } catch (e) { return 'errore: ' + e.message; }
      await new Promise(r => setTimeout(r, 600));
      const dentro = !!I.attivo;
      if (I.attivo) await I.esci();
      return dentro ? 'ok' : 'chiuso';
    }, id), 20000);
    if (r === 'BLOCCATO') { P('bloccato', null, `interno «${id}» non risponde`); await p.evaluate(() => { window.garonio.locked = false; }); }
    else if (r.startsWith('errore')) P('errore', null, `interno «${id}»: ${r}`);
  }

  const log = await p.evaluate(() => window.__log);
  for (const e of log) if (e.tipo === 'errore') P('errore', e.d, e.testo);
  const conta = {};
  for (const e of log) if (e.tipo === 'avviso' && !AVVISI_NORMALI.test(e.testo)) { const k = e.d + '|' + e.testo.replace(/[\d.,]+/g, '#'); conta[k] = (conta[k] || 0) + 1; }
  for (const [k, n] of Object.entries(conta)) if (n > AVVISI_MAX) { const [d, t] = k.split('|'); P('avviso ripetuto', +d, `${n} volte: ${t}`); }

  fs.writeFileSync(OUT, JSON.stringify({ giorni: GIORNI, interni: interni.length, problemi, log }, null, 1));
  console.log(`\nFatto in ${((Date.now() - t0) / 1000).toFixed(0)} s: ${GIORNI} giorni, ${interni.length} interni, ${log.length} righe di registro.`);
  if (!problemi.length) console.log('Nessun problema trovato.');
  else {
    console.log(`${problemi.length} problemi:`);
    for (const x of problemi.slice(0, 40)) console.log(`  [${x.tipo}]${x.giorno ? ' giorno ' + x.giorno : ''}: ${x.testo}`);
    if (problemi.length > 40) console.log(`  ... e altri ${problemi.length - 40}, vedi ${OUT}`);
  }
  console.log('Resoconto completo:', OUT);
  await browser.close();
  process.exit(problemi.length ? 1 : 0);
})();
