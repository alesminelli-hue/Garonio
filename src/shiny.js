// Animali luccicanti (shiny): varianti rare degli animali degli incontri, con un altro colore del pelo.
// Le regole sono in src/data/pescatore.js (SHINY); le usano lo scontro (src/combat.js) e i gruppi
// sulla mappa (src/spawn.js). Il pescatore del laghetto (src/pescatore.js) dà le missioni e tiene il quaderno.
//
//   puoLuccicare(id)          quella specie ha una variante luccicante?
//   tira(game, id)            nasce luccicante adesso? (tiene conto dell'Amo d'oro nello zaino)
//   tingi(canvas, id)         copia dello sprite col pelo della variante luccicante
//   scintilla()               tela 7x7 della scintilla che lampeggia sopra la bestia sulla mappa
//   nome(id, base)            «Nutria dorata»
import { SHINY } from './data/pescatore.js';

export const puoLuccicare = id => !!SHINY.tinte[id];

export function tira(game, id) {
  if (!puoLuccicare(id)) return false;
  const p = (game?.s?.inv?.amoDoro || 0) > 0 ? SHINY.pAmo : SHINY.p;
  return Math.random() < p;
}

export const nome = (id, base) => `${base} ${SHINY.tinte[id]?.nome || 'luccicante'}`;

// pelo ricolorato: tutti i pixel visibili (tranne contorni e occhi scuri) prendono la tinta,
// con la stessa luce dell'originale; poi un filo di brillantezza.
const cache = new WeakMap();
export function tingi(src, id) {
  const t = SHINY.tinte[id]; if (!t || !src) return src;
  let per = cache.get(src);
  if (per?.[id]) return per[id];
  const c = document.createElement('canvas');
  c.width = src.width; c.height = src.height;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(src, 0, 0);
  const img = g.getImageData(0, 0, c.width, c.height), d = img.data;
  const n = parseInt(t.tinta.slice(1), 16), tr = n >> 16 & 255, tg = n >> 8 & 255, tb = n & 255;
  const lum = (r, gg, b) => 0.3 * r + 0.59 * gg + 0.11 * b;
  const pelo = [];
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 40) continue;
    if (Math.max(d[i], d[i + 1], d[i + 2]) < 48) continue;     // contorno e occhi
    pelo.push(i);
  }
  if (pelo.length) {
    const lm = pelo.reduce((s, i) => s + lum(d[i], d[i + 1], d[i + 2]), 0) / pelo.length || 1;
    const scuro = lum(tr, tg, tb) < 60;
    for (const i of pelo) {
      const f = Math.min(1.6, lum(d[i], d[i + 1], d[i + 2]) / lm);
      const k = 0.85;                                           // quanto prende della tinta
      d[i] = Math.min(255, (tr * f) * k + d[i] * (1 - k) + (scuro ? 14 : 8));
      d[i + 1] = Math.min(255, (tg * f) * k + d[i + 1] * (1 - k) + (scuro ? 14 : 8));
      d[i + 2] = Math.min(255, (tb * f) * k + d[i + 2] * (1 - k) + (scuro ? 18 : 8));
    }
  }
  g.putImageData(img, 0, 0);
  if (!per) cache.set(src, per = {});
  return (per[id] = c);
}

let _scintilla = null;
export function scintilla() {
  if (_scintilla) return _scintilla;
  const c = document.createElement('canvas');
  c.width = 7; c.height = 7;
  const g = c.getContext('2d');
  g.fillStyle = '#fff6b0';
  g.fillRect(3, 0, 1, 7); g.fillRect(0, 3, 7, 1);
  g.fillStyle = '#ffd23a';
  g.fillRect(2, 2, 3, 3);
  g.fillStyle = '#ffffff';
  g.fillRect(3, 3, 1, 1);
  return (_scintilla = c);
}
