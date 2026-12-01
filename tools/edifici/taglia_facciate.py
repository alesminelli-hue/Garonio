"""Ritaglia le facciate in pixel art degli edifici (Canva, sfondo magenta) in un atlante.

Uso: python3 tools/edifici/taglia_facciate.py
Legge  assets/sprites/originali/facciate/*.jpg|png
Scrive assets/sprites/facciate.png e src/data/sprite_facciate.js

Ogni facciata è un disegno frontale dell'edificio intero (tetto e insegna compresi): il gioco la mette in piedi
sul fronte dell'impronta, senza muri laterali né tetto 3D (src/world.js, _modelloEdificio).
Per ognuna: il riquadro nel foglio e la larghezza sulla mappa in caselle (le porte alte circa 2,3 caselle,
Garonio è alto 2). L'atlante tiene circa PPU pixel per casella.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'fogli'))
from maschera import maschera, maschera_tinta

O = 'assets/sprites/originali/facciate/'
PPU = 40

# nome -> (foglio, (y0, x0, y1, x1), larghezza sulla mappa, porta: frazione della larghezza dove sta la porta[, opzioni])
#   opzioni: tinta = sfondo tolto solo se collegato al bordo (per i disegni viola/rosa come il night)
#            via = riquadri del foglio da cancellare (didascalie attaccate al tetto)
FACCIATE = {
    # il paese (foglio piccolo, 16 facciate)
    'farmacia': ('paese.jpg', (13, 200, 196, 383), 5.8, 0.72),
    'studio': ('paese.jpg', (7, 390, 196, 563), 5.6, 0.5),
    'pizzeria': ('paese.jpg', (7, 573, 196, 765), 6, 0.78),
    'kebab': ('paese.jpg', (28, 778, 196, 958), 5.6, 0.68),
    'night': ('paese.jpg', (9, 970, 197, 1159), 6, 0.48, {'tinta': 70}),
    'bubetto': ('paese.jpg', (209, 10, 398, 214), 6.4, 0.6),
    'tabacchi': ('paese.jpg', (210, 221, 398, 396), 5.6, 0.25),
    'alimentari': ('paese.jpg', (210, 403, 397, 574), 5.6, 0.8),
    'municipio': ('paese.jpg', (200, 584, 398, 758), 5.8, 0.5),
    'consorzio': ('paese.jpg', (210, 764, 398, 969), 6.6, 0.42),
    'potato': ('paese.jpg', (207, 978, 403, 1161), 5.8, 0.33),
    'postman': ('paese.jpg', (404, 24, 610, 264), 7.2, 0.5),
    'ranch': ('paese.jpg', (409, 278, 608, 507), 7, 0.5),
    # castello e chiesa grandi
    'castello': ('castello_chiesa.jpg', (11, 14, 759, 810), 11.5, 0.5),
    'chiesa': ('castello_chiesa.jpg', (10, 804, 759, 1360), 8, 0.43),
    # case e oggetti
    'casa-mattoni': ('case_oggetti.jpg', (12, 6, 526, 470), 6.8, 0.36),
    'casa-blu': ('case_oggetti.jpg', (12, 491, 525, 915), 6.8, 0.75),
    'casa-portico': ('case_oggetti.jpg', (23, 934, 526, 1359), 7, 0.5),
    'vendesi': ('case_oggetti.jpg', (557, 35, 750, 228), 1.8, 0.5),
    # negozi grandi
    'bar': ('negozi.png', (204, 20, 605, 536), 6, 0.69),
    'zeno': ('negozi.png', (138, 565, 605, 1092), 7.6, 0.47),
    'palestra': ('negozi.png', (174, 1123, 606, 1663), 7.2, 0.86),
    'fuel': ('negozi.png', (73, 1693, 608, 2116), 5.6, 0.62),
    # la fattoria del Gigante
    'casa': ('fattoria.png', (162, 19, 578, 537), 7, 0.47),
    'deposito': ('fattoria.png', (186, 547, 578, 963), 6, 0.6),
    'fienile': ('fattoria.png', (153, 981, 581, 1430), 6.4, 0.5),
    'maiali': ('fattoria.png', (245, 1435, 584, 2125), 9.6, 0.5),
    # pezzi delle cascine
    'stalla-lunga': ('cascine1.jpg', (45, 18, 251, 914), 13, 0.37),
    'granaio': ('cascine1.jpg', (12, 973, 253, 1339), 7.4, 0.37),
    'tettoia-legna': ('cascine1.jpg', (272, 17, 469, 422), 6.4, 0.5),
    'garage-legno': ('cascine1.jpg', (275, 439, 467, 732), 5.2, 0.5),
    'casetta-rossa': ('cascine1.jpg', (269, 742, 472, 946), 5.4, 0.5),
    'casetta-gialla': ('cascine1.jpg', (284, 951, 472, 1154), 5.4, 0.5),
    'casetta-blu': ('cascine1.jpg', (284, 1158, 472, 1362), 5.4, 0.5),
    'stalla-mattoni': ('cascine2.jpg', (45, 13, 243, 719), 12, 0.48),
    'fienile-grande': ('cascine2.jpg', (2, 733, 242, 1090), 7.6, 0.4, {'via': [(10, 1060, 46, 1172)]}),
    'fienile-piccolo': ('cascine2.jpg', (2, 1092, 241, 1399), 6.4, 0.42, {'via': [(10, 1060, 46, 1172)]}),
    'pollaio': ('pollaio_guardie.jpg', (82, 21, 254, 257), 3.6, 0.38),
    'guardie': ('pollaio_guardie.jpg', (5, 279, 255, 774), 10, 0.45),
    'tettoia': ('tettoia_casa.jpg', (45, 17, 220, 261), 5.8, 0.5),
    'casa-balcone': ('tettoia_casa.jpg', (231, 31, 473, 309), 7.6, 0.5),
}


def ritaglia(file, box, largo, op=None):
    op = op or {}
    a = np.asarray(Image.open(O + file).convert('RGB')).astype(int)
    y0, x0, y1, x1 = box
    for vy0, vx0, vy1, vx1 in op.get('via', []): a[vy0:vy1, vx0:vx1] = (230, 40, 230)
    a = a[y0:y1, x0:x1]
    m = maschera_tinta(a, soglia=op['tinta']) if 'tinta' in op else maschera(a, minimo=150, jpeg=True)
    # solo i pezzi grandi (via le briciole di scritte e i bordi rosa)
    lab, n = ndi.label(m)
    if n:
        aree = ndi.sum(np.ones_like(lab), lab, range(1, n + 1))
        m = np.isin(lab, [i + 1 for i, s in enumerate(aree) if s >= 60])
    # buchi chiusi: si riempiono solo i piccoli (sotto le tettoie e fra le reti il magenta va tolto)
    buchi = ndi.binary_fill_holes(m) & ~m
    lb, nb = ndi.label(buchi)
    if nb:
        ab = ndi.sum(np.ones_like(lb), lb, range(1, nb + 1))
        m |= np.isin(lb, [i + 1 for i, s in enumerate(ab) if s < 40])
    if 'tinta' not in op:   # magenta rimasto attaccato allo sfondo (sotto le gronde, fra le gomme): via
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        rosa = (r > g + 50) & (b > g + 50) & (np.abs(r - b) < 70)
        lr, nr = ndi.label(rosa | ~m)
        tocca = np.unique(lr[~m])
        m &= ~(rosa & np.isin(lr, tocca[tocca > 0]))
    ys, xs = np.nonzero(m)
    yy0, yy1, xx0, xx1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgba = np.zeros((yy1 - yy0, xx1 - xx0, 4), np.uint8)
    rgba[..., :3] = a[yy0:yy1, xx0:xx1].clip(0, 255)
    rgba[..., 3] = m[yy0:yy1, xx0:xx1] * 255
    img = Image.fromarray(rgba)
    w = round(largo * PPU)
    if img.width > w:   # solo rimpicciolire: i fogli piccoli restano coi loro pixel
        img = img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
        b = np.asarray(img).copy(); b[..., 3] = np.where(b[..., 3] >= 128, 255, 0); img = Image.fromarray(b)
    return img


def impacchetta(imgs, W=2048):
    x = y = hr = 0
    pos = {}
    for nome, im in sorted(imgs.items(), key=lambda kv: -kv[1].height):
        if x + im.width > W: x, y, hr = 0, y + hr + 2, 0
        pos[nome] = (x, y); x += im.width + 2; hr = max(hr, im.height)
    atl = Image.new('RGBA', (W, y + hr), (0, 0, 0, 0))
    for nome, (px, py) in pos.items(): atl.paste(imgs[nome], (px, py))
    return atl, pos


if __name__ == '__main__':
    imgs = {nome: ritaglia(f, box, largo, *v[1:]) for nome, (f, box, largo, *v) in FACCIATE.items()}
    atl, pos = impacchetta(imgs)
    atl.save('assets/sprites/facciate.png', optimize=True)
    with open('src/data/sprite_facciate.js', 'w') as f:
        f.write('// Generato da tools/edifici/taglia_facciate.py: non modificare a mano.\n')
        f.write('// nome: [x, y, w, h, larghezza sulla mappa (caselle), porta (frazione della larghezza)]\n')
        f.write("export const FACCIATE_FILE = 'assets/sprites/facciate.png';\nexport const FACCIATE = {\n")
        for nome, (_, _, largo, porta, *_) in FACCIATE.items():
            x, y = pos[nome]; im = imgs[nome]
            f.write(f"  '{nome}': [{x}, {y}, {im.width}, {im.height}, {largo}, {porta}],\n")
        f.write('};\n')
    print(atl.size, len(imgs), os.path.getsize('assets/sprites/facciate.png') // 1024, 'KB')
