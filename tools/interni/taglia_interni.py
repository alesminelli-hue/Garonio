"""Ritaglia i fogli Canva degli interni in un atlante unico: pavimenti, pareti, oggetti da parete, soprammobili.

Uso: python3 tools/interni/taglia_interni.py
Legge  assets/sprites/originali/interni_{pavimenti,pareti}.jpg, interni_parete_oggetti.png, interni_soprammobili.jpg
Scrive assets/sprites/interni.png e src/data/sprite_interni.js

- pavimenti e pareti: dal campione si prende un pezzo che si ripete (periodo trovato con l'autocorrelazione,
  così piastrelle, mattoni e assi combaciano), rimpicciolito a 64 px di lato, con i bordi appena fusi;
- oggetti: sfondo tolto (grigio a tinta unita, oppure la scacchiera finta del JPEG), via le scritte, rimpiccioliti.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'fogli'))
from maschera import maschera_tinta

O = 'assets/sprites/originali/'

# ---- texture: (nome, foglio, colonna, riga) su una griglia 6 x 2 ----
PAV = ['parquetChiaro', 'parquetScuro', 'spina', 'piastrelle', 'marmo', 'scacchi',
       'cotto', 'gres', 'pietra', 'mosaico', 'moquette', 'cemento']
PAR = ['bianca', 'beige', 'azzurra', 'verde', 'floreale', 'righe',
       'mattoni', 'pietra', 'legno', 'boiserie', 'piastrelle', 'cemento']
GRIGLIA = {  # file: (bordi delle colonne, righe (y0, y1))
    'interni_pavimenti.jpg': ([0, 430, 860, 1289, 1720, 2149, 2576], [(2, 280), (361, 641)]),
    'interni_pareti.jpg': ([0, 430, 860, 1289, 1720, 2149, 2576], [(8, 286), (369, 650)]),
}
N = 64  # lato della casella

# ---- oggetti ----
PARETE = [  # interni_parete_oggetti.png, 6 x 5
    ['bachecaSughero', 'bachecaAnnunci', 'lavagna', 'lavagnaMenu', 'calendario', 'orologio'],
    ['posterCinema', 'posterMusica', 'posterPaesaggio', 'quadroFiori', 'quadroAstratto', 'foto'],
    ['insegnaCaffe', 'insegnaNegozio', 'insegnaPizza', 'cartelloUscita', 'cartelloServizi', 'freccia'],
    ['applique', 'lampadaIndustriale', 'lanterna', 'neon', 'portacandele', 'faretto'],
    ['specchioOvale', 'mensola', 'mappa', 'appendiabiti', 'portachiavi', 'pendolo'],
]
RIGHE_PARETE = [(18, 262), (300, 560), (598, 832), (862, 1100), (1140, 1458)]
SOPRA = [  # interni_soprammobili.jpg, 6 x 3
    ['pendoletta', 'mappamondo', 'portagioie', 'candela', 'campana', 'pallaNeve'],
    ['felce', 'piantaFiori', 'bonsai', 'libri', 'quadroOro', 'carillon'],
    ['cannocchiale', 'abatjour', 'fruttiera', 'cesto', 'baule', 'grammofono'],
]
RIGHE_SOPRA = [(0, 258), (258, 530), (530, 817)]
SCALA = 0.14
# arredi grandi (fogli 3 x 3, sfondo a tinta unita): stalle, bar e negozio, officina e palestra, night
ARREDI = {
    'interni_stalle.png': [['boxMaiali', 'mangiatoia', 'sacchiGrano'], ['boxVuoto', 'armadiettoMedico', 'rotoballa'],
                           ['rastrelliera', 'armadiettiVerdi', 'bidoni']],
    'interni_bar_negozio.png': [['bancoCaffe', 'vetrinaDolci', 'tavoloCarte'], ['biliardo', 'slot', 'scaffaleBottiglie'],
                                ['registratore', 'scaffaleMerce', 'usato']],
    'interni_officina_palestra.png': [['ponteAuto', 'carrelloAttrezzi', 'bancoMorsa'], ['mola', 'gomme', 'pancaPesi'],
                                      ['tapis', 'sacco', 'manubri']],
    'interni_night.png': [['palco', 'divanoViola', 'banconeNeon'], ['jukebox', 'discoBall', 'tavolinoAlto'],
                          ['tenda', 'consolle', 'cordone']],
}
SCALA_ARREDI = 0.17


def periodo(v, lo, hi):
    """miglior periodo di un segnale 1D (media sulle righe) tra lo e hi: minima differenza tra v e v spostato"""
    best, bp = 1e18, hi
    for p in range(lo, hi + 1):
        d = np.mean((v[p:] - v[:-p]) ** 2)
        if d < best * 0.97: best, bp = d, p
    return bp


def casella(rgb):
    """pezzo ripetibile del campione"""
    h, w = rgb.shape[:2]
    g = rgb.mean(-1)
    px = periodo(g, int(w * 0.55), w - 4) if False else None
    # periodo in x: confronto colonne; in y: confronto righe
    colx = g.T  # w x h
    rowy = g
    px = periodo(colx, int(min(w, h) * 0.6), min(w, h) - 8)
    py = periodo(rowy, int(min(w, h) * 0.6), min(w, h) - 8)
    x0, y0 = (w - px) // 2, (h - py) // 2
    pezzo = rgb[y0:y0 + py, x0:x0 + px].astype(float)
    # bordi fusi: a 3/4 del bordo prende il pezzo spostato di mezzo giro
    B = np.roll(pezzo, (py // 2, px // 2), (0, 1))
    tx = np.minimum(np.arange(px), px - 1 - np.arange(px)) / (px * 0.08)
    ty = np.minimum(np.arange(py), py - 1 - np.arange(py)) / (py * 0.08)
    w8 = np.clip(np.minimum.outer(ty, tx), 0, 1)[..., None] * 0.5 + 0.5
    C = pezzo * w8 + B * (1 - w8)
    M = round(N * py / px)
    im = Image.fromarray(np.clip(C, 0, 255).astype(np.uint8)).resize((N, M), Image.BOX)
    out = np.zeros((M, N, 4), np.uint8); out[..., :3] = np.array(im); out[..., 3] = 255
    return out


def maschera_scacchi(a):
    """sfondo a scacchiera grigia finta (JPEG): pixel chiari e poco saturi collegati al bordo"""
    mx, mn = a.max(-1), a.min(-1)
    cand = (mx - mn < 22) & (mx > 150)
    lab, n = ndi.label(cand)
    tocca = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(tocca))
    return ~bg


def ritaglia(a, m, r):
    x0, y0, x1, y1 = r
    rgb, al = a[y0:y1, x0:x1].astype(float), m[y0:y1, x0:x1].copy()
    al = ndi.binary_opening(al, iterations=1)
    lab, n = ndi.label(ndi.binary_dilation(al, iterations=2))
    if n > 1:
        aree = ndi.sum(al, lab, range(1, n + 1))
        ok = [i + 1 for i, s in enumerate(aree) if s >= 0.15 * aree.max()]
        al &= np.isin(lab, ok)
    al = ndi.binary_fill_holes(al) if False else al
    ys, xs = np.nonzero(al)
    return rgb[ys.min():ys.max() + 1, xs.min():xs.max() + 1], al[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(float)


def rimpicciolisci(rgb, al, W, H):
    pm = np.dstack([rgb * al[..., None], al * 255])
    im = Image.fromarray(np.clip(pm, 0, 255).astype(np.uint8), 'RGBA').resize((W, H), Image.BOX)
    o = np.array(im).astype(float)
    A = o[..., 3] / 255
    col = o[..., :3] / np.maximum(A, 1e-6)[..., None]
    out = np.zeros((H, W, 4), np.uint8)
    out[..., :3] = np.clip(col, 0, 255)
    out[..., 3] = (A >= 0.5) * 255
    return out


def main():
    pezzi = []
    for file, nomi, pref in [('interni_pavimenti.jpg', PAV, 'pav:'), ('interni_pareti.jpg', PAR, 'par:')]:
        a = np.array(Image.open(O + file).convert('RGB')).astype(int)
        cols, righe = GRIGLIA[file]
        for i, nome in enumerate(nomi):
            c, r = i % 6, i // 6
            x0, x1 = cols[c] + 10, cols[c + 1] - 10
            y0, y1 = righe[r][0] + 8, righe[r][1] - 8
            pezzi.append((pref + nome, casella(a[y0:y1, x0:x1])))
    # oggetti da parete: sfondo grigio a tinta unita
    a = np.array(Image.open(O + 'interni_parete_oggetti.png').convert('RGB')).astype(int)
    m = maschera_tinta(a, soglia=30)
    W = a.shape[1]
    for r, riga in enumerate(PARETE):
        for c, nome in enumerate(riga):
            rgb, al = ritaglia(a, m, (c * W // 6, RIGHE_PARETE[r][0], (c + 1) * W // 6, RIGHE_PARETE[r][1]))
            w = max(2, round(al.shape[1] * SCALA)); h = max(2, round(al.shape[0] * SCALA))
            pezzi.append(('w:' + nome, rimpicciolisci(rgb, al, w, h)))
    # soprammobili: scacchiera finta
    a = np.array(Image.open(O + 'interni_soprammobili.jpg').convert('RGB')).astype(int)
    m = maschera_scacchi(a)
    W = a.shape[1]
    for r, riga in enumerate(SOPRA):
        for c, nome in enumerate(riga):
            rgb, al = ritaglia(a, m, (c * W // 6 + 4, RIGHE_SOPRA[r][0] + 2, (c + 1) * W // 6 - 4, RIGHE_SOPRA[r][1] - 2))
            w = max(2, round(al.shape[1] * SCALA * 1.06)); h = max(2, round(al.shape[0] * SCALA * 1.06))
            pezzi.append(('d:' + nome, rimpicciolisci(rgb, al, w, h)))
    # arredi grandi: maschera calcolata cella per cella (lo sfondo cambia un po' da una cella all'altra)
    for file, griglia in ARREDI.items():
        a = np.array(Image.open(O + file).convert('RGB')).astype(int)
        H, W = a.shape[:2]
        for r, riga in enumerate(griglia):
            for c, nome in enumerate(riga):
                x0, y0, x1, y1 = c * W // 3 + 12, r * H // 3 + 12, (c + 1) * W // 3 - 12, (r + 1) * H // 3 - 12
                cella = a[y0:y1, x0:x1]
                m = maschera_tinta(cella, soglia=28)
                rgb, al = ritaglia(cella, m, (0, 0, cella.shape[1], cella.shape[0]))
                w = max(2, round(al.shape[1] * SCALA_ARREDI)); h = max(2, round(al.shape[0] * SCALA_ARREDI))
                pezzi.append(('a:' + nome, rimpicciolisci(rgb, al, w, h)))
    # impacchetta a scaffali
    LARGO = 1024
    ordine = sorted(pezzi, key=lambda p: -p[1].shape[0])
    x = y = riga = 0; pos = {}
    for nome, img in ordine:
        h, w = img.shape[:2]
        if x + w > LARGO: x, y, riga = 0, y + riga + 1, 0
        pos[nome] = (x, y, w, h); x += w + 1; riga = max(riga, h)
    H = y + riga + 1
    atl = np.zeros((H, LARGO, 4), np.uint8)
    for nome, img in pezzi:
        x, y, w, h = pos[nome]; atl[y:y + h, x:x + w] = img
    Image.fromarray(atl, 'RGBA').save('assets/sprites/interni.png', optimize=True)
    righe = [f"  '{n}': [{', '.join(map(str, pos[n]))}]," for n, _ in pezzi]
    js = ("// Generato da tools/interni/taglia_interni.py: non modificare a mano.\n"
          "// nome: [x, y, w, h]. pav: pavimenti e par: pareti (caselle ripetibili da 64 px di lato),\n"
          "// w: oggetti da parete, d: soprammobili, a: arredi grandi (stalle, bar e negozio, officina e palestra, night).\n"
          "export const INTERNI_FILE = 'assets/sprites/interni.png';\n"
          "export const INTERNI_SPRITE = {\n" + "\n".join(righe) + "\n};\n")
    open('src/data/sprite_interni.js', 'w').write(js)
    print('atlante', LARGO, 'x', H, 'pezzi', len(pezzi))


main()
