"""Caselle del terreno degli esterni dai fogli fatti con Canva (1 dic 2026).

Uso: python3 tools/esterni/taglia_esterni.py
Legge  assets/sprites/originali/esterni_{pixel,realistici}.jpg, esterni_terreni.jpg
Scrive assets/sprites/esterni.png e src/data/sprite_esterni.js

Ogni casella diventa un quadrato N x N ripetibile senza cuciture (N = 64: copre 4x4 caselle
della mappa a 16 px l'una, così la trama è più larga e la ripetizione non si vede).
Le rive (acqua sotto, terra sopra) restano strisce larghe N e alte N/2.
"""
import numpy as np
from PIL import Image

O = 'assets/sprites/originali/'
N = 64

# foglio "pixel" (6 x 4, didascalie sotto): colonne e righe delle celle senza le didascalie
PX_C = [(0, 452), (460, 905), (912, 1357), (1365, 1813), (1821, 2266), (2274, 2720)]
PX_R = [(0, 300), (383, 682), (765, 1063), (1144, 1442)]
# foglio "terreni" (6 x 3, didascalie sotto)
TE_C = [(0, 428), (432, 858), (862, 1288), (1292, 1718), (1722, 2148), (2152, 2576)]
TE_R = [(0, 290), (378, 655), (740, 1020)]
# foglio "realistici" (4 x 3, su fondo grigio)
RE_C = [(44, 666), (712, 1336), (1382, 2008), (2054, 2680)]
RE_R = [(36, 480), (526, 960), (1006, 1472)]


def cella(f, c, r, m=14):
    C, R = {'P': (PX_C, PX_R), 'T': (TE_C, TE_R), 'R': (RE_C, RE_R)}[f]
    (x0, x1), (y0, y1) = C[c], R[r]
    return (x0 + m, y0 + m, x1 - m, y1 - m)


