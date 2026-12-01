// Oggetti di scena disegnati in alta definizione, al posto dei segnaposto a pochi pixel
// (colture, lampioni, cucce, mercato, fontana, legna, pontile, gare, attrezzi delle cascine, tane delle bestie).
//
// Si disegna nelle stesse misure di prima (16 unità = 1 casella), ma su un canvas K volte più grande con
// forme lisce, sfumature e contorno scuro. Il canvas porta `ppu` (pixel per casella) e `hd`:
// src/pixel.js toTexture lo filtra morbido e src/world.js sprite lo dimensiona come quello vecchio.
import * as PIX from '../pixel.js';

const K = 4;
const INK = '#2a1c14';

export function hd(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w * K; c.height = h * K;
  const g = c.getContext('2d'); g.scale(K, K); g.lineJoin = 'round'; g.lineCap = 'round';
  draw(attrezzi(g), g);
  c.ppu = PIX.PX * K; c.hd = true;
  return c;
}
// larghezza e altezza in pixel «vecchi» (16 = 1 casella), valgono anche per i canvas normali
export const larghezza = c => c.width / (c.ppu || PIX.PX);
export const altezza = c => c.height / (c.ppu || PIX.PX);

function attrezzi(g) {
  const fill = (f, s = INK, lw = 0.7) => { if (f) { g.fillStyle = f; g.fill(); } if (s) { g.lineWidth = lw; g.strokeStyle = s; g.stroke(); } };
  const lin = (x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; };
  const rad = (x, y, r, stops) => { const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; };
  const U = {
    g, lin, rad, fill,
    rect(x, y, w, h, f, s = INK, lw = 0.7, r = 0.6) { g.beginPath(); g.roundRect(x, y, w, h, r); fill(f, s, lw); },
    ell(x, y, rx, ry, f, s = INK, lw = 0.7) { g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2); fill(f, s, lw); },
    poly(pts, f, s = INK, lw = 0.7) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); fill(f, s, lw); },
    line(x0, y0, x1, y1, col, lw = 0.7) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); },
    curve(pts, col, lw = 0.7) { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length - 1; i += 2) g.quadraticCurveTo(...pts[i], ...pts[i + 1]); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); },
    foglia(x, y, l, w, ang, col, s = '#1f4a1c') {
      g.save(); g.translate(x, y); g.rotate(ang); g.beginPath(); g.moveTo(0, 0);
      g.quadraticCurveTo(l * 0.5, -w, l, 0); g.quadraticCurveTo(l * 0.5, w, 0, 0); fill(col, s, 0.45);
      g.beginPath(); g.moveTo(0.4, 0); g.lineTo(l * 0.85, 0); g.lineWidth = 0.3; g.strokeStyle = 'rgba(20,50,20,0.55)'; g.stroke(); g.restore();
    },
    ombra(x, y, rx, ry = rx * 0.3) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(20,30,10,0.28)'; g.fill(); },
    // venature del legno su un rettangolo (assi orizzontali o verticali)
    assi(x, y, w, h, n, vert, col = 'rgba(60,30,10,0.45)') {
      for (let i = 1; i < n; i++) { const t = i / n; vert ? U.line(x + w * t, y + 0.3, x + w * t, y + h - 0.3, col, 0.35) : U.line(x + 0.3, y + h * t, x + w - 0.3, y + h * t, col, 0.35); }
    },
    testo(t, x, y, size, col, largo = Infinity, peso = 'bold') {   // rimpicciolisce il testo finché sta nella larghezza
      g.font = `${peso} ${size}px sans-serif`; const w = g.measureText(t).width; if (w > largo) g.font = `${peso} ${size * largo / w}px sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(t, x, y);
    },
  };
  return U;
}
const LEGNO = ['#c08a52', '#9a6434', '#6e4220'];
const LEGNO_SCURO = ['#8a5a30', '#6a4020', '#4a2a12'];

// ---------- Colture (16x24; il mais maturo 16x34) ----------
const VERDI = ['#7ccc52', '#4c9a3a', '#2e6a26'];
export function coltura(tipo, stadio) {
  const alto = tipo === 'mais' && stadio === 3 ? 34 : 24, base = alto - 2.2;
  return hd(16, alto, (U) => {
    U.ell(8, base, 6.2, 1.7, U.lin(0, base - 2, 0, base + 2, ['#8a6038', '#5a3a1e']), '#3a2412', 0.5);   // la zolla
    U.ell(6, base - 0.4, 1, 0.35, 'rgba(255,220,170,0.35)', null);
    const fv = (a, b) => U.lin(0, a, 0, b, VERDI);
    if (stadio === 1) {   // germoglio
      U.curve([[8, base], [7.6, base - 3], [8, base - 5.5]], '#3a7a2a', 0.9);
      U.foglia(8, base - 4.5, 4.2, 1.6, -2.6, fv(base - 8, base)); U.foglia(8, base - 5, 4.4, 1.6, -0.5, fv(base - 8, base));
      U.foglia(8, base - 2.5, 3, 1.2, -3, fv(base - 6, base));
      return;
    }
    const maturo = stadio === 3;
    if (tipo === 'mais') {
      const h = maturo ? 29 : 13, top = base - h;
      U.line(8, base, 8, top + 1, '#2e6a26', 1.6); U.line(8, base, 8, top + 1, '#5aa83e', 0.8);
      for (let i = 0; i < (maturo ? 6 : 3); i++) {
        const y = base - 3 - i * (h - 4) / (maturo ? 6 : 3), dx = i % 2 ? 1 : -1;
        U.foglia(8, y, maturo ? 7 : 5.5, 1.4, dx > 0 ? -0.35 : Math.PI + 0.35, fv(y - 3, y + 3));
      }
      if (maturo) {   // pannocchia e pennacchio
        U.g.save(); U.g.translate(10.2, base - 14); U.g.rotate(0.25);
        U.ell(0, 0, 1.8, 4.2, U.lin(-2, 0, 2, 0, ['#ffe07a', '#f0b828', '#b8800a']), '#6a4a10', 0.5);
        for (let y = -3; y <= 3; y += 1.2) U.line(-1.4, y, 1.4, y, 'rgba(140,90,10,0.45)', 0.25);
        U.foglia(0, 4, 4.5, 1.6, -1.9, fv(-4, 4)); U.foglia(0, 4, 4, 1.4, -1.25, fv(-4, 4));
        U.g.restore();
        for (const a of [-0.5, 0, 0.5]) U.line(8, top + 1.5, 8 + Math.sin(a) * 3, top - 1.5 + Math.abs(a), '#d8b468', 0.6);
      }
    } else if (tipo === 'pomodoro') {
      const h = maturo ? 16 : 11, top = base - h;
      for (const x of [3.5, 12.5]) U.rect(x - 0.5, top - 1, 1, h + 1, LEGNO[1], '#4a2a12', 0.35, 0.3);   // canne
      U.line(8, base, 8, top + 1, '#3a7a2a', 1);
      for (const [x, y, a] of [[8, top + 2, -2.2], [8, top + 3, -0.8], [8, top + 6, -2.7], [8, top + 7, -0.3], [8, top + 10, -2.5], [8, top + 11, -0.6]])
        U.foglia(x, y, 5, 2, a, fv(y - 4, y + 4));
      if (maturo) for (const [x, y] of [[5, top + 6], [11, top + 4], [8.5, top + 11], [11.5, top + 10]]) {
        U.ell(x, y, 1.7, 1.6, U.rad(x, y, 2, ['#ff8a6a', '#d8322a', '#8a1410']), '#5a0e08', 0.45);
        U.line(x - 0.6, y - 1.5, x + 0.6, y - 1.5, '#2e6a26', 0.6);
      }
    } else if (tipo === 'zucchina' || tipo === 'zucca') {
      for (const [x, y, a, l] of [[8, base - 1, -2.9, 6.5], [8, base - 1, -0.25, 6.5], [8, base - 2, -1.9, 6], [8, base - 2, -1.2, 6]])
        U.foglia(x, y, l, 2.8, a, fv(base - 8, base));
      U.ell(8, base - 6.5, 1.2, 1, '#f8d040', '#a87810', 0.4);   // fiore
      if (maturo && tipo === 'zucchina') for (const x of [4.5, 11.5]) {
        U.g.save(); U.g.translate(x, base - 0.8); U.g.rotate(x < 8 ? 0.2 : -0.2);
        U.rect(-3, -0.9, 6, 1.8, U.lin(0, -1, 0, 1, ['#6ab84a', '#2e6a26']), '#1f4a1c', 0.4, 0.9); U.g.restore();
      }
      if (maturo && tipo === 'zucca') {
        for (const [dx, rx, col] of [[-2.4, 2.6, '#c85a14'], [2.4, 2.6, '#c85a14'], [0, 2.8, '#f08a2a']])
          U.ell(8 + dx, base - 2.2, rx, 2.6, U.rad(8 + dx, base - 2.2, 3.4, ['#ffb45a', col, '#8a3a0c']), '#5a2a08', 0.45);
        U.line(8, base - 4.6, 8.4, base - 6, '#5a4a1a', 0.8);
      }
    } else if (tipo === 'insalata') {
      const r = maturo ? 5.5 : 3.8;
      for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI; U.foglia(8, base - 0.5, r + 1, r * 0.55, a, fv(base - r * 2, base)); }
      U.ell(8, base - r * 0.55, r * 0.7, r * 0.55, U.rad(8, base - r * 0.6, r, ['#d8f8a0', '#8ad05a', '#4c9a3a']), '#2e6a26', 0.45);
    } else if (tipo === 'peperone' || tipo === 'fragola') {
      const fr = tipo === 'fragola', h = fr ? 6 : maturo ? 13 : 10, top = base - h;
      if (!fr) U.line(8, base, 8, top + 1, '#3a7a2a', 0.9);
      const fg = fr ? [[8, base - 1, -2.8], [8, base - 1, -0.35], [8, base - 2, -1.6]] : [[8, top + 2, -2.3], [8, top + 2.5, -0.7], [8, top + 6, -2.7], [8, top + 6.5, -0.4]];
      for (const [x, y, a] of fg) U.foglia(x, y, fr ? 5.5 : 4.8, fr ? 2.6 : 2, a, fv(y - 4, y + 4));
      if (maturo && fr) for (const [x, y] of [[3.5, base - 0.8], [8, base - 0.3], [12.5, base - 0.8]]) {
        U.poly([[x - 1.4, y - 1.2], [x + 1.4, y - 1.2], [x, y + 1.4]], U.lin(0, y - 1.5, 0, y + 1.5, ['#ff6a5a', '#d8202a', '#8a0e12']), '#5a0a0a', 0.4);
        U.line(x - 1, y - 1.3, x + 1, y - 1.3, '#2e6a26', 0.6);
      }
      if (maturo && !fr) for (const [x, y, c] of [[5, top + 6, ['#ff8a6a', '#d83a2a', '#7a1410']], [11, top + 5, ['#ffe07a', '#e8b820', '#8a6a08']], [9, top + 10, ['#9ad86a', '#3e8a3a', '#1f4a1c']]])
        U.rect(x - 1.2, y - 1.5, 2.4, 3.4, U.lin(x - 1.2, 0, x + 1.2, 0, c), '#2a1a0a', 0.4, 1);
    } else {   // grano: ciuffo di steli a ventaglio con le spighe
      const ripe = maturo, h = ripe ? 17 : 13;
      const stelo = ripe ? '#b8902e' : '#4c9a3a', spiga = ripe ? ['#fff0a0', '#e8c050', '#a8801a'] : ['#b8f07a', '#78b84a', '#3e7a2a'];
      for (const [dx, k] of [[-5, 0], [-2.5, 1], [2.5, 1], [5, 0], [0, 2]]) {
        const top = base - h + (k === 2 ? 0 : k === 1 ? 2 : 4), x1 = 8 + dx;
        U.curve([[8 + Math.sign(dx) * 0.5, base], [8 + dx * 0.4, (base + top) / 2 + 2], [x1, top + 4]], stelo, 0.7);
        U.ell(x1, top + 2, 1.1, 2.6, U.lin(x1 - 1, 0, x1 + 1, 0, spiga), ripe ? '#6a4a0a' : '#1f4a1c', 0.4);
        for (let y = top + 0.6; y < top + 4.4; y += 1) U.line(x1 - 0.9, y, x1 + 0.9, y + 0.3, 'rgba(60,40,0,0.35)', 0.25);
      }
    }
  });
}

// ---------- Luci, fontana, cassetta ----------
export const lampione = () => hd(8, 50, U => {
  U.poly([[1.5, 50], [6.5, 50], [5.6, 46.5], [2.4, 46.5]], U.lin(1.5, 0, 6.5, 0, ['#5a5a66', '#2a2a34']), '#141418', 0.5);
  U.rect(3, 7, 2, 40, U.lin(3, 0, 5, 0, ['#6a6a78', '#3a3a44', '#22222a']), '#141418', 0.45, 0.5);
  for (const y of [20, 34]) U.rect(2.6, y, 2.8, 1.2, '#4a4a56', '#141418', 0.35, 0.3);
  U.poly([[2, 8], [6, 8], [6.8, 4.5], [1.2, 4.5]], U.lin(0, 4, 0, 8, ['#fff8d0', '#ffe080', '#e0a040']), '#141418', 0.5);
  U.poly([[0.6, 4.6], [7.4, 4.6], [5.6, 1.6], [2.4, 1.6]], U.lin(0, 1, 0, 5, ['#6a6a78', '#2a2a34']), '#141418', 0.5);
  U.ell(4, 1.4, 0.9, 0.7, '#3a3a44', '#141418', 0.4);
});
export const fontana = () => hd(26, 22, U => {
  U.ombra(13, 21, 12.5, 1.6);
  U.rect(1, 13, 24, 8, U.lin(0, 13, 0, 21, ['#d8d8e0', '#a8a8b4', '#76767e']), '#3a3a44', 0.6, 1.4);
  for (const x of [7, 13, 19]) U.line(x, 15.5, x, 20.5, 'rgba(60,60,70,0.4)', 0.35);
  U.ell(13, 13.6, 11, 2.2, U.lin(0, 11.5, 0, 16, ['#8ad0ff', '#3a80c8', '#2a5a98']), '#3a3a44', 0.55);
  U.ell(10, 13.2, 3, 0.5, 'rgba(255,255,255,0.55)', null);
  U.rect(11, 5, 4, 9, U.lin(11, 0, 15, 0, ['#d8d8e0', '#9a9aa6']), '#3a3a44', 0.5, 0.6);
  U.ell(13, 5, 5.5, 1.5, U.lin(0, 3.5, 0, 6.5, ['#e0e0e8', '#9a9aa6']), '#3a3a44', 0.5);
  U.ell(13, 4.6, 4.2, 0.8, '#5aa0e0', null);
  for (const s of [-1, 1]) U.curve([[13 + s * 1, 3], [13 + s * 6, -0.5], [13 + s * 8.5, 12]], 'rgba(170,225,255,0.9)', 0.8);
  U.curve([[13, 4], [13, 0], [13.2, 0.4]], 'rgba(200,240,255,0.9)', 0.9);
});
export const cassettaPosta = () => hd(12, 22, U => {
  U.ombra(6, 21.3, 4, 0.8);
  U.rect(5, 9, 2, 12.5, U.lin(5, 0, 7, 0, LEGNO), '#3a2412', 0.45, 0.3);
  U.g.beginPath(); U.g.moveTo(1, 10); U.g.lineTo(1, 5); U.g.arc(6, 5, 5, Math.PI, 0); U.g.lineTo(11, 10); U.g.closePath();
  U.fill(U.lin(1, 0, 11, 0, ['#f06a5a', '#d02a22', '#8a1410']), '#4a0a08', 0.55);
  U.line(1.4, 7, 10.6, 7, 'rgba(255,200,190,0.5)', 0.4);
  U.rect(9.6, 2, 0.8, 5, '#f0d040', '#6a5010', 0.3, 0.2); U.rect(9.6, 2, 2.2, 1.5, '#f0d040', '#6a5010', 0.3, 0.2);   // bandierina
  U.ell(3.3, 3.2, 1, 1.4, 'rgba(255,255,255,0.35)', null);
});

// ---------- Legna, pontile, cuccia ----------
const tronchetto = (U, x, y, r) => {   // un tronco visto di testa: corteccia, legno chiaro e anelli
  U.ell(x, y, r, r, '#5a3a1e', '#2a1808', 0.5);
  U.ell(x, y, r * 0.8, r * 0.8, U.rad(x, y, r, ['#f0d0a0', '#d0a068', '#a87840']), null);
  U.ell(x, y, r * 0.5, r * 0.5, null, 'rgba(120,70,30,0.6)', 0.3); U.ell(x, y, r * 0.22, r * 0.22, null, 'rgba(120,70,30,0.6)', 0.3);
};
export const catasta = () => hd(30, 20, U => {
  U.ombra(15, 19.2, 14, 1.2);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++) tronchetto(U, 4.6 + i * 5.2 + r * 2.6, 16.6 - r * 4.6, 2.5);
});
export const ceppo = (accetta = true) => hd(16, 14, U => {
  U.ombra(8, 13.4, 7, 1);
  U.rect(2.5, 6.5, 11, 7, U.lin(2.5, 0, 13.5, 0, ['#8a5a30', '#6a4020', '#4a2a12']), '#2a1808', 0.55, 1);
  for (const x of [4.6, 7.4, 10.6]) U.line(x, 7.6, x - 0.3, 12.8, 'rgba(30,15,5,0.55)', 0.35);
  U.ell(8, 6.6, 5.5, 1.7, U.rad(8, 6.6, 5, ['#f0d0a0', '#c89860']), '#4a2a12', 0.5);
  U.ell(8, 6.6, 3, 0.9, null, 'rgba(120,70,30,0.6)', 0.3);
  if (accetta) {
    U.g.save(); U.g.translate(9.5, 5.6); U.g.rotate(0.35);
    U.rect(-0.5, -6.5, 1.1, 6.6, U.lin(-0.5, 0, 0.6, 0, LEGNO), '#3a2412', 0.4, 0.4);
    U.poly([[-0.5, -1], [-0.5, 1.2], [-3.4, 1.8], [-3.4, -1.4]], U.lin(-3.4, 0, -0.5, 0, ['#e8e8f0', '#9a9aa6', '#6a6a76']), '#2a2a34', 0.45);
    U.g.restore();
  }
});
export const ceppoTagliato = () => hd(14, 9, U => {   // ceppo rimasto dopo la motosega (cascine)
  U.ombra(7, 8.6, 6.5, 0.8);
  for (const s of [-1, 1]) U.poly([[7 + s * 3.5, 6], [7 + s * 6.8, 8.6], [7 + s * 3, 8.6]], '#5a3a1e', '#2a1808', 0.4);
  U.rect(2.2, 2.4, 9.6, 6, U.lin(2.2, 0, 11.8, 0, ['#8a5a30', '#6a4020', '#4a2a12']), '#2a1808', 0.5, 0.8);
  U.ell(7, 2.5, 4.8, 1.5, U.rad(7, 2.5, 4.5, ['#f0d0a0', '#c89860']), '#4a2a12', 0.45);
  U.ell(7, 2.5, 2.4, 0.7, null, 'rgba(120,70,30,0.6)', 0.3);
});
export const pontile = () => hd(32, 14, U => {
  for (const x of [3.5, 28.5]) U.rect(x - 1, 6, 2.2, 8, U.lin(x - 1, 0, x + 1.2, 0, LEGNO_SCURO), '#2a1808', 0.45, 0.4);
  U.rect(0.4, 2, 31.2, 6, U.lin(0, 2, 0, 8, ['#c89a62', '#a87442', '#7a4e28']), '#3a2412', 0.55, 0.6);
  for (let x = 4; x < 32; x += 4) U.line(x, 2.3, x, 7.7, 'rgba(60,30,10,0.6)', 0.4);
  for (let x = 1.6; x < 32; x += 4) { U.ell(x, 3, 0.25, 0.25, '#3a2412', null); U.ell(x, 7, 0.25, 0.25, '#3a2412', null); }
});
export const cuccia = () => hd(18, 16, U => {
  U.ombra(9, 15.5, 8.5, 1);
  U.rect(2, 7, 14, 8.6, U.lin(2, 0, 16, 0, ['#c89a5a', '#a87442', '#7a4e28']), '#3a2412', 0.55, 0.4);
  U.assi(2, 7, 14, 8.6, 4, false);
  U.g.beginPath(); U.g.moveTo(6, 15.6); U.g.lineTo(6, 11); U.g.arc(9, 11, 3, Math.PI, 0); U.g.lineTo(12, 15.6); U.g.closePath(); U.fill('#24140a', '#3a2412', 0.5);
  U.poly([[0.4, 7.8], [9, 0.8], [17.6, 7.8], [16, 8.8], [9, 3], [2, 8.8]], U.lin(0, 1, 0, 9, ['#e06a4a', '#a83a22', '#7a2414']), '#4a140a', 0.55);
  U.rect(6.6, 7.6, 4.8, 1.6, '#f0e0b0', '#5a3a1e', 0.35, 0.3);
});

// ---------- Mercato e gare ----------
const MERCE = {
  pomodori: U => { for (let i = 0; i < 9; i++) { const x = 6.5 + i * 4.5, y = 30.5 + (i % 2) * 0.8; U.ell(x, y, 2, 1.9, U.rad(x, y, 2.4, ['#ff8a6a', '#d8322a', '#8a1410']), '#5a0e08', 0.45); U.line(x - 0.6, y - 1.7, x + 0.6, y - 1.7, '#2e6a26', 0.6); }
    U.rect(34, 25.5, 12, 6.5, U.lin(0, 25, 0, 32, ['#e0b868', '#b8884a']), '#5a3a12', 0.45, 0.5); for (let i = 0; i < 4; i++) U.ell(36 + i * 2.8, 25.6, 1.2, 0.9, '#a86a3a', '#4a2a10', 0.3); },
  uova: U => { for (let k = 0; k < 3; k++) { const bx = 5 + k * 15; U.rect(bx, 30, 13, 3, U.lin(0, 30, 0, 33, ['#d8c090', '#a89060']), '#5a4a20', 0.4, 0.4); for (let i = 0; i < 4; i++) U.ell(bx + 2 + i * 3, 28.6, 1.3, 1.7, U.rad(bx + 2 + i * 3, 28.6, 1.8, ['#fffaf0', '#f0e4c8', '#c8b890']), '#6a5a3a', 0.35); } },
  mais: U => { for (let i = 0; i < 7; i++) { const x = 6.5 + i * 6.3; U.ell(x, 29, 1.8, 3.8, U.lin(x - 2, 0, x + 2, 0, ['#ffe07a', '#f0b828', '#b8800a']), '#6a4a10', 0.4); U.foglia(x, 32, 3.2, 1.2, -2.3, '#6a9a3a'); U.foglia(x, 32, 3.2, 1.2, -0.8, '#6a9a3a'); } },
  salami: U => { U.line(6, 21, 46, 21, '#6a4626', 0.7); for (let i = 0; i < 6; i++) { const x = 9.5 + i * 6.5; U.rect(x - 1.5, 21.5, 3, 9, U.lin(x - 1.5, 0, x + 1.5, 0, ['#b84040', '#8a2a2a', '#5a1414']), '#3a0a0a', 0.4, 1.4); U.line(x, 21, x, 21.8, '#f0e0d0', 0.4); }
    for (let i = 0; i < 3; i++) { U.ell(14 + i * 12, 31, 4.2, 2, U.rad(14 + i * 12, 31, 4, ['#f0b8a8', '#c84a4a', '#8a2a2a']), '#4a0a0a', 0.4); } },
  pentole: U => { for (let i = 0; i < 4; i++) { const x = 5 + i * 11; U.rect(x, 26, 9, 6.5, U.lin(x, 0, x + 9, 0, ['#e0e4ea', '#9aa0a8', '#5a6068']), '#2a2a30', 0.45, 0.8); U.ell(x + 4.5, 26, 4.5, 0.9, '#c8d0d8', '#2a2a30', 0.4); }
    U.rect(38, 19.5, 8, 5, '#f0d050', '#6a5010', 0.4, 0.4); },
};
export function bancarella(tenda = '#c83a2a', merce = 'pomodori', insegna = '') {
  return hd(52, 44, U => {
    U.ombra(26, 43.4, 25, 1.2);
    for (const x of [4, 48]) U.rect(x - 1, 8, 2.2, 34.5, U.lin(x - 1, 0, x + 1.2, 0, LEGNO_SCURO), '#2a1808', 0.45, 0.3);
    // tendone a strisce con il bordo a festoni
    U.poly([[0, 4], [52, 4], [52, 12.5], [0, 12.5]], null, null);
    for (let x = 0; x < 52; x += 6) { U.rect(x, 4, 3, 8.5, tenda, null, 0, 0); U.rect(x + 3, 4, 3, 8.5, '#f4efe2', null, 0, 0); }
    U.rect(0, 4, 52, 8.5, U.lin(0, 4, 0, 12.5, ['rgba(255,255,255,0.15)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.25)']), '#2a1e18', 0.6, 0.3);
    for (let x = 0; x < 52; x += 6) { U.g.beginPath(); U.g.arc(x + 1.5, 12.5, 1.5, 0, Math.PI); U.fill(tenda, '#2a1e18', 0.4); U.g.beginPath(); U.g.arc(x + 4.5, 12.5, 1.5, 0, Math.PI); U.fill('#f4efe2', '#2a1e18', 0.4); }
    if (insegna) { U.rect(14, 0, 24, 5, U.lin(0, 0, 0, 5, LEGNO), '#3a2412', 0.5, 0.6); U.testo(insegna, 26, 2.6, 2.8, '#fff4d8', 22); }
    // banco con il telo
    U.rect(2, 33, 48, 10, U.lin(0, 33, 0, 43, ['#b07a44', '#8a5a30', '#5a3a1a']), '#2a1808', 0.55, 0.5);
    U.assi(2, 33, 48, 10, 6, true);
    U.rect(4, 34.5, 44, 4.5, U.lin(0, 34.5, 0, 39, ['#f4ecd8', '#d8c8a0']), '#8a7a50', 0.4, 0.3);
    for (let x = 6; x < 48; x += 4) U.line(x, 37.5, x + 1.5, 37.5, 'rgba(160,130,80,0.6)', 0.4);
    (MERCE[merce] || MERCE.pomodori)(U);
  });
}
export function carretto() {
  return hd(48, 38, U => {
    U.ombra(24, 37.4, 22, 1.2);
    U.line(0.6, 23.6, 6.5, 22.5, '#6a4626', 1.2);
    U.rect(6, 14, 38, 14, U.lin(0, 14, 0, 28, ['#b07a44', '#8a5a30', '#5a3a1a']), '#2a1808', 0.55, 0.6); U.assi(6, 14, 38, 14, 5, true);
    for (let i = 0; i < 4; i++) { const x = 9 + i * 8.5, y = 7 - (i % 2) * 2; U.rect(x, y, 7, 7, U.lin(x, 0, x + 7, 0, ['#e0e4ea', '#9aa0a8', '#5a6068']), '#2a2a30', 0.45, 0.8); U.ell(x + 3.5, y, 3.5, 0.8, '#c8d0d8', '#2a2a30', 0.35); }
    U.rect(16, 0, 16, 5, '#f4efe2', '#8a6a30', 0.5, 0.4); U.testo('OCCASIONE', 24, 2.6, 2.4, '#c83a2a', 14);
    for (const cx of [14, 36]) { U.ell(cx, 32, 6, 6, '#3a2a1c', '#1a1008', 0.6); U.ell(cx, 32, 4.4, 4.4, '#a8743e', null); for (let a = 0; a < 6; a++) U.line(cx, 32, cx + Math.cos(a) * 4.4, 32 + Math.sin(a) * 4.4, '#5a3a1a', 0.6); U.ell(cx, 32, 1, 1, '#3a2a1c', null); }
  });
}
export function bandierina(col = '#f4efe2') {
  return hd(18, 40, U => {
    U.ombra(3, 39.6, 2.5, 0.5);
    U.rect(2, 2, 2, 38, U.lin(2, 0, 4, 0, ['#9a9aa6', '#5a5a62', '#3a3a44']), '#1a1a20', 0.45, 0.5);
    U.ell(3, 1.4, 1.4, 1.4, '#e04a3a', '#6a140a', 0.4);
    // bandiera ondulata a scacchi
    U.g.save(); U.g.beginPath(); U.g.moveTo(4, 3); U.g.quadraticCurveTo(10, 1.4, 17, 3); U.g.lineTo(17, 12); U.g.quadraticCurveTo(10, 10.4, 4, 12); U.g.closePath(); U.g.clip();
    for (let y = 0; y < 5; y++) for (let x = 0; x < 7; x++) U.rect(4 + x * 2, 1 + y * 2.4 - (x > 1 && x < 5 ? 0.6 : 0), 2, 2.4, (x + y) % 2 ? '#1a1420' : col, null, 0, 0);
    U.g.restore();
    U.g.beginPath(); U.g.moveTo(4, 3); U.g.quadraticCurveTo(10, 1.4, 17, 3); U.g.lineTo(17, 12); U.g.quadraticCurveTo(10, 10.4, 4, 12); U.g.closePath(); U.fill(null, '#1a1420', 0.5);
  });
}
export function lavagnaGare() {
  return hd(26, 30, U => {
    U.ombra(13, 29.5, 10, 0.8);
    for (const x of [5, 21]) U.rect(x - 1, 14, 2, 16, U.lin(x - 1, 0, x + 1, 0, LEGNO_SCURO), '#2a1808', 0.45, 0.3);
    U.rect(0.4, 0.4, 25.2, 16.4, U.lin(0, 0, 0, 17, LEGNO), '#3a2412', 0.6, 0.8);
    U.rect(2, 2, 22, 13, U.lin(0, 2, 0, 15, ['#34483c', '#22302a']), '#14201a', 0.45, 0.4);
    U.testo('GARE', 8.4, 5.4, 3.4, '#f4efe2');
    U.rect(12, 9, 7, 2.8, '#e04a3a', '#f4efe2', 0.3, 0.4); U.rect(14, 7.2, 3, 2, '#e04a3a', '#f4efe2', 0.3, 0.3);   // trattorino col gesso
    U.ell(13.2, 12.4, 1.5, 1.5, '#22302a', '#f4efe2', 0.35); U.ell(18, 12.8, 1, 1, '#22302a', '#f4efe2', 0.35);
    U.ell(21.5, 5, 0.9, 0.9, '#f0d050', null);
    U.rect(3, 15, 20, 1.2, '#c89a62', '#3a2412', 0.3, 0.2);   // il bordino per il gesso
  });
}

// ---------- Attrezzi e bersagli delle cascine ----------
export const paletto = () => hd(5, 18, U => {
  U.poly([[1, 4], [4, 4], [4, 16.5], [2.5, 18], [1, 16.5]], U.lin(1, 0, 4, 0, LEGNO), '#3a2412', 0.45);
  U.rect(1, 0.2, 3, 2, '#e8402e', '#6a140a', 0.4, 0.4); U.rect(1, 2.2, 3, 1.9, '#f8f8f4', '#6a6a6a', 0.35, 0.2);
});
export const erpice = () => hd(26, 14, U => {
  U.ombra(13, 13.4, 12, 0.8);
  for (let x = 3.5; x < 24; x += 3) U.poly([[x - 0.5, 8], [x + 0.5, 8], [x + 0.2, 13], [x - 0.2, 13]], U.lin(x - 0.5, 0, x + 0.5, 0, ['#d8d8e0', '#6a6a76']), '#2a2a34', 0.35);
  U.rect(1, 2, 24, 3.2, U.lin(0, 2, 0, 5, ['#f06a4a', '#c84a2a', '#8a2a14']), '#4a140a', 0.5, 0.5);
  U.rect(1, 6.8, 24, 2.4, U.lin(0, 6.8, 0, 9.2, ['#d85a3a', '#a83a22']), '#4a140a', 0.5, 0.4);
  for (const x of [1, 22]) U.rect(x, 2, 3, 7.2, U.lin(x, 0, x + 3, 0, ['#e85a3a', '#a83a22']), '#4a140a', 0.5, 0.4);
  U.line(13, 2, 13, -0.5, '#6a6a76', 1);
});
export const sella = () => hd(20, 14, U => {
  U.ombra(10, 13.6, 9, 0.7);
  for (const x of [4.5, 15.5]) { U.line(x - 2, 13.4, x, 8, '#6a4020', 1); U.line(x + 2, 13.4, x, 8, '#6a4020', 1); }   // il cavalletto
  U.rect(2, 7.4, 16, 1.6, U.lin(0, 7, 0, 9, LEGNO), '#3a2412', 0.4, 0.3);
  U.g.beginPath(); U.g.moveTo(2, 7.6); U.g.quadraticCurveTo(3, 2, 6, 3.2); U.g.quadraticCurveTo(10, 5, 14, 3.2); U.g.quadraticCurveTo(17.5, 1.4, 18, 7.6); U.g.closePath();
  U.fill(U.lin(0, 2, 0, 8, ['#c87a44', '#9a5a2e', '#5a3018']), '#2a1408', 0.55);
  U.ell(4.2, 2.6, 1.3, 1.6, '#7a4422', '#2a1408', 0.45);   // il pomo
  U.ell(10, 5, 1.2, 0.9, '#e8c050', '#6a4a10', 0.35);
  U.line(13.5, 7, 14, 11, '#5a3018', 0.6); U.ell(14, 11.6, 1.2, 0.8, '#b8b8c0', '#3a3a44', 0.35);   // staffa
});
export const binocolo = () => hd(14, 10, U => {
  U.ombra(7, 9.6, 6, 0.5);
  U.curve([[3, 1.5], [7, -0.6], [11, 1.5]], '#6a3a2a', 0.6);
  for (const x of [3.6, 10.4]) { U.rect(x - 2.6, 2, 5.2, 7, U.lin(x - 2.6, 0, x + 2.6, 0, ['#4a4a58', '#2a2a32', '#16161c']), '#0a0a0e', 0.5, 1); U.ell(x, 3, 1.9, 1, U.lin(0, 2, 0, 4, ['#c8e4ff', '#5a8ac8']), '#0a0a0e', 0.35); }
  U.rect(6, 3.6, 2, 2.4, '#3a3a44', '#0a0a0e', 0.35, 0.4);
});
export const patate = buca => hd(14, 10, U => {
  if (buca) {
    U.ell(7, 7.4, 6.4, 2.4, U.rad(7, 7.4, 6, ['#8a6038', '#5a3a1e']), '#2a1808', 0.5);
    U.ell(7, 7.2, 3.6, 1.2, '#24140a', null);
    for (const [x, y] of [[1.4, 8.2], [12.4, 8.4], [10.6, 5.6]]) U.ell(x, y, 1, 0.6, '#7a5432', '#3a2412', 0.3);
    return;
  }
  U.ell(7, 8, 5.6, 1.8, U.rad(7, 8, 5.5, ['#9a6a40', '#6a4626']), '#3a2412', 0.45);
  for (const [a, l] of [[-2.4, 5], [-1.9, 5.5], [-1.2, 5.5], [-0.7, 5]]) U.foglia(7, 7, l, 1.6, a, U.lin(0, 1, 0, 7, VERDI));
  U.ell(4.6, 8.4, 1.1, 0.7, '#d8b070', '#6a4a20', 0.3);
});

// ---------- Tane delle bestie (src/bestie.js) ----------
export function ingresso(tipo) {
  if (tipo === 'grata') return hd(18, 10, U => {
    U.rect(0.4, 2, 17.2, 8, U.lin(0, 2, 0, 10, ['#5a5e66', '#2a2c32']), '#101114', 0.55, 0.5);
    U.rect(1.6, 3, 14.8, 6, '#0a0a0c', null);
    for (let x = 2.4; x < 16.5; x += 2.6) U.rect(x, 2.6, 0.9, 6.8, U.lin(x, 0, x + 0.9, 0, ['#8a9098', '#3a3e44']), '#101114', 0.25, 0.2);
    for (const x of [8.2, 10.6]) { U.ell(x, 5.6, 0.7, 0.45, U.rad(x, 5.6, 0.8, ['#ffb0a0', '#ff2020']), null); }
  });
  if (tipo === 'ponte') return hd(20, 12, U => {
    U.rect(0, 9, 20, 3, U.lin(0, 9, 0, 12, ['#5a9ad8', '#2a5a98']), null, 0, 0);
    U.g.beginPath(); U.g.moveTo(2, 12); U.g.lineTo(2, 6); U.g.quadraticCurveTo(10, 0.5, 18, 6); U.g.lineTo(18, 12); U.g.closePath(); U.fill('#120e0c', null);
    U.rect(0, 0, 20, 3.2, U.lin(0, 0, 0, 3.2, ['#a89a80', '#6a5a3a']), '#2a2010', 0.5, 0.3);
    U.assi(0, 0, 20, 3.2, 5, true, 'rgba(40,30,10,0.5)');
    for (const x of [9.2, 11.2]) U.poly([[x - 0.4, 6.4], [x + 0.4, 6.4], [x, 8]], '#ffa030', null);
    U.ell(10, 10.2, 5, 0.4, 'rgba(255,255,255,0.35)', null);
  });
  return hd(22, 16, U => {   // rovi della radura
    U.ombra(11, 15.4, 10.5, 1);
    for (const [x, y, r] of [[5, 9, 5], [12, 7, 6], [17.5, 9.5, 4.5], [9, 11.5, 5], [15, 12, 4.5]])
      U.ell(x, y, r, r * 0.8, U.rad(x, y, r, ['#5a8a3e', '#2e4a24', '#18261a']), '#0e1a0c', 0.5);
    for (let i = 0; i < 12; i++) { const x = 2 + (i * 5.3) % 18, y = 4 + (i * 3.7) % 10; U.ell(x, y, 0.7, 0.7, U.rad(x, y, 0.8, ['#c85a7a', '#6a1a3a']), '#2a0a14', 0.25); }
    for (let i = 0; i < 6; i++) U.line(3 + i * 3.2, 13 - (i % 2) * 6, 4 + i * 3.2, 12 - (i % 2) * 6, '#a8c070', 0.35);
    for (const x of [9.6, 12.4]) U.ell(x, 9.4, 0.6, 0.45, U.rad(x, 9.4, 0.7, ['#e0ffff', '#30d0ff']), null);
  });
}
