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

// ---------- Ricette ----------
// pezzi: [nome, x (centro, caselle da sinistra), y (base, caselle da terra), scala]
// cartello: { tipo, testo, x, y, w (larghezza in caselle), col (colore delle lettere) }
const RICETTE = {
  casa: {
    muro: 'm:giallo', tetto: 't:coppi',
    pezzi: [
      ['w:toppaMattoni', 6.1, 1.6, 0.55], ['w:crepa', 0.9, 1.3, 0.6], ['w:edera', 0.35, 0.15, 0.75],
      ['f:gerani', 1.75, 1.0, 0.75], ['f:persiane', 5.25, 1.0, 0.75],
      ['p:legno', 3.5, 0.08, 1], ['d:lanterna', 4.35, 1.55, 0.55],
      ['d:vaso', 2.65, 0, 0.55], ['d:vaso', 6.5, 0, 0.55],
    ],
    lato: { pezzi: [['f:chiusa', 0.5, 1.0, 0.7]], pluviale: true },
  },
  bar: {
    muro: 'm:crema', tetto: 't:coppiVerdi',
    cartello: { tipo: 'c:verde', testo: 'BAR SPORT', x: 3.5, y: 2.05, w: 4.6, col: '#fff4d8' },
    pezzi: [
      ['f:vetrina', 2.3, 0.15, 0.85], ['d:tendaVerde', 2.3, 1.22, 0.62],
      ['p:vetro', 5.2, 0.08, 0.95], ['d:lanterna', 6.0, 1.3, 0.5],
      ['d:lavagna', 4.1, 0, 0.55], ['d:vaso', 6.5, 0, 0.55], ['w:toppaMattoni2', 0.55, 1.45, 0.45],
    ],
    lato: { pezzi: [['f:legno', 0.5, 1.0, 0.8]], pluviale: true },
  },
  farmacia: {
    muro: 'm:bianco', tetto: 't:coppiVecchi',
    cartello: { tipo: 'c:crema', testo: 'FARMACIA', x: 2.7, y: 2.05, w: 3.8, col: '#2a7a3a' },
    pezzi: [
      ['f:vetrina', 2.0, 0.15, 0.9], ['p:vetro', 4.45, 0.08, 0.95],
      ['d:croce', 5.3, 1.75, 0.55], ['d:vaso', 5.45, 0, 0.5], ['w:toppaSassi', 0.6, 1.2, 0.4],
    ],
    lato: { pezzi: [['f:inferriata', 0.5, 1.1, 0.8]], pluviale: true },
  },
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

// Le texture di un edificio del kit, nello stesso formato di texEdificio (src/hd/edifici.js), o null.
export function kitEdificio(b) {
  const r = RICETTE[b.id];
  if (!pronto || !r) return null;
  const latoPezzi = (r.lato?.pezzi || []).map(([n, x, y, s]) => [n, x * b.d, y, s]);
  return {
    front: muro(r, b.w, b.h, r.pezzi, { cart: r.cartello }),
    side: muro(r, b.d, b.h, latoPezzi, { pluviale: r.lato?.pluviale }),
    back: muro(r, b.w, b.h),
    roof: S[r.tetto],
    roofRepeat: 0.75,  // una casella di tegole (64 px) copre 1,33 caselle di mondo
    insegna: !!r.cartello,   // senza cartello del kit resta l'insegna del gioco (es. CASA)
  };
}
