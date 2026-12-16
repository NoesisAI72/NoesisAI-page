---
titre: "Claude en entreprise : Team ou Enterprise, prix et RGPD"
description: "Claude Team dès 2 personnes, Enterprise dès 20 sièges : les prix vérifiés le 4 décembre 2026, vos données, le RGPD et la méthode pour déployer Claude en PME."
date: 2026-12-04
maj: 2026-12-16
categorie: formation
mot_cle: "claude entreprise"
offre: /formation-ia
brouillon: false
faq:
  - q: "Combien coûte Claude Enterprise ?"
    r: "Le 4 décembre 2026, le siège Enterprise coûte 20 $ par personne et par mois hors taxes, payé à l'année, avec 20 sièges minimum en achat en ligne et 50 avec l'équipe commerciale d'Anthropic. Ce prix ne comprend aucun usage : tout ce que l'équipe consomme dans le chat, Claude Code et Cowork est facturé en plus, au tarif de l'API."
  - q: "Quelle différence entre Claude Team et Claude Enterprise ?"
    r: "Team, de 2 à 150 personnes, inclut un usage plafonné dans le prix du siège. Enterprise, à partir de 20 sièges, facture l'usage réel sans plafond et ajoute des contrôles pour le service informatique : gestion automatique des comptes depuis l'annuaire (SCIM), journaux d'audit, durée de conservation des données réglable et API de conformité."
  - q: "Claude est-il conforme au RGPD ?"
    r: "Sur Team et Enterprise, votre entreprise reste responsable de ses données et Anthropic agit comme sous-traitant. Son contrat de traitement des données (DPA), avec les clauses contractuelles types de la Commission européenne, s'applique dès que vous acceptez ses conditions commerciales. Les données sont stockées aux États-Unis. Le reste dépend de vous : comptes professionnels, charte d'usage, formation de l'équipe et registre des traitements à jour, comme le recommande la CNIL."
  - q: "Claude se sert-il des données de l'entreprise pour entraîner ses modèles ?"
    r: "Pas par défaut sur Team et Enterprise : la page des tarifs indique qu'aucun entraînement n'a lieu sur vos contenus pour ces deux offres. Sur les offres individuelles (Free, Pro, Max, Ultra), l'option est active tant que la personne ne la désactive pas dans ses réglages."
  - q: "Peut-on payer Claude Team ou Enterprise en euros ?"
    r: "Pour Team, la devise et les taxes dépendent du pays : le montant exact s'affiche sur claude.ai/upgrade avant de payer. Enterprise acheté en ligne se paie uniquement en dollars. Le paiement sur facture ou dans une autre devise passe par l'équipe commerciale d'Anthropic, à partir de 50 sièges."
---

Anthropic propose deux offres de Claude pour les entreprises. **Claude Team** couvre les équipes de 2 à 150 personnes, à partir de 20 $ par personne et par mois hors taxes en annuel, usage compris. **Claude Enterprise** démarre à 20 sièges : 20 $ par siège, mais l'usage se paie en plus, au tarif de l'API. Pour la plupart des PME, Team suffit. La vraie question vient ensuite : par quoi commencer pour que l'équipe s'en serve vraiment.

> **En bref**, vérifié le 4 décembre 2026 sur claude.com et le centre d'aide d'Anthropic :
> - Team : de 2 à 150 personnes. Siège Standard à 20 $ HT par mois en annuel (25 $ en mensuel), siège Premium à 100 $ (125 $).
> - Enterprise : 20 $ HT par siège et par mois, payé à l'année, 20 sièges minimum en ligne (50 avec l'équipe commerciale). L'usage s'ajoute, au tarif de l'API, sans plafond.
> - Sur les deux offres : pas d'entraînement des modèles sur vos contenus par défaut, connexion unique (SSO), une seule facture, Claude Code et Cowork inclus.
> - RGPD : votre entreprise reste responsable de ses données, Anthropic est sous-traitant et le contrat de traitement est inclus. Données stockées aux États-Unis.
> - L'abonnement compte moins que la méthode : audit, connectique, choix de l'outil, un premier test, puis le déploiement.

