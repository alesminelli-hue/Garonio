// =====================================================================
//  FRASI VIVE: come il gioco sceglie una frase da una lista.
//
//  1. Niente ripetizioni («mazzo di carte»): una frase già detta non torna finché non sono
//     uscite tutte le altre valide; poi il mazzo si rimescola (e l'ultima detta non esce subito).
//  2. Frasi con condizioni: in una lista una voce può essere un testo semplice (vale sempre)
//     oppure { t: 'testo', ...condizioni }. Vale solo quando TUTTE le sue condizioni sono vere,
//     e quando vale ha più probabilità di uscire di una frase generica (peso 3, o il suo «peso»).
//
//  Condizioni (src/data/*.js):
//    ore: [6, 11]                 fascia oraria (anche [20, 30] = dalle 20 alle 6 del mattino dopo)
//    stagione: 'inverno' | [...]  primavera, estate, autunno, inverno
//    meteo: 'neve' | [...]        sereno, pioggia, caldo, grandine, nebbia, neve
//    giorno: 'giovedi' | [...]    lunedi ... domenica (senza accenti)
//    evento: 'sagra' | [...]      evento del calendario oggi (sagra, fiera, natale, arrivoMaiali, parto)
//    stress / stanchezza / salute / soldi / fiducia / livello / amicizia / rispetto: '>70', '<10', '>=40'...
//    missione: 'fatta' | 'fallita' | 'inCorso' | 'nessuna' | 'recupero'
//    ricordo: 'mountain' | [...]  è successo negli ultimi «entro» giorni (2 se non c'è): vedi RICORDI sotto
//    non: 'mountain' | [...]      NON è successo negli ultimi «entro» giorni
//    azienda: true | false        Garonio ha la Cascina dei Salici
//    ragazza: true | false        Garonio esce con una ragazza (frequentata o conquistata)
//    volte: 1 | '>1'              quante volte ci hai parlato oggi (1 = la prima)
//    assente: '>=7'               giorni da quando ci hai parlato l'ultima volta (prima di oggi)
//    risposta: 'ride' | [...]     come ha reagito Garonio l'ultima volta (ride, taglia, gentile), negli ultimi «entro» giorni
//    una: true                    esce una volta sola in tutta la partita
//    se: ctx => bool              condizione libera, per i casi speciali
//
//  Segnaposto extra in ogni frase scelta qui: {stagione} {meteo} {giorno} {mucca} {soprannome}.
//  {soldi} no: nelle frasi è sempre la cifra pagata o vinta e la mette fill() (prima qui diventava il totale in tasca).
//
//  Memoria: liste dei personaggi = nel salvataggio (s.frasi), le altre = finché il gioco è aperto.
// =====================================================================

const COND = ['ore', 'stagione', 'meteo', 'giorno', 'evento', 'stress', 'stanchezza', 'salute', 'soldi', 'fiducia',
  'livello', 'amicizia', 'rispetto', 'missione', 'ricordo', 'non', 'azienda', 'ragazza', 'volte', 'assente', 'risposta', 'una', 'se'];

const GIORNI = ['domenica', 'lunedi', 'martedi', 'mercoledi', 'giovedi', 'venerdi', 'sabato'];
const METEO_NOMI = { sereno: 'il sereno', pioggia: 'la pioggia', caldo: 'il caldo', grandine: 'la grandine', nebbia: 'la nebbia', neve: 'la neve' };
const MUCCHE = ['la Carolina', 'la Gertrude', 'la Bianchina', 'la Rosina', 'la Pippi'];
// soprannomi di Garonio (dalle canzoni della radio): {soprannome} ne mette uno a caso
export const SOPRANNOMI = ['Canaglia', 'Pappa Garonio', 'Truciolone', 'Boborriello', 'Pigna', 'Pentola', 'Cravatta', 'Mister Scarogna', 'Dr. Pippetta', 'Conte'];

// cose successe che le frasi possono ricordare: nome del ricordo <- evento del gioco (src/eventi.js)
export const RICORDI = {
  missioneFatta: 'fatta', missioneFallita: 'fallita', multa: 'multa', mezzoRotto: 'mezzoRotto',
  truffaScoperta: 'truffaScoperta', bestiaSconfitta: 'bestia', reBancone: 'reBancone', bandoBar: 'bandoBar',
  paradiso: 'night', beccatoDormire: 'dormito', sconfitta: 'sconfitta', livello: 'livello',
  carroAttrezzi: 'carroAttrezzi', riparato: 'riparato', finale: 'finale', concilio: 'concilio',
  pescato: 'pescato', randagio: 'randagio', briscola: 'briscola',
};

