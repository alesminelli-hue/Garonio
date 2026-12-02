// Edifici composti col kit di pezzi (assets/sprites/kit.png, ritagliato da tools/kit/taglia_kit.py).
// Ogni edificio ha una «ricetta»: materiale del muro, tegole del tetto e i pezzi da appoggiare sulla facciata
// (finestre, porte, tende, cartelli con la scritta...) in caselle, misurate da sinistra e da terra.
// Le texture sono a 32 px per casella; i blocchi 3D restano quelli di src/map.js (stesse misure, collisioni e porta).
// Se l'atlante non si carica, o l'edificio non ha una ricetta, restano gli edifici disegnati via codice.
import { KIT, KIT_FILE } from '../data/sprite_kit.js';

const KPX = 32;          // pixel per casella delle texture del kit
const S = {};            // nome -> canvas
let pronto = false;

export async function caricaKit() {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = KIT_FILE; });
    for (const [nome, [x, y, w, h]] of Object.entries(KIT)) {
      const c = tela(w, h); c.getContext('2d').drawImage(img, x, y, w, h, 0, 0, w, h);
      S[nome] = c;
    }
    pronto = true;
  } catch { /* senza atlante restano i disegni via codice */ }
}

// un pezzo del kit così com'è (per esempio una porta da mettere sulla parete di un interno), o null
export const pezzoKit = nome => S[nome] || null;

