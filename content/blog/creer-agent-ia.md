---
titre: "Créer un agent IA : gratuit, sans code ou sur mesure"
description: "Comment créer un agent IA en PME : gratuit dans Claude, en tâche planifiée sans code, à plusieurs agents qui travaillent ensemble, ou sur mesure."
date: 2026-12-14
maj: 2026-12-21
categorie: automatisation
mot_cle: "comment créer un agent ia"
offre: /automatisation
brouillon: false
faq:
  - q: "Peut-on créer un agent IA gratuitement ?"
    r: "Oui, pour un premier agent que vous lancez vous-même. En décembre 2026, l'offre gratuite de Claude permet de créer jusqu'à 5 projets avec leurs instructions et leurs documents, d'utiliser des skills et de brancher des connecteurs. Pour qu'il tourne seul à heure fixe, il faut une offre payante."
  - q: "Comment créer un agent IA sans savoir coder ?"
    r: "Dans Claude, un agent sans code se monte avec trois pièces : un projet (les instructions et les documents de référence), des connecteurs (messagerie, agenda, Drive) et une tâche planifiée qui le lance à heure fixe. Les tâches planifiées demandent une offre payante, à partir de Pro."
  - q: "Comment faire travailler plusieurs agents IA avec Claude ?"
    r: "Dans l'application, Claude Cowork découpe lui-même une tâche complexe et la répartit entre plusieurs sous-agents qui travaillent en parallèle, sur les offres payantes. Avec Claude Code, inclus dès Pro, vous écrivez vos propres sous-agents dans le dossier .claude/agents/, chacun avec ses consignes, ses outils et son modèle. Chaque agent consomme sa part de vos limites d'usage."
  - q: "Comment créer un agent IA avec Claude en Python ?"
    r: "Avec le Claude Agent SDK, la bibliothèque qui reprend la boucle d'agent de Claude Code. Il s'installe avec pip install claude-agent-sdk (Python 3.10 ou plus) ou npm install @anthropic-ai/claude-agent-sdk (Node.js 18.14 ou plus), et demande une clé API de la Console Claude."
  - q: "Combien coûte un agent IA créé sur mesure ?"
    r: "Chez NoesisAI, un agent IA sur mesure coûte de 2 500 à environ 10 000 €, selon le nombre d'utilisateurs et les fonctionnalités, plus un coût d'utilisation chaque mois. Le détail est dans notre article sur le prix d'un agent IA."
---

Pour créer un agent IA, on commence par une seule tâche, que l'on décrit par écrit, puis on choisit le niveau d'outil. Gratuitement, un projet Claude avec ses instructions et ses connecteurs suffit pour un agent que vous lancez à la main. Sans code, une tâche planifiée le fait tourner seul. Dès qu'il doit réagir à un événement ou écrire dans vos logiciels métier, il faut le construire sur mesure.

> **En bref**
> - Avant l'outil : une tâche fréquente, déjà faite à la main et facile à vérifier, décrite en une phrase (la solution la plus simple d'abord, conseille Anthropic).
> - Gratuit : l'offre Free de Claude permet 5 projets (instructions et documents), les skills et les connecteurs, en décembre 2026.
> - Sans code, en automatique : les tâches planifiées de Claude, sur les offres payantes à partir de Pro (20 $ par mois).
> - Plusieurs agents : Claude Cowork répartit une tâche complexe entre des sous-agents (offres payantes), et Claude Code, inclus dès Pro, permet d'écrire les vôtres.
> - Sur mesure : le Claude Agent SDK (Python ou TypeScript, clé API), ou un agent construit pour vous de 2 500 à environ 10 000 € chez NoesisAI.

## Avant l'outil : choisir la bonne tâche

