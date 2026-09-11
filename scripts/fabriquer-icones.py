"""Derive les icones et le favicon depuis public/logo.jpeg.

Usage : python3 scripts/fabriquer-icones.py, depuis la racine du depot.

Ne tourne QUE sur macOS : le reechantillonnage passe par `sips`, livre avec le
systeme. C'est assume — le choix etait entre cette dependance-la et ajouter une
bibliotheque d'images au projet pour redimensionner six fichiers une fois par an.
Les icones produites sont versionnees, ce script ne sert qu'a les refaire si le
logo change.

Deux choses a savoir sur la source : le JPEG porte un carre a coins arrondis sur
un fond BLANC, et il n'a pas de transparence. Laisse tel quel, l'icone montre
quatre coins blancs sur toute surface sombre, et les plateformes qui arrondissent
elles-memes (iOS, Android adaptatif) arrondiraient un carre deja arrondi.

On remplit donc les coins pour obtenir un carre plein bord a bord, et on laisse
chaque plateforme decouper sa forme.

Le remplissage est GEOMETRIQUE, pas colorimetrique : on traite ce qui tombe hors
d'un rectangle arrondi. Un seuil sur la couleur aurait aussi mange la creme du
livre, qui est claire.

Et il PROLONGE LE BORD au lieu d'appliquer une teinte fixe : le bordeaux n'est pas
uniforme, et une couleur constante laissait un lisere en arc visible a la
frontiere — plus voyant que le probleme qu'il corrigeait.
"""

import struct
import subprocess
import sys
import zlib
from pathlib import Path

SOURCE = Path("public/logo.jpeg")
RAYON = 0.22  # rayon des coins arrondis, en fraction du cote
TRAVAIL = Path("/tmp/claude-502/icones")


def png_lire(chemin):
    data = chemin.read_bytes()
    pos, ihdr, idat = 8, None, b""
    while pos < len(data):
        (lg,) = struct.unpack(">I", data[pos : pos + 4])
        typ = data[pos + 4 : pos + 8]
        if typ == b"IHDR":
            ihdr = data[pos + 8 : pos + 8 + lg]
        elif typ == b"IDAT":
            idat += data[pos + 8 : pos + 8 + lg]
        pos += 12 + lg
    w, h, prof, coul = struct.unpack(">IIBB", ihdr[:10])
    if prof != 8 or coul != 2:
        sys.exit(f"{chemin} : attendu un PNG RGB 8 bits, recu prof={prof} couleur={coul}")
    brut = zlib.decompress(idat)
    pas, lignes, prec, i = w * 3, [], bytearray(w * 3), 0
    for _ in range(h):
        f = brut[i]
        l = bytearray(brut[i + 1 : i + 1 + pas])
        i += 1 + pas
        if f:
            for x in range(pas):
                a = l[x - 3] if x >= 3 else 0
                b = prec[x]
                c = prec[x - 3] if x >= 3 else 0
                if f == 1:
                    l[x] = (l[x] + a) & 255
                elif f == 2:
                    l[x] = (l[x] + b) & 255
                elif f == 3:
                    l[x] = (l[x] + (a + b) // 2) & 255
                else:
                    p = a + b - c
                    pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                    pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                    l[x] = (l[x] + pr) & 255
        lignes.append(bytearray(l))
        prec = l
    return w, h, lignes


def png_ecrire(chemin, w, h, lignes, rgba=False):
    """`rgba` ajoute un canal alpha entierement opaque.

    Il ne sert a rien visuellement — l'icone est pleine. Il sert a Next, qui
    refuse de decoder un .ico dont les images ne sont pas en RGBA. Sans ce
    parametre, le build echoue sur « The PNG is not in RGBA format »."""

    def bloc(typ, corps):
        crc = zlib.crc32(typ + corps) & 0xFFFFFFFF
        return struct.pack(">I", len(corps)) + typ + corps + struct.pack(">I", crc)

    if rgba:
        opaques = []
        for l in lignes:
            o = bytearray()
            for x in range(w):
                o += l[x * 3 : x * 3 + 3] + b"\xff"
            opaques.append(o)
        lignes = opaques

    brut = b"".join(b"\x00" + bytes(l) for l in lignes)
    chemin.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + bloc(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6 if rgba else 2, 0, 0, 0))
        + bloc(b"IDAT", zlib.compress(brut, 9))
        + bloc(b"IEND", b"")
    )


