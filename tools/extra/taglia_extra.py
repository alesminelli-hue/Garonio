"""Ritaglia i fogli Canva di mezzi, trattori, attrezzi, bottino, segnaposti e collezionabili in un atlante.

Uso: python3 tools/extra/taglia_extra.py            (scrive assets/sprites/extra.png e src/data/sprite_extra.js)
     python3 tools/extra/taglia_extra.py trova FOGLIO  (stampa i riquadri trovati nel foglio, per scrivere VOCI)
Legge  assets/sprites/originali/extra_*.png|jpg

Ogni voce: nome -> (foglio, riquadro nel foglio, larghezza finale in pixel del gioco [, altezza massima]).
Scale: mezzi e attrezzi 20 px a casella (come src/vehicle_sprites.js), icone 32 px (menu J), oggetti a terra
alla misura dei disegni via codice che sostituiscono.
"""
import sys, os, json
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

O = 'assets/sprites/originali/'
# nome: (file, tipo di sfondo, soglia)
FOGLI = {
    'auto': ('extra_auto.png', 'viola', 40),
    'strada': ('extra_strada.png', 'tinta', 30),
    'trattori': ('extra_trattori.png', 'tinta', 30),
    'attrezzi': ('extra_attrezzi.png', 'tinta', 30),
    'loot': ('extra_loot.png', 'erba', 0),
    'segni': ('extra_segnaposti.png', 'tinta', 30),
    'coll': ('extra_collezionabili.jpg', 'tinta', 34),
}


def sfondo(a, tipo, soglia):
    """True dove c'è il disegno. Lo sfondo si toglie solo dove è collegato al bordo del foglio."""
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    if tipo == 'erba':   # prato con ciuffi e trifogli: tutto quello che è verde
        cand = (g > r + 12) & (g > b + 20)
    else:
        bordo = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
        bg = np.median(bordo, 0)
        d = np.sqrt(((a - bg) ** 2).sum(-1))
        lum, lb = a.sum(-1), bg.sum()
        v = a / np.maximum(a.max(-1, keepdims=True), 1)
        vb = bg / max(bg.max(), 1)
        # ombre: stessa tinta dello sfondo, più scure (mai più chiare: il bianco dei furgoni resta)
        ombra = (np.abs(v - vb).sum(-1) < 0.10) & (lum < lb - 10) & (lum > 0.5 * lb)
        cand = (d < soglia) | ombra
        if tipo == 'viola':
            cand |= (r > g + 30) & (b > g + 30)
    lab, n = ndi.label(cand)
    tocca = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    return ~np.isin(lab, list(tocca))


