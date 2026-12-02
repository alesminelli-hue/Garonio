"""Ritaglia il pannello degli oggetti mancanti disegnato con ChatGPT (sfondo fucsia) in un atlante.

Uso: python3 tools/pannelli/taglia_pannello1.py
Legge  assets/sprites/originali/pannello_oggetti1.jpg
Scrive assets/sprites/pannello1.png e src/data/sprite_pannello1.js (nomi «q:...»)
Le caselle (y, x, larghezza, altezza) sono misurate a mano sul pannello; dentro ogni casella si tiene il disegno
più grande e i pezzi vicini, e si buttano le etichette scritte (A., G.44...).
"""
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

SRC = 'assets/sprites/originali/pannello_oggetti1.jpg'
BG = np.array([198, 77, 131])
CASELLE = {
    # chiesa
    'crocifisso': (36, 479, 69, 106), 'vetrata': (34, 569, 64, 122), 'offerte': (87, 653, 79, 74),
    'corda': (8, 762, 21, 143), 'croce': (55, 819, 56, 103), 'espositoreSantini': (76, 897, 105, 82),
    # santini (collezionabili)
    'santo1': (190, 27, 92, 128), 'santo2': (192, 144, 85, 125), 'santo3': (192, 258, 87, 125), 'santo4': (192, 371, 85, 125),
    'santo5': (192, 478, 86, 127), 'santo6': (192, 587, 83, 125), 'santo9': (192, 694, 82, 125), 'santo7': (192, 800, 82, 125),
    'santo8': (192, 905, 92, 125),
    # castello
    'arazzo': (351, 17, 172, 120), 'stendardoRosso': (352, 207, 73, 120), 'stendardoBlu': (352, 303, 76, 114),
    'camino': (344, 406, 151, 128), 'catene': (356, 585, 84, 93), 'catene2': (356, 701, 83, 114),
    'bandiera': (346, 820, 67, 126), 'trofei': (360, 905, 92, 94),
    # stalle, magazzino
    'box': (507, 25, 103, 85), 'boxParto': (514, 133, 104, 78), 'grata': (547, 242, 105, 46), 'sella': (506, 359, 84, 91),
    'secchio': (513, 462, 62, 82), 'paglia': (533, 536, 97, 61), 'cassa': (510, 638, 83, 81), 'bilancia': (506, 726, 73, 87),
    'macchia': (557, 808, 83, 34), 'buco': (506, 901, 100, 86),
    # negozi e locali
    'espositoreDolci': (633, 25, 132, 88), 'lavagnaMenu': (629, 180, 80, 96), 'lavagna': (630, 290, 107, 72),
    'banco': (645, 424, 120, 83), 'bancone': (628, 608, 165, 96),
    # fuori
    'cabina': (761, 20, 126, 227), 'cabinaRotta': (760, 184, 165, 123),
    'bancarellaVerde': (744, 354, 161, 126), 'bancarellaGialla': (744, 542, 128, 124),
    'bancarellaArancio': (743, 682, 149, 134), 'bancarellaRossa': (743, 857, 129, 125),
    'bancarellaMarrone': (879, 166, 179, 118), 'carretto': (878, 387, 138, 117), 'carretto2': (884, 566, 110, 119),
    'banchettoVendita': (874, 682, 172, 140), 'cassetta': (917, 873, 112, 82),
}


def main():
    a = np.array(Image.open(SRC).convert('RGB')).astype(int)
    d = np.sqrt(((a - BG) ** 2).sum(-1))
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    fg = d > 45
    # bordi sporchi del JPEG: rosati attaccati allo sfondo
    rosa = (r > g + 50) & (b > g + 20) & (d < 90)
    fg &= ~(rosa & ndi.binary_dilation(~fg, iterations=2))
    fg = ndi.binary_opening(fg)
    # buchi dentro i disegni (tra le gambe dei banchi): via anche lì il fucsia, pure quello sporco del JPEG
    fg &= ~((d < 75) & (r > g + 50) & (b > g + 15))
    pezzi = []
    for nome, (y, x, w, h) in CASELLE.items():
        y0, x0, y1, x1 = max(0, y - 4), max(0, x - 4), min(1024, y + h + 4), min(1024, x + w + 4)
        m = fg[y0:y1, x0:x1].copy()
        lab, n = ndi.label(ndi.binary_dilation(m, iterations=2))
        if n > 1:
            aree = ndi.sum(m, lab, range(1, n + 1))
            tieni = [i + 1 for i, s in enumerate(aree) if s >= 0.12 * aree.max()]
            m &= np.isin(lab, tieni)
        ys, xs = np.nonzero(m)
        m = m[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        rgb = a[y0 + ys.min():y0 + ys.max() + 1, x0 + xs.min():x0 + xs.max() + 1]
        rgba = np.dstack([rgb, m * 255]).astype(np.uint8)
        pezzi.append((nome, Image.fromarray(rgba, 'RGBA')))
    # atlante a scaffale
    W, x, y, hr, pos = 1024, 0, 0, 0, {}
    for nome, im in pezzi:
        if x + im.width > W: x, y, hr = 0, y + hr + 1, 0
        pos[nome] = (x, y, im.width, im.height)
        x += im.width + 1; hr = max(hr, im.height)
    out = Image.new('RGBA', (W, y + hr), (0, 0, 0, 0))
    for nome, im in pezzi: out.paste(im, pos[nome][:2])
    out.save('assets/sprites/pannello1.png', optimize=True)
    with open('src/data/sprite_pannello1.js', 'w') as f:
        f.write('// Generato da tools/pannelli/taglia_pannello1.py: non modificare a mano.\n')
        f.write('// Oggetti che mancavano (chiesa, santini, castello, stalle, negozi, mercato, cabina Enel), pannello di ChatGPT.\n')
        f.write("export const PANNELLO1_FILE = 'assets/sprites/pannello1.png';\nexport const PANNELLO1 = {\n")
        for nome, (x, y, w, h) in pos.items(): f.write(f"  'q:{nome}': [{x}, {y}, {w}, {h}],\n")
        f.write('};\n')


main()