let contesto = () => null;      // la imposta il gioco (impostaGioco)
let stato = () => null;         // il salvataggio, per la memoria
let chi = null;                 // il personaggio che sta parlando (per «amicizia» e «volte»)
const memoria = new WeakMap();  // liste senza chiave: memoria finché il gioco è aperto

export function impostaGioco(g) {
  stato = () => g.s;
  contesto = () => creaContesto(g);
  // i ricordi: ogni evento interessante lascia la data
  for (const [ev, nome] of Object.entries(RICORDI)) g.on(ev, d => {
    ricorda(nome);
  });
}

export function ricorda(nome) {
  const s = stato(); if (!s) return;
  s.flags ??= {};
  (s.flags.ricordi ??= {})[nome] = s.day;
}

// il personaggio che parla adesso (png.js lo imposta durante il dialogo)
export function parla(id) {
  chi = id;
  const s = stato(); if (!s || !id) return;
  s.frasi ??= {};
  const v = (s.frasi.volte ??= {});
  if (v.giorno !== s.day) { s.frasi.volte = { giorno: s.day }; }
  s.frasi.volte[id] = (s.frasi.volte[id] || 0) + 1;
}
export function finito() { chi = null; }

function creaContesto(g) {
  const s = g.s; if (!s) return null;
  const info = g.stagioni?.info?.() || {};
  const m = s.mission;
  const h = s.minutes / 60;
  return {
    s, g, ora: h, oraDelGiorno: h % 24,
    stagione: info.chiave, meteo: info.meteo, evento: info.evento,
    giorno: GIORNI[(s.day - 1 + 1) % 7],   // il giorno 1 è un lunedì (src/mercato.js)
    stress: s.stress, stanchezza: s.tired, salute: s.health, soldi: s.money, fiducia: info.fiducia,
    livello: s.level, rispetto: g.bar?.st?.rispetto ?? g.bar?.rispetto?.() ?? 0,
    missione: !m ? 'nessuna' : m.done ? 'fatta' : m.failed ? 'fallita' : m.recupero ? 'recupero' : 'inCorso',
    azienda: !!g.azienda?.comprata?.(),
    ragazza: !!Object.values(s.flags?.ragazze?.r || {}).some(r => r?.uscite || r?.conquiste),
  };
}

