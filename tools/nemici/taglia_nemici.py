"""Ritaglia i fogli dei nemici fatti con Canva (prompt G del documento, sfondo magenta) in un atlante.

Uso: python3 tools/nemici/taglia_nemici.py
Legge  assets/sprites/originali/nemici_1..5.png (1360 px di larghezza)
Scrive assets/sprites/nemici.png e src/data/sprite_nemici.js

Ogni nemico ha due fotogrammi (le due colonne del foglio), rivolti a destra: il gioco li specchia.
I due fotogrammi stanno su tele della stessa misura, appoggiati in basso al centro.
"""
import sys, os
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'fogli'))
from maschera import maschera_tinta, senza_rosa
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'kit'))

O = 'assets/sprites/originali/'
K = 0.4   # circa un pixel per pixel del disegno
# id del nemico (ENEMIES in src/combat.js, src/bestie.js, src/boss.js) -> (foglio, fotogramma 1, fotogramma 2)
NEMICI = {
    'larva': (1, (341, 26, 522, 127), (836, 26, 1017, 127)),
    'boss_dorifora': (1, (294, 128, 563, 286), (792, 127, 1074, 285)),
    'calabrone': (1, (335, 288, 521, 421), (837, 287, 1019, 421)),
    'boss_calabroni': (1, (277, 422, 565, 588), (778, 422, 1075, 588)),
    'boss_siluro': (1, (162, 599, 660, 750), (707, 576, 1197, 757)),
    'gazza': (2, (395, 6, 627, 160), (734, 6, 916, 160)),
    'piccione': (2, (406, 159, 608, 299), (745, 159, 925, 299)),
    'boss_piccione': (2, (406, 300, 608, 459), (745, 300, 925, 459)),
    'pipistrellino': (2, (425, 460, 599, 583), (763, 461, 925, 583)),
    'boss_pipistrellone': (2, (340, 576, 678, 764), (679, 576, 1017, 764)),
    'cinghiale': (3, (252, 57, 509, 210), (251, 240, 509, 393)),
    'cinghiale_maschio': (3, (734, 26, 1120, 214), (734, 215, 1120, 404)),
    'lupo_giovane': (3, (252, 414, 508, 563), None),
    'lupo': (3, (721, 564, 1097, 744), None),
    'volpe': (4, (335, 11, 580, 186), (763, 12, 1009, 186)),
    'boss_faina': (4, (333, 198, 605, 358), (756, 208, 1026, 358)),
    'boss_tasso': (4, (341, 378, 587, 538), (764, 378, 1010, 538)),
    'boss_brutus': (4, (336, 549, 589, 742), (757, 549, 1011, 742)),
    'nutria': (5, (314, 16, 604, 154), (722, 16, 1010, 154)),
    'nutria_gigante': (5, (315, 155, 604, 318), (722, 155, 1011, 318)),
    'nutria_corazzata': (5, (315, 319, 604, 471), (722, 319, 1011, 472)),
    'ratto': (5, (314, 481, 604, 589), (721, 481, 1011, 589)),
    'ratto_fogna': (5, (286, 593, 618, 754), (701, 593, 1032, 753)),
}
# foglio dei boss (boss_1.png, una figura per casella, già girata verso Garonio): (riga, colonna) -> id
RIGHE = [(7, 159), (160, 313), (313, 467), (469, 621), (622, 765)]
COLONNE = [0, 187, 367, 550, 727, 908, 1108, 1360]
COLONNE5 = [120, 331, 549, 773, 990, 1200]
BOSS = {
    (1, 2): 'boss_tasso', (1, 3): 'boss_piccione', (1, 4): 'boss_malato', (1, 5): 'boss_brutus', (1, 6): 'boss_faina',
    (2, 0): 'boss_dorifora', (2, 1): 'boss_ladro', (2, 2): 'boss_informatore', (2, 3): 'boss_critico', (2, 4): 'boss_spaventapasseri',
    (2, 5): 'boss_pipistrellone', (2, 6): 'boss_rottamaio',
    (3, 0): 'boss_sifone', (3, 1): 'boss_teppisti', (3, 2): 'boss_toro', (3, 3): 'boss_calabroni', (3, 4): 'boss_culturista',
    (3, 5): 'boss_siluro', (3, 6): 'boss_armatura',
    (4, 0): 'boss_buttafuori', (4, 1): 'boss_mountain', (4, 2): 'boss_gennaro', (4, 3): 'boss_palude', (4, 4): 'boss_bossmm',
}
for (r, c), nome in BOSS.items():
    cc = COLONNE5 if r == 4 else COLONNE
    NEMICI[nome] = ('b1', (cc[c], RIGHE[r][0], cc[c + 1], RIGHE[r][1]), None)