def quadrato(r):
    """il quadrato più grande al centro della cella"""
    x0, y0, x1, y1 = r
    s = min(x1 - x0, y1 - y0)
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    return (cx - s // 2, cy - s // 2, cx - s // 2 + s, cy - s // 2 + s)


def ripetibile(A):
    """il bordo prende il centro della casella spostata di mezzo giro (dissolvenza stretta)"""
    n = A.shape[0]
    B = np.roll(A, (n // 2, n // 2), (0, 1))
    t = np.minimum(np.arange(n), n - 1 - np.arange(n)) / (n / 2)
    w = np.clip(np.minimum.outer(t, t) * 3.0, 0, 1)[..., None]
    return A * w + B * (1 - w)


def casella(a, r, n=N, rip=True, tinta=None):
    x0, y0, x1, y1 = quadrato(r)
    im = Image.fromarray(a[y0:y1, x0:x1].astype(np.uint8)).resize((n, n), Image.BOX)
    A = np.array(im).astype(float)
    if rip: A = ripetibile(A)
    if tinta: A = A * np.array(tinta)
    out = np.zeros((n, n, 4), np.uint8); out[..., :3] = np.clip(A, 0, 255); out[..., 3] = 255
    return out


def striscia(a, r, n=N):
    """riva: la cella intera (terra sopra, acqua sotto) larga n, ripetibile in orizzontale"""
    x0, y0, x1, y1 = r
    h = round(n * (y1 - y0) / (x1 - x0))
    im = Image.fromarray(a[y0:y1, x0:x1].astype(np.uint8)).resize((n, h), Image.BOX)
    A = np.array(im).astype(float)
    B = np.roll(A, n // 2, 1)
    t = np.minimum(np.arange(n), n - 1 - np.arange(n)) / (n / 2)
    w = np.clip(t * 3.0, 0, 1)[None, :, None]
    C = A * w + B * (1 - w)
    out = np.zeros((h, n, 4), np.uint8); out[..., :3] = np.clip(C, 0, 255); out[..., 3] = 255
    return out


# nome: (foglio, colonna, riga, opzioni)
VOCI = {
    # --- foglio pixel ---
    'erba': ('P', 0, 0), 'erbaSassi': ('P', 1, 0), 'prato': ('P', 2, 0), 'erbaSecca': ('P', 3, 0),
    'erbaCiuffi': ('P', 4, 0), 'erbaAlta': ('P', 5, 0),
    'terra': ('P', 0, 1), 'terraRossa': ('P', 1, 1), 'sabbia': ('P', 2, 1), 'terraSassi': ('P', 3, 1),
    'arato': ('P', 4, 1),
    'ghiaia': ('P', 0, 2), 'sterrato': ('P', 1, 2), 'asfalto': ('P', 2, 2), 'acciottolato': ('P', 3, 2),
    'pietre': ('P', 4, 2), 'mattoni': ('P', 5, 2),
    'acquaScura': ('P', 0, 3), 'acqua': ('P', 1, 3), 'pietreChiare': ('P', 2, 3), 'cotto': ('P', 3, 3),
    'lastricato': ('P', 4, 3), 'assi': ('P', 5, 3),
    # --- foglio terreni ---
    'incolto': ('T', 0, 0), 'erbacce': ('T', 1, 0), 'fangoso': ('T', 2, 0), 'pozzanghere': ('T', 3, 0),
    'screpolata': ('T', 5, 0), 'raccolto': ('T', 4, 2),
    # --- foglio realistico ---
    # stesso colore medio di un'altra casella, per mischiarle a blocchi senza macchie
    'erbaCiuffiM': ('P', 4, 0, 'erba'), 'pratoM': ('P', 2, 0, 'erba'), 'rSterratoM': ('R', 0, 1, 'sabbia'),
    'terraSassiM': ('P', 3, 1, 'sabbia'),
    'rErba': ('R', 0, 0), 'rSecca': ('R', 1, 0), 'rTerra': ('R', 3, 0), 'rSterrato': ('R', 0, 1),
    'rTracce': ('R', 1, 1), 'rCiottoli': ('R', 2, 1), 'rAcqua': ('R', 3, 1), 'rAcquaChiara': ('R', 0, 2),
    'rCotto': ('R', 1, 2), 'rLastre': ('R', 2, 2), 'rAssi': ('R', 3, 2),
}
# contrasto ridotto (l'erba piena vista dall'alto era troppo granulosa)
MORBIDE = {'erba': 0.55, 'erbaCiuffiM': 0.6, 'pratoM': 0.6, 'incolto': 0.75, 'sabbia': 0.8, 'rSterratoM': 0.8, 'terraSassiM': 0.75, 'acqua': 0.8, 'fangoso': 0.6}
# rive del foglio terreni (terra sopra, acqua sotto)
RIVE = {'rivaErba': (1, 1), 'rivaTerra': (0, 1), 'rivaSabbia': (3, 1)}


def main():
    fogli = {
        'P': np.array(Image.open(O + 'esterni_pixel.jpg').convert('RGB')).astype(int),
        'T': np.array(Image.open(O + 'esterni_terreni.jpg').convert('RGB')).astype(int),
        'R': np.array(Image.open(O + 'esterni_realistici.jpg').convert('RGB')).astype(int),
    }
    pezzi = []
    medie = {}
    for nome, (f, c, r, *come) in VOCI.items():
        rt = cella(f, c, r)
        if nome == 'asfalto':  # tra le due strisce bianche: pezzo pulito, allargato
            x0, y0, x1, y1 = rt
            a = fogli[f][y0:y1, 1078:1200]
            a = np.array(Image.fromarray(a.astype(np.uint8)).resize((y1 - y0, y1 - y0), Image.BOX)).astype(int)
            pezzi.append((nome, casella(a, (0, 0, a.shape[1], a.shape[0]))))
            continue
        img = casella(fogli[f], rt)
        if come:
            c3 = img[..., :3].astype(float)
            c3 = c3 - c3.mean((0, 1)) * 0.9 + medie[come[0]] * 0.9
            img[..., :3] = np.clip(c3, 0, 255).astype(np.uint8)
        if nome in MORBIDE:  # meno rumore a pixel singolo: la trama resta, il contrasto cala
            c3 = img[..., :3].astype(float); m = c3.mean((0, 1))
            img[..., :3] = np.clip(m + (c3 - m) * MORBIDE[nome], 0, 255).astype(np.uint8)
        medie[nome] = img[..., :3].astype(float).mean((0, 1))
        pezzi.append((nome, img))
    for nome, (c, r) in RIVE.items():
        pezzi.append((nome, striscia(fogli['T'], cella('T', c, r, 4))))
    # impacchetta in righe da 16 pezzi
    W = 16 * (N + 2)
    x = y = riga = 0; pos = {}
    for nome, img in pezzi:
        h, w = img.shape[:2]
        if x + w > W: x, y, riga = 0, y + riga + 2, 0
        pos[nome] = (x, y, w, h); x += w + 2; riga = max(riga, h)
    H = y + riga
    atl = np.zeros((H, W, 4), np.uint8)
    for nome, img in pezzi:
        x, y, w, h = pos[nome]; atl[y:y + h, x:x + w] = img
    Image.fromarray(atl, 'RGBA').save('assets/sprites/esterni.png', optimize=True)
    righe = [f"  {nome}: [{x}, {y}, {w}, {h}]," for nome, (x, y, w, h) in pos.items()]
    js = ("// Generato da tools/esterni/taglia_esterni.py: non modificare a mano.\n"
          "// nome: [x, y, w, h] nell'atlante delle caselle degli esterni\n"
          "export const ESTERNI_FILE = 'assets/sprites/esterni.png';\n"
          "export const ESTERNI = {\n" + "\n".join(righe) + "\n};\n")
    open('src/data/sprite_esterni.js', 'w').write(js)
    print('atlante', W, 'x', H, 'pezzi', len(pezzi))


main()
