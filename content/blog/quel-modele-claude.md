---
titre: "Claude Fable 5.2, Opus, Sonnet ou Haiku : lequel choisir ?"
description: "Fable 5.2, Opus 5.5, Sonnet 5.5 ou Haiku 5.5 : la règle d'Anthropic, les prix vérifiés et 20 tâches de PME rangées par modèle pour choisir le bon Claude."
date: 2026-12-19
categorie: formation
mot_cle: "claude fable 5"
offre: /formation-ia
brouillon: false
faq:
  - q: "Quelle est la différence entre Claude Fable 5.2 et Claude Opus 5.5 ?"
    r: "Fable 5.2 est le modèle le plus puissant qu'Anthropic ouvre à tous, conçu pour le raisonnement exigeant et les agents qui travaillent longtemps. Opus 5.5 est le modèle par défaut recommandé par Anthropic pour la plupart des usages. Via l'API, Fable coûte deux fois plus cher : 8 $ contre 4 $ par million de tokens lus."
  - q: "Claude Fable 5.2 est-il disponible avec l'offre gratuite ?"
    r: "Non. En décembre 2026, l'offre gratuite donne accès à Sonnet et Haiku seulement. Fable est inclus jusqu'à la moitié de la limite hebdomadaire avec Max, Ultra et les sièges Premium de Team, et passe par des crédits d'usage avec Pro."
  - q: "Quel modèle Claude choisir quand on hésite ?"
    r: "Opus 5.5. C'est la consigne de la documentation d'Anthropic : commencer par Opus 5.5 pour la plupart des usages, et passer à Fable 5.2 seulement si Opus échoue, même avec un niveau de réflexion plus élevé."
  - q: "Quel est le modèle Claude le moins cher ?"
    r: "Haiku 5.5 : 0,10 $ par million de tokens lus et 0,50 $ par million de tokens écrits pour les demandes de moins de 100 000 tokens, soit 80 fois moins cher que Fable 5.2. Il est fait pour le tri, l'extraction et l'aiguillage en gros volume."
  - q: "Qu'est-ce que Claude Mythos 5.2 ?"
    r: "Le même niveau de capacité que Fable 5.2, réservé aux organisations vérifiées par les programmes d'Anthropic (cybersécurité notamment). Une PME ne peut pas s'y abonner : Fable 5.2 est le modèle le plus puissant accessible à tous."
---

Claude Fable 5.2, sorti le 9 novembre 2026, est le modèle le plus puissant d'Anthropic ouvert à tous, mais ce n'est pas celui qu'il faut prendre par défaut. Anthropic recommande de commencer par Opus 5.5, de garder Fable pour les vrais casse-têtes, et de descendre à Sonnet 5.5 ou Haiku 5.5 dès que la tâche est simple et répétitive.

