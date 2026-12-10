"""Inscription à la newsletter dans les ressources statiques.

    python3 scripts/bloc_newsletter.py            # toutes les pages de public/ressources/
    python3 scripts/bloc_newsletter.py --essai    # liste les pages à modifier, n'écrit rien

Pose deux choses dans chaque ressource :
  1. le bloc d'inscription, dans <header class="head"> juste après .byline (jamais dans
     main.resource : le formulaire lead se déclenche selon sa hauteur), entre
     <!-- newsletter:debut --> et <!-- newsletter:fin --> ;
  2. si la page a le formulaire lead (#lead-gate), une case facultative et décochée avant son
     bouton, et dans son script l'envoi de cet accord à /api/lead.
Style dans public/ressources/theme.css, comportement du bloc dans public/ressources/newsletter.js.

Pas de newsletter sur le hub /ressources ni sur les versions « -instagram » (tunnel Skool).

Idempotent : tout est retiré puis reposé au même endroit. seo_ressources.py appelle
poser_newsletter() sur chaque page, donc une nouvelle ressource la reçoit sans étape en plus. Une
page dont le formulaire ne ressemble plus au gabarit lève une erreur au lieu d'être à moitié modifiée.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

RESS = Path(__file__).resolve().parent.parent / "public" / "ressources"

DEBUT, FIN = "<!-- newsletter:debut -->", "<!-- newsletter:fin -->"
BLOC = f"""
    {DEBUT}
    <script>try{{if(localStorage.getItem('noesis_newsletter_ok')==='1')document.documentElement.classList.add('nl-ok')}}catch(e){{}}</script>
    <section class="nl" aria-labelledby="nl-titre">
      <form id="nl-form" novalidate>
        <p class="nl-titre" id="nl-titre">Reçois les prochaines ressources par mail</p>
        <p class="nl-phrase">Les nouvelles ressources et un cas concret d'IA en entreprise, 1 à 2 mails par mois.</p>
        <div class="nl-ligne">
          <div class="nl-champ">
            <label for="nl-prenom">Prénom (facultatif)</label>
            <input id="nl-prenom" name="firstName" type="text" autocomplete="given-name" maxlength="100">
          </div>
          <div class="nl-champ">
            <label for="nl-email">Email</label>
            <input id="nl-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required>
          </div>
          <label class="nl-case" for="nl-accord">
            <input id="nl-accord" name="consent" type="checkbox" required>
            <span id="nl-accord-texte">J'accepte de recevoir la newsletter de NoesisAI (1 à 2 mails par mois). Je peux me désinscrire à tout moment.</span>
          </label>
          <button class="nl-envoi" type="submit">Je m'inscris</button>
        </div>
        <input class="nl-piege" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="nl-mention">Ton email sert uniquement à t'envoyer la newsletter. <a href="/confidentialite">Confidentialité</a></p>
      </form>
      <p class="nl-message" id="nl-message" role="status" aria-live="polite"></p>
    </section>
    <script defer src="/ressources/newsletter.js"></script>
    {FIN}"""

CASE_DEBUT, CASE_FIN = "<!-- newsletter-case:debut -->", "<!-- newsletter-case:fin -->"
CASE = f"""{CASE_DEBUT}
    <label class="gate-news" for="gate-newsletter">
      <input id="gate-newsletter" name="newsletter" type="checkbox">
      <span>Je veux aussi recevoir la newsletter NoesisAI (1 à 2 mails par mois, désinscription en un clic).</span>
    </label>
    {CASE_FIN}
    """

JS_DEBUT, JS_FIN = "/* newsletter:debut */", "/* newsletter:fin */"
JS_ENVOI = f"""
    {JS_DEBUT}
    payload.newsletter=!!(form.newsletter&&form.newsletter.checked);
    if(payload.newsletter){{
      payload.consentText=form.querySelector('.gate-news span').textContent.trim();
      payload.page=location.pathname.replace(/\\/(index\\.html)?$/,'').split('/').pop();
    }}
    {JS_FIN}"""
JS_SUCCES = f"{JS_DEBUT} if(payload.newsletter){{ try{{localStorage.setItem('noesis_newsletter_ok','1');}}catch(e){{}} }} {JS_FIN} "

BYLINE = re.compile(r'<header class="head">.*?<div class="byline">.*?</div>', re.S)
BOUTON = re.compile(r'<button class="gate-submit"')
FIN_PAYLOAD = re.compile(r"source:'LinkedIn'\s*\};")
SUCCES = re.compile(r"\.then\(function\(\)\{ (?=unlock\(true\);)")


def concernee(slug: str) -> bool:
    return not slug.endswith("-instagram")


def retirer_newsletter(h: str) -> str:
    """La page telle qu'elle était avant la pose, au caractère près."""
    h = re.sub(r"\n    " + re.escape(DEBUT) + r".*?" + re.escape(FIN), "", h, flags=re.S)
    h = re.sub(re.escape(CASE_DEBUT) + r".*?" + re.escape(CASE_FIN) + r"\n    ", "", h, flags=re.S)
    h = re.sub(r"\n    " + re.escape(JS_DEBUT) + r"\n.*?" + re.escape(JS_FIN), "", h, flags=re.S)
    return re.sub(re.escape(JS_DEBUT) + r" .*?" + re.escape(JS_FIN) + " ", "", h)


def inserer(h: str, repere: re.Pattern, ajout: str, nom: str, avant: bool = False) -> str:
    trouves = list(repere.finditer(h))
    if len(trouves) != 1:
        raise ValueError(f"{nom} : {len(trouves)} trouvé(s) au lieu de 1")
    i = trouves[0].start() if avant else trouves[0].end()
    return h[:i] + ajout + h[i:]


def poser_newsletter(h: str, slug: str) -> str:
    """Renvoie la page avec le bloc du haut et, s'il y a un formulaire lead, sa case."""
    h = retirer_newsletter(h)
    if not concernee(slug):
        return h
    h = inserer(h, BYLINE, BLOC, f"{slug}, .byline")
    if 'id="lead-gate"' in h:
        h = inserer(h, BOUTON, CASE, f"{slug}, bouton du formulaire", avant=True)
        h = inserer(h, FIN_PAYLOAD, JS_ENVOI, f"{slug}, données envoyées par le formulaire")
        h = inserer(h, SUCCES, JS_SUCCES, f"{slug}, succès du formulaire")
    return h


def main(argv: list) -> None:
    essai = "--essai" in argv
    fichiers = [f for f in sorted(RESS.glob("*/index.html")) if f.parent.name not in ("img", "og")]
    # Tout est calculé avant la première écriture : une erreur ne laisse pas le travail à moitié fait.
    pages = []
    for f in fichiers:
        h = f.read_text(encoding="utf-8")
        pages.append((f, h, poser_newsletter(h, f.parent.name)))
    modifiees = 0
    for f, h, nouveau in pages:
        if nouveau != h:
            modifiees += 1
            if essai:
                print(f.relative_to(RESS.parent.parent))
            else:
                f.write_text(nouveau, encoding="utf-8")
    blocs = sum(DEBUT in n for _, _, n in pages)
    cases = sum(CASE_DEBUT in n for _, _, n in pages)
    print(f"{len(pages)} pages, {modifiees} {'à modifier' if essai else 'modifiées'} "
          f"({blocs} avec le bloc, {cases} avec la case du formulaire)")


if __name__ == "__main__":
    main(sys.argv[1:])
