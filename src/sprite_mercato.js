// Pixel art del mercato del giovedì e delle gare di trattori (segnaposto disegnati via codice,
// nello stile di src/pixel.js e src/sprite_vita.js). Scala: 16 pixel = 1 casella.
import * as PIX from './pixel.js';
import * as HDD from './hd/disegni.js';   // bancarelle, carretto e gare in alta definizione
import { inScala } from './hd/pannelli.js';   // bancarelle e carretto del pannello di ChatGPT

// Bancarella con tendone a strisce e merce sul banco. merce: 'pomodori' | 'uova' | 'mais' | 'salami' | 'pentole'
const BANCARELLE = { pomodori: 'q:bancarellaVerde', uova: 'q:bancarellaGialla', mais: 'q:bancarellaArancio', salami: 'q:bancarellaRossa', pentole: 'q:bancarellaMarrone' };
export const bancarella = (tenda, merce, insegna) => inScala(BANCARELLE[merce], 3.4) || HDD.bancarella(tenda, merce, insegna);

// Il carretto di Nando (con le ruote) per le pentole
export const carretto = () => inScala('q:carretto2', 3.0) || HDD.carretto();

// Pavé della piazzola del mercato (texture ripetibile 32x32)
export function pave() {
  const [c, g] = PIX.makeCanvas(32, 32);
  const R = PIX.rng(7);
  g.fillStyle = '#8c8478'; g.fillRect(0, 0, 32, 32);
  for (let y = 0; y < 32; y += 8) for (let x = (y / 8) % 2 ? -4 : 0; x < 32; x += 8) {
    const v = 150 + Math.floor(R() * 30);
    g.fillStyle = `rgb(${v + 12},${v + 6},${v - 8})`; g.fillRect(x + 1, y + 1, 6, 6);
    g.fillStyle = `rgba(255,255,255,0.12)`; g.fillRect(x + 1, y + 1, 6, 1);
  }
  return c;
}

// Bandierina a scacchi (traguardo e boa della gara)
export const bandierina = HDD.bandierina;

// Striscione del traguardo tra due pali (largo 4 caselle)
export function striscione(testo = 'TRAGUARDO') {
  const [c, g] = PIX.makeCanvas(64, 56);
  g.fillStyle = '#5a5a62'; g.fillRect(2, 6, 3, 50); g.fillRect(59, 6, 3, 50);
  g.fillStyle = '#f4efe2'; g.fillRect(4, 4, 56, 12);
  for (let x = 0; x < 28; x++) { g.fillStyle = x % 2 ? '#1a1420' : '#f4efe2'; g.fillRect(4 + x * 2, 14, 2, 2); g.fillStyle = x % 2 ? '#f4efe2' : '#1a1420'; g.fillRect(4 + x * 2, 2, 2, 2); }
  g.fillStyle = '#c83a2a'; g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(testo, 32, 10);
  return c;
}

// Lavagnetta delle gare (cartello con «GARE» e un trattorino)
export const lavagnaGare = HDD.lavagnaGare;

// Pozza di fango (piatta, a terra)
export function pozzaFango() {
  const [c, g] = PIX.makeCanvas(40, 22);
  g.fillStyle = '#4a3420'; g.beginPath(); g.ellipse(20, 11, 19, 10, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#5e4428'; g.beginPath(); g.ellipse(18, 10, 14, 6, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(10, 7, 6, 1); g.fillRect(24, 13, 4, 1);
  return c;
}