La plupart des agents ratés le sont avant la première ligne d'instruction : la tâche était trop large. Anthropic, l'éditeur de Claude, le dit dans [son guide sur la construction d'agents](https://www.anthropic.com/engineering/building-effective-agents) : chercher la solution la plus simple possible, et n'ajouter de la complexité que quand elle est nécessaire.

Le même guide fait une distinction utile pour un dirigeant :

- **un circuit automatisé** (workflow) suit un chemin écrit à l'avance : le mail arrive, on le classe, on prévient la bonne personne ;
- **un agent** choisit lui-même ses étapes et ses outils pour atteindre un objectif.

Beaucoup de besoins de PME relèvent du premier cas, qui coûte moins cher et tombe moins souvent en panne. Pour savoir si votre tâche mérite un agent, notre article [Agent IA : définition, exemples et usages](/blog/agent-ia) propose un test en 5 questions.

La bonne première tâche coche trois cases : **fréquente** (chaque semaine au moins), **déjà faite à la main** (vous savez à quoi ressemble un bon résultat) et **vérifiable** (quelqu'un peut relire la sortie d'un coup d'œil). Le tri des demandes entrantes, la préparation d'une relance de devis ou la synthèse hebdomadaire des factures reçues sont de bons candidats. Un « agent qui gère tout » n'en est pas un.

## Les 3 façons de créer un agent IA

| | Gratuit | Sans code, automatique | Sur mesure |
|---|---|---|---|
| Avec quoi | un projet Claude, des skills, des connecteurs | la même chose + une tâche planifiée | le Claude Agent SDK, ou un prestataire |
| Offre minimale | Free (0 $) | Pro (20 $ par mois, 17 $ en annuel) | clé API, payée à l'usage |
| Qui le lance | vous, à la main | une heure fixe, ou vous | un événement (mail, formulaire, appel) ou une heure fixe |
| Ce qu'il touche | ce que les connecteurs permettent de lire | idem | vos logiciels métier, votre base de données |
| Pour qui | tester une idée en une soirée | une tâche régulière d'une personne | une tâche d'équipe qui doit tourner sans faute |

Offres vérifiées sur [la page des tarifs de Claude](https://claude.com/pricing) le 12 décembre 2026.

## Créer un agent IA gratuit dans Claude

L'offre gratuite de Claude donne trois pièces suffisantes pour un premier agent, d'après le centre d'aide : [les projets](https://support.claude.com/en/articles/9517075-what-are-projects) (5 au plus en Free), [les skills](https://support.claude.com/en/articles/12512176-what-are-skills) et les connecteurs.

- **Le projet** est un espace de travail avec ses propres instructions, permanentes, et sa base de documents : votre grille tarifaire, vos modèles de mail, vos conditions générales.
- **La skill** est un dossier d'instructions et de ressources que Claude charge quand la tâche s'y prête : votre méthode, écrite une fois.
- **Les connecteurs** donnent à Claude l'accès à vos outils : messagerie, agenda, stockage de documents.

### Les 5 étapes

1. **Écrire la tâche en une phrase** : « Chaque matin, trier les demandes reçues sur l'adresse contact et préparer une réponse pour celles qui demandent un devis. »
2. **Créer le projet** et coller les instructions (modèle ci-dessous) dans ses instructions de projet.
3. **Déposer les documents de référence** : la liste de vos prestations et de vos prix, deux ou trois réponses types que vous jugez bonnes.
4. **Brancher les connecteurs** strictement nécessaires, et rien de plus : ici, la messagerie.
5. **Lancer l'agent à la main pendant une semaine**, en relisant chaque sortie et en corrigeant les instructions. On ne rend jamais automatique une tâche dont on n'a pas relu le résultat.

### Les instructions à copier

```
Rôle : vous êtes l'assistant de tri des demandes de [entreprise].
Objectif : chaque demande reçue sur [adresse] depuis le dernier passage est classée
et, si c'est une demande de devis, une réponse est préparée en brouillon.
Classes : devis / question client / fournisseur / candidature / publicité.
Pour une demande de devis : reprenez la prestation demandée, cherchez-la dans
le document « Prestations et prix », préparez un brouillon dans le style des réponses
types du projet. S'il manque une information (adresse, quantité, délai),
le brouillon la demande poliment au lieu de l'inventer.
Interdits : ne jamais envoyer un mail, ne jamais donner un prix absent du document,
ne jamais promettre un délai.
Passage à un humain : réclamation, demande urgente, montant au-dessus de [seuil].
Sortie : un tableau (expéditeur, classe, action proposée) puis les brouillons.
```

Les cases entre crochets sont à remplir avec vos informations.

## Le faire tourner tout seul, sans code

Un agent que vous lancez à la main reste un assistant. Il devient autonome avec un déclencheur. Dans Claude, ce sont [les tâches planifiées](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) : elles confient à Cowork, l'espace de travail de Claude pour les tâches longues, un travail qui se lance de façon récurrente ou à la demande. D'après le centre d'aide, elles sont disponibles sur toutes les offres payantes (Pro, Max, Ultra, Team et Enterprise) et s'exécutent à distance, même quand votre ordinateur est en veille, sauf si la tâche travaille sur un dossier de votre ordinateur.

Une limite à connaître : une tâche planifiée part à une heure fixe, pas à l'arrivée d'un mail. Pour la plupart des tâches de bureau, la parade est simple : la faire tourner toutes les heures, en lui demandant de traiter ce qui est arrivé depuis son dernier passage. Si une heure de retard vous coûte un client (un appel, une demande de devis urgente), il faut un vrai déclencheur sur événement : c'est le cas du sur mesure.

## Créer plusieurs agents IA avec Claude

Un agent par tâche reste la règle. Mais quand vous en avez trois ou quatre, ou qu'un travail se découpe en morceaux indépendants (lire 40 devis, comparer trois fournisseurs), Claude sait faire travailler plusieurs agents en même temps. Deux outils le permettent, d'après la documentation consultée le 21 décembre 2026 :

| | Claude Cowork | Claude Code |
|---|---|---|
| Pour qui | tout le monde, dans l'application Claude | les profils à l'aise avec un terminal ou un éditeur de code |
| Comment | Claude découpe lui-même une tâche complexe et [coordonne plusieurs sous-agents en parallèle](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) | vous écrivez [vos propres sous-agents](https://code.claude.com/docs/en/sub-agents) dans le dossier `.claude/agents/` : consignes, outils autorisés, modèle |
| Offre | payante (Pro, Max, Ultra, Team, Enterprise) | incluse dès Pro |
| Mémoire | des projets avec leurs fichiers, leurs instructions et leur mémoire | des fichiers `CLAUDE.md` relus à chaque session, plus une mémoire automatique |

Deux limites, écrites noir sur blanc dans [la documentation de Claude Code](https://code.claude.com/docs/en/agents) : plusieurs agents en parallèle multiplient la consommation, car chacun compte dans vos limites d'usage, et les équipes d'agents, où un agent chef répartit le travail entre plusieurs sessions, sont encore expérimentales et désactivées par défaut.

### Les 5 règles qui font la différence

1. **Des consignes comme pour une nouvelle recrue** : l'objectif, le contexte, à quoi ressemble un bon résultat, ce qui est interdit et quand s'arrêter pour vous poser une question.
2. **Une mémoire écrite** : vos règles, vos décisions et vos interlocuteurs dans des fichiers que chaque agent relit avant de commencer et complète en fin de tâche.
3. **Un skill par travail répété** : dès qu'une demande revient chaque semaine, la méthode s'écrit une fois et tous les agents la réutilisent (voir [notre article sur les Skills de Claude](/blog/skills-claude)).
4. **Des tests avant les réglages** : 10 à 20 cas réels avec la réponse que vous jugez bonne, et une grille de questions fermées. Un changement de consignes ne se garde que si plus de cas passent.
5. **Un relecteur, puis un seul résumé** : un agent relit le travail des autres, si possible avec un autre modèle que celui qui l'a produit, et vous ne lisez que sa synthèse.

### Les consignes de l'agent coordinateur

```
Vous êtes le coordinateur de [équipe ou projet].
Lisez d'abord le dossier mémoire : règles, décisions en cours, interlocuteurs.
Découpez la demande du jour en tâches indépendantes, une par agent.
Pour chaque tâche, écrivez une consigne : objectif, documents à lire,
à quoi ressemble un bon résultat, ce qui est interdit, quand s'arrêter et demander.
Quand les agents ont fini, faites relire chaque résultat par l'agent relecteur.
Rendez-moi un seul résumé : ce qui est fait, ce qui attend ma validation,
ce qui a échoué et pourquoi. N'envoyez, ne payez et ne supprimez rien sans mon accord.
```

La méthode complète, avec ses schémas (la boucle de tests, l'équipe d'agents, la revue du soir) et tous les prompts, est dans notre ressource gratuite [Devenir redoutable avec les agents IA](/ressources/devenir-redoutable-agents-ia).

## Créer un agent IA sur mesure

Deux chemins, selon que vous avez un développeur ou non.

**Avec un développeur : le Claude Agent SDK.** C'est la bibliothèque qui donne [les outils, la boucle d'agent et la gestion du contexte de Claude Code](https://code.claude.com/docs/en/agent-sdk/overview), programmables en Python et en TypeScript. D'après la documentation consultée le 12 décembre 2026 :

| | Python | TypeScript |
|---|---|---|
| Prérequis | Python 3.10 ou plus | Node.js 18.14 ou plus |
| Installation | `pip install claude-agent-sdk` | `npm install @anthropic-ai/claude-agent-sdk` |
| Connexion | clé API de la Console Claude (`ANTHROPIC_API_KEY`) | idem |

Le SDK fournit les outils de base (lire et écrire des fichiers, lancer des commandes, chercher sur le web), les sous-agents, les permissions et les connexions MCP vers vos logiciels. La clé API se paie à l'usage, au tarif de chaque modèle : notre article [Quel modèle Claude choisir](/blog/quel-modele-claude) donne les prix et le modèle à mettre à chaque étape. Une précision de la documentation : sauf accord d'Anthropic, un produit construit avec le SDK ne peut pas proposer la connexion avec un compte claude.ai ni ses limites d'abonnement.

**Sans développeur : le faire construire.** Ce que paie une PME, ce n'est pas le modèle d'IA, c'est le branchement : le CRM, le logiciel de facturation, les règles de l'entreprise, les droits de chacun et la reprise quand quelque chose échoue. Chez NoesisAI, un agent sur mesure coûte de 2 500 à environ 10 000 €, selon le nombre d'utilisateurs et les fonctionnalités, plus un coût d'utilisation chaque mois. Le détail est dans [combien coûte un agent IA pour une PME](/blog/prix-agent-ia), et si l'agent s'inscrit dans un outil plus large, [le simulateur de prix d'un logiciel sur mesure](/blog/prix-logiciel-sur-mesure#simulateur) donne une estimation en quelques clics.

## Les 4 erreurs qui font échouer un premier agent

1. **Commencer par les instructions** au lieu du déclencheur. Un agent sans déclencheur n'est qu'une conversation de plus.
2. **Brancher tous les connecteurs.** Chaque accès en plus est une erreur possible en plus. Donnez seulement ce que la tâche demande.
3. **Oublier les interdits.** Ce qu'il ne doit pas faire (envoyer, payer, promettre) compte plus que ce qu'il doit faire.
4. **Automatiser trop tôt.** Une semaine de lancement à la main, vingt cas relus, puis seulement la tâche planifiée.

## Notre avis

Pour une PME, nous conseillons de créer le premier agent soi-même, gratuitement, dans un projet Claude : en une soirée, vous saurez si la tâche se décrit bien et si le résultat tient. C'est le meilleur cahier des charges possible pour la suite. Passez à une offre payante quand l'agent mérite de tourner seul chaque jour, et à plusieurs agents seulement quand le premier passe vos tests : cinq agents mal réglés, ce sont cinq fois plus de résultats à corriger. Le sur mesure ne se justifie que quand l'agent doit réagir à un événement, écrire dans vos logiciels métier ou servir à toute l'équipe avec les mêmes règles. Dans ce cas, nous le construisons avec vous : voyez [notre offre d'automatisation et d'agents IA](/automatisation).

## La ressource à télécharger

Notre guide gratuit [Monter une équipe de 6 agents IA dans Claude](/ressources/6-agents-ia-claude) décrit six agents prêts à monter, pôle par pôle : la tâche, le déclencheur, les connecteurs, les instructions à copier et le temps de mise en place. Pour faire travailler plusieurs agents ensemble, [Devenir redoutable avec les agents IA](/ressources/devenir-redoutable-agents-ia) suit la méthode en 7 étapes, des consignes à la revue du soir. Pour situer votre projet, [les 3 paliers d'un agent IA](/ressources/3-paliers-agents-ia) montrent ce qui change entre un agent à 500 € et un système complet. Et pour voir jusqu'où cela peut aller, [une entreprise entière dans Claude](/ressources/entreprise-agents-ia-claude) organise 24 agents en 8 pôles, livrés prêts à installer.
