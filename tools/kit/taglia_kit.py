"""Ritaglia il kit degli edifici (fogli generati con i prompt di prompt-kit-edifici.md, sfondo magenta)
in un atlante unico: materiali dei muri e dei tetti, strisce, finestre, porte, dettagli, cartelli e caratteri.

Uso: python3 tools/kit/taglia_kit.py
Legge  assets/sprites/originali/kit_1.png, kit_2.png
Scrive assets/sprites/kit.png e src/data/sprite_kit.js

Scala: gli edifici del kit hanno le texture a 32 px per casella (src/hd/kit_edifici.js).
- materiali (muri e tetti): caselle ripetibili 64x64 = 2x2 caselle;
- pezzi (finestre, porte, tende, cartelli...): rimpiccioliti di K rispetto al foglio;
- caratteri: alti 14 px, bianchi col contorno scuro (il gioco li ricolora).
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'fogli'))
from maschera import maschera, maschera_tinta, senza_rosa

O = 'assets/sprites/originali/'
FOGLI = {'1': 'kit_1.png', '2': 'kit_2.png', '4': 'kit_4_materiali.png', '5': 'kit_5_elementi.png', '7': 'kit_7_muri.png', '8': 'kit_8_tetti.png', '9': 'kit_9.png'}
K = 0.6   # scala dei pezzi rispetto al foglio

# materiali ripetibili (foglio 2): nome -> riquadro
MATERIALI = {
    'm:giallo': (31, 22, 145, 138), 'm:crema': (159, 22, 273, 138), 'm:rosa': (287, 22, 402, 138), 'm:azzurro': (416, 22, 530, 138),
    'm:bianco': (31, 150, 145, 266), 'm:sassi': (159, 150, 273, 266), 'm:mattoni': (287, 150, 402, 266), 'm:blocchi': (416, 150, 530, 266),
    'm:lamiera': (31, 278, 146, 394), 'm:legno': (159, 278, 273, 394), 'm:pietra': (287, 278, 402, 394), 'm:viola': (416, 278, 530, 394),
    't:coppi': (583, 19, 700, 137), 't:coppiVecchi': (714, 19, 831, 137), 't:coppiVerdi': (844, 20, 961, 137), 't:coppiScuri': (975, 20, 1091, 137),
    't:lamiera': (583, 148, 700, 264), 't:lamieraBlu': (714, 148, 830, 264), 't:catrame': (844, 148, 961, 264), 't:scandole': (975, 148, 1091, 264),
}
# materiali in più fatti con Canva (foglio 4, prompt F del documento): 3x3 caselle col bordino scuro
MATERIALI4 = {
    'm:verde': (276, 24, 526, 253), 'm:arancio': (555, 24, 806, 253), 'm:mattoniScuri': (834, 24, 1087, 253),
    'm:cemento': (276, 269, 526, 496), 'm:assiRosse': (555, 269, 806, 496), 'm:lamieraVerde': (834, 269, 1087, 497),
    't:coppiNuovi': (276, 512, 526, 740), 't:coppiMuschio': (555, 512, 806, 740), 'm:sassiBianchi': (834, 512, 1086, 740),
}
# altri muri e tetti fatti con Canva (fogli 7 e 8): da mischiare con gli altri
MATERIALI7 = {
    'm:intonacoMattoni': (251, 16, 512, 250), 'm:muffa': (550, 16, 810, 250), 'm:rosso': (848, 17, 1109, 250),
    'm:sassiMattoni': (251, 270, 511, 499), 'm:cementoCassero': (551, 271, 809, 498), 'm:cementoSporco': (848, 270, 1109, 498),
    'm:assiGrigie': (251, 519, 512, 749), 'm:pietraGialla': (550, 518, 810, 749), 'm:lamieraBorchie': (848, 519, 1108, 749),
}
MATERIALI8 = {
    't:coppiRosa': (228, 20, 509, 250), 't:ardesia': (540, 13, 819, 250), 't:coppiLicheni': (851, 20, 1132, 249),
    't:lamieraOndulata': (228, 270, 509, 503), 't:paglia': (540, 270, 820, 504), 't:lamieraVerde': (851, 270, 1132, 504),
    't:scandoleLegno': (228, 523, 508, 756), 't:ardesiaNera': (540, 523, 820, 756), 't:neve': (851, 528, 1132, 754),
}
# foglio 9: il kit rifatto con Canva, più pulito di kit_1/kit_2. Sostituisce i pezzi con lo stesso nome,
# alla stessa larghezza di prima (così le scale delle ricette in src/hd/kit_edifici.js restano giuste).
MATERIALI9 = {
    'm:giallo': (12, 37, 103, 134), 'm:crema': (106, 37, 197, 134), 'm:rosa': (200, 38, 290, 134), 'm:azzurro': (293, 37, 383, 134),
    'm:bianco': (12, 142, 103, 238), 'm:sassi': (106, 142, 198, 238), 'm:mattoni': (200, 142, 291, 238), 'm:blocchi': (293, 142, 383, 238),
    'm:lamiera': (12, 246, 104, 342), 'm:legno': (106, 246, 197, 342), 'm:pietra': (199, 246, 290, 342), 'm:viola': (293, 246, 383, 342),
    't:coppi': (12, 363, 103, 457), 't:coppiVecchi': (105, 363, 197, 458), 't:coppiVerdi': (200, 363, 290, 458), 't:coppiScuri': (293, 363, 384, 458),
    't:lamiera': (12, 460, 104, 548), 't:lamieraBlu': (105, 460, 198, 549), 't:catrame': (200, 460, 291, 549), 't:scandole': (293, 461, 383, 549),
}
P9 = {
    's:colmo': (13, 562, 383, 590), 's:gronda': (12, 598, 384, 625), 's:merli': (13, 670, 385, 721), 's:muretto': (13, 631, 385, 667),
    'f:persiane': (407, 37, 499, 119), 'f:gerani': (503, 37, 591, 119), 'f:chiusa': (598, 37, 671, 119), 'f:luce': (678, 37, 764, 119),
    'f:inferriata': (769, 48, 830, 111), 'f:vetrina': (407, 142, 499, 227), 'f:rosone': (507, 142, 586, 227), 'f:vetrata': (606, 131, 662, 239),
    'f:legno': (689, 147, 753, 224), 'f:alta': (779, 132, 818, 240),
    'p:legno': (416, 246, 483, 343), 'p:vetro': (511, 246, 576, 342), 'p:doppia': (591, 246, 679, 343), 'p:arco': (684, 245, 762, 343),
    'p:chiesa': (763, 245, 829, 343), 'p:night': (407, 355, 490, 452), 'p:fienile': (493, 363, 589, 443),
    'p:saracinesca': (591, 363, 679, 443), 'p:saracinescaChiusa': (681, 363, 769, 443),
    'd:tendaVerde': (408, 461, 513, 508), 'd:tendaRossa': (516, 461, 621, 508), 'd:tendaArancio': (624, 461, 711, 507),
    'd:pluviale': (422, 577, 440, 645), 'd:vaso': (453, 578, 512, 645), 'd:panca': (516, 595, 621, 644), 'd:lavagna': (624, 578, 683, 645),
    'd:croce': (695, 578, 753, 644), 'd:tabacchi': (408, 654, 468, 721), 'd:gomme': (478, 654, 538, 722), 'd:cassette': (548, 653, 621, 721),
    'd:orologio': (630, 652, 700, 722), 'd:bandiera': (714, 653, 767, 732),
    'w:toppaMattoni': (852, 37, 935, 113), 'w:toppaMattoni2': (945, 37, 1057, 111), 'w:toppaSassi': (1067, 37, 1158, 112),
    'w:cantonale': (1179, 37, 1218, 112), 'w:arcoMattoni': (1233, 37, 1349, 112), 'w:arcoPietra': (851, 124, 936, 206),
    'w:fascia': (945, 147, 1096, 181), 'w:cornice': (1105, 148, 1238, 182), 'w:trave': (851, 221, 1057, 250), 'w:croceTravi': (1067, 202, 1158, 267),
    'w:edera2': (944, 269, 1095, 341), 'w:crepa': (1127, 271, 1139, 342), 'w:umido': (1180, 271, 1236, 343), 'w:ruggine': (1257, 270, 1341, 342),
    'w:pubblicita': (886, 350, 962, 395), 'w:tirante': (975, 347, 1027, 397), 'w:comignolo': (1039, 346, 1095, 397), 'w:balcone': (1105, 345, 1238, 396),
    'w:contatore': (1258, 347, 1341, 396), 'w:pietre': (1257, 122, 1343, 193), 'w:pietre2': (1266, 200, 1342, 260),
    'c:crema': (851, 409, 935, 466), 'c:verde': (938, 409, 1022, 467), 'c:rosso': (1025, 410, 1109, 466), 'c:blu': (1113, 409, 1196, 466),
    'c:legno': (1198, 409, 1284, 466), 'c:appeso': (1287, 410, 1349, 464), 'c:ottone': (851, 482, 910, 522), 'c:neon': (914, 481, 999, 523),
    'c:paese': (1091, 481, 1176, 525), 'c:lightbox': (1267, 479, 1348, 525), 'c:lunga': (714, 462, 818, 508),
    'c:lungaVerde': (408, 519, 513, 566), 'c:lungaRossa': (516, 519, 621, 565),
}
# elementi distintivi (foglio 5, prompt A2): rimpiccioliti di K5
K5 = 0.35
P5 = {
    'd:sacchiTrattore': (136, 49, 412, 236), 'p:teschio': (563, 14, 796, 244), 'd:dondolo': (979, 38, 1166, 244),
    'd:carriola': (73, 294, 433, 474), 'd:posta': (529, 308, 651, 436), 'd:bici': (689, 283, 837, 474), 'd:campane': (953, 266, 1215, 474),
    'd:stendardo': (136, 494, 255, 740), 'd:legna': (542, 521, 818, 730), 'd:attrezzi': (930, 515, 1290, 740),
}
# pezzi: nome -> (foglio, riquadro)
P2 = {
    # strisce
    's:colmo': (583, 278, 1091, 310), 's:gronda': (583, 316, 1091, 347), 's:merli': (583, 355, 1091, 403),
    # finestre e porte
    'f:persiane': (1145, 25, 1257, 122), 'f:gerani': (1274, 25, 1389, 127), 'f:chiusa': (1421, 25, 1500, 122), 'f:luce': (1531, 25, 1644, 122),
    'f:inferriata': (1165, 147, 1233, 223), 'f:vetrina': (1273, 152, 1388, 226), 'f:rosone': (1416, 139, 1507, 230), 'f:vetrata': (1553, 134, 1621, 231),
    'f:legno': (1156, 244, 1243, 307), 'f:striscia': (1277, 254, 1387, 297),
    'p:legno': (1433, 243, 1489, 324), 'p:vetro': (1557, 243, 1616, 324), 'p:doppia': (1154, 322, 1245, 413), 'p:arco': (1295, 316, 1368, 407),
    'p:chiesa': (1421, 333, 1501, 416), 'p:night': (1541, 336, 1631, 416),
    # dettagli
    'd:tendaVerde': (31, 434, 167, 491), 'd:tendaRossa': (183, 433, 308, 485), 'd:tendaArancio': (328, 429, 468, 490),
    'd:lanterna': (61, 560, 107, 637), 'd:lampada': (177, 568, 265, 626), 'd:pluviale': (353, 568, 374, 637), 'd:vaso': (466, 574, 546, 636),
    'd:panca': (623, 582, 775, 637), 'd:lavagna': (59, 644, 142, 721), 'd:croce': (305, 643, 382, 719), 'd:tabacchi': (416, 644, 468, 719),
    'd:gomme': (499, 647, 565, 719), 'd:cassette': (589, 646, 675, 719), 'd:orologio': (703, 645, 777, 719), 'd:bandiera': (801, 644, 861, 719),
    # pezzi di muro
    'w:toppaMattoni': (909, 438, 1003, 504), 'w:toppaMattoni2': (1049, 438, 1158, 519), 'w:toppaSassi': (1197, 438, 1312, 520),
    'w:cantonale': (1382, 438, 1426, 520), 'w:arcoMattoni': (1479, 438, 1608, 508), 'w:arcoPietra': (897, 514, 1022, 581),
    'w:fascia': (1037, 540, 1186, 566), 'w:cornice': (1209, 534, 1322, 570), 'w:trave': (1340, 540, 1470, 572), 'w:croceTravi': (1507, 529, 1607, 589),
    'w:edera': (929, 571, 975, 691), 'w:edera2': (1015, 590, 1104, 655), 'w:crepa': (1158, 590, 1175, 663), 'w:umido': (1241, 595, 1344, 659),
    'w:ruggine': (1400, 593, 1445, 667), 'w:pubblicita': (1485, 608, 1608, 660), 'w:tirante': (978, 679, 1027, 722),
    'w:comignolo': (1079, 669, 1131, 725), 'w:balcone': (1183, 665, 1354, 726), 'w:contatore': (1407, 669, 1461, 725),
    # cartelli vuoti
    'c:crema': (25, 744, 155, 797), 'c:verde': (172, 744, 291, 798), 'c:rosso': (309, 744, 428, 798), 'c:blu': (448, 744, 575, 798),
    'c:legno': (596, 744, 716, 799), 'c:appeso': (742, 734, 845, 807), 'c:ottone': (29, 815, 152, 881), 'c:neon': (174, 821, 290, 878),
    'c:stradale': (317, 812, 422, 896), 'c:paese': (455, 812, 568, 896), 'c:lunga': (495, 427, 824, 487), 'c:neonLungo': (528, 505, 815, 562),
    'c:lightbox': (174, 647, 275, 719),
}
# porte da garage e fienile solo nel foglio 1
P1 = {'p:fienile': (613, 380, 724, 454), 'p:saracinesca': (733, 379, 828, 454), 'p:saracinescaChiusa': (848, 379, 944, 454)}
# caratteri: foglio 1, 4 righe x 13
FONT = ['ABCDEFGHIJKLM', 'NOPQRSTUVWXYZ', '0123456789.,!', "?'-&€:/+ÀÈÉÒÙ"]
FONT_BOX = (750, 680, 1650, 930)
FONT_H = 14


def ritaglia(a, m, r):
    x0, y0, x1, y1 = r
    rgb, al = a[y0:y1, x0:x1].astype(float), m[y0:y1, x0:x1].copy()
    lab, n = ndi.label(ndi.binary_dilation(al, iterations=1))
    if n > 1:  # via i pezzetti dei disegni vicini
        aree = ndi.sum(al, lab, range(1, n + 1))
        ok = [i + 1 for i, s in enumerate(aree) if s >= 0.12 * aree.max()]
        al &= np.isin(lab, ok)
    ys, xs = np.nonzero(al)
    return rgb[ys.min():ys.max() + 1, xs.min():xs.max() + 1], al[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(float)


def rimpicciolisci(rgb, al, W, H):
    """media dei colori pesata con l'alfa, poi alfa netto (pixel art)"""
    pm = np.dstack([rgb * al[..., None], al * 255])
    o = np.array(Image.fromarray(np.clip(pm, 0, 255).astype(np.uint8), 'RGBA').resize((W, H), Image.BOX)).astype(float)
    A = o[..., 3] / 255
    out = np.zeros((H, W, 4), np.uint8)
    out[..., :3] = np.clip(o[..., :3] / np.maximum(A, 1e-6)[..., None], 0, 255)
    out[..., 3] = (A >= 0.5) * 255
    return out