def remplir_les_coins(w, h, lignes):
    """Prolonge le bord arrondi jusqu'aux coins du carre.

    Pour un pixel hors de la forme, on prend la couleur du pixel situe sur la
    frontiere, dans la meme direction depuis le centre du coin. La jointure est
    alors invisible, quelle que soit la teinte locale."""
    r = RAYON * w
    coins = [(r, r), (w - r, r), (r, h - r), (w - r, h - r)]
    for y in range(h):
        ligne = lignes[y]
        for cx, cy in coins:
            # Seules les bandes qui bordent ce coin sont concernees.
            if not (y < cy if cy < h / 2 else y > cy):
                continue
            for x in range(w):
                if not (x < cx if cx < w / 2 else x > cx):
                    continue
                dx, dy = x - cx, y - cy
                d2 = dx * dx + dy * dy
                if d2 <= r * r:
                    continue
                d = d2 ** 0.5
                sx = min(w - 1, max(0, round(cx + dx * (r - 0.5) / d)))
                sy = min(h - 1, max(0, round(cy + dy * (r - 0.5) / d)))
                ligne[x * 3 : x * 3 + 3] = lignes[sy][sx * 3 : sx * 3 + 3]
    return lignes


def couleur_de_bord(w, lignes):
    """Teinte du fond, relevee sur l'image plutot que codee en dur : si le logo
    change, le remplissage des marges suit."""
    o = (w // 2) * 3
    return tuple(lignes[0][o : o + 3])


def rendre(taille, sortie, echelle=1.0, rgba=False):
    """Reechantillonne le JPEG, remplit les coins, et pose une marge si demande.

    `echelle` < 1 laisse du fond autour du dessin : c'est ce qu'exige une icone
    maskable, dont les plateformes rognent jusqu'a 20 % du bord."""
    interne = round(taille * echelle)
    tmp = TRAVAIL / f"tmp-{taille}-{interne}.png"
    subprocess.run(
        ["sips", "-s", "format", "png", "-z", str(interne), str(interne), str(SOURCE), "--out", str(tmp)],
        check=True,
        capture_output=True,
    )
    w, h, lignes = png_lire(tmp)
    lignes = remplir_les_coins(w, h, lignes)

    if interne != taille:
        fond = bytes(couleur_de_bord(w, lignes)) * taille
        pleines = [bytearray(fond) for _ in range(taille)]
        marge = (taille - interne) // 2
        for y in range(interne):
            pleines[marge + y][marge * 3 : (marge + interne) * 3] = lignes[y]
        lignes, w, h = pleines, taille, taille

    png_ecrire(sortie, w, h, lignes, rgba=rgba)
    return sortie


def ico(sortie, sources):
    """Conteneur ICO minimal : en-tete, une entree par image, les PNG bruts.

    Ecrit a la main parce qu'aucun outil du systeme ne produit de .ico, et
    qu'ajouter une dependance pour une fonction de trente lignes n'en vaut pas le
    prix."""
    entrees, corps, decalage = b"", b"", 6 + 16 * len(sources)
    for chemin in sources:
        octets = chemin.read_bytes()
        largeur, hauteur = struct.unpack(">II", octets[16:24])
        entrees += struct.pack(
            "<BBBBHHII", largeur % 256, hauteur % 256, 0, 0, 1, 32, len(octets), decalage
        )
        corps += octets
        decalage += len(octets)
    sortie.write_bytes(struct.pack("<HHH", 0, 1, len(sources)) + entrees + corps)


if __name__ == "__main__":
    TRAVAIL.mkdir(parents=True, exist_ok=True)

    # L'icone d'onglet est TELECHARGEE PAR TOUT LE MONDE, y compris dans les
    # webviews de WhatsApp et Facebook ou arrivent la plupart des lecteurs. En
    # 512 elle pesait 120 Ko, soit un tiers du budget de premier affichage pour
    # une vignette de seize pixels ; en 192, encore 26.
    # 96 reste net a 32 points sur un ecran a trois fois la densite, et l'ecran
    # d'accueil ne passe pas par la : il lit le manifeste, qui porte ses propres
    # tailles.
    rendre(96, Path("app/icon.png"))
    rendre(180, Path("app/apple-icon.png"))

    # Le manifeste n'est lu qu'a l'installation : la, le poids ne se paie pas au
    # premier affichage, et la qualite compte pour l'ecran d'accueil.
    rendre(192, Path("public/icone-192.png"))
    rendre(512, Path("public/icone-512.png"))
    rendre(512, Path("public/icone-maskable-512.png"), echelle=0.72)

    ico(Path("app/favicon.ico"), [rendre(t, TRAVAIL / f"ico-{t}.png", rgba=True) for t in (16, 32, 48)])

    for chemin in sorted(Path("app").glob("*icon*")) + sorted(Path("public").glob("icone-*")):
        print(f"{chemin}  {chemin.stat().st_size // 1024} Ko")