// ---------- Ricette ----------
// Una ricetta dice il muro, il tetto e cosa c'è in facciata. Porta, finestre e cartello si dispongono da soli:
//   porta: [nome, scala]       sulla porta vera dell'edificio (centro + b.porta, come in src/world.js); null = niente porta
//   fin:   [nome, scala, y]    finestre (quante ne dice b.windows, o nFin) distribuite ai lati della porta
//   cart:  { tipo, col, testo } cartello in alto con la scritta (di serie il label di src/map.js)
//   sotto / pezzi: [nome, x, y, scala] pezzi a mano (in caselle da sinistra e da terra), sotto o sopra gli altri
//   lato:  { fin, pluviale }   il fianco; retro: solo il muro
// Senza cartello resta l'insegna che il gioco mette sopra la porta (CASA, CASTELLO...).
const LEGNO = '#fff0d0', SCURO = '#3a2a1a';
const RICETTE = {
  // ----- azienda -----
  casa: {
    muro: 'm:giallo', tetto: 't:coppi', porta: ['p:legno', 1], fin: ['f:gerani', 0.75, 1.0], nFin: 0,
    cart: { tipo: 'c:legno', col: LEGNO, w: 2.6 },
    sotto: [['w:toppaMattoni', 6.1, 1.6, 0.55], ['w:crepa', 0.9, 1.3, 0.6], ['w:edera', 0.35, 0.15, 0.75]],
    pezzi: [['f:gerani', 1.75, 1.0, 0.75], ['f:persiane', 5.25, 1.0, 0.75], ['d:lanterna', 4.35, 1.55, 0.55], ['d:vaso', 2.65, 0, 0.55], ['d:vaso', 6.5, 0, 0.55]],
    lato: { fin: ['f:chiusa', 0.7, 1.0], pluviale: true },
  },
  officina: {
    muro: 'm:lamiera', tetto: 't:lamiera', porta: ['p:saracinesca', 1.25], fin: ['f:legno', 0.6, 1.0],
    cart: { tipo: 'c:blu', col: '#ffffff' }, sotto: [['w:ruggine', 1.0, 0.9, 0.6]], pezzi: [['d:gomme', 6.3, 0, 0.6]],
  },
  maiali: {
    muro: 'm:blocchi', tetto: 't:lamiera', porta: ['p:fienile', 1.0], fin: ['f:striscia', 0.6, 1.3], nFin: 4,
    cart: { tipo: 'c:legno', col: LEGNO }, sotto: [['w:umido', 2.0, 0, 0.6], ['w:umido', 10.4, 0, 0.5]],
  },
  magazzino: {
    muro: 'm:legno', tetto: 't:lamiera', porta: ['p:doppia', 0.85], fin: ['f:legno', 0.6, 0.6],
    cart: { tipo: 'c:verde', col: '#f4e0a0' }, pezzi: [['d:cassette', 1.3, 0, 0.6], ['d:lavagna', 6.6, 0, 0.5]],
  },
  gallinaio: { muro: 'm:legno', tetto: 't:scandole', porta: null, nFin: 0, pezzi: [['f:legno', 1.25, 0.35, 0.4]] },
  tettoia: { muro: 'm:legno', tetto: 't:lamiera', porta: null, nFin: 0, pezzi: [['w:croceTravi', 1.4, 0.4, 0.7], ['w:croceTravi', 3.6, 0.4, 0.7]] },
  // ----- paese -----
  bar: {
    muro: 'm:crema', tetto: 't:coppiVerdi', porta: null, nFin: 0,
    cart: { tipo: 'c:verde', testo: 'BAR SPORT', x: 3.5, w: 4.6, col: '#fff4d8' },
    sotto: [['w:toppaMattoni2', 0.55, 1.45, 0.45]],
    pezzi: [
      ['f:vetrina', 2.3, 0.15, 0.85], ['d:tendaVerde', 2.3, 1.22, 0.62],
      ['p:vetro', 5.2, 0.08, 0.95], ['d:lanterna', 6.0, 1.3, 0.5], ['d:lavagna', 4.1, 0, 0.55], ['d:vaso', 6.5, 0, 0.55],
    ],
    lato: { fin: ['f:legno', 0.8, 1.0], pluviale: true },
  },
  farmacia: {
    muro: 'm:bianco', tetto: 't:coppiVecchi', porta: null, nFin: 0,
    cart: { tipo: 'c:verde', testo: 'FARMACIA', x: 2.7, w: 3.8, col: '#ffffff' },
    sotto: [['w:toppaSassi', 0.6, 1.2, 0.4]],
    pezzi: [['f:vetrina', 2.0, 0.15, 0.9], ['p:vetro', 4.45, 0.08, 0.95], ['d:croce', 5.3, 1.75, 0.55], ['d:vaso', 5.45, 0, 0.5]],
    lato: { fin: ['f:inferriata', 0.8, 1.1], pluviale: true },
  },
  dottore: {
    muro: 'm:azzurro', tetto: 't:coppiVecchi', porta: ['p:legno', 1], fin: ['f:persiane', 0.6, 0.6],
    cart: { tipo: 'c:blu', col: '#ffffff' }, pezzi: [['d:lanterna', 3.75, 1.4, 0.5]], lato: { fin: ['f:chiusa', 0.6, 0.9], pluviale: true },
  },
  pizzeria: {
    muro: 'm:crema', tetto: 't:coppiNuovi', porta: ['p:vetro', 0.95], fin: ['f:vetrina', 0.8, 0.15],
    cart: { tipo: 'c:rosso', col: '#fff4d8' }, pezzi: [['d:tendaRossa', 2.05, 1.25, 0.6], ['d:vaso', 5.5, 0, 0.5]],
    lato: { fin: ['f:luce', 0.6, 0.9], pluviale: true },
  },
  kebab: {
    muro: 'm:arancio', tetto: 't:coppiScuri', porta: ['p:vetro', 0.9], fin: ['f:vetrina', 0.6, 0.3], nFin: 1,
    cart: { tipo: 'c:rosso', col: '#ffd070' }, pezzi: [['d:tendaArancio', 1.05, 1.2, 0.45]],
  },
  meccanico: {
    muro: 'm:lamiera', tetto: 't:lamieraBlu', porta: ['p:saracinesca', 1.35], fin: ['f:legno', 0.6, 0.9],
    cart: { tipo: 'c:rosso', col: '#ffffff' }, sotto: [['w:ruggine', 7.2, 0.8, 0.6]], pezzi: [['d:gomme', 1.2, 0, 0.6], ['w:contatore', 6.4, 1.2, 0.55]],
  },
  palestra: {
    muro: 'm:cemento', tetto: 't:catrame', porta: ['p:vetro', 0.95], fin: ['f:vetrina', 0.8, 0.2],
    cart: { tipo: 'c:verde', col: '#f0c848', testo: "PALESTRA BICIPITE D'ORO" }, pezzi: [['d:lampada', 5.0, 1.75, 0.5]],
  },
  alimentari: {
    muro: 'm:verde', tetto: 't:coppi', porta: ['p:vetro', 0.95], fin: ['f:vetrina', 0.85, 0.15],
    cart: { tipo: 'c:rosso', col: '#fff4d8' }, pezzi: [['d:tendaRossa', 2.1, 1.25, 0.62], ['d:cassette', 5.9, 0, 0.55]],
    lato: { fin: ['f:persiane', 0.6, 1.0], pluviale: true },
  },
  'casa-rosa': {
    muro: 'm:rosa', tetto: 't:coppiVecchi', porta: ['p:legno', 1], fin: ['f:persiane', 0.6, 0.55],
    pezzi: [['f:gerani', 1.4, 1.95, 0.6], ['f:persiane', 4.6, 1.95, 0.6], ['w:balcone', 3.0, 1.75, 0.45], ['d:vaso', 3.9, 0, 0.5]],
    lato: { fin: ['f:chiusa', 0.6, 1.6], pluviale: true },
  },
  'casa-azzurra': {
    muro: 'm:azzurro', tetto: 't:coppiVecchi', porta: ['p:legno', 1], fin: ['f:gerani', 0.65, 0.95],
    sotto: [['w:crepa', 5.4, 1.2, 0.5]], pezzi: [['d:vaso', 2.3, 0, 0.5]], lato: { fin: ['f:chiusa', 0.6, 1.0], pluviale: true },
  },
  tabacchi: {
    muro: 'm:crema', tetto: 't:coppi', porta: ['p:vetro', 0.95], fin: ['f:vetrina', 0.8, 0.15],
    cart: { tipo: 'c:blu', col: '#ffffff' }, pezzi: [['d:tabacchi', 5.4, 1.3, 0.45]],
  },
  municipio: {
    muro: 'm:crema', tetto: 't:coppiVecchi', porta: ['p:doppia', 0.85], fin: ['f:persiane', 0.5, 0.75],
    cart: { tipo: 'c:blu', col: '#ffffff' }, sotto: [['w:cantonale', 0.25, 0.15, 0.7], ['w:cantonale', 4.75, 0.15, 0.7]],
    pezzi: [['d:bandiera', 3.6, 1.6, 0.5]],
  },
  paradiso: {
    muro: 'm:viola', tetto: 't:catrame', porta: ['p:night', 0.9], fin: ['f:luce', 0.55, 0.9], nFin: 2,
    cart: { tipo: 'c:neonLungo', col: '#ff9ae0' }, pezzi: [['d:lanterna', 3.0, 1.3, 0.5], ['d:lanterna', 5.0, 1.3, 0.5]],
  },
  chiesa: {
    muro: 'm:crema', tetto: 't:coppiVecchi', porta: ['p:arco', 1.15], fin: ['f:vetrata', 0.75, 1.3],
    sotto: [['w:cantonale', 0.25, 0.15, 0.8], ['w:cantonale', 0.25, 1.4, 0.8], ['w:cantonale', 7.75, 0.15, 0.8], ['w:cantonale', 7.75, 1.4, 0.8], ['w:cornice', 4, 3.75, 0.9]],
    pezzi: [['f:rosone', 4, 2.25, 0.75], ['d:lanterna', 2.9, 1.3, 0.5], ['d:lanterna', 5.1, 1.3, 0.5], ['d:vaso', 2.5, 0, 0.5], ['d:vaso', 5.5, 0, 0.5]],
    lato: { fin: ['f:vetrata', 0.7, 1.3], nFin: 2 },
  },
  campanile: { muro: 'm:mattoni', tetto: 't:coppiScuri', porta: null, nFin: 0, pezzi: [['f:inferriata', 1, 3.0, 0.5], ['d:orologio', 1, 5.0, 0.55], ['d:campane', 1, 6.0, 0.36]] },
  castello: {
    muro: 'm:pietra', tetto: 't:catrame', porta: ['p:chiesa', 1.3], fin: ['f:inferriata', 0.7, 2.2],
    pezzi: [['d:stendardo', 2.2, 2.0, 0.6], ['d:stendardo', 6.8, 2.0, 0.6], ['d:lanterna', 3.2, 1.4, 0.55], ['d:lanterna', 5.8, 1.4, 0.55]], nFin: 2,
    lato: { fin: ['f:inferriata', 0.7, 2.2], nFin: 2 },
  },
  'torre-sx': { muro: 'm:pietra', tetto: 't:coppiScuri', porta: null, nFin: 0, pezzi: [['f:inferriata', 1.5, 2.5, 0.6], ['f:vetrata', 1.5, 4.6, 0.5]] },
  'torre-dx': { muro: 'm:pietra', tetto: 't:coppiScuri', porta: null, nFin: 0, pezzi: [['f:inferriata', 1.5, 2.5, 0.6], ['f:vetrata', 1.5, 4.6, 0.5]] },
  // ----- campagna -----
  capannone2: { muro: 'm:lamieraVerde', tetto: 't:lamiera', porta: ['p:fienile', 1.0], fin: ['f:striscia', 0.6, 1.3], nFin: 2, sotto: [['w:umido', 8.5, 0, 0.6]], pezzi: [['d:legna', 8.4, 0, 0.45]] },
  fienile: {
    muro: 'm:mattoniScuri', tetto: 't:coppiVecchi', porta: ['p:fienile', 1.1], nFin: 0,
    cart: { tipo: 'c:legno', col: LEGNO }, pezzi: [['w:croceTravi', 1.2, 0.5, 0.6], ['w:croceTravi', 5.8, 0.5, 0.6], ['d:attrezzi', 5.8, 0, 0.42]],
  },
  'cascina-patata': {
    muro: 'm:giallo', tetto: 't:coppi', porta: ['p:legno', 1], fin: ['f:persiane', 0.6, 0.55],
    cart: { tipo: 'c:legno', col: LEGNO }, sotto: [['w:toppaMattoni', 7.3, 0.9, 0.5]], pezzi: [['d:carriola', 2.4, 0, 0.42]],
    lato: { fin: ['f:chiusa', 0.6, 1.0], pluviale: true },
  },
  'cascina-postino': {
    muro: 'm:rosa', tetto: 't:coppiVecchi', porta: ['p:legno', 1], fin: ['f:persiane', 0.6, 0.55],
    cart: { tipo: 'c:legno', col: LEGNO }, pezzi: [['d:posta', 1.0, 0, 0.5], ['d:bici', 5.9, 0, 0.5]], lato: { fin: ['f:chiusa', 0.6, 1.0], pluviale: true },
  },
  'ranch-frank': {
    muro: 'm:legno', tetto: 't:coppiScuri', porta: ['p:teschio', 0.62], fin: ['f:legno', 0.65, 0.7],
    cart: { tipo: 'c:legno', col: '#ffe0a0' }, pezzi: [['d:dondolo', 2.2, 0, 0.5], ['d:legna', 7.3, 0, 0.42]],
  },
  'salici-casa': {
    muro: 'm:sassiBianchi', tetto: 't:coppiMuschio', porta: ['p:legno', 1], fin: ['f:chiusa', 0.6, 0.6],
    cart: { tipo: 'c:legno', col: LEGNO }, pezzi: [['w:edera', 6.7, 0.1, 0.7], ['w:edera2', 0.7, 1.5, 0.5], ['d:legna', 2.2, 0, 0.38]],
    lato: { fin: ['f:chiusa', 0.6, 1.0] },
  },
  'salici-porcilaia': { muro: 'm:cemento', tetto: 't:lamiera', porta: ['p:fienile', 0.9], fin: ['f:striscia', 0.5, 1.0], nFin: 2, cart: { tipo: 'c:legno', col: LEGNO } },
  'salici-stalla': { muro: 'm:assiRosse', tetto: 't:scandole', porta: ['p:fienile', 0.8], nFin: 0, cart: { tipo: 'c:legno', col: LEGNO } },
  'salici-pollaio': { muro: 'm:legno', tetto: 't:scandole', porta: ['p:legno', 0.8], nFin: 0, cart: { tipo: 'c:legno', col: LEGNO } },
  consorzio: {
    muro: 'm:lamiera', tetto: 't:lamiera', porta: ['p:saracinesca', 1.25], fin: ['f:vetrina', 0.75, 0.2],
    cart: { tipo: 'c:verde', col: '#fff4d8' }, pezzi: [['d:sacchiTrattore', 8.6, 0, 0.5]], sotto: [['w:ruggine', 9.4, 0.9, 0.6]],
  },
  'cascina-oglio': {
    muro: 'm:giallo', tetto: 't:coppiMuschio', porta: ['p:legno', 1], fin: ['f:persiane', 0.6, 0.55],
    cart: { tipo: 'c:legno', col: LEGNO }, pezzi: [['d:dondolo', 2.3, 0, 0.45]], lato: { fin: ['f:chiusa', 0.6, 1.0], pluviale: true },
  },
  'casotto-guardie': {
    muro: 'm:legno', tetto: 't:coppiVerdi', porta: ['p:legno', 1], fin: ['f:legno', 0.65, 0.6],
    cart: { tipo: 'c:verde', col: '#fff4d8' }, pezzi: [['d:bandiera', 0.8, 1.2, 0.5]],
  },
  benzinaio: {
    muro: 'm:crema', tetto: 't:lamieraBlu', porta: ['p:vetro', 0.95], fin: ['f:vetrina', 0.6, 0.3], nFin: 1,
    cart: { tipo: 'c:blu', col: '#ffffff' }, pezzi: [['d:lanterna', 3.2, 1.4, 0.5]],
  },
  stalla: { muro: 'm:assiRosse', tetto: 't:coppiVecchi', porta: ['p:fienile', 1.0], fin: ['f:legno', 0.6, 1.0], nFin: 2, cart: { tipo: 'c:legno', col: LEGNO }, pezzi: [['d:attrezzi', 0.9, 0, 0.4]] },
};

