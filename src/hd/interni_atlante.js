// Sprite degli interni fatti con Canva (tools/interni/taglia_interni.py, assets/sprites/interni.png):
// caselle ripetibili di pavimenti (pav:) e pareti (par:), oggetti da parete (w:) e soprammobili (d:).
// L'atlante non blocca l'avvio: main.js lo chiede in sottofondo appena il gioco parte e Interni.entra() lo aspetta
// (una volta sola). Se manca, gli interni tornano ai disegni via codice.
import { INTERNI_SPRITE, INTERNI_FILE } from '../data/sprite_interni.js';

const S = {};
let caricamento = null;

export const caricaInterni = () => caricamento || (caricamento = carica());
async function carica() {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = INTERNI_FILE; });
    for (const [nome, [x, y, w, h]] of Object.entries(INTERNI_SPRITE)) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      g.drawImage(img, x, y, w, h, 0, 0, w, h);
      S[nome] = c;
    }
  } catch { /* senza atlante restano i disegni via codice */ }
}

export const spriteInterni = nome => S[nome] || null;
