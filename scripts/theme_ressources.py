#!/usr/bin/env python3
"""
Passe les pages de /ressources au design du blog (thème clair).

Le style lui-même est dans public/ressources/theme.css. Ce script fait
ce que le CSS seul ne peut pas faire, page par page :

  1. charge Poppins à la place de Space Grotesk (police des titres du blog) ;
  2. ajoute, juste après le premier </style> du <head> :
       <link rel="icon" ...>  (logo NoesisAI, comme le reste du site)
       <link rel="stylesheet" href="/ressources/theme.css">
  3. met le logo NoesisAI dans la barre du haut ;
  4. remplace les couleurs du thème sombre écrites en dur dans le HTML
     (attributs style="..." et petits <style> propres à chaque ressource) :
     cyan → violet, voiles blancs → voiles foncés, ombres noires → ombres
     douces, texte clair des blocs de code → texte foncé.

Il peut être relancé sans risque : une page déjà passée ne change plus.

Mode --autonome : pour un fichier HTML qui doit tenir tout seul, hors du
site (le template.html des skills noesis-landing-linkedin et
noesis-landing-instagram). Le thème y est recopié dans un bloc
<style id="theme-blog"> et les images pointent vers https://noesisai.fr.
Quand une page faite avec ce template arrive dans le repo, le mode normal
remplace ce bloc par le lien vers /ressources/theme.css : le site garde
une seule source pour le thème.

Usage :
  python3 scripts/theme_ressources.py            # toutes les pages
  python3 scripts/theme_ressources.py claude-apps # une seule ressource
  python3 scripts/theme_ressources.py --autonome chemin/template.html
"""
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent / "public" / "ressources"
FEUILLE_THEME = RACINE / "theme.css"
SITE = "https://noesisai.fr"

LIEN_THEME = '<link rel="stylesheet" href="/ressources/theme.css">'
LIEN_ICONE = '<link rel="icon" type="image/png" href="/logos/noesis-mark.png">'
LOGO_BARRE = (
    '<a href="/" class="brand-link" aria-label="NoesisAI, accueil">'
    '<img src="/logos/noesis-mark.png" alt="" width="32" height="32"><span>Noesis<b>AI</b></span></a>\n    '
)
# Copie du thème recopiée dans les pages autonomes (voir --autonome)
BLOC_THEME = re.compile(r'<style id="theme-blog">.*?</style>', re.S)

# Couleurs remplacées partout dans la page (ancien accent cyan → violet du blog)
PARTOUT = [
    (re.compile(r"#21B6FF\b", re.I), "#7c3aed"),
    (re.compile(r"rgba\(\s*33\s*,\s*182\s*,\s*255\s*,"), "rgba(124,58,237,"),
]

# Couleurs remplacées seulement dans les styles propres à la ressource
# (attributs style="..." et <style> placés dans le <body>)
LOCAL = [
    # soulignés blancs des liens, invisibles sur fond blanc
    (re.compile(r"text-decoration-color:\s*rgba\(255,255,255,\.3\)"), "text-decoration-color:rgba(124,58,237,.4)"),
    # fond des petits bouts de code
    (re.compile(r"background:\s*rgba\(0,0,0,\.(?:2|25)\)"), "background:#f1eff8"),
    # voiles blancs (cartes, maquettes) : on les passe en voiles foncés
    (re.compile(r"rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*(0?\.(?:0\d*|1[0-5]?))\s*\)"), r"rgba(11,11,15,\1)"),
    # ombres noires très fortes (pensées pour un fond sombre)
    (re.compile(r"rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0?\.(?:[7-9]\d*)\s*\)"), "rgba(17,24,39,.3)"),
    # blocs de code sombres → clairs (le thème les met sur fond blanc)
    (re.compile(r"#(?:0a0f1e|0a0f1c|0a0f1d|0b0f1a)\b", re.I), "#ffffff"),
    (re.compile(r"#(?:d8dff0|cdd6ea|cdd6e6)\b", re.I), "#1f2937"),
    # texte vert très foncé posé sur l'ancien vert clair (le vert du thème est foncé)
    (re.compile(r"color:\s*#06231a\b", re.I), "color:#fff"),
]