def ritaglia(a, m, r):
    from scipy import ndimage as ndi
    x0, y0, x1, y1 = r
    rgb, al = a[y0:y1, x0:x1].astype(float), m[y0:y1, x0:x1].copy()
    lab, n = ndi.label(ndi.binary_dilation(al, iterations=2))
    if n > 1:  # via i pezzetti dei disegni vicini (gli spruzzi del siluro restano: sono grandi abbastanza)
        aree = ndi.sum(al, lab, range(1, n + 1))
        al &= np.isin(lab, [i + 1 for i, s in enumerate(aree) if s >= 0.02 * aree.max()])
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


def main():
    fogli = {}
    pezzi = []
    for nome, (f, *fot) in NEMICI.items():
        if f not in fogli:
            a = np.array(Image.open(f'{O}boss_1.png' if f == 'b1' else f'{O}nemici_{f}.png').convert('RGB')).astype(int)
            m = maschera_tinta(a, 45, buco=50, area_buco=12)
            r_, g_, b_ = a[..., 0], a[..., 1], a[..., 2]
            rosa = (r_ > g_ + 70) & (b_ > g_ + 70)   # magenta sbavato sui bordi (spruzzi, anello della gazza)
            from scipy import ndimage as ndi
            m &= ~(rosa & ~ndi.binary_erosion(m, iterations=3))
            fogli[f] = (a, m)
        a, m = fogli[f]
        imgs = []
        for r in [x for x in fot if x]:
            rgb, al = ritaglia(a, m, r)
            img = rimpicciolisci(rgb, al, max(2, round(al.shape[1] * K)), max(2, round(al.shape[0] * K)))
            if f == 'b1': img = img[:, ::-1].copy()   # i boss guardano già verso Garonio: il gioco li specchia, quindi li giro qui
            imgs.append(img)
        W, H = max(i.shape[1] for i in imgs), max(i.shape[0] for i in imgs)
        for k, img in enumerate(imgs):   # stessa tela, in basso al centro
            t = np.zeros((H, W, 4), np.uint8); h, w = img.shape[:2]
            t[H - h:, (W - w) // 2:(W - w) // 2 + w] = img
            pezzi.append((nome, k, t))
    LARGO = 1024
    ordine = sorted(pezzi, key=lambda p: -p[2].shape[0])
    x = y = riga = 0; pos = {}
    for nome, k, img in ordine:
        h, w = img.shape[:2]
        if x + w > LARGO: x, y, riga = 0, y + riga + 1, 0
        pos[(nome, k)] = (x, y, w, h); x += w + 1; riga = max(riga, h)
    atl = np.zeros((y + riga + 1, LARGO, 4), np.uint8)
    for nome, k, img in ordine:
        x, y, w, h = pos[(nome, k)]; atl[y:y + h, x:x + w] = img
    Image.fromarray(atl, 'RGBA').save('assets/sprites/nemici.png', optimize=True)
    righe = []
    for nome in NEMICI:
        fr = [list(pos[(nome, k)]) for k in range(2) if (nome, k) in pos]
        righe.append(f"  {nome!r}: {fr},")
    js = ("// Generato da tools/nemici/taglia_nemici.py: non modificare a mano.\n"
          "// id del nemico: fotogrammi [x, y, w, h] nell'atlante, rivolti a destra\n"
          "export const NEMICI_FILE = 'assets/sprites/nemici.png';\n"
          "export const NEMICI_SPRITE = {\n" + "\n".join(righe) + "\n};\n")
    open('src/data/sprite_nemici.js', 'w').write(js)
    print('atlante', LARGO, 'x', atl.shape[0], 'fotogrammi', len(pezzi))


main()