> **En bref**
> - Quatre modèles Claude en décembre 2026 : Fable 5.2, Opus 5.5, Sonnet 5.5 et Haiku 5.5, tous avec une mémoire de travail d'un million de tokens.
> - La règle d'Anthropic : en cas de doute, Opus 5.5 ; Fable 5.2 seulement quand Opus échoue, même en réflexion poussée.
> - Prix API par million de tokens lus et écrits : Fable 8 $ et 40 $, Opus 4 $ et 20 $, Sonnet 2 $ et 10 $, Haiku 0,10 $ et 0,50 $.
> - L'offre gratuite de Claude donne Sonnet et Haiku ; Opus demande Pro (20 $ par mois) ; Fable est inclus dans Max, Ultra et les sièges Premium de Team.
> - Régler le niveau de réflexion est souvent plus utile que changer de modèle (documentation d'Anthropic).

## Les 4 modèles Claude en décembre 2026

Anthropic propose quatre modèles « actuels ». Ils lisent tous le texte et les images, utilisent des outils, travaillent en français, et ont les mêmes limites techniques : un million de tokens de contexte (environ un gros classeur de documents) et des connaissances arrêtées à juin 2026. Ce qui change, c'est la vitesse, le prix et la difficulté des tâches qu'ils tiennent.

| Modèle | Sortie | Ce qu'en dit Anthropic | Vitesse | Prix API (lus / écrits, par million de tokens) |
|---|---|---|---|---|
| Fable 5.2 | 9 novembre 2026 | raisonnement exigeant, agents qui travaillent longtemps | moyenne | 8 $ / 40 $ |
| Opus 5.5 | 22 septembre 2026 | code et travail de bureau sur de longues sessions | moyenne | 4 $ / 20 $ |
| Sonnet 5.5 | - | le meilleur équilibre entre vitesse et intelligence | rapide | 2 $ / 10 $ |
| Haiku 5.5 | 7 octobre 2026 | gros volumes : classer, extraire, aiguiller | la plus rapide | 0,10 $ / 0,50 $ |

Sources : [la présentation des modèles](https://platform.claude.com/docs/en/about-claude/models/overview) et [les tarifs de l'API](https://platform.claude.com/docs/en/about-claude/pricing), consultés le 19 décembre 2026. Le tarif de Haiku vaut pour les demandes de moins de 100 000 tokens (0,50 $ et 2,50 $ au-delà).

Un token est un morceau de mot. Un mail de relance représente quelques centaines de tokens ; un appel d'offres de 100 pages, plusieurs dizaines de milliers.

## Claude Fable 5.2 : ce qu'il apporte vraiment

Fable 5.2 a été annoncé le 9 novembre 2026 avec Mythos 5.2 ([annonce d'Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)). Anthropic le présente comme son modèle le plus capable ouvert à tous les clients, fait pour le raisonnement difficile et les agents qui enchaînent des heures de travail sans intervention. Il succède à Fable 5.1, toujours facturé 10 $ et 50 $ par million de tokens : Fable 5.2 est donc moins cher que la version précédente.

Ce qu'il faut savoir avant de l'utiliser :

- **Il réfléchit toujours.** La réflexion ne se désactive pas sur Fable 5.2, et son niveau par défaut est « élevé ». Sur une question simple, vous payez (ou consommez de votre limite) pour une réflexion inutile.
- **Il coûte deux fois plus qu'Opus au token.** L'annonce d'Anthropic recommande d'ailleurs, pour la plupart des tâches de code et de bureau, de commencer par Opus 5.5.
- **Mythos 5.2 n'est pas pour vous.** Il offre les mêmes capacités, mais seulement aux organisations vérifiées par les programmes d'Anthropic. Une PME ne peut pas s'y abonner.

## Opus, Sonnet ou Haiku : la règle d'Anthropic

[Le guide de choix d'Anthropic](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) tient en quatre lignes, que voici traduites en situations de PME :

| Votre besoin | Le modèle | En clair |
|---|---|---|
| La puissance maximale | Fable 5.2 | quand Opus 5.5 a échoué, même en réflexion poussée |
| Un gros dossier, un enjeu, ou vous hésitez | Opus 5.5 | « la plupart des usages commencent par Opus 5.5 » |
| Une tâche bien cadrée, qu'il faut rendre vite | Sonnet 5.5 | mails, comptes rendus, contenus, analyses courantes |
| Le plus rapide et le moins cher | Haiku 5.5 | trier, extraire, aiguiller en volume |

Le guide ajoute une phrase que peu d'utilisateurs connaissent : **régler le niveau de réflexion est souvent un meilleur levier que changer de modèle.** Chaque modèle se règle de « faible » à « maximal ». Le centre d'aide de Claude précise que [les niveaux faible et moyen conviennent aux tâches de routine](https://support.claude.com/en/articles/8664678) et font durer votre limite d'usage plus longtemps.

## Quel modèle pour quelle tâche : 20 tâches de PME

Pour chaque tâche, le modèle par lequel commencer. C'est notre lecture du guide d'Anthropic appliquée au quotidien d'une PME : si le résultat ne convient pas, montez d'un cran avant de réécrire votre demande cinq fois.

| Tâche | Commencer par | Pourquoi |
|---|---|---|
| Trier les demandes entrantes (devis, partenariat, publicité) | Haiku 5.5 | tri en volume, réponse simple à vérifier |
| Extraire fournisseur, montant et échéance des factures reçues | Haiku 5.5 | extraction répétitive |
| Relever diplôme, expérience et ville dans 200 CV | Haiku 5.5 | extraction en volume, la décision reste humaine |
| Sortir les décisions et les actions d'une réunion | Haiku 5.5 | résultat court et vérifiable |
| Répondre aux questions fréquentes sur votre site | Haiku 5.5 | réponse instantanée, gros volume |
| Rédiger une relance après un devis | Sonnet 5.5 | mail court où chaque mot compte |
| Répondre à une réclamation ou à un avis négatif | Sonnet 5.5 | rédaction nuancée |
| Écrire un post LinkedIn ou une newsletter | Sonnet 5.5 | création de contenu courante |
| Faire le compte rendu d'une réunion à partir de la transcription | Sonnet 5.5 | synthèse du quotidien |
| Comparer trois devis fournisseurs | Sonnet 5.5 | comparaison structurée de quelques pièces |
| Rédiger une fiche de poste | Sonnet 5.5 | rédaction courante |
| Rapprocher factures et relevés bancaires | Sonnet 5.5 | croiser deux tableaux ; Opus si les écarts s'accumulent |
| Rédiger une proposition commerciale sur mesure | Opus 5.5 | plusieurs pièces à croiser, un enjeu |
| Analyser un appel d'offres et en sortir la synthèse | Opus 5.5 | long, technique, à enjeu |
| Analyser un bilan ou préparer une note de trésorerie | Opus 5.5 | raisonnement chiffré |
| Relire un contrat de travail avant l'avis d'un juriste | Opus 5.5 | texte juridique, à faire valider |
| Préparer un comité de direction à partir de 10 documents | Opus 5.5 | croiser et trancher |
| Faire travailler un agent plusieurs heures sur 3 ans de contrats | Fable 5.2 | travail long et autonome |
| Mener une recherche jusqu'au rapport fini | Fable 5.2 | si l'enjeu justifie le prix |
| Résoudre un problème sur lequel Opus a échoué | Fable 5.2 | la consigne exacte d'Anthropic |

Lecture rapide : sur ces 20 tâches, 12 se font avec Haiku ou Sonnet, les deux modèles les moins chers. Fable n'apparaît que sur des travaux rares dans une PME.

## Quels modèles avec quel abonnement ?

Dans l'application Claude, avec un abonnement, vous ne payez pas au token : vous avez une limite d'usage, qui se vide plus vite avec un gros modèle. Voici ce que donne [la page des offres de Claude](https://claude.com/pricing) le 19 décembre 2026 :

| Offre | Prix | Haiku et Sonnet | Opus | Fable |
|---|---|---|---|---|
| Free | 0 $ | oui | non | non |
| Pro | 20 $ par mois (17 $ en annuel) | oui | oui | par crédits d'usage |
| Max | 100 $ par mois | oui | oui | jusqu'à 50 % de la limite hebdomadaire |
| Ultra | 200 $ par mois | oui | oui | jusqu'à 50 % de la limite hebdomadaire |
| Team, siège Standard | 20 $ par mois en annuel (25 $ en mensuel) | oui | oui | non |
| Team, siège Premium | 100 $ par mois en annuel (125 $ en mensuel) | oui | oui | jusqu'à 50 % de la limite hebdomadaire |
| Enterprise | 20 $ par siège et par mois + usage au tarif API, 20 sièges minimum | oui | oui | oui |

Attention à un écart : l'annonce de Fable 5.2 parlait d'un accès inclus pour Pro et les sièges Standard de Team, au titre d'une offre de lancement. La page des offres, elle, ne l'indique plus. Vérifiez-la le jour où vous choisissez. Pour le détail des offres et des limites, voyez notre article [Prix Claude Pro, Max et Claude Code](/blog/prix-claude), et pour une équipe [Claude en entreprise : Team ou Enterprise](/blog/claude-entreprise).

## Le vrai calcul : le coût d'une tâche réussie

Dans vos automatisations (l'accès API qu'utilise un agent sur mesure), le prix au token compte. Un exemple simple : trier 1 000 mails de 500 tokens chacun, avec une réponse de 50 tokens, soit 500 000 tokens lus et 50 000 écrits.

| Modèle | Calcul | Coût |
|---|---|---|
| Haiku 5.5 | 0,5 x 0,10 $ + 0,05 x 0,50 $ | 0,08 $ |
| Sonnet 5.5 | 0,5 x 2 $ + 0,05 x 10 $ | 1,50 $ |
| Opus 5.5 | 0,5 x 4 $ + 0,05 x 20 $ | 3 $ |
| Fable 5.2 | 0,5 x 8 $ + 0,05 x 40 $ | 6 $ |

Ce calcul ne compte pas la réflexion, facturée comme du texte écrit : avec Fable, qui réfléchit toujours, la facture réelle est plus haute. À l'inverse, sur un vrai casse-tête, pousser un modèle moyen au maximum de réflexion peut coûter plus cher que prendre directement le bon. La bonne mesure n'est pas le prix au token, mais le coût d'une tâche réussie, testé sur une vingtaine de vos cas réels.

Deux réglages divisent la facture, d'après [les tarifs de l'API](https://platform.claude.com/docs/en/about-claude/pricing) : le traitement par lots (moitié prix pour ce qui peut attendre) et la mise en cache des documents relus à chaque demande.

## Notre avis

Pour une PME, nous conseillons de régler le modèle par défaut sur Sonnet 5.5 pour le travail quotidien de l'équipe (mails, comptes rendus, contenus), et de passer à Opus 5.5 pour les dossiers qui engagent l'entreprise. Fable 5.2 n'est utile qu'à ceux qui font travailler des agents longtemps ou qui butent sur un problème qu'Opus ne résout pas : ce n'est pas une raison de prendre l'offre Max. Dans une automatisation, nous mettons un modèle par étape : Haiku trie, Sonnet rédige, Opus tranche les cas difficiles. Le plus gros du volume passe ainsi au tarif le plus bas. Et quel que soit le modèle, ce qui part chez un client reste relu. C'est ce que nous travaillons avec les équipes dans [notre formation IA](/formation-ia), sur leurs propres tâches.

## La ressource à télécharger

Notre guide gratuit [Quel modèle Claude choisir ? Le guide PME, tâche par tâche](/ressources/choisir-modele-claude) range 33 tâches courantes par modèle, avec la règle en 4 lignes et les 4 questions à se poser avant de choisir.
