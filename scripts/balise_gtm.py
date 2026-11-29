"""Balise Google Tag Manager (GTM-WWWDS7TL) dans les ressources statiques.

    python3 scripts/balise_gtm.py            # toutes les pages de public/ressources/
    python3 scripts/balise_gtm.py --essai    # liste les pages à modifier, n'écrit rien

Les pages React reçoivent la balise par index.html (gabarit du pré-rendu). Les ressources sont
hors du routeur React : la balise est posée juste après <head>, entre <!-- gtm:debut --> et
<!-- gtm:fin -->. Idempotent : le bloc est réécrit à l'identique s'il existe déjà.
seo_ressources.py appelle poser_gtm() sur chaque page, donc une nouvelle ressource la reçoit
sans étape en plus.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

RESS = Path(__file__).resolve().parent.parent / "public" / "ressources"
DEBUT, FIN = "<!-- gtm:debut -->", "<!-- gtm:fin -->"
BLOC = f"""{DEBUT}
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WWWDS7TL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
</script>
{FIN}"""


def poser_gtm(h: str) -> str:
    """Renvoie la page avec le bloc GTM juste après <head> (une seule fois)."""
    if DEBUT in h and FIN in h:
        return re.sub(re.escape(DEBUT) + r".*?" + re.escape(FIN), lambda _: BLOC, h, count=1, flags=re.S)
    m = re.search(r"<head(\s[^>]*)?>", h, flags=re.I)
    if not m:
        raise ValueError("pas de <head>")
    return h[: m.end()] + "\n" + BLOC + h[m.end():]


def main(argv: list) -> None:
    essai = "--essai" in argv
    fichiers = [f for f in sorted(RESS.glob("*/index.html")) + [RESS / "index.html"]
                if f.parent.name not in ("img", "og")]
    modifiees = 0
    for f in fichiers:
        h = f.read_text(encoding="utf-8")
        nouveau = poser_gtm(h)
        if nouveau != h:
            modifiees += 1
            if essai:
                print(f.relative_to(RESS.parent.parent))
            else:
                f.write_text(nouveau, encoding="utf-8")
    print(f"{len(fichiers)} pages, {modifiees} {'à modifier' if essai else 'modifiées'}")


if __name__ == "__main__":
    main(sys.argv[1:])