// ---------- Composizione ----------
function tela(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  c.getContext('2d').imageSmoothingEnabled = false;
  return c;
}
// alfa netto dopo un ridimensionamento (niente aloni semitrasparenti)
function netto(c) {
  const g = c.getContext('2d'), im = g.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] >= 128 ? 255 : 0;
  g.putImageData(im, 0, 0);
  return c;
}
const scalati = new Map();
function pezzo(nome, s = 1) {
  const src = S[nome]; if (!src) return null;
  if (s === 1) return src;
  const k = nome + '@' + s;
  if (!scalati.has(k)) {
    const w = Math.max(1, Math.round(src.width * s)), h = Math.max(1, Math.round(src.height * s));
    const c = tela(w, h), g = c.getContext('2d');
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(src, 0, 0, w, h);
    scalati.set(k, netto(c));
  }
  return scalati.get(k);
}
function riempi(g, nome, W, H) {
  const t = S[nome];
  for (let y = H; y > -t.height; y -= t.height) for (let x = 0; x < W; x += t.width) g.drawImage(t, x, y - t.height);
}
function appoggia(g, H, nome, x, y, s = 1) {
  const p = pezzo(nome, s); if (!p) return;
  g.drawImage(p, Math.round(x * KPX - p.width / 2), Math.round(H - y * KPX - p.height));
}
// zoccolo di pietra alla base e ombra sotto la gronda
function rifiniture(g, W, H) {
  const z = 7;
  g.save(); g.beginPath(); g.rect(0, H - z, W, z); g.clip(); riempi(g, 'm:pietra', W, H); g.restore();
  g.fillStyle = 'rgba(30,18,40,0.55)'; g.fillRect(0, H - z - 1, W, 1);
  g.fillStyle = 'rgba(255,250,230,0.25)'; g.fillRect(0, H - z, W, 1);
  g.fillStyle = 'rgba(30,18,40,0.35)'; g.fillRect(0, 0, W, 4);
  g.fillStyle = 'rgba(30,18,40,0.18)'; g.fillRect(0, 4, W, 3);
  g.fillStyle = '#2a1a30'; g.fillRect(0, 0, 1, H); g.fillRect(W - 1, 0, 1, H);
}

