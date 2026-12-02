"""Ritaglia i fogli delle ragazze del privé del Night Welcome e crea il loro piccolo atlante.

Uso: python3 tools/taglia_prive.py   (serve numpy e pillow)
Legge  assets/sprites/originali/prive_1.png e prive_2.png (griglia 4 colonne x 3 righe, sfondo grigio scuro)
Scrive assets/sprites/prive.png e src/data/sprite_prive.js

Ogni ragazza ha più pose (la prima è quella da ferma, le altre si alternano nell'animazione).
"""
import json
import numpy as np
from PIL import Image

FOGLI = {1: 'assets/sprites/originali/prive_1.png', 2: 'assets/sprites/originali/prive_2.png'}
ALTEZZA = 92          # il doppio di un personaggio medio (46): più dettaglio, stessa altezza in gioco
COLONNE, RIGHE = 4, 3

# nome: [(foglio, riga, colonna), ...]
POSE = {
    'jessica':  [(2, 0, 0), (1, 1, 0)],
    'samantha': [(2, 0, 1), (1, 1, 1)],
    'natasha':  [(1, 0, 2), (2, 1, 2), (2, 2, 2)],
    'svetlana': [(2, 0, 3), (1, 1, 3)],
}


def sfondo_via(cella):
    """Alfa: toglie lo sfondo grigio raggiungibile dai bordi (le figure hanno il contorno scuro)."""
    a = cella.astype(np.int16)
    bg = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), axis=0)
    simile = np.abs(a - bg).max(axis=2) <= 10
    fuori = np.zeros_like(simile)
    fuori[0, :] = simile[0, :]; fuori[-1, :] = simile[-1, :]; fuori[:, 0] = simile[:, 0]; fuori[:, -1] = simile[:, -1]
    while True:
        n = fuori.copy()
        n[1:] |= fuori[:-1]; n[:-1] |= fuori[1:]; n[:, 1:] |= fuori[:, :-1]; n[:, :-1] |= fuori[:, 1:]
        n &= simile
        if (n == fuori).all():
            break
        fuori = n
    # buchi chiusi (es. tra braccio e fianco): il grigio quasi identico allo sfondo va via anche dentro
    buco = np.abs(a - bg).max(axis=2) <= 5
    return ~(fuori | buco)


def ritaglia(foglio, riga, col, fogli):
    img = fogli[foglio]
    H, W = img.shape[:2]
    cw, ch = W // COLONNE, H // RIGHE
    cella = img[riga * ch:(riga + 1) * ch, col * cw:(col + 1) * cw, :3]
    m = sfondo_via(cella)
    ys, xs = np.where(m)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgba = np.dstack([cella, (m * 255).astype(np.uint8)])[y0:y1, x0:x1]
    return Image.fromarray(rgba, 'RGBA')


def main():
    fogli = {k: np.array(Image.open(p).convert('RGB')) for k, p in FOGLI.items()}
    pezzi = []
    for nome, pose in POSE.items():
        for i, (f, r, c) in enumerate(pose):
            im = ritaglia(f, r, c, fogli)
            alto = im.height
            pezzi.append((f'{nome}_{i}', im, alto))
    # stessa scala per tutte: la posa da ferma più alta diventa ALTEZZA pixel
    rif = max(a for n, _, a in pezzi if n.endswith('_0'))
    scala = ALTEZZA / rif
    out, x = [], 0
    for nome, im, _ in pezzi:
        w, h = max(1, round(im.width * scala)), max(1, round(im.height * scala))
        out.append((nome, im.resize((w, h), Image.LANCZOS), x))
        x += w + 1
    atl = Image.new('RGBA', (x, max(i.height for _, i, _ in out)), (0, 0, 0, 0))
    voci = {}
    for nome, im, x0 in out:
        a = np.array(im); a[..., 3] = np.where(a[..., 3] > 110, 255, 0)   # bordi netti, da pixel art
        atl.paste(Image.fromarray(a), (x0, 0))
        voci[nome] = [x0, 0, im.width, im.height]
    atl.save('assets/sprites/prive.png', optimize=True)
    righe = ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in voci.items())
    with open('src/data/sprite_prive.js', 'w') as f:
        f.write('// Generato da tools/taglia_prive.py: non modificare a mano.\n'
                '// nome_posa: [x, y, larghezza, altezza] in assets/sprites/prive.png (posa 0 = da ferma)\n'
                "export const PRIVE_FILE = 'assets/sprites/prive.png';\n"
                f'export const PRIVE_SPRITE = {{\n{righe},\n}};\n')
    print(voci)


main()
