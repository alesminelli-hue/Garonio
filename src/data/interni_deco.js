// Oggetti in più negli interni, dai fogli Canva (src/hd/interni_atlante.js): orologi, lampade, quadri, piante,
// soprammobili. Si aggiungono ai mobili di src/data/interni.js e src/data/dentro.js (src/interni.js, _costruisci).
// Coordinate locali della stanza, in unità (Garonio è alto 2,3). Nessuno ha una zona: sono solo arredo.
//   P(nome, x, y, w)          appeso al muro di fondo, x = bordo sinistro, y = altezza da terra
//   T(nome, x, z, w, d)       per terra (ingombra)
//   S(nome, x, z, d, y, w)    appoggiato su un mobile (x, z, d del mobile sotto, y = sua altezza)
const P = (foglio, x, y, w) => ({ tipo: 'deco', parete: true, foglio, x, y, w, h: w * 2 });
const T = (foglio, x, z, w, d = 0.5) => ({ tipo: 'deco', foglio, x, z, w, d, h: w * 2 });
const S = (foglio, x, z, d, y, w) => ({ tipo: 'deco', sopra: true, foglio, x, z, d: d + 0.04, y: y + d * 0.35, w, h: w * 2 });

export const DECO = {
  casa: [
    // camera
    P('w:orologio', 4.45, 3.1, 0.55), S('d:abatjour', 2.85, 0.25, 0.6, 0.65, 0.5),
    // soggiorno
    P('w:quadroFiori', 9.75, 2.2, 1.1), P('w:applique', 8.5, 2.3, 0.45), P('w:foto', 12.0, 2.7, 0.7),
    P('w:applique', 15.0, 2.4, 0.45),
    // cucina
    P('w:lampadaIndustriale', 17.8, 2.6, 0.8), P('w:orologio', 21.9, 2.4, 0.55), P('w:calendario', 24.4, 1.7, 0.55),
    S('d:fruttiera', 22.25, 3.2, 1.2, 0.8, 0.55),
    // ufficio del Gigante
    P('w:mappa', 27.35, 1.5, 1.0), P('w:orologio', 29.7, 2.9, 0.5), S('d:mappamondo', 27.0, 1.6, 1.0, 0.8, 0.45),
    S('d:abatjour', 28.6, 1.6, 1.0, 0.8, 0.45), T('d:felce', 25.2, 5.7, 0.9, 0.5),
    // cantina
    P('w:lanterna', 32.3, 2.2, 0.45), P('w:lanterna', 37.95, 1.7, 0.45), T('d:baule', 38.6, 4.6, 1.0, 0.6),
    T('d:cesto', 32.4, 5.4, 0.7, 0.5),
  ],
  officina: [
    P('w:orologio', 0.9, 3.0, 0.55), P('w:lampadaIndustriale', 3.9, 3.1, 0.8), P('w:lampadaIndustriale', 10.0, 3.1, 0.8),
    P('w:lampadaIndustriale', 14.4, 3.3, 0.8), P('w:calendario', 10.15, 1.9, 0.6),
  ],
  maiali: [
    P('w:lampadaIndustriale', 5.6, 3.0, 0.8), P('w:lampadaIndustriale', 12.2, 3.0, 0.8), P('w:lampadaIndustriale', 21.0, 3.0, 0.8),
    P('w:calendario', 16.9, 1.9, 0.6), P('w:lavagna', 10.6, 1.5, 1.1),
  ],
  bar: [
    P('w:orologio', 10.15, 2.6, 0.6), P('w:neon', 6.9, 2.7, 1.2), P('w:quadroAstratto', 15.0, 1.6, 0.9),
    P('w:lampadaIndustriale', 17.4, 2.8, 0.7), P('w:cartelloServizi', 18.45, 3.0, 0.8),
  ],
  magazzino: [
    P('w:lampadaIndustriale', 3.0, 3.3, 0.8), P('w:lampadaIndustriale', 11.0, 3.3, 0.8), P('w:orologio', 8.25, 3.2, 0.55),
  ],
  chiesa: [
    P('w:portacandele', 4.3, 2.6, 0.45), P('w:portacandele', 8.3, 2.6, 0.45), P('d:quadroOro', 15.6, 1.8, 1.0),
    P('w:orologio', 13.8, 3.5, 0.55),
  ],
  castello: [
    // atrio d'armi
    P('w:portacandele', 1.0, 2.9, 0.45), P('w:portacandele', 8.6, 2.9, 0.45), P('w:lanterna', 3.0, 3.4, 0.5), P('w:lanterna', 6.5, 3.4, 0.5),
    T('d:baule', 8.3, 5.6, 1.1, 0.6),
    // sala del trono
    P('w:portacandele', 11.0, 3.2, 0.45), P('w:pendolo', 19.0, 3.7, 0.6),
    // sala dei banchetti
    P('w:pendolo', 20.5, 1.6, 0.75), P('d:quadroOro', 21.8, 2.1, 1.3), P('w:applique', 23.5, 2.6, 0.45), P('w:applique', 25.0, 2.6, 0.45),
    S('d:grammofono', 24.4, 0.3, 0.6, 1.0, 0.6), T('d:felce', 26.0, 0.3, 0.9, 0.5),
    // biblioteca
    P('w:mappa', 29.45, 1.3, 1.1), P('w:applique', 29.75, 2.7, 0.45), S('d:mappamondo', 28.8, 3.6, 0.9, 0.8, 0.5),
    S('d:candela', 30.2, 3.6, 0.9, 0.8, 0.3), T('d:cannocchiale', 31.7, 6.9, 1.0, 0.5), T('d:libri', 27.5, 6.6, 0.7, 0.5),
    // segrete
    P('w:lanterna', 35.0, 2.3, 0.5), T('d:cesto', 37.0, 5.6, 0.7, 0.5),
  ],
  farmacia: [P('w:orologio', 11.2, 2.4, 0.55)],
  dottore: [
    P('w:quadroFiori', 4.8, 1.5, 1.0), P('w:orologio', 2.35, 2.6, 0.5), P('w:foto', 9.0, 1.7, 0.7), P('w:calendario', 10.2, 1.6, 0.55),
  ],
  palestra: [P('w:orologio', 7.6, 2.7, 0.6), P('w:posterMusica', 1.0, 1.6, 0.9), P('w:cartelloServizi', 14.0, 3.0, 0.8)],
  pizzeria: [P('w:insegnaPizza', 12.2, 2.2, 0.8), P('w:orologio', 2.75, 2.8, 0.5), P('w:applique', 6.95, 2.2, 0.45)],
  kebab: [P('w:orologio', 0.4, 2.3, 0.55), P('w:neon', 6.1, 2.7, 1.2)],
  meccanico: [P('w:lampadaIndustriale', 6.5, 3.2, 0.8), P('w:lampadaIndustriale', 9.0, 3.2, 0.8), P('w:orologio', 14.6, 2.9, 0.55)],
  municipio: [
    P('w:orologio', 8.0, 1.3, 0.6), P('w:quadroAstratto', 5.9, 1.3, 0.9), P('w:mappa', 9.3, 1.2, 1.1), P('w:applique', 15.4, 2.2, 0.45),
  ],
  tabacchi: [P('w:orologio', 4.3, 2.6, 0.55), P('w:calendario', 5.0, 2.0, 0.55)],
  alimentari: [P('w:insegnaNegozio', 8.3, 2.0, 0.9), P('w:orologio', 6.6, 3.0, 0.55), P('w:calendario', 11.3, 1.6, 0.55)],
  fienile: [P('w:lanterna', 7.6, 2.2, 0.5), P('w:lanterna', 1.0, 2.6, 0.5), P('w:appendiabiti', 8.6, 1.5, 0.9)],
  'casa-rosa': [P('w:applique', 2.2, 2.2, 0.45)],
  'casa-azzurra': [P('w:quadroFiori', 3.6, 2.0, 1.0), P('w:orologio', 5.7, 2.3, 0.55), P('w:foto', 10.0, 1.6, 0.6)],
  'cascina-patata': [P('w:orologio', 2.9, 2.4, 0.55), P('w:calendario', 0.3, 1.6, 0.55), P('w:lanterna', 11.0, 2.0, 0.45)],
  'cascina-postino': [P('w:orologio', 4.0, 2.4, 0.55), P('w:posterPaesaggio', 4.8, 1.4, 0.9), P('w:portachiavi', 11.2, 1.5, 0.3)],
  'ranch-frank': [P('w:lanterna', 2.8, 2.2, 0.45), P('w:posterCinema', 10.4, 1.5, 0.8), P('w:orologio', 8.9, 2.8, 0.55)],
  'cascina-oglio': [P('w:orologio', 7.6, 2.4, 0.55), P('w:quadroFiori', 0.8, 2.5, 1.0), P('w:foto', 8.3, 1.3, 0.6)],
  consorzio: [P('w:lampadaIndustriale', 3.0, 3.4, 0.8), P('w:lampadaIndustriale', 12.0, 3.4, 0.8), P('w:orologio', 15.1, 2.0, 0.55)],
  'casotto-guardie': [P('w:mappa', 3.0, 1.3, 1.2), P('w:orologio', 4.6, 2.4, 0.55)],
  stalla: [P('w:lanterna', 1.4, 2.2, 0.45), P('w:lanterna', 7.4, 2.2, 0.45), P('w:lanterna', 12.6, 2.2, 0.45)],
  capannone2: [P('w:lampadaIndustriale', 3.4, 3.0, 0.8), P('w:lampadaIndustriale', 10.5, 3.0, 0.8)],
  'salici-casa': [P('w:orologio', 3.0, 2.4, 0.55), P('w:quadroFiori', 4.2, 1.5, 1.0), P('w:foto', 8.6, 1.6, 0.6)],
  'salici-porcilaia': [P('w:lampadaIndustriale', 6.9, 3.0, 0.8), P('w:lampadaIndustriale', 13.0, 3.0, 0.8)],
  'salici-stalla': [P('w:lanterna', 2.0, 2.2, 0.45), P('w:lanterna', 8.6, 2.2, 0.45)],
  'salici-pollaio': [P('w:lanterna', 5.7, 2.0, 0.45)],
  paradiso: [P('w:neon', 8.4, 2.8, 1.2), P('w:faretto', 12.8, 2.6, 0.5), P('w:faretto', 11.2, 2.6, 0.5)],
};