// Cartello allungabile: i due bordi restano interi, il centro si ripete; la scritta coi caratteri del kit.
function cartello(g, H, { tipo, testo, x, y, w, col = '#fff4d8' }) {
  const src = S[tipo]; if (!src) return;
  const bh = Math.round(src.height * 0.72);
  const b = pezzo(tipo, bh / src.height);
  const W = Math.round(w * KPX), L = Math.round(b.width * 0.22), x0 = Math.round(x * KPX - W / 2), y0 = Math.round(H - y * KPX - b.height);
  g.drawImage(b, 0, 0, L, b.height, x0, y0, L, b.height);
  for (let cx = x0 + L; cx < x0 + W - L; cx += b.width - 2 * L) {
    const ww = Math.min(b.width - 2 * L, x0 + W - L - cx);
    g.drawImage(b, L, 0, ww, b.height, cx, y0, ww, b.height);
  }
  g.drawImage(b, b.width - L, 0, L, b.height, x0 + W - L, y0, L, b.height);
  scritta(g, testo, x0 + W / 2, y0 + b.height / 2, col);
}
function lettera(ch, col) {
  const k = 'a:' + ch + col;
  if (!scalati.has(k)) {
    const src = S['a:' + ch]; if (!src) return null;
    const c = tela(src.width, src.height), g = c.getContext('2d');
    g.drawImage(src, 0, 0);
    const im = g.getImageData(0, 0, c.width, c.height), d = im.data;
    const r = parseInt(col.slice(1, 3), 16), gg = parseInt(col.slice(3, 5), 16), bb = parseInt(col.slice(5, 7), 16);
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i] + d[i + 1] + d[i + 2] > 450) { d[i] = r; d[i + 1] = gg; d[i + 2] = bb; }
    g.putImageData(im, 0, 0);
    scalati.set(k, c);
  }
  return scalati.get(k);
}
function larghezzaScritta(testo) {
  return [...testo.toUpperCase()].reduce((w, ch) => w + (ch === ' ' ? 5 : (S['a:' + ch]?.width || 6) - 1), 0);
}
function scritta(g, testo, cx, cy, col) {
  const lettere = [...testo.toUpperCase()].map(ch => ch === ' ' ? null : lettera(ch, col));
  const larg = lettere.reduce((s, l) => s + (l ? l.width - 1 : 5), 0);
  const alt = Math.max(...lettere.filter(Boolean).map(l => l.height), 1);
  let x = Math.round(cx - larg / 2);
  const base = Math.round(cy + alt / 2);
  for (const l of lettere) { if (l) { g.drawImage(l, x, base - l.height); x += l.width - 1; } else x += 5; }
}

