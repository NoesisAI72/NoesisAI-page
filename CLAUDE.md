# NoesisAI-page : site noesisai.fr

Site vitrine React (vite-react-ssg, pré-rendu au build) + ressources en HTML statique sous
`public/ressources/<slug>/index.html`, hors du routeur React. Déployé par Vercel à chaque push
sur `main`.

## Règle d'écriture : aucun tiret cadratin

Le tiret cadratin « — » fait « texte écrit par une IA ». Il n'apparaît dans **aucun texte
visible** : titres, descriptions, contenu des ressources, pages du site.

- Incise → virgules, ou parenthèses si elle contient déjà des virgules.
- Explication ou étiquette → deux-points (« Étape 1 : … »).
- Case de tableau vide → « - ».
- Jamais de demi-cadratin « – » à la place.

Exception : le script du formulaire lead contient `[—-]` dans une expression régulière.
Ne pas y toucher.

## Ressources : ce qui doit continuer à marcher

- **Formulaire lead** (`#lead-gate`, envoi à `/api/lead`, base Notion « Prospects — Ressources
  NoesisAI ») : il se déclenche à ~48 % de la hauteur de `main.resource` et nomme la ressource
  à partir du `<title>` en retirant le suffixe « - NoesisAI ». Donc :
  - titre de page au format `<Titre> - NoesisAI` ;
  - ne rien ajouter **dans** `main.resource` qui changerait sa hauteur sans raison ;
  - changer un titre change le libellé des nouveaux prospects dans Notion : le signaler.
