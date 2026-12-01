"""Ritaglia i modelli completi degli edifici fatti con Canva in un atlante.

Uso: python3 tools/edifici/taglia_edifici.py
Legge  assets/sprites/originali/edifici/*.jpg|png (sfondo a tinta unita, a volte con la didascalia sotto)
Scrive assets/sprites/edifici.webp e src/data/sprite_edifici.js

Ogni modello è un disegno in tre quarti dell'edificio intero (tetto, insegna e basamento compresi):
il gioco lo mette in piedi sull'impronta (src/world.js, _modelloEdificio).
Dai fogli con più edifici (garage, tettoie, negozi generici) si prende l'n-esimo pezzo da sinistra.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'fogli'))
from maschera import maschera_tinta

O = 'assets/sprites/originali/edifici/'
LARGO = 480   # larghezza massima di un modello nell'atlante (px)
LARGHI = {'castello': 760, 'chiesa': 440}   # i più grandi sulla mappa hanno più dettaglio

# nome -> (file, pezzo da sinistra o None se l'immagine ha un solo edificio)
MODELLI = {
    # negozi con la loro insegna
    'paradiso': ('065e0a2b.jpg', None), 'benzinaio': ('1862a025.jpg', None),
    'palestra': ('1ccd850d.jpg', None), 'tabacchi': ('22b15fd4.jpg', None),
    'meccanico': ('27d76e58.jpg', None), 'kebab': ('379f78d5.jpg', None),
    'guardie': ('39b8517d.jpg', None), 'consorzio': ('56c6f86e.jpg', None),
    'bubetto': ('9484fe82.jpg', None), 'ambulatorio': ('aeca9652.jpg', None),
    'pizzeria': ('d608cdac.jpg', None), 'municipio': ('dbcade25.jpg', None),
    'bar': ('f23d0632.jpg', None), 'farmacia': ('fca325ad.jpg', None),
    'chiesa': ('4d3648ff.jpg', None), 'castello': ('b2a93ec1.jpg', None),
    # negozi generici (senza insegna)
    'negozio-blu': ('a291bdcc.jpg', 0), 'negozio-viola': ('a291bdcc.jpg', 1),
    'negozio-verde': ('e59994ac.jpg', None),
    # pezzi delle cascine
    'fienile-rosso': ('00a374b8.jpg', None), 'fienile-pietra': ('3f4cc932.jpg', None),
    'fienile-aperto': ('d2355604.jpg', None), 'porcilaia': ('101d5447.jpg', None),
    'stalla': ('eb286cc5.jpg', None), 'stalla-gialla': ('f59b1269.jpg', None),
    'casa-due-piani': ('a3b3d1b0.jpg', None), 'casa-verde': ('86173092.jpg', None),
    'casa-portico': ('c2647481.jpg', None), 'garage-pietra': ('80bf7a83.jpg', None),
    'garage-verde': ('186511aa.jpg', 0), 'garage-chiaro': ('186511aa.jpg', 1),
    'garage-ocra': ('186511aa.jpg', 2), 'garage-beige': ('186511aa.jpg', 3),
    'tettoia-rossa': ('c026ef1c.jpg', 0), 'tettoia-grigia': ('c026ef1c.jpg', 1),
    'pollaio': ('a0f9d66e.png', None),
}


def maschera(a):
    """Sfondo a tinta unita (grigio caldo o bianco): il colore del bordo e la sua ombra, solo se collegati al bordo."""
    bordo = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]).astype(float)
    bg = np.median(bordo, 0)
    af = a.astype(float)
    d = np.sqrt(((af - bg) ** 2).sum(-1))
    # ombra: stessa tinta (differenze tra i canali uguali a quelle dello sfondo) ma più scura
    dif = (af - af.mean(-1, keepdims=True)) - (bg - bg.mean())
    scuro = bg.mean() - af.mean(-1)
    sat = af.max(-1) - af.min(-1)
    ombra = (np.abs(dif).max(-1) < 12) & (scuro > 0) & (scuro < 110) & (sat < 22)
    cand = (d < 18) | ombra
    lab, n = ndi.label(cand)
    tocca = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    m = ~np.isin(lab, list(tocca))
    m = ndi.binary_opening(m, iterations=1)
    return ndi.binary_fill_holes(m) & (m | (d > 12))


TAGLIA_SOTTO = {'a291bdcc.jpg': 0.78}   # didascalie attaccate al disegno: righe da tenere (frazione)


def pezzi(a):
    """Maschera dell'immagine e i suoi pezzi (bbox) senza le didascalie, da sinistra a destra."""
    m = maschera(a)
    # didascalia sotto il disegno: l'ultima fascia di righe piene, staccata dal resto da righe vuote
    righe = m.sum(1) > 2
    H = a.shape[0]
    y = H - 1
    while y > 0 and not righe[y]: y -= 1
    fondo = y
    while y > 0 and righe[y]: y -= 1
    vuote = 0
    while y - vuote > 0 and not righe[y - vuote]: vuote += 1
    if fondo - y < 0.16 * H and vuote >= 3 and y > 0.5 * H: m[y:] = False
    lab, n = ndi.label(ndi.binary_dilation(m, iterations=6))
    H = a.shape[0]
    out = []
    for i, sl in enumerate(ndi.find_objects(lab)):
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        area = (m[sl] & (lab[sl] == i + 1)).sum()
        if area < 0.01 * a.shape[0] * a.shape[1] and area < 6000: continue  # briciole
        if h < 0.12 * H and w > 2.2 * h: continue   # didascalia ("Garage in pietra")
        out.append((sl, i + 1))
    out.sort(key=lambda p: p[0][1].start)
    return m, lab, out


