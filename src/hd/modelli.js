// Facciate degli edifici in pixel art (Canva, tools/edifici/taglia_facciate.py): ogni edificio della mappa è un
// disegno frontale messo in piedi sul fronte della sua impronta (src/world.js), senza muri laterali né tetto 3D.
// Le cascine si compongono con più pezzi (stalle, fienili, garage, tettoie, casette); i negozi hanno l'insegna nel disegno.
import { FACCIATE, FACCIATE_FILE } from '../data/sprite_facciate.js';

const S = {};
let pronto = false;

const carica = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

export async function caricaModelli() {
  try {
    // se la prima volta non arriva (rete lenta, copia vecchia), si riprova saltando la cache
    const img = await carica(FACCIATE_FILE).catch(() => carica(FACCIATE_FILE + '?r=' + Date.now()));
    for (const [nome, [x, y, w, h]] of Object.entries(FACCIATE)) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, x, y, w, h, 0, 0, w, h);
      S[nome] = c;
    }
    pronto = true;
  } catch { /* senza atlante restano gli edifici del kit */ }
}
export const modelliPronti = () => pronto;
export const modello = nome => S[nome] || null;

// id dell'edificio (src/map.js BUILDINGS) -> facciata.
//   dentro: edifici decorativi che la facciata comprende già (campanile, torri): non si disegnano
//   pezzi: per le cascine, gli altri edifici attorno (lato: 'sx' | 'dx'); cartello: nome sul cartello di legno
//   nelRecinto: sta già dentro una staccionata (niente staccionata attorno all'impronta)
//   accanto: un oggetto disegnato vicino (es. il cartello VENDESI della Cascina dei Salici)
export const MODELLI = {
  casa: { m: 'casa' },
  officina: { m: 'deposito' },
  bar: { m: 'bar' },
  maiali: { m: 'maiali' },
  capannone2: { m: 'stalla-mattoni' },
  magazzino: { m: 'bubetto' },
  gallinaio: { m: 'pollaio', nelRecinto: true },   // appoggiato al fondo del pollaio (AREAS.coop)
  chiesa: { m: 'chiesa', largo: 7.8, dentro: ['campanile'] },
  farmacia: { m: 'farmacia' },
  dottore: { m: 'studio' },
  pizzeria: { m: 'pizzeria' },
  kebab: { m: 'kebab' },
  meccanico: { m: 'zeno' },
  palestra: { m: 'palestra' },
  castello: { m: 'castello', dentro: ['torre-sx', 'torre-dx'] },
  fienile: { m: 'fienile' },
  alimentari: { m: 'alimentari' },
  'casa-rosa': { m: 'casetta-rossa', largo: 4.4 },
  'casa-azzurra': { m: 'casetta-blu' },
  tabacchi: { m: 'tabacchi' },
  municipio: { m: 'municipio' },
  paradiso: { m: 'night' },
  tettoia: { m: 'tettoia' },
  'cascina-patata': { m: 'potato', pezzi: [{ m: 'fienile-grande', lato: 'dx' }, { m: 'garage-legno', lato: 'sx' }], cartello: '' },
  'cascina-postino': { m: 'postman', pezzi: [{ m: 'garage-legno', lato: 'sx' }, { m: 'tettoia-legna', lato: 'dx' }], cartello: '' },
  'ranch-frank': { m: 'ranch', pezzi: [{ m: 'garage-legno', lato: 'sx' }, { m: 'granaio', lato: 'dx' }], cartello: '' },
  'cascina-oglio': { m: 'casa-balcone', pezzi: [{ m: 'fienile-piccolo', lato: 'dx' }, { m: 'tettoia-legna', lato: 'sx' }] },
  'salici-casa': { m: 'casetta-gialla', largo: 5, cartello: '', accanto: 'vendesi' },   // bassa: dietro c'è la capezzagna
  'salici-porcilaia': { m: 'maiali', largo: 7.5 },
  'salici-stalla': { m: 'fienile-piccolo', largo: 5 },
  'salici-pollaio': { m: 'pollaio' },
  consorzio: { m: 'consorzio', largo: 5.6 },   // più stretto: alto com'è coprirebbe la Cascina del Potato dietro
  'casotto-guardie': { m: 'guardie', largo: 8 },
  benzinaio: { m: 'fuel' },
  stalla: { m: 'stalla-lunga', largo: 10, nelRecinto: true },   // appoggiata al fondo del suo recinto
};
// misure delle facciate: [larghezza sulla mappa in caselle, dove cade la porta (frazione della larghezza)]
export const MISURE = Object.fromEntries(Object.entries(FACCIATE).map(([n, v]) => [n, [v[4], v[5]]]));
// profondità dell'impronta dei pezzi delle cascine (caselle)
export const IMPRONTE = Object.fromEntries(Object.entries(FACCIATE).map(([n, v]) => [n, [v[4], 3]]));
// tutti gli id decorativi già compresi in un modello
export const DENTRO = new Set(Object.values(MODELLI).flatMap(v => v.dentro || []));
