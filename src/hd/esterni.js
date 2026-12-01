// Caselle del terreno degli esterni (fogli Canva del 1 dic 2026), ritagliate da tools/esterni/taglia_esterni.py.
// Ogni casella è 64x64 e copre un blocco di 4x4 caselle della mappa; le rive sono strisce 64 x 43.
// Se l'atlante manca, il terreno torna alle caselle di prima (src/hd/fogli.js e src/hd/terreno.js).
import { ESTERNI, ESTERNI_FILE } from '../data/sprite_esterni.js';

const S = {};
let pronto = false;

export async function caricaEsterni() {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = ESTERNI_FILE; });
    for (const [nome, [x, y, w, h]] of Object.entries(ESTERNI)) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      g.drawImage(img, x, y, w, h, 0, 0, w, h);
      grada(g, w, h);
      S[nome] = c;
    }
    pronto = true;
  } catch { /* restano le caselle di prima */ }
}
export const esterniPronti = () => pronto;
export const esterno = nome => S[nome] || null;

// Colori del terreno portati verso quelli dei modelli dipinti degli edifici: un po' meno saturi, più caldi
// e più chiari (luce di pomeriggio), così erba e pietre dei basamenti sembrano lo stesso posto.
function grada(g, w, h) {
  const im = g.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], gg = d[i + 1], b = d[i + 2], l = 0.3 * r + 0.59 * gg + 0.11 * b;
    const k = 0.82; // saturazione
    d[i] = Math.min(255, (l + (r - l) * k) * 1.06 + 6);
    d[i + 1] = Math.min(255, (l + (gg - l) * k) * 1.04 + 4);
    d[i + 2] = Math.min(255, (l + (b - l) * k) * 0.94);
  }
  g.putImageData(im, 0, 0);
}