def _luminance(r, g, b):
    def f(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def _foncer(m):
    """Texte pastel (jaune, vert clair, lavande…) pensé pour un fond sombre :
    on le fonce jusqu'à être lisible sur le gris clair des cartes (#f7f6fb).
    Le blanc et les gris restent tels quels (texte sur bouton, maquettes)."""
    hexa = m.group(2)
    if len(hexa) == 3:
        hexa = "".join(c * 2 for c in hexa)
    r, g, b = (int(hexa[i:i + 2], 16) for i in (0, 2, 4))
    saturation = (max(r, g, b) - min(r, g, b)) / 255
    fond = 0.92  # luminance de #f7f6fb
    if saturation < 0.25 or _luminance(r, g, b) > 0.9:
        return m.group(0)
    while (fond + 0.05) / (_luminance(r, g, b) + 0.05) < 4.5:
        r, g, b = int(r * 0.92), int(g * 0.92), int(b * 0.92)
    return f"{m.group(1)}#{r:02x}{g:02x}{b:02x}"


LOCAL.append((re.compile(r"((?<![\w-])color\s*:\s*)#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b"), _foncer))


def remplacer(texte, regles):
    for motif, par in regles:
        texte = motif.sub(par, texte)
    return texte


def passer_local(corps):
    """Applique LOCAL aux attributs style="..." et aux <style> du <body>."""
    corps = re.sub(r'style="([^"]*)"', lambda m: 'style="' + remplacer(m.group(1), LOCAL) + '"', corps)
    corps = re.sub(
        r"(<style[^>]*>)(.*?)(</style>)",
        lambda m: m.group(1) + remplacer(m.group(2), LOCAL) + m.group(3),
        corps,
        flags=re.S,
    )
    return corps


def absolu(texte):
    """Chemins du site (/logos/…, /equipe/…, /ressources) → https://noesisai.fr/…"""
    texte = re.sub(r'url\(/(?!/)', f"url({SITE}/", texte)
    return re.sub(r'(href|src)="/(?!/)', rf'\1="{SITE}/', texte)


def migrer(page: Path, autonome: bool = False) -> bool:
    avant = page.read_text(encoding="utf-8")
    h = avant

    # 1. Polices : Poppins (titres du blog) à la place de Space Grotesk
    h = re.sub(r"family=Space\+Grotesk:wght@[0-9;]+", "family=Poppins:wght@500;600;700", h)
    h = h.replace("Space Grotesk", "Poppins")

    tete, sep, corps = h.partition("</head>")
    if not sep:
        print(f"  ! pas de </head> : {page}")
        return False

    # 2. Icône + thème, juste après le premier </style> du <head>
    #    site : lien vers /ressources/theme.css (une page venue d'un template
    #    autonome rend sa copie du thème au profit du lien) ;
    #    autonome : copie du thème dans <style id="theme-blog">, remise à jour.
    tete = re.sub(r'<link rel="icon" href="data:image/svg\+xml[^"]*">', LIEN_ICONE, tete)
    icone = "" if 'rel="icon"' in tete else "\n" + LIEN_ICONE
    if autonome:
        bloc = '<style id="theme-blog">\n' + FEUILLE_THEME.read_text(encoding="utf-8").strip() + "\n</style>"
        if BLOC_THEME.search(tete):
            tete = BLOC_THEME.sub(lambda m: bloc, tete, count=1)
        else:
            tete = tete.replace("</style>", "</style>" + icone + "\n" + bloc + "\n", 1)
    else:
        if BLOC_THEME.search(tete):
            tete = BLOC_THEME.sub(LIEN_THEME, tete, count=1)
        if LIEN_THEME not in tete:
            tete = tete.replace("</style>", "</style>" + icone + "\n" + LIEN_THEME + "\n", 1)
    tete = remplacer(tete, PARTOUT)

    # 3. Logo dans la barre du haut (pages de ressource)
    if "brand-link" not in corps:
        corps = re.sub(
            r'(<div class="topbar">\s*<div class="wide">\s*)(<a href="[^"]*" class="back">)',
            lambda m: m.group(1) + LOGO_BARRE + m.group(2),
            corps,
            count=1,
        )

    # 4. Couleurs du thème sombre écrites en dur
    corps = remplacer(passer_local(corps), PARTOUT)

    if autonome:
        # hors du site, les chemins /logos/… ne mènent nulle part
        tete = absolu(tete)
        corps = corps.replace('<a href="#" class="back">', '<a href="/ressources" class="back">')
        corps = absolu(corps)

    h = tete + sep + corps
    if h != avant:
        page.write_text(h, encoding="utf-8")
        return True
    return False


def main():
    if sys.argv[1:2] == ["--autonome"]:
        fichiers = [Path(f) for f in sys.argv[2:]]
        if not fichiers:
            sys.exit("Indiquer le ou les fichiers HTML à passer au thème.")
        for f in fichiers:
            print(f"{f} : {'modifié' if migrer(f, autonome=True) else 'déjà à jour'}")
        return
    slugs = sys.argv[1:]
    if slugs:
        pages = [RACINE / s / "index.html" for s in slugs]
    else:
        pages = sorted(RACINE.glob("*/index.html")) + [RACINE / "index.html"]
    changees = 0
    for p in pages:
        if not p.exists():
            print(f"  ! introuvable : {p}")
            continue
        if migrer(p):
            changees += 1
    print(f"{changees} page(s) modifiée(s) sur {len(pages)}")


if __name__ == "__main__":
    main()
