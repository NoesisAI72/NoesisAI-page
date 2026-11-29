"""Consentement cookies + Google Tag Manager (GTM-WWWDS7TL) dans les ressources statiques.

    python3 scripts/balise_gtm.py            # toutes les pages de public/ressources/
    python3 scripts/balise_gtm.py --essai    # liste les pages à modifier, n'écrit rien

Les pages React reçoivent le même bloc par index.html (gabarit du pré-rendu). Les ressources sont
hors du routeur React : le bloc est posé juste après <meta charset> (sinon après <head>), entre
<!-- gtm:debut --> et <!-- gtm:fin -->. Il contient, dans cet ordre :
  1. le consentement Google par défaut (refusé, sauf choix gardé dans localStorage
     « noesis_consentement », mêmes règles que public/consentement.js) ;
  2. la balise GTM ;
  3. public/consentement.js (bandeau cookies et lien « Gérer les cookies » du pied de page).
Pas de data-pub ici : le pixel Meta et Leadsy ne sont pas chargés sur les ressources.

Idempotent : le bloc est retiré puis reposé au même endroit. seo_ressources.py appelle poser_gtm()
sur chaque page, donc une nouvelle ressource le reçoit sans étape en plus.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

RESS = Path(__file__).resolve().parent.parent / "public" / "ressources"
DEBUT, FIN = "<!-- gtm:debut -->", "<!-- gtm:fin -->"
BLOC = f"""{DEBUT}
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  (function () {{
    var c = null;
    try {{ c = JSON.parse(localStorage.getItem("noesis_consentement")); }} catch (e) {{}}
    var ok = c && c.v === 1 && Date.now() - c.t < 15724800000;
    var m = ok && c.mesure ? "granted" : "denied";
    var p = ok && c.pub ? "granted" : "denied";
    gtag("consent", "default", {{ analytics_storage: m, ad_storage: p, ad_user_data: p, ad_personalization: p, wait_for_update: 500 }});
    gtag("set", "ads_data_redaction", true);
  }})();
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WWWDS7TL"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
</script>
<script defer src="/consentement.js"></script>
{FIN}"""


def poser_gtm(h: str) -> str:
    """Renvoie la page avec le bloc juste après <meta charset> (ou <head>), une seule fois."""
    h = re.sub(r"\n?" + re.escape(DEBUT) + r".*?" + re.escape(FIN), "", h, count=1, flags=re.S)
    m = re.search(r"<meta\s+charset=[^>]*>", h, flags=re.I) or re.search(r"<head(\s[^>]*)?>", h, flags=re.I)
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