function muro(r, Wt, Ht, pezzi = [], { pluviale = false, cart } = {}) {
  const W = Math.round(Wt * KPX), H = Math.round(Ht * KPX);
  const c = tela(W, H), g = c.getContext('2d');
  riempi(g, r.muro, W, H);
  rifiniture(g, W, H);
  for (const [nome, x, y, s] of pezzi) appoggia(g, H, nome, x, y, s);
  if (cart) cartello(g, H, cart);
  if (pluviale) { const p = pezzo('d:pluviale', 0.6); for (let y = H - p.height; y > -p.height; y -= p.height - 2) g.drawImage(p, W - p.width - 2, y); }
  return c;
}
const larg = (nome, s) => (S[nome]?.width || 0) * s / KPX;   // larghezza di un pezzo in caselle

// finestre distribuite nei tratti di muro liberi (a sinistra e a destra della porta)
function finestre(pezzi, fin, n, W, porta) {
  if (!fin || !n) return;
  const [nome, s, y] = fin, fw = larg(nome, s);
  const tratti = porta ? [[0.25, porta.x - porta.w / 2 - 0.15], [porta.x + porta.w / 2 + 0.15, W - 0.25]] : [[0.25, W - 0.25]];
  const quante = tratti.map(() => 0);
  for (let i = 0; i < n; i++) {   // ogni finestra va nel tratto che resta più largo per finestra
    let best = -1, bv = -1;
    tratti.forEach(([a, b], k) => { const v = (b - a) / (quante[k] + 1); if (v >= fw + 0.15 && v > bv) { bv = v; best = k; } });
    if (best < 0) break;
    quante[best]++;
  }
  tratti.forEach(([a, b], k) => { for (let i = 0; i < quante[k]; i++) pezzi.push([nome, a + (i + 0.5) * (b - a) / quante[k], y, s]); });
}

