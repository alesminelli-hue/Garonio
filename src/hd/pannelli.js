// Oggetti dei pannelli disegnati con ChatGPT (tools/pannelli/taglia_pannello1.py, assets/sprites/pannello1.png):
// chiesa, santini, castello, stalle, negozi, bancarelle del mercato, cabina Enel, banchetto della vendita. Nomi «q:...».
// L'atlante si carica all'avvio (src/main.js); se manca, restano i disegni di prima.
import { PANNELLO1, PANNELLO1_FILE } from '../data/sprite_pannello1.js';

const S = {};

export async function caricaPannelli() {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = PANNELLO1_FILE; });
    for (const [nome, [x, y, w, h]] of Object.entries(PANNELLO1)) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
      g.drawImage(img, x, y, w, h, 0, 0, w, h);
      S[nome] = c;
    }
  } catch { /* senza atlante restano i disegni via codice */ }
}

export const spritePannello = nome => S[nome] || null;

// copia dello sprite larga «larghezza» caselle di mondo (ppu adatto, per W.sprite senza misure)
export function inScala(nome, larghezza) {
  const s = S[nome]; if (!s) return null;
  const c = document.createElement('canvas'); c.width = s.width; c.height = s.height;
  c.getContext('2d').drawImage(s, 0, 0);
  c.ppu = s.width / larghezza; c.hd = true;
  return c;
}

// lo sprite dentro un'icona quadrata lato x lato, centrato e rimpicciolito con l'alfa netto
export function icona(nome, lato) {
  const s = S[nome]; if (!s) return null;
  const k = Math.min(lato / s.width, lato / s.height);
  const w = Math.max(1, Math.round(s.width * k)), h = Math.max(1, Math.round(s.height * k));
  const c = document.createElement('canvas'); c.width = lato; c.height = lato;
  const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(s, Math.round((lato - w) / 2), Math.round((lato - h) / 2), w, h);
  const im = g.getImageData(0, 0, lato, lato), d = im.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] >= 128 ? 255 : 0;
  g.putImageData(im, 0, 0);
  return c;
}