def ritaglia(file, n, largo=LARGO):
    im = Image.open(O + file).convert('RGB')
    a = np.asarray(im).astype(np.int16)
    if file in TAGLIA_SOTTO: a = a[:round(a.shape[0] * TAGLIA_SOTTO[file])]
    m, lab, ps = pezzi(a)
    if n is None:
        # il pezzo più grande (il resto sono briciole o piante staccate: le teniamo se sono vicine)
        ps.sort(key=lambda p: -((lab[p[0]] == p[1]).sum()))
        sl, k = ps[0]
        tieni = lab == k
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        for sl2, k2 in ps[1:]:   # pezzi staccati vicini (cespugli, cartello)
            if sl2[0].start < y1 + 10 and sl2[0].stop > y0 - 10 and sl2[1].start < x1 + 20 and sl2[1].stop > x0 - 20:
                tieni |= lab == k2
    else:
        sl, k = ps[n]
        tieni = lab == k
    mm = m & tieni
    ys, xs = np.nonzero(mm)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgba = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
    rgba[..., :3] = a[y0:y1, x0:x1].clip(0, 255)
    rgba[..., 3] = mm[y0:y1, x0:x1] * 255
    img = Image.fromarray(rgba)
    if img.width > largo:
        k = largo / img.width
        img = img.resize((largo, round(img.height * k)), Image.LANCZOS)
        al = np.asarray(img)[..., 3]
        b = np.asarray(img).copy(); b[..., 3] = np.where(al >= 128, 255, 0); img = Image.fromarray(b)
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
    imgs = {nome: ritaglia(f, n, LARGHI.get(nome, LARGO)) for nome, (f, n) in MODELLI.items()}
    atl, pos = impacchetta(imgs)
    atl.save('assets/sprites/edifici.webp', quality=88, method=6)
    with open('src/data/sprite_edifici.js', 'w') as f:
        f.write('// Generato da tools/edifici/taglia_edifici.py: non modificare a mano.\n// nome: [x, y, w, h]\n')
        f.write("export const EDIFICI_FILE = 'assets/sprites/edifici.webp';\nexport const EDIFICI = {\n")
        for nome in MODELLI:
            x, y = pos[nome]; im = imgs[nome]
            f.write(f"  '{nome}': [{x}, {y}, {im.width}, {im.height}],\n")
        f.write('};\n')
    print(atl.size, len(imgs))