- **Newsletter (Brevo)** : deux points d'entrée, posés par `scripts/bloc_newsletter.py` entre des
  marqueurs `newsletter` (ne rien y écrire à la main). Style dans `theme.css`.
  - Bloc sous `.byline`, dans `header.head` : `public/ressources/newsletter.js` envoie à
    `/api/newsletter`, qui inscrit dans la liste Brevo puis garde la preuve dans la base Notion
    (« Ressource » finit par « (newsletter) » : ces personnes n'ont pas demandé à être recontactées).
  - Case du formulaire lead, envoyée à `/api/lead` : Notion d'abord, Brevo ensuite. Un échec Brevo
    n'empêche jamais de débloquer la ressource.
  - Règles CNIL : case décochée par défaut, jamais obligatoire pour lire la ressource, texte qui ne parle
    que de la newsletter. Preuve (date et heure, texte exact, page, email) dans le corps de la fiche
    Notion, plus les colonnes « Newsletter » et « Newsletter le » si elles existent.
  - Visiteur inscrit : localStorage `noesis_newsletter_ok` = `'1'`, le bloc et la case sont masqués.
  - Code commun dans `api/_newsletter.js` (le `_` évite d'en faire une route). Variables Vercel :
    `BREVO_API_KEY` et `BREVO_LIST_ID` (liste « Newsletter opt-in », jamais les listes importées 4 et 5).
  - Brevo peut bloquer les adresses IP inconnues (Paramètres, Sécurité, IP autorisées), et celles de
    Vercel changent : une erreur 401 « unrecognised IP address » dans les logs vient de là.
- **Versions `-instagram`** (tunnel Skool des DM Instagram) : `noindex`, hors sitemap, pas de
  bloc « À lire aussi », pas de newsletter. Ne pas les rediriger.

## Publier une nouvelle ressource

1. Créer `public/ressources/<slug>/index.html` en partant d'une ressource existante
   (gabarit, formulaire lead, bloc conversion).
2. L'ajouter à `public/ressources/index.html` (le hub) et à `public/sitemap.xml`.
3. Ajouter le slug à un thème de `CLUSTERS` dans `scripts/maillage_ressources.py`, puis lancer
   `python3 scripts/maillage_ressources.py public/ressources` (blocs « À lire aussi »).
4. Lancer `uv run --with pillow python3 scripts/seo_ressources.py` : il sort les images intégrées en
   base64 dans `public/ressources/img/` (avec leurs dimensions, pour que la hauteur de `main.resource`
   ne bouge pas), crée l'image d'aperçu `public/ressources/og/<slug>.jpg`, écrit les balises d'aperçu et
   les données structurées entre `<!-- seo:debut -->` et `<!-- seo:fin -->`, pose le bloc newsletter et
   la case du formulaire (`scripts/bloc_newsletter.py`), et régénère `public/llms.txt`.
   Ne rien écrire à la main entre ces deux marqueurs : le script les réécrit.
   Les dates de publication et de mise à jour viennent de git : un commit purement technique qui
   touche beaucoup de ressources commence par « SEO : » pour qu'elles ne soient pas datées du jour.
5. `npm run build`, vérifier la page, puis commit et push après validation d'Ugo.
6. **Ressource ou article (règle d'Ugo du 18/11/2026)** : mesurer la demande du sujet (Ubersuggest
   `keyword_suggestions`, `locId` 2250, `language` fr). S'il est recherché (au moins 500 recherches par
   mois pour un sujet IA, 50 pour un sujet métier) et que la première page de Google est accessible,
   proposer à Ugo l'article de blog qui vise cette recherche (procédure ci-dessous). La ressource devient
   alors le bonus en fin d'article : `<meta name="robots" content="noindex, follow">`, entrée retirée de
   `public/sitemap.xml`, encadré de renvoi vers l'article ; `scripts/seo_ressources.py` lui retire ensuite
   ses données structurées et son entrée de `llms.txt`, mais garde son aperçu pour LinkedIn. Sinon, la
   ressource reste seule. Premier cas : `/blog/meilleure-ia` et `panorama-2026-outils-ia`.
7. `scripts/seo_ressources.py` réécrit parfois les dates JSON-LD d'autres ressources (git `--follow`) :
   annuler ces modifications hors sujet avant de committer.

## Blog (/blog)

Un article = un fichier `content/blog/<slug>.md` : en-tête YAML (titre, description, date,
categorie, mot_cle, offre, brouillon, faq) puis le texte en Markdown. Le plugin
`noesis-blog-markdown` de `vite.config.ts` le convertit en HTML au build ; `src/blog/articles.ts`
liste les articles, `src/pages/blog/` contient l'accueil du blog et le modèle d'article (sommaire,
FAQ, appel à l'action vers la prise de rendez-vous iClosed, articles liés, données
structurées BlogPosting + fil d'Ariane + FAQ).

Publier un article :
1. Copier `content/blog/_modele.md` (jamais publié, comme tout fichier `_*.md`) en
   `content/blog/<slug>.md`, avec `brouillon: true`.
2. Relire en local : `npm run dev`, puis `/blog/<slug>` (les brouillons ne sont visibles qu'en local).
3. Passer `brouillon: false`, puis lancer `uv run --with pillow python3 scripts/seo_ressources.py` :
   image d'aperçu `public/og/blog/<slug>.jpg`, entrées du plan du site entre
   `<!-- blog:debut -->` et `<!-- blog:fin -->`, section Blog de `public/llms.txt`.
4. `npm run build`, vérifier, puis commit et push après validation d'Ugo.

Règles d'écriture : vouvoiement (public de dirigeants), aucun tiret cadratin, aucun nom de client,
une réponse claire dès le premier paragraphe, un lien vers l'offre concernée. Le blog est en
ligne depuis le 14/11/2026 (lien « Blog » dans le menu et le pied de page). Écrire les montants avec
des espaces insécables (2 500 €) pour qu'ils ne se coupent pas en fin de ligne.

## Outils dans un article

Un article peut insérer un outil interactif avec le repère `<!-- simulateur:<nom> -->` sur sa propre
ligne (liste `SIMULATEURS` de `src/pages/blog/BlogArticle.tsx`). Seul outil aujourd'hui : `logiciel`, le
simulateur de prix de `/blog/prix-logiciel-sur-mesure#simulateur` (composant
`src/components/blog/SimulateurLogiciel.tsx`, montants dans `src/data/simulateur.ts`, calés sur
2 500 à 10 000 € HT). Le texte qui suit l'outil reçoit la classe `article-suite` (pas de chapeau).

## Pages d'offre détaillées

`/crm-sur-mesure` et `/erp-sur-mesure` (depuis le 04/12/2026) : un seul modèle,
`src/pages/services/OffreSurMesure.tsx`, et leurs textes dans `src/data/offres.ts`. Une nouvelle page
de ce type = une entrée de `OFFRES_DETAIL`, une route dans `src/routes.tsx`, une ligne dans
`public/sitemap.xml`, dans `PAGES_SITE` et dans la liste des offres de `llms_txt()`
(`scripts/seo_ressources.py`), et un lien dans `SOUS_OFFRES` (pied de page).

## Balises des pages du site React

Titre, description, canonical, aperçus et données structurées passent par le composant
`src/components/Seo.tsx` (une seule source par page) ; `index.html` n'en contient plus. Les images
d'aperçu des pages sont dans `public/og/` (générées par le même script).

## Cookies et Google Tag Manager (GTM-WWWDS7TL)

Chaque page porte, juste après `<meta charset>` : le consentement Google par défaut (refusé, sauf
choix gardé), la balise GTM, puis `public/consentement.js` (bandeau cookies, règles CNIL).
- Pages React : dans `index.html`. Ressources statiques : bloc `<!-- gtm:debut -->` …
  `<!-- gtm:fin -->`, posé par `scripts/balise_gtm.py` et réécrit par `seo_ressources.py` à chaque
  passage (une nouvelle ressource le reçoit à l'étape 4 ; ne pas le recopier à la main).
- **Aucun traceur en dur dans `index.html`** : le pixel Meta et Leadsy sont chargés par
  `consentement.js` après accord « Publicité », seulement là où `data-pub` les liste (le site React,
  pas les ressources). Plausible (sans cookie, exempté) reste chargé sans condition.
- Choix dans localStorage `noesis_consentement` = `{v, t, mesure, pub}`, gardé 6 mois. Le lien
  « Gérer les cookies » est tout élément `[data-cookies]` : pied de page (`Footer.tsx`, `Cadre.tsx`),
  page /confidentialite, et ajouté par le script dans le `<footer>` des ressources.
- Dans GTM : les balises Google suivent le mode consentement d'elles-mêmes. Une balise d'un autre
  éditeur (LinkedIn, TikTok…) doit exiger le consentement `ad_storage` (paramètres de consentement de
  la balise) ou se déclencher sur l'événement `cookie_consent_update`, sinon elle tourne sans accord.
- Changer le format du choix : passer `VERSION` à 2 dans `consentement.js` **et** `c.v === 2` dans
  les deux copies du défaut (index.html, `BLOC` de balise_gtm.py) : tout le monde revoit le bandeau.

## Boutons « Parler de votre projet » : iClosed direct

Depuis le 04/12/2026 (demande d'Ugo), tous les boutons d'appel à l'action du site (`BoutonDemande`,
`LienDemande` de `src/components/DemandeInfos.tsx`, et le bouton de l'en-tête dans `Navbar.tsx`)
ouvrent `ICLOSED_URL` (`src/data/content.ts`) dans un nouvel onglet, comme avant le 14/11. La
fenêtre formulaire « Parlons de votre projet » reste dans `DemandeInfos.tsx`, mais plus rien ne
l'ouvre : ne pas la rebrancher sans demande d'Ugo.

## Liens vers les ressources depuis le site React

`/ressources` est servi en statique : un `<Link>` du routeur afficherait la 404 du site.
Utiliser un `<a href>` classique, ou `<Button href="/ressources" reload>`.

## Portfolio (/portfolio) : page invisible

Portfolio envoyé en lien direct aux prospects (refonte du portfolio Notion, 20/11/2026). Il garde
la barre de navigation du site, mais **aucun lien n'y mène** : pas dans le menu, pas dans le pied
de page, pas dans `public/sitemap.xml` ni `public/llms.txt`, et `noindex` des deux côtés
(`<Seo noindex>` + en-tête `X-Robots-Tag` dans `vercel.json`). Ne pas l'ajouter au plan du site.

- Contenu : `src/data/portfolio.ts` (textes et cas clients). Un cas = une entrée de
  `CAS_CLIENTS` ; son `slug` donne `/portfolio/<slug>`, pré-rendue au build (`vite.config.ts`).
- Source : la base Notion « Réalisations » de la page « 🏆 Portfolio NoesisAI »
  (https://app.notion.com/p/4ea05dded70f4024a25425962eeccc7e). Une autre copie, plus ancienne, existe
  sous « [Catalogue] 63 Skills Claude » : ne pas s'en servir. Ordre de la galerie = celui de Notion
  (date de livraison, les cas sans date à la fin).
- Noms des interlocuteurs côté client retirés des textes (rôle seulement), comme le nom des clients
  de nos clients.
- Logos : `public/portfolio/logos/`, recadrés sur leur contenu ; `ratio` (largeur / hauteur du
  fichier) donne à chaque logo le même poids visuel, `fond` colore la plaque d'un logo sur fond sombre.
- Pages : `src/pages/portfolio/` (galerie de logos cliquables, sans filtres à la demande d'Ugo, + fiche détaillée), éléments communs dans
  `src/components/portfolio/Elements.tsx`.