## Claude entreprise : de quoi parle-t-on ?

Derrière « Claude entreprise », il y a deux façons d'utiliser Claude, qu'Anthropic présente côte à côte sur [sa page Enterprise](https://claude.com/fr/solutions/enterprise) :

1. **Un compte Claude pour chaque salarié**, avec les offres Team ou Enterprise. Chacun utilise Claude sur le web, l'ordinateur et le téléphone. L'entreprise garde la main sur les accès, les réglages et la facture.
2. **L'IA de Claude branchée dans vos outils**, par la plateforme pour développeurs (l'API). Personne n'ouvre Claude : il travaille à l'intérieur d'une automatisation, d'un agent ou d'un logiciel métier. Cela se paie à l'usage, sans abonnement.

Cet article traite surtout de la première. La seconde revient plus bas, au moment de choisir les outils.

Avec un compte Team ou Enterprise, chaque salarié dispose, d'après [la page des tarifs](https://claude.com/pricing) :

- **du chat**, pour rédiger, analyser, préparer une réunion ;
- **de Cowork**, pour confier à Claude une tâche longue sur ses fichiers et ses outils ;
- **de Claude Code**, pour coder et automatiser ([notre guide d'installation](/blog/installer-claude-code)) ;
- **de Claude dans Microsoft 365, Outlook et Chrome**, et de Claude pour Google Workspace (en bêta) ;
- **de Claude Design, Slides, Docs et Data**, pour produire des visuels, des présentations, des documents et des tableaux de bord ;
- **des connecteurs** vers Google Drive, Gmail, Google Agenda, GitHub, Microsoft 365 et Slack, et d'une recherche dans les outils de l'entreprise ([comment fonctionnent les connecteurs](/blog/serveur-mcp)).

## Claude Team : l'offre faite pour les PME

Team s'adresse aux structures de 2 à 150 personnes. Deux types de sièges, que vous pouvez mélanger, d'après [la page de l'offre Team](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) consultée le 4 décembre 2026 :

| Siège | Prix par mois | Usage par session |
|---|---|---|
| Standard | 20 $ en annuel, 25 $ en mensuel | 1,25 fois l'offre Pro |
| Premium | 100 $ en annuel, 125 $ en mensuel | 6,25 fois l'offre Pro |

Prix hors taxes, par personne. Les limites sont individuelles : si une personne atteint la sienne, les autres continuent. Au-delà, l'entreprise peut acheter des crédits d'usage à l'avance.

Ce que Team apporte par rapport à des comptes individuels :

- **Une facture et une administration centrales.** Vous ajoutez ou retirez un siège en cours d'année, et vous récupérez l'accès quand quelqu'un quitte l'entreprise.
- **La connexion unique (SSO).** Chacun se connecte avec son compte professionnel, et vous pouvez interdire la création d'autres organisations Claude au nom de votre domaine.
- **Vos contenus ne servent pas à entraîner les modèles**, sans réglage à faire.
- **Des réglages communs** : instructions valables pour toute l'organisation, [skills](/blog/skills-claude) déployées à toute l'équipe, contrôle des connecteurs autorisés, plafonds de dépense.
- **Jusqu'à 500 $ par mois de crédits API** mutualisés, pour brancher Claude dans vos propres outils.

Le détail des offres individuelles et le budget annuel selon la taille de l'équipe sont dans notre article sur [les prix de Claude Pro, Max et Team](/blog/prix-claude).

## Claude Enterprise : ce qui change vraiment

Enterprise n'est pas « Team en plus grand ». Il fonctionne autrement, comme l'explique [la page de l'offre Enterprise](https://support.claude.com/fr/articles/9797531-qu-est-ce-que-le-plan-enterprise) :

- **Le siège donne l'accès, pas l'usage.** 20 $ par personne et par mois, payés à l'année. Tout ce que l'équipe consomme, dans le chat, Claude Code ou Cowork, est facturé en plus au tarif de l'API.
- **Pas de limite d'usage par personne.** Pour garder la maîtrise, l'administrateur fixe des plafonds de dépense pour l'organisation et pour chaque personne.
- **20 sièges minimum** en achat en ligne, paiement en dollars uniquement. Avec l'équipe commerciale, c'est 50 sièges minimum, avec paiement sur facture et dans d'autres devises.

Ce qu'Enterprise ajoute à Team concerne surtout le service informatique et la conformité :

- **la gestion automatique des comptes (SCIM)** : quand un salarié arrive ou part dans l'annuaire de l'entreprise, son accès à Claude suit, sans action manuelle ;
- **les journaux d'audit**, pour savoir qui a fait quoi et quand ;
- **une durée de conservation des données réglable** ;
- **l'API de conformité**, pour extraire conversations et fichiers lors d'un contrôle ;
- **des rôles et des permissions fins**, et une liste des adresses réseau autorisées ;
- **l'option d'inférence aux États-Unis uniquement**, avec un usage facturé 1,1 fois le tarif normal ([détail](https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization)).

### Team ou Enterprise : la comparaison pour 20 personnes

| Poste | Team Standard | Enterprise |
|---|---|---|
| Sièges | 20 x 20 $ x 12 = 4 800 $ | 20 x 20 $ x 12 = 4 800 $ |
| Usage | compris, dans la limite de chaque siège | en plus, au tarif de l'API |
| Budget annuel | 4 800 $ | 4 800 $ + l'usage réel |

À nombre de sièges égal, Enterprise coûte donc toujours plus cher que Team dès que l'équipe s'en sert. Pour fixer les idées, au tarif affiché le 4 décembre 2026, Claude Opus 5.5 coûte 4 $ par million de jetons lus et 20 $ par million de jetons écrits (le jeton est l'unité de texte des IA). Une grosse tâche qui lit 200 000 jetons et en écrit 20 000 revient à 0,2 x 4 $ + 0,02 x 20 $ = 1,20 $.

### La grille pour choisir

| Votre situation | L'offre |
|---|---|
| De 2 à 19 personnes | Team : Enterprise n'est pas accessible sous 20 sièges |
| De 20 à 150 personnes, sans exigence particulière du service informatique | Team, au budget prévisible |
| Gestion des comptes par l'annuaire, journaux d'audit ou conservation des données réglable exigés | Enterprise |
| Plus de 150 personnes | Enterprise |
| Paiement sur facture ou en euros | Enterprise avec l'équipe commerciale, dès 50 sièges |

## Claude et le RGPD : vos données, vos obligations

C'est la question que posent tous les dirigeants : peut-on confier des données de l'entreprise à Claude sans se mettre en faute avec le RGPD ? Oui, sur Team ou Enterprise, à condition de faire votre part. Voici ce que disent les pages officielles d'Anthropic et de la CNIL au 4 décembre 2026.

### Ce qu'Anthropic s'engage à faire

- **Votre entreprise reste maître de ses données.** Sur Team et Enterprise, c'est vous le « responsable de traitement ». Anthropic est votre « sous-traitant » : il traite les données uniquement pour faire fonctionner Claude, selon vos instructions ([centre de confidentialité](https://privacy.claude.com/en/articles/9267385-does-anthropic-act-as-a-data-processor-or-controller)). Votre administrateur peut exporter les conversations de l'équipe.
- **Pas d'entraînement sur vos contenus.** Anthropic ne s'en sert pas pour entraîner ses modèles, sauf si vous rejoignez volontairement son programme de partenaires de développement. Sur les offres individuelles, l'option est active tant que la personne ne la coupe pas. Raison de plus pour ne pas laisser une équipe travailler sur des comptes personnels.
- **Le contrat de sous-traitance est déjà signé.** Le RGPD impose un contrat avec tout prestataire qui traite vos données. Celui d'Anthropic (le « DPA »), avec les clauses contractuelles types de la Commission européenne, fait partie de ses conditions commerciales : vous l'acceptez en souscrivant ([centre d'aide](https://support.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa)).
- **Des données stockées aux États-Unis.** D'après [le centre de confidentialité](https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers), les données sont stockées aux États-Unis. Le traitement des demandes peut passer par des serveurs aux États-Unis, en Europe, en Asie et en Australie. Ce transfert hors d'Europe est encadré par les clauses contractuelles types du contrat ci-dessus.
- **Une conservation limitée.** Une conversation supprimée disparaît tout de suite de l'historique, et des serveurs d'Anthropic sous 30 jours ([détail](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)). Seul Enterprise permet de régler cette durée pour toute l'organisation.
- **Des certifications de sécurité.** La page Enterprise affiche les certifications SOC 2 et ISO 27001.

### Ce qui reste à votre charge

Le contrat ne suffit pas : en cas de mauvais usage par un salarié, c'est l'entreprise qui en répond. La CNIL le rappelle dans [ses questions-réponses sur l'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative), et recommande notamment de :

1. **Passer par des comptes professionnels**, créés avec l'adresse de l'entreprise, jamais par des comptes personnels.
2. **Écrire une charte d'usage** : ce que l'équipe peut confier à Claude, et ce qu'elle ne doit jamais y mettre, par exemple des secrets d'affaires ou certaines données personnelles.
3. **Former l'équipe** : comprendre comment Claude fonctionne, vérifier ses réponses, ne jamais les reprendre telles quelles.
4. **Associer votre délégué à la protection des données (DPO)**, si vous en avez un, et mener une analyse d'impact pour les usages sensibles.

Pensez aussi à votre [registre des traitements](https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement) : si des données personnelles de clients ou de salariés passent par Claude, il doit mentionner ce nouveau destinataire et le transfert vers les États-Unis.

Si vos données doivent rester en Europe, Claude Team et Enterprise ne le permettent pas aujourd'hui. Deux pistes : anonymiser ce qui est sensible avant de le confier à Claude, ou choisir une IA hébergée en Europe ou chez vous. Notre comparatif de [la meilleure IA pour votre entreprise](/blog/meilleure-ia) liste les offres concernées.

### La charte d'usage de Claude : ce qu'elle doit contenir

La charte tient en une ou deux pages, lue et acceptée par chaque utilisateur. Dans une PME, elle répond à six questions :

1. **Qui a accès, et avec quel compte** : uniquement des comptes professionnels de l'offre Team ou Enterprise, jamais un compte personnel.
2. **Ce qu'on peut confier à Claude** : rédiger, résumer, analyser des documents internes, préparer une offre ou un compte rendu.
3. **Ce qu'on n'y met jamais** : secrets d'affaires, données sensibles (santé, coordonnées bancaires), documents qu'un client vous a confiés sous confidentialité.
4. **La relecture** : une personne vérifie toute réponse avant de l'envoyer à un client ou de s'en servir pour décider.
5. **Les connecteurs** : quels outils de l'entreprise Claude peut lire (messagerie, Drive, CRM), et qui autorise un nouveau branchement.
6. **À qui s'adresser** en cas de doute ou d'erreur : un référent IA, et votre DPO si vous en avez un.

Relisez-la à chaque nouvel usage ou nouveau connecteur : c'est elle qui transforme les recommandations de la CNIL en règles que l'équipe applique.

## Déployer Claude dans votre entreprise : la méthode en 5 étapes

Acheter des sièges prend cinq minutes. Faire en sorte que l'équipe s'en serve encore dans trois mois, c'est un autre travail. La règle que nous appliquons en mission : on ne commence jamais par l'outil.

### 1. L'audit opérationnel et organisationnel

Avant de parler d'IA, on fait une photo honnête de l'entreprise : qui fait quoi, quelles tâches reviennent, avec quels outils, et où ça coince. Un tableur suffit : une ligne par tâche, avec la personne, la fréquence, l'outil utilisé et le point de blocage. Demandez aussi à chacun ce qui l'agace le plus dans sa journée. Les meilleures pistes sont souvent là.

Une précaution : l'IA ne corrige pas un process flou, elle l'accélère. Si deux personnes font la même tâche de deux façons, mettez-les d'accord avant d'automatiser quoi que ce soit.

### 2. L'audit de connectique

Pour chaque outil de la liste, une seule question : comment l'IA peut-elle y accéder ? Il existe quatre portes, de la plus solide à la plus fragile :

- **par API**, la porte officielle prévue pour les échanges entre logiciels ;
- **par un connecteur IA**, quand Claude se branche directement sur l'outil ;
- **par l'écran**, quand Claude pilote le logiciel dans le navigateur, comme une personne ;
- **par fichier ou par mail**, en dernier recours : un export régulier, ou les mails automatiques que le logiciel envoie déjà.

La porte « écran » reste fragile : un bouton qui change de place et tout s'arrête. Elle convient pour un usage ponctuel, pas pour un process qui doit tourner seul.

### 3. Le choix des outils

C'est seulement maintenant qu'on choisit, et Claude n'est pas toujours la réponse :

| Votre besoin | L'outil le plus adapté |
|---|---|
| Des tâches variées, propres à chaque personne : rédiger, analyser, préparer | Claude, avec ses connecteurs et une équipe formée |
| Un process répétitif, en volume, avec un déclencheur clair (mail reçu, formulaire, appel) | n8n, avec l'IA de Claude branchée dedans |
| Un besoin standard : compta, paie, signature, CRM | Un logiciel du marché |
| Une façon de travailler propre à votre métier, que rien ne couvre | Un outil sur mesure |

Le réflexe : une personne pilote la tâche, c'est Claude. La tâche doit tourner sans personne, c'est une [automatisation](/automatisation). Le marché le fait déjà bien, c'est le logiciel métier.

### 4. Le premier test

On prouve sur un seul process, en vrai, avec ceux qui font la tâche. Trois critères pour le choisir : il revient chaque semaine, il est déjà fait à la main (vous savez à quoi ressemble un bon résultat) et il se vérifie d'un coup d'œil. Trier les demandes qui arrivent par mail, rédiger un devis à partir de notes ou faire les comptes rendus de rendez-vous sont d'excellents départs. Un agent qui « gère tout » sans relecture est un piège.

### 5. Le déploiement

Le test tient ? On élargit sur deux fronts à la fois : l'outil et l'équipe. Ceux qui font la tâche valident le résultat, pas seulement la direction. Ce qui part chez un client reste relu : un prix, un délai, un engagement. On regarde l'usage réel au bout d'un mois, puis on passe au chantier suivant, qui va beaucoup plus vite.

L'erreur que nous voyons le plus souvent : acheter des sièges et ne former personne. Claude reste ouvert dans un onglet que plus personne n'utilise au bout d'un mois.

## Les réglages de la première semaine

Une fois l'offre Team ouverte, l'administrateur peut faire ces réglages, tous inclus dans l'offre :

1. **Vérifier le domaine de l'entreprise et activer la connexion unique**, pour que chacun se connecte avec son compte professionnel.
2. **Écrire les instructions de l'organisation** : qui vous êtes, votre ton, vos règles de relecture. Claude les applique pour toute l'équipe.
3. **Choisir les connecteurs autorisés**, en commençant par les outils où vivent vraiment vos informations.
4. **Déployer deux ou trois skills communes**, par exemple vos modèles de devis ou de compte rendu.
5. **Fixer un plafond de dépense** avant d'activer les crédits d'usage.
6. **Réserver les sièges Premium** à ceux qui utilisent Claude Code ou confient de longues tâches à Cowork.

## Notre avis

Pour une PME de 5 à 50 personnes, notre recommandation est simple : Team, avec des sièges Standard pour tout le monde et Premium pour les deux ou trois plus gros utilisateurs. Enterprise se justifie quand le service informatique exige la gestion des comptes par l'annuaire et les journaux d'audit, ou au-delà de 150 personnes. Dans les deux cas, le budget de l'abonnement pèse peu face à celui d'une équipe qui ne s'en sert pas. Ce qui fait la différence, c'est la méthode et la formation : c'est l'objet de notre [formation IA pour les entreprises](/formation-ia).

## Le guide complet, en bonus

Cet article résume la méthode. Le détail est dans notre ressource gratuite [Le guide de l'IA et de Claude en entreprise](/ressources/guide-ia-claude-entreprise) : les grilles de l'audit et de la connectique, les 5 niveaux d'autonomie, les cas par métier, 13 prompts prêts à copier (dont un pré-audit de vos outils), 16 vidéos, les skills à installer et nos meilleurs guides au même endroit.
