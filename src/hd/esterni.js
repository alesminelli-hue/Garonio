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
      S[nome] = c;
    }
    pronto = true;
  } catch { /* restano le caselle di prima */ }
}
export const esterniPronti = () => pronto;
export const esterno = nome => S[nome] || null;
