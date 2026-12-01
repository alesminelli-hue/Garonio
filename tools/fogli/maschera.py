"""Maschera dello sfondo magenta (chroma key) dei fogli disegnati."""
import numpy as np
from scipy import ndimage as ndi

def maschera(a, minimo=200, ombre=False, jpeg=False):
    """a: array HxWx3 int. Restituisce True dove c'è il disegno."""
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mn = np.minimum(r, b)
    bg = (g < 0.45 * mn) & (np.abs(r - b) < 25) & (mn > minimo)
    if ombre:  # ombre viola dipinte sotto alberi e oggetti
        bg |= (g < 0.5 * mn) & (np.abs(r - b) < 30) & (mn > 75)
    # bordi sporchi del JPEG: pixel rosati attaccati allo sfondo
    for _ in range(3 if jpeg else 2):
        vicino = ndi.binary_dilation(bg)
        if jpeg: rosa = (r > g + 35) & (b > g + 35) & (np.abs(r - b) < 60) & (g < 0.8 * mn)
        else: rosa = (r > g + 60) & (b > g + 60) & (np.abs(r - b) < 45) & (g < 0.6 * mn)
        bg |= vicino & rosa
    return ~bg


def maschera_tinta(a, soglia=40, buco=18, area_buco=150):
    """Sfondo a tinta unita qualsiasi (es. il grigio-blu di Canva): colore preso dal bordo,
    tolto solo dove è collegato al bordo, così i colori simili dentro i disegni restano."""
    bordo = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg_col = np.median(bordo, 0)
    d = np.sqrt(((a - bg_col) ** 2).sum(-1))
    # ombre morbide sotto gli oggetti: stessa tinta, solo più scura
    v = a.astype(float) / np.maximum(a.max(-1, keepdims=True), 1)
    vb = bg_col / max(bg_col.max(), 1)
    ombra = (np.abs(v - vb).sum(-1) < 0.12) & (a.max(-1) > 0.45 * bg_col.max())
    cand = (d < soglia) | ombra
    lab, n = ndi.label(cand)
    tocca = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(tocca))
    # buchi chiusi (tra le gambe dei tavoli): solo se sono proprio il colore dello sfondo e abbastanza grandi
    lab2, n2 = ndi.label((d < buco) & ~bg)
    if n2:
        aree = ndi.sum(np.ones_like(d), lab2, range(1, n2 + 1))
        bg |= np.isin(lab2, [i + 1 for i, s in enumerate(aree) if s > area_buco])
    return ~bg


def senza_rosa(a, m, bordo=3):
    """Toglie il magenta sbavato sui bordi dei disegni (fogli Canva): pixel rosa vicino al bordo della maschera."""
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    rosa = (r > g + 70) & (b > g + 70)
    return m & ~(rosa & ~ndi.binary_erosion(m, iterations=bordo))
