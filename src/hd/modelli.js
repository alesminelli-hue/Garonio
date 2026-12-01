// Modelli completi degli edifici (Canva, tools/edifici/taglia_edifici.py): ogni edificio della mappa è un disegno
// in tre quarti messo in piedi sulla sua impronta (src/world.js). Le cascine si compongono con più pezzi
// (casa, stalla, fienile, garage, tettoia...) e hanno un cartello di legno col nome; gli altri edifici hanno già
// l'insegna nel disegno, quelli senza insegna usano i negozi generici.
import { EDIFICI, EDIFICI_FILE } from '../data/sprite_edifici.js';

const S = {};
let pronto = false;

export async function caricaModelli() {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = EDIFICI_FILE; });
    for (const [nome, [x, y, w, h]] of Object.entries(EDIFICI)) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, x, y, w, h, 0, 0, w, h);
      S[nome] = c;
    }
    pronto = true;
  } catch { /* senza atlante restano gli edifici del kit */ }
}
export const modelliPronti = () => pronto;
export const modello = nome => S[nome] || null;

// id dell'edificio (src/map.js BUILDINGS) -> modello.
//   largo: larghezza del disegno sulla mappa in caselle (di serie impronta + un po' di fianco)
//   dx: spostamento del disegno sulla x (il fianco visibile è a destra)
//   dentro: edifici decorativi che il modello comprende già (campanile, torri): non si disegnano
//   pezzi: per le cascine, gli altri edifici attorno (lato: 'sx' | 'dx' | 'dietro'), cartello: nome sul cartello
export const MODELLI = {
  casa: { m: 'casa-due-piani', pezzi: [{ m: 'garage-pietra', lato: 'sx' }], cartello: '' },
  officina: { m: 'fienile-pietra' },
  bar: { m: 'bar' },
  maiali: { m: 'porcilaia' },
  capannone2: { m: 'porcilaia' },
  magazzino: { m: 'bubetto' },
  gallinaio: { m: 'pollaio' },
  chiesa: { m: 'chiesa', dentro: ['campanile'] },
  farmacia: { m: 'farmacia' },
  dottore: { m: 'ambulatorio' },
  pizzeria: { m: 'pizzeria' },
  kebab: { m: 'kebab' },
  meccanico: { m: 'meccanico' },
  palestra: { m: 'palestra' },
  castello: { m: 'castello', dentro: ['torre-sx', 'torre-dx'] },
  fienile: { m: 'fienile-aperto' },
  alimentari: { m: 'negozio-verde' },
  'casa-rosa': { m: 'negozio-viola' },
  'casa-azzurra': { m: 'negozio-blu' },
  tabacchi: { m: 'tabacchi' },
  municipio: { m: 'municipio' },
  paradiso: { m: 'paradiso' },
  tettoia: { m: 'tettoia-grigia' },
  'cascina-patata': { m: 'casa-portico', pezzi: [{ m: 'fienile-rosso', lato: 'dx' }, { m: 'garage-ocra', lato: 'sx' }] },
  'cascina-postino': { m: 'casa-verde', pezzi: [{ m: 'garage-verde', lato: 'sx' }, { m: 'tettoia-rossa', lato: 'dx' }] },
  'ranch-frank': { m: 'stalla', pezzi: [{ m: 'casa-due-piani', lato: 'sx' }, { m: 'fienile-pietra', lato: 'dx' }] },
  'cascina-oglio': { m: 'casa-portico', pezzi: [{ m: 'garage-beige', lato: 'dx' }, { m: 'tettoia-grigia', lato: 'sx' }] },
  'salici-casa': { m: 'casa-verde', cartello: 'CASCINA DEI SALICI' },
  'salici-porcilaia': { m: 'porcilaia' },
  'salici-stalla': { m: 'stalla-gialla' },
  'salici-pollaio': { m: 'pollaio' },
  consorzio: { m: 'consorzio' },
  'casotto-guardie': { m: 'guardie' },
  benzinaio: { m: 'benzinaio' },
  stalla: { m: 'stalla' },
};
// misure dei disegni: [larghezza sulla mappa in caselle, dove cade la porta (frazione della larghezza)].
// Le larghezze tengono le porte disegnate poco più alte di Garonio; chiesa e castello sono più grandi.
export const MISURE = {
  chiesa: [10.5, 0.32], castello: [17, 0.47], municipio: [9, 0.43], palestra: [7.6, 0.34], ambulatorio: [8.2, 0.42],
  'casa-due-piani': [8.2, 0.42], tabacchi: [7.8, 0.62], farmacia: [7.2, 0.63], kebab: [6.6, 0.6], 'negozio-viola': [6.4, 0.43],
  pizzeria: [7.8, 0.57], bar: [7.4, 0.33], paradiso: [7.4, 0.4], guardie: [8.6, 0.41], bubetto: [9, 0.5],
  'casa-verde': [7.6, 0.35], 'negozio-blu': [6.4, 0.6], 'negozio-verde': [6.6, 0.35], meccanico: [9, 0.4], consorzio: [11, 0.38],
  'garage-pietra': [5, 0.4], 'garage-verde': [4.4, 0.45], 'garage-chiaro': [4.4, 0.45], 'garage-ocra': [4.4, 0.45], 'garage-beige': [4.4, 0.45],
  'casa-portico': [8.6, 0.42], benzinaio: [7, 0.45], 'fienile-aperto': [7.5, 0.45], 'fienile-rosso': [7, 0.35], 'fienile-pietra': [7, 0.33],
  stalla: [9, 0.38], 'stalla-gialla': [8.5, 0.5], porcilaia: [10.5, 0.33], pollaio: [3.6, 0.45], 'tettoia-rossa': [5.2, 0.45], 'tettoia-grigia': [5.2, 0.45],
};
// misure dei pezzi delle cascine (impronta in caselle)
export const IMPRONTE = {
  'fienile-rosso': [5, 4], 'fienile-pietra': [5, 4], 'fienile-aperto': [6, 4], 'stalla': [7, 4], 'stalla-gialla': [6, 4],
  'casa-due-piani': [4.5, 4], 'casa-verde': [5, 4], 'casa-portico': [5.5, 4], 'garage-pietra': [4, 3.5],
  'garage-verde': [3.5, 3], 'garage-chiaro': [3.5, 3], 'garage-ocra': [3.5, 3], 'garage-beige': [3.5, 3],
  'tettoia-rossa': [4, 3.5], 'tettoia-grigia': [4, 3.5], porcilaia: [8, 4], pollaio: [3, 2.6],
};
// tutti gli id decorativi già compresi in un modello
export const DENTRO = new Set(Object.values(MODELLI).flatMap(v => v.dentro || []));