function facciata(b, r) {
  const pezzi = [...(r.sotto || [])];
  let porta = null;
  if (r.porta) {
    const [nome, s] = r.porta;
    porta = { x: b.w / 2 + (typeof b.porta === 'number' ? b.porta : 0), w: larg(nome, s) };
    pezzi.push([nome, porta.x, 0.08, s]);
  }
  finestre(pezzi, r.fin, r.nFin ?? b.windows, b.w, porta);
  pezzi.push(...(r.pezzi || []));
  let cart = null;
  if (r.cart) {
    const testo = r.cart.testo ?? b.label;
    cart = { ...r.cart, testo, x: r.cart.x ?? b.w / 2, y: r.cart.y ?? b.h - 0.78 };
    cart.w = r.cart.w ?? Math.min(b.w - 0.3, (larghezzaScritta(testo) + 26) / KPX);
  }
  return { pezzi, cart };
}

// muri più alti: +0,6 caselle per gli edifici normali (non torri, campanile e casette basse)
const ALZA = 0.6;
const altezza = b => b.h >= 2.2 && b.h <= 3.4 ? b.h + ALZA : b.h;

// Le texture di un edificio del kit, nello stesso formato di texEdificio (src/hd/edifici.js), o null.
export function kitEdificio(b) {
  const r = RICETTE[b.id];
  if (!pronto || !r) return null;
  const h = altezza(b), bb = { ...b, h };
  const f = facciata(bb, r);
  const lato = [];
  if (r.lato?.fin) finestre(lato, r.lato.fin, r.lato.nFin ?? (b.d >= 4 ? 1 : 0), b.d, null);
  return {
    front: muro(r, b.w, h, f.pezzi, { cart: f.cart }),
    side: muro(r, b.d, h, lato, { pluviale: r.lato?.pluviale }),
    back: muro(r, b.w, h),
    altezza: h,        // i muri del kit sono più alti di quelli di src/map.js (finestre e insegne respirano)
    roof: S[r.tetto],
    roofRepeat: 1,
    muroTile: S[r.muro],   // casella del muro: i triangoli del tetto a capanna sono muro, non tegole     // una casella di tegole (64 px) per casella di mondo
    insegna: !!r.cart,   // senza cartello del kit resta l'insegna del gioco (es. CASA, CASTELLO)
  };
}