def casella(rgb, N=64):
    """casella ripetibile: si toglie il bordino del disegno, poi i bordi si fondono col centro spostato di mezzo giro"""
    rgb = rgb[3:-3, 3:-3]
    A = np.array(Image.fromarray(rgb.astype(np.uint8)).resize((N, N), Image.BOX)).astype(float)
    B = np.roll(A, (N // 2, N // 2), (0, 1))
    t = np.minimum(np.arange(N), N - 1 - np.arange(N)) / (N / 2)
    w = np.clip(np.minimum.outer(t, t) * 4, 0, 1)[..., None]   # fusione solo in una fascia stretta vicino al bordo
    C = A * w + B * (1 - w)
    out = np.zeros((N, N, 4), np.uint8); out[..., :3] = np.clip(C, 0, 255); out[..., 3] = 255
    return out


def caratteri(a, m):
    x0, y0, x1, y1 = FONT_BOX
    sub = m[y0:y1, x0:x1]
    righe = sub.any(1)
    # righe di caratteri: tratti di righe con disegno separati da righe vuote (le righe vicine si uniscono)
    bande, inizio = [], None
    for y, v in enumerate(righe):
        if v and inizio is None: inizio = y
        if not v and inizio is not None:
            if bande and inizio - bande[-1][1] < 4: bande[-1] = (bande[-1][0], y)
            else: bande.append((inizio, y))
            inizio = None
    if inizio is not None: bande.append((inizio, len(righe)))
    bande = [b for b in bande if b[1] - b[0] > 15]
    alte = max(b[1] - b[0] for b in bande[:1])
    divise = []
    for ya, yb in bande:   # due righe attaccate (la virgola scende): si dividono dove c'è meno disegno
        if yb - ya > alte * 1.6:
            somme = sub[ya:yb].sum(1); c = ya + int(alte * 0.8) + int(np.argmin(somme[int(alte * 0.8):int(alte * 1.4)]))
            divise += [(ya, c), (c, yb)]
        else: divise.append((ya, yb))
    bande = divise
    assert len(bande) == 4, bande
    out = {}
    for (ya, yb), testo in zip(bande, FONT):
        col = sub[ya:yb].any(0)
        pezzi, inizio = [], None
        for x, v in enumerate(col):
            if v and inizio is None: inizio = x
            if not v and inizio is not None: pezzi.append((inizio, x)); inizio = None
        if inizio is not None: pezzi.append((inizio, len(col)))
        assert len(pezzi) == len(testo), (testo, len(pezzi))
        for (xa, xb), ch in zip(pezzi, testo):
            rgb = a[y0 + ya:y0 + yb, x0 + xa:x0 + xb].astype(float)
            al = sub[ya:yb, xa:xb].astype(float)
            H = FONT_H
            W = max(2, round(al.shape[1] * H / (bande[0][1] - bande[0][0])))
            Hc = max(2, round(al.shape[0] * H / (bande[0][1] - bande[0][0])))
            out['a:' + ch] = (rimpicciolisci(rgb, al, W, Hc), {'su': round((ya - bande[0][0]) * 0)})
    return out


def main():
    fogli = {}
    for k, f in FOGLI.items():
        a = np.array(Image.open(O + f).convert('RGB')).astype(int)
        fogli[k] = (a, senza_rosa(a, maschera_tinta(a, 45, buco=50, area_buco=12)) if k in '45789' else maschera(a, 200))
    pezzi = []
    a, m = fogli['2']
    for nome, (x0, y0, x1, y1) in MATERIALI.items():
        pezzi.append((nome, casella(a[y0:y1, x0:x1])))
    a, m = fogli['4']
    for nome, (x0, y0, x1, y1) in MATERIALI4.items():
        pezzi.append((nome, casella(a[y0:y1, x0:x1])))
    for k, tab in (('7', MATERIALI7), ('8', MATERIALI8)):
        a, m = fogli[k]
        for nome, (x0, y0, x1, y1) in tab.items():   # più dentro: niente bordino scuro della casella
            pezzi.append((nome, casella(a[y0 + 6:y1 - 6, x0 + 6:x1 - 6])))
    a, m = fogli['5']
    for nome, r in P5.items():
        rgb, al = ritaglia(a, m, r)
        pezzi.append((nome, rimpicciolisci(rgb, al, max(2, round(al.shape[1] * K5)), max(2, round(al.shape[0] * K5)))))
    for k, tab in (('2', P2), ('1', P1)):
        a, m = fogli[k]
        for nome, r in tab.items():
            rgb, al = ritaglia(a, m, r)
            W, H = max(2, round(al.shape[1] * K)), max(2, round(al.shape[0] * K))
            pezzi.append((nome, rimpicciolisci(rgb, al, W, H)))
    # foglio 9: al posto dei pezzi vecchi con lo stesso nome
    a, m = fogli['9']
    vecchi = {n: i for n, i in pezzi}
    for nome, (x0, y0, x1, y1) in MATERIALI9.items():
        vecchi[nome] = casella(a[y0 + 4:y1 - 4, x0 + 4:x1 - 4])
    for nome, r in P9.items():
        rgb, al = ritaglia(a, m, r)
        W = vecchi[nome].shape[1] if nome in vecchi else max(2, round(al.shape[1] * 0.55))
        vecchi[nome] = rimpicciolisci(rgb, al, W, max(2, round(al.shape[0] * W / al.shape[1])))
    pezzi = list(vecchi.items())
    a, m = fogli['1']
    for nome, (img, _) in caratteri(a, m).items():
        pezzi.append((nome, img))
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
    for nome, img in ordine:
        x, y, w, h = pos[nome]; atl[y:y + h, x:x + w] = img
    Image.fromarray(atl, 'RGBA').save('assets/sprites/kit.png', optimize=True)
    righe = [f"  {nome!r}: [{', '.join(map(str, pos[nome]))}]," for nome, _ in pezzi]
    js = ("// Generato da tools/kit/taglia_kit.py: non modificare a mano.\n"
          "// nome: [x, y, w, h] nell'atlante. m: muri e t: tetti (caselle 64x64 ripetibili), s: strisce, f: finestre, p: porte,\n"
          "// d: dettagli, w: pezzi di muro, c: cartelli vuoti, a: caratteri (bianchi col contorno)\n"
          "export const KIT_FILE = 'assets/sprites/kit.png';\n"
          "export const KIT = {\n" + "\n".join(righe) + "\n};\n")
    open('src/data/sprite_kit.js', 'w').write(js)
    print('atlante', LARGO, 'x', H, 'pezzi', len(pezzi))


main()
