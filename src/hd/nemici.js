// Nemici disegnati con Canva (assets/sprites/nemici.png, ritagliato da tools/nemici/taglia_nemici.py).
// Se l'atlante c'è, il combattimento e la mappa usano questi fotogrammi al posto dei disegni via codice;
// se manca, ogni nemico torna al suo frames() di sempre (src/combat.js, src/bestie.js, src/boss.js).
import { NEMICI_FILE, NEMICI_SPRITE } from '../data/sprite_nemici.js';

// L'atlante non blocca l'avvio: main.js lo chiede in sottofondo appena il gioco parte, Combat.start() lo aspetta.
const S = {};   // id -> [canvas rivolti a sinistra]
let caricamento = null, pronto = false;

export const caricaNemici = () => caricamento || (caricamento = carica());
export const nemiciPronti = () => pronto;
async function carica() {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = NEMICI_FILE; });
    for (const [id, fot] of Object.entries(NEMICI_SPRITE)) {
      S[id] = fot.map(([x, y, w, h]) => {
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
        g.translate(w, 0); g.scale(-1, 1);   // nel foglio guardano a destra: Garonio sta a sinistra
        g.drawImage(img, x, y, w, h, 0, 0, w, h);
        return c;
      });
    }
  } catch { /* senza atlante restano i disegni via codice */ }
  pronto = true;
}

// fotogrammi (rivolti a sinistra) del nemico, o null se non c'è il disegno nuovo
export const fotogrammiNemico = id => S[id] || null;