// ---------- Cartelli fuori dagli edifici ----------
// Canvas a 32 px per casella: c.ppu lo dice a chi ne fa uno sprite (src/world.js).
function conPpu(c, ppu = KPX) { c.ppu = ppu; return c; }
// freccia pixel (bianca col contorno scuro, come i caratteri del kit), alta 12 px
function freccia(dir, col) {
  const c = tela(14, 14), g = c.getContext('2d');
  const punti = { '→': [[1, 5, 7, 4], [8, 2, 2, 10], [10, 3, 1, 8], [11, 4, 1, 6], [12, 6, 1, 2]] };
  for (const [x, y, w, h] of punti['→']) { g.fillStyle = '#2a1a30'; g.fillRect(x - 1, y - 1, w + 2, h + 2); }
  for (const [x, y, w, h] of punti['→']) { g.fillStyle = col; g.fillRect(x, y, w, h); }
  if (dir === '→') return c;
  const r = tela(14, 14), gr = r.getContext('2d');
  gr.translate(7, 7); gr.rotate({ '↓': Math.PI / 2, '←': Math.PI, '↑': -Math.PI / 2 }[dir] || 0); gr.drawImage(c, -7, -7);
  return r;
}
const FRECCE = '→←↑↓';
function scrittaConFrecce(g, testo, cx, cy, col) {
  const parti = [...testo].map(ch => FRECCE.includes(ch) ? freccia(ch, col) : ch);
  const solo = parti.filter(p => typeof p === 'string').join('');
  const wFrecce = parti.filter(p => typeof p !== 'string').length * 15;
  const w = larghezzaScritta(solo) + wFrecce;
  let x = cx - w / 2;
  let buf = '';
  const svuota = () => { if (!buf) return; const ww = larghezzaScritta(buf); scritta(g, buf, x + ww / 2, cy, col); x += ww; buf = ''; };
  for (const p of parti) { if (typeof p === 'string') buf += p; else { svuota(); g.drawImage(p, Math.round(x), Math.round(cy - 7)); x += 15; } }
  svuota();
  return w;
}
function tavola(tipo, wPx) {
  const src = S[tipo], b = pezzo(tipo, Math.round(src.height * 0.72) / src.height);
  const W = Math.max(b.width, Math.round(wPx)), L = Math.round(b.width * 0.22);
  const c = tela(W, b.height), g = c.getContext('2d');
  g.drawImage(b, 0, 0, L, b.height, 0, 0, L, b.height);
  for (let x = L; x < W - L; x += b.width - 2 * L) { const ww = Math.min(b.width - 2 * L, W - L - x); g.drawImage(b, L, 0, ww, b.height, x, 0, ww, b.height); }
  g.drawImage(b, b.width - L, 0, L, b.height, W - L, 0, L, b.height);
  return c;
}
const misura = testo => larghezzaScritta([...testo].filter(ch => !FRECCE.includes(ch)).join('')) + [...testo].filter(ch => FRECCE.includes(ch)).length * 15;