def trova(nome):
    f, tipo, s = FOGLI[nome]
    a = np.array(Image.open(O + f).convert('RGB')).astype(int)
    m = ndi.binary_opening(sfondo(a, tipo, s), iterations=1)
    lab, n = ndi.label(ndi.binary_dilation(m, iterations=4))
    out = []
    for i, sl in enumerate(ndi.find_objects(lab)):
        area = (m[sl] & (lab[sl] == i + 1)).sum()
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if area < 300 or min(w, h) < 12: continue
        out.append((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop))
    out.sort(key=lambda r: (r[1] // 60, r[0]))
    for r in out: print(r)


def ritaglia(a, m, r):
    x0, y0, x1, y1 = r
    rgb, al = a[y0:y1, x0:x1].astype(float), m[y0:y1, x0:x1].copy()
    lab, n = ndi.label(ndi.binary_dilation(al, iterations=2))
    if n > 1:   # via i pezzetti dei disegni vicini, le righe della griglia e i brillantini staccati
        aree = ndi.sum(al, lab, range(1, n + 1))
        al &= np.isin(lab, [i + 1 for i, s in enumerate(aree) if s >= 0.04 * aree.max()])
    ys, xs = np.nonzero(al)
    return rgb[ys.min():ys.max() + 1, xs.min():xs.max() + 1], al[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(float)


def rimpicciolisci(rgb, al, W, H):
    pm = np.dstack([rgb * al[..., None], al * 255])
    o = np.array(Image.fromarray(np.clip(pm, 0, 255).astype(np.uint8), 'RGBA').resize((W, H), Image.BOX)).astype(float)
    A = o[..., 3] / 255
    out = np.zeros((H, W, 4), np.uint8)
    out[..., :3] = np.clip(o[..., :3] / np.maximum(A, 1e-6)[..., None], 0, 255)
    out[..., 3] = (A >= 0.5) * 255
    return out


def contorno(px, col=(26, 20, 32)):
    """Contorno scuro di un pixel attorno al disegno, come gli sprite via codice."""
    al = px[..., 3] > 0
    bordo = ndi.binary_dilation(al) & ~al
    px[bordo] = (*col, 255)
    return px


V = {}
def voce(nome, foglio, r, w, hmax=None, bordo=True): V[nome] = (foglio, r, w, hmax, bordo)

# ---- traffico (di lato verso destra; davanti e dietro per il futuro) ----
for i, n in enumerate(['autoRossa', 'autoBianca', 'autoBlu', 'fuoristrada']):
    y = [(35, 181), (202, 365), (390, 547), (566, 742)][i]
    xs = [(175, 547), (572, 790), (881, 1092)]
    w = [90, 90, 100, 88][i]
    voce(f'x:{n}Lato', 'auto', (xs[0][0], y[0], xs[0][1], y[1]), w)
    voce(f'x:{n}Davanti', 'auto', (xs[1][0], y[0], xs[1][1], y[1]), round(w * 0.56))
    voce(f'x:{n}Dietro', 'auto', (xs[2][0], y[0], xs[2][1], y[1]), round(w * 0.56))
voce('x:apeLato', 'strada', (179, 22, 431, 178), 64); voce('x:apeDavanti', 'strada', (614, 22, 745, 182), 34)
voce('x:apeDietro', 'strada', (984, 22, 1120, 178), 36)
voce('x:cisternaLato', 'strada', (82, 197, 537, 377), 150); voce('x:cisternaDavanti', 'strada', (588, 198, 769, 376), 60)
voce('x:cisternaDietro', 'strada', (971, 198, 1133, 376), 54)
voce('x:furgoneLato', 'strada', (150, 395, 462, 552), 96); voce('x:furgoneDavanti', 'strada', (590, 395, 768, 552), 52)
voce('x:furgoneDietro', 'strada', (976, 395, 1128, 552), 46)
voce('x:corrieraLato', 'strada', (66, 563, 542, 746), 160); voce('x:corrieraDavanti', 'strada', (590, 563, 768, 746), 58)
voce('x:corrieraDietro', 'strada', (966, 563, 1136, 746), 56)
# ---- trattori (tela 76x68 di lato, 56x68 davanti e dietro: src/vehicle_sprites.js) ----
voce('x:trattoreRossoLato', 'trattori', (10, 110, 236, 312), 76, 68); voce('x:trattoreRossoDavanti', 'trattori', (488, 105, 645, 312), 56, 68)
voce('x:trattoreRossoDietro', 'trattori', (915, 128, 1121, 312), 56, 68)
voce('x:trattoreVerdeLato', 'trattori', (4, 450, 236, 660), 76, 68); voce('x:trattoreVerdeDavanti', 'trattori', (474, 452, 660, 662), 56, 68)
voce('x:trattoreVerdeDietro', 'trattori', (915, 452, 1121, 662), 56, 68)
# ---- attrezzi dei trattori (lato col gancio a destra, come src/hd/mezzi.js) ----
for i, (n, w, wf) in enumerate([('aratro', 52, 34), ('seminatrice', 56, 50), ('falciatrice', 58, 52), ('turbina', 52, 36), ('rimorchio', 58, 36)]):
    y = [(8, 158), (162, 302), (326, 440), (456, 596), (604, 758)][i]
    voce(f'x:{n}Lato', 'attrezzi', (120, y[0], 445, y[1]), w)
    voce(f'x:{n}Davanti', 'attrezzi', (555, y[0], 805, y[1]), wf)
    voce(f'x:{n}Dietro', 'attrezzi', (955, y[0], 1215, y[1]), wf)
# ---- bottino a terra e nel menu (icone 32x32 di src/sprite_loot.js) ----
for n, r in [('soldi', (90, 92, 314, 333)), ('forziere', (381, 86, 667, 340)), ('pozione', (753, 89, 929, 341)),
             ('pepita', (1053, 122, 1256, 329)), ('zappa', (402, 400, 659, 657)), ('vestiti', (61, 414, 343, 667)),
             ('regalo', (732, 416, 966, 666)), ('stella', (1049, 419, 1272, 653))]:
    voce('x:' + n, 'loot', r, 30, 30)
# ---- segnaposti del parco, della pesca e dei nidi (src/sprite_parco.js) ----
for n, r, w, h in [('cartello', (40, 66, 300, 348), 22, 24), ('carriola', (376, 73, 655, 334), 28, 22), ('ceppo', (701, 104, 989, 346), 24, 20),
                   ('nidoUova', (1046, 104, 1324, 336), 22, 18), ('nidoVuoto', (40, 458, 301, 675), 22, 18), ('cuore', (420, 448, 590, 619), 12, 12),
                   ('galleggiante', (707, 459, 982, 687), 22, 18), ('panchina', (1027, 432, 1333, 682), 34, 28)]:
    voce('x:' + n, 'segni', r, w, h)
# ---- collezionabili (tappi, figurine, nani da giardino) e icone delle armi ----
C = [(20, 9, 122, 148), (159, 8, 261, 148), (297, 8, 399, 148), (435, 8, 538, 148), (565, 11, 673, 149), (726, 11, 804, 148),
     (863, 10, 937, 150), (986, 10, 1075, 149), (1120, 27, 1232, 134), (1259, 27, 1370, 133), (1397, 27, 1510, 132), (1536, 27, 1649, 134),
     (20, 165, 122, 304), (159, 165, 261, 304), (297, 165, 400, 304), (435, 165, 538, 304), (575, 164, 671, 303), (719, 171, 811, 303),
     (855, 169, 947, 304), (986, 166, 1078, 304), (1120, 182, 1232, 288), (1259, 182, 1370, 289), (1397, 182, 1510, 289), (1536, 182, 1648, 288),
     (20, 321, 122, 460), (159, 321, 261, 460), (297, 321, 400, 460), (453, 331, 520, 461), (571, 322, 665, 460), (727, 322, 802, 462),
     (864, 322, 953, 461), (1000, 323, 1077, 461), (1121, 336, 1231, 447), (1259, 336, 1368, 450), (1407, 335, 1504, 449), (1532, 334, 1649, 451),
     (159, 477, 261, 616), (297, 477, 399, 616), (449, 477, 525, 617), (575, 478, 671, 615), (714, 477, 802, 617), (847, 495, 956, 601),
     (984, 495, 1094, 601), (1121, 495, 1231, 601), (1254, 486, 1375, 608), (1397, 500, 1513, 601), (1542, 517, 1645, 582)]
NOMI = ['figOro1', 'figGialla', 'figBlu1', 'figRossa1', 'gnomoPala1', 'gnomoBlu1', 'gnomoVerde1', 'gnomoSaluta1', 'tappoRosso', 'tappoBlu', 'tappoFulmine', 'tappoTrofeo',
        'figOro2', 'figBlu2', 'figRossa2', 'figRossa3', 'gnomoPala2', 'gnomoSeduto1', 'gnomoSeduto2', 'gnomoSaluta2', 'tappoCastello', 'tappoOro', 'tappoArgento', 'tappoAstra',
        'figOro3', 'figBlu3', 'figRossa4', 'gnomoBlu2', 'gnomoPala3', 'gnomoRosso1', 'gnomoSaluta3', 'gnomoGiallo', 'spada', 'mazza', 'fionda', 'forcone',
        'figBlu4', 'figRossa5', 'gnomoRosso2', 'gnomoSeduto3', 'gnomoSaluta4', 'tappoOro2', 'tappoArgento2', 'tappoRosso2', 'tridente', 'ascia', 'pistola']
for n, r in zip(NOMI, C):
    pad = (r[0] - 4, r[1] - 4, r[2] + 4, r[3] + 4)
    if n.startswith('fig'): voce('x:' + n, 'coll', pad, 18, 24)
    elif n.startswith('gnomo'): voce('x:' + n, 'coll', pad, 18, 24)
    elif n.startswith('tappo'): voce('x:' + n, 'coll', pad, 18, 18)
    else: voce('x:' + n, 'coll', pad, 30, 30)


def main():
    fogli, pezzi = {}, []
    for nome, (f, r, w, hmax, bordo) in V.items():
        if f not in fogli:
            file, tipo, s = FOGLI[f]
            a = np.array(Image.open(O + file).convert('RGB')).astype(int)
            fogli[f] = (a, ndi.binary_opening(sfondo(a, tipo, s), iterations=1))
        a, m = fogli[f]
        rgb, al = ritaglia(a, m, r)
        h0, w0 = al.shape
        k = w / w0
        if hmax and h0 * k > hmax: k = hmax / h0
        W, H = max(1, round(w0 * k)), max(1, round(h0 * k))
        pezzi.append((nome, rimpicciolisci(rgb, al, W, H)))
    # scaffali: dal più alto al più basso, righe da 512 px
    pezzi.sort(key=lambda p: -p[1].shape[0])
    LARGH, x, y, hr, pos = 512, 0, 0, 0, {}
    for nome, px in pezzi:
        h, w = px.shape[:2]
        if x + w > LARGH: x, y, hr = 0, y + hr + 1, 0
        pos[nome] = (x, y, w, h); x += w + 1; hr = max(hr, h)
    atl = np.zeros((y + hr, LARGH, 4), np.uint8)
    for nome, px in pezzi:
        x, y, w, h = pos[nome]; atl[y:y + h, x:x + w] = px
    Image.fromarray(atl, 'RGBA').save('assets/sprites/extra.png', optimize=True)
    righe = [f"  '{n}': [{', '.join(map(str, pos[n]))}]," for n in V]
    open('src/data/sprite_extra.js', 'w').write(
        "// Generato da tools/extra/taglia_extra.py: non modificare a mano.\n// nome: [x, y, w, h]\n"
        "export const EXTRA_FILE = 'assets/sprites/extra.png';\nexport const EXTRA = {\n" + '\n'.join(righe) + '\n};\n')
    print(len(V), 'sprite, atlante', atl.shape[1], 'x', atl.shape[0])


if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[1] == 'trova': trova(sys.argv[2])
    else: main()