const soglia = (v, regola) => {
  if (v == null) return false;
  if (typeof regola === 'number') return v === regola;
  const m = String(regola).match(/^(>=|<=|>|<|=)?\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return false;
  const n = +m[2];
  switch (m[1]) { case '>': return v > n; case '<': return v < n; case '>=': return v >= n; case '<=': return v <= n; default: return v === n; }
};
const unoDi = (v, regola) => [].concat(regola).includes(v);
const inOre = (h, [a, b]) => (b > 24 ? h >= a || h < b - 24 : h >= a && h < b);
const giorniDa = (c, nome) => { const d = c.s.flags?.ricordi?.[nome]; return d == null ? Infinity : c.s.day - d; };

// la frase vale adesso?
function vale(x, c, chiave) {
  if (!c) return !x.una && !x.se;   // gioco non ancora partito: solo frasi senza condizioni di stato
  if (x.ore && !inOre(c.oraDelGiorno, x.ore)) return false;
  if (x.stagione && !unoDi(c.stagione, x.stagione)) return false;
  if (x.meteo && !unoDi(c.meteo, x.meteo)) return false;
  if (x.giorno && !unoDi(c.giorno, x.giorno)) return false;
  if (x.evento && !unoDi(c.evento, x.evento)) return false;
  for (const k of ['stress', 'stanchezza', 'salute', 'soldi', 'fiducia', 'livello', 'rispetto']) if (x[k] != null && !soglia(c[k], x[k])) return false;
  if (x.amicizia != null && !soglia(chi ? c.g.png?.amicizia(chi) : null, x.amicizia)) return false;
  if (x.missione && !unoDi(c.missione, x.missione)) return false;
  const entro = x.entro ?? 2;
  if (x.ricordo && ![].concat(x.ricordo).some(n => giorniDa(c, n) <= entro)) return false;
  if (x.non && [].concat(x.non).some(n => giorniDa(c, n) <= entro)) return false;
  if (x.azienda != null && c.azienda !== x.azienda) return false;
  if (x.ragazza != null && c.ragazza !== x.ragazza) return false;
  if (x.volte != null && !soglia(chi ? c.s.frasi?.volte?.[chi] || 0 : 0, x.volte)) return false;
  if (x.assente != null) {
    const st = chi ? c.s.png?.[chi] : null;
    if (!st?.visto || !soglia(c.s.day - st.visto, x.assente)) return false;
  }
  if (x.risposta) {
    const r = chi ? c.s.png?.[chi]?.risposta : null;
    if (!r || c.s.day - r.giorno > (x.entro ?? 3) || !unoDi(r.tono, x.risposta)) return false;
  }
  if (x.una && (c.s.frasi?.una || []).includes(firma(x.t))) return false;
  if (x.se) { try { if (!x.se(c)) return false; } catch { return false; } }
  return true;
}

// una voce è una «frase con condizioni» se è un oggetto con il testo in t e almeno una condizione
export const conCondizioni = x => !!x && typeof x === 'object' && typeof x.t === 'string' && COND.some(k => k in x);
const testo = x => (conCondizioni(x) ? x.t : x);

// firma corta di una frase (per la memoria nel salvataggio)
function firma(t) {
  // un oggetto senza condizioni (es. { t, finali } o { piano, fine }) si riconosce dal suo primo testo
  if (t && typeof t === 'object') t = t.t ?? Object.values(t).find(v => typeof v === 'string') ?? JSON.stringify(t);
  let h = 0; const str = String(t);
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

// sceglie una voce dalla lista: niente ripetizioni + condizioni. chiave = memoria nel salvataggio.
export function scegli(lista, chiave) {
  if (!Array.isArray(lista)) return lista;
  if (!lista.length) return undefined;
  const c = lista.some(x => conCondizioni(x)) ? contesto() : null;
  const valide = lista.filter(x => !conCondizioni(x) || vale(x, c, chiave));
  if (!valide.length) return testo(lista.find(x => !conCondizioni(x)) ?? lista[0]);
  if (valide.length === 1) return segna(valide[0], chiave, valide);

  // memoria: firme delle frasi già uscite in questo giro di mazzo
  const s = chiave ? stato() : null;
  let usate;
  if (s) { s.frasi ??= {}; usate = ((s.frasi.mazzi ??= {})[chiave] ??= []); }
  else { usate = memoria.get(lista); if (!usate) memoria.set(lista, usate = []); }
  const f = valide.map(x => firma(testo(x)));
  let libere = valide.filter((x, i) => !usate.includes(f[i]));
  if (!libere.length) {
    // mazzo finito: si rimescola, ma l'ultima detta non esce subito
    const ultima = usate[usate.length - 1];
    usate.length = 0;
    libere = valide.filter((x, i) => f[i] !== ultima);
    if (!libere.length) libere = valide;
  }
  // le frasi giuste per il momento vincono più spesso
  const pesi = libere.map(x => (conCondizioni(x) ? x.peso ?? 3 : 1));
  let r = Math.random() * pesi.reduce((a, b) => a + b, 0);
  let i = 0; while (i < libere.length - 1 && (r -= pesi[i]) >= 0) i++;
  return segna(libere[i], chiave, valide, usate);
}

function segna(x, chiave, valide, usate) {
  const t = testo(x), fx = firma(t);
  if (usate) { usate.push(fx); if (usate.length > 60) usate.splice(0, usate.length - 60); }
  if (conCondizioni(x) && x.una) { const s = stato(); if (s) { s.frasi ??= {}; (s.frasi.una ??= []).push(fx); } }
  return typeof t === 'string' ? riempi(t) : t;
}

// segnaposto extra (gli altri restano a fill() di src/racconto.js)
function riempi(t) {
  if (!t.includes('{')) return t;
  const c = contesto();
  return t.replace(/\{(stagione|meteo|giorno|mucca|soprannome)\}/g, (m, k, pos, tutto) => {
    if (k === 'mucca') {
      const x = MUCCHE[Math.floor(Math.random() * MUCCHE.length)];
      return /(^|[.!?»]\s*)$/.test(tutto.slice(0, pos)) ? x[0].toUpperCase() + x.slice(1) : x;   // a inizio frase: «La Rosina»
    }
    if (k === 'soprannome') return SOPRANNOMI[Math.floor(Math.random() * SOPRANNOMI.length)];
    if (!c) return m;
    if (k === 'meteo') return METEO_NOMI[c.meteo] || 'questo tempo';
    return c[k] ?? m;
  });
}