// Insegna sopra la porta (edifici senza cartello in facciata, insegne negli interni), o null senza atlante.
export function insegnaKit(testo, tipo = 'c:legno', col = LEGNO) {
  if (!pronto || !testo) return null;
  const t = tavola(tipo, misura(testo) + 26), g = t.getContext('2d');
  scrittaConFrecce(g, testo, t.width / 2, t.height / 2, col);
  return conPpu(t);
}
// Cartello stradale verde su un palo di legno, o null senza atlante.
export function cartelloKit(testo) {
  if (!pronto) return null;
  const t = tavola('c:verde', misura(testo) + 26), P = 30;
  const c = tela(t.width, t.height + P), g = c.getContext('2d');
  const x = Math.round(t.width / 2) - 3;
  g.fillStyle = '#2a1a30'; g.fillRect(x - 1, t.height - 2, 8, P + 2);
  g.fillStyle = '#8a5a34'; g.fillRect(x, t.height - 2, 6, P + 1);
  g.fillStyle = '#b07a48'; g.fillRect(x + 1, t.height - 2, 2, P + 1);
  g.fillStyle = '#5a3a22'; g.fillRect(x + 5, t.height - 2, 1, P + 1);
  g.drawImage(t, 0, 0);
  scrittaConFrecce(g, testo, t.width / 2, t.height / 2, '#ffffff');
  return conPpu(c);
}

// Cartello con una o più righe su uno o due pali (azienda, anagrafe, campi in vendita...), o null senza atlante.
// pallini: i livelli (pallini oro su max) sotto la scritta.
export function cartelloRighe(righe, { tipo = 'c:crema', col = SCURO, pali = 2, pallini = 0, max = 4 } = {}) {
  if (!pronto) return null;
  const R = 16, hT = righe.length * R + (pallini ? 9 : 0) + 12;
  const src = S[tipo], s = hT / src.height;
  const b = pezzo(tipo, s), L = Math.round(b.width * 0.22);
  const W = Math.max(b.width, Math.max(...righe.map(misura)) + 26), P = 14;
  const c = tela(W, hT + P), g = c.getContext('2d');
  const palo = x => { g.fillStyle = '#2a1a30'; g.fillRect(x - 1, hT - 4, 7, P + 4); g.fillStyle = '#8a5a34'; g.fillRect(x, hT - 4, 5, P + 3); g.fillStyle = '#b07a48'; g.fillRect(x + 1, hT - 4, 1, P + 3); };
  for (const x of pali === 1 ? [Math.round(W / 2) - 2] : [6, W - 11]) palo(x);
  g.drawImage(b, 0, 0, L, b.height, 0, 0, L, hT);
  for (let x = L; x < W - L; x += b.width - 2 * L) { const ww = Math.min(b.width - 2 * L, W - L - x); g.drawImage(b, L, 0, ww, b.height, x, 0, ww, hT); }
  g.drawImage(b, b.width - L, 0, L, b.height, W - L, 0, L, hT);
  righe.forEach((r, i) => scrittaConFrecce(g, r, W / 2, 6 + R / 2 + i * R, col));
  if (pallini) for (let i = 0; i < max; i++) {
    const x = Math.round(W / 2 - max * 4.5 + i * 9), y = 6 + righe.length * R + 1;
    g.fillStyle = '#2a1a30'; g.fillRect(x - 1, y - 1, 7, 7);
    g.fillStyle = i < pallini ? '#e0b030' : '#7a5a3a'; g.fillRect(x, y, 5, 5);
    if (i < pallini) { g.fillStyle = '#fff0a0'; g.fillRect(x, y, 2, 2); }
  }
  return conPpu(c, 48);   // cartellini piccoli: un po' più fitti dei cartelli stradali
}
