# tes-chiffres

7 tableaux dans Claude, sans coder.

## 31. Tes ventes du mois

- Quand : Le premier lundi du mois.
- À fournir : L'export de tes factures ou de ta caisse, en Excel ou CSV

```
Lis d'abord mon-contexte.md (mon offre, mes clients, mon ton). S'il manque, demande-le-moi avant de commencer.

Je te joins l'export de mes ventes : [JOINS TON FICHIER].

Avant de construire quoi que ce soit, dis-moi ce que tu comprends des colonnes, la période couverte, les doublons et les cases vides. Attends mon accord.

Crée ensuite un tableau de bord interactif que je peux ouvrir à côté de la conversation :
- le chiffre d'affaires du mois, comparé au mois précédent et au même mois l'an dernier si les données existent ;
- le nombre de ventes et le panier moyen ;
- les 5 offres et les 5 clients qui pèsent le plus ;
- la courbe mois par mois ;
- un filtre par période et par offre.

Précise si les montants sont HT ou TTC. Écris sous chaque chiffre comment il est calculé. Finis par 3 constats et une question à creuser.
```

## 32. Ta trésorerie sur 13 semaines

- Quand : Quand tu regardes ton solde pour savoir si tout va bien.
- À fournir : Ton solde du jour, les factures à encaisser, les charges à payer

```
Lis d'abord mon-contexte.md (mon offre, mes clients, mon ton). S'il manque, demande-le-moi avant de commencer.

Solde du jour : [MONTANT]. Je te joins ou te colle mes factures à encaisser et mes charges à payer, avec les dates : [FICHIER OU LISTE].

Pose-moi les questions qui manquent : salaires, charges sociales, TVA, loyers, emprunts, abonnements, impôts.

Construis un tableau de bord sur 13 semaines : solde de départ, encaissements, décaissements, solde de fin, avec une alerte sur chaque semaine qui passe sous [SEUIL].

Ajoute 3 boutons pour simuler : un client qui paie 30 jours plus tard, une vente en moins, une dépense repoussée.

Sépare ce qui est certain de ce qui est prévu. C'est un outil de pilotage : rappelle-moi de le vérifier avec mon comptable avant une décision importante.
```

## 33. Tes devis en cours

- Quand : Chaque lundi, avant de relancer.
- À fournir : La liste de tes devis : client, montant, date, état

```
Lis d'abord mon-contexte.md (mon offre, mes clients, mon ton). S'il manque, demande-le-moi avant de commencer.

Voici mes devis en cours : [FICHIER OU LISTE : CLIENT, MONTANT, DATE D'ENVOI, ÉTAT, DERNIER ÉCHANGE].

Crée un tableau de bord avec :
- le total en attente et le nombre de devis ;
- leur âge : moins de 7 jours, 7 à 30 jours, plus de 30 jours ;
- la part de devis signés, en nombre et en montant ;
- la liste à relancer cette semaine, du plus prioritaire au moins prioritaire, avec la raison ;
- une case à cocher par relance faite.

Explique ta règle de priorité en une phrase, pour que je puisse la changer. N'attribue pas de probabilité de signature au hasard : si je n'ai pas d'historique, dis-le.
```

## 34. Tes publicités

- Quand : Chaque semaine de campagne.
- À fournir : L'export de tes campagnes, et les ventes ou demandes reçues

```
Lis d'abord mon-contexte.md (mon offre, mes clients, mon ton). S'il manque, demande-le-moi avant de commencer.

Je te joins l'export de mes campagnes et la liste des demandes reçues : [FICHIERS].

Crée un tableau de bord qui répond à une question : où va mon argent, et que rapporte-t-il ?
- dépense, clics, demandes et ventes, par campagne ;
- coût par clic, par demande et par vente ;
- évolution semaine par semaine ;
- les pubs classées par coût par demande.

Affiche « pas assez de données » plutôt qu'un classement quand les volumes sont trop faibles. Si les demandes ne peuvent pas être reliées à une campagne, dis-le et explique quoi mettre en place.

Conclus par 3 décisions possibles : arrêter, garder, tester. Avec le chiffre qui les justifie.
```

## 35. Tes posts LinkedIn

- Quand : Une fois par mois.
- À fournir : L'export des statistiques LinkedIn, ou un tableau de tes posts

```
Lis d'abord mon-contexte.md (mon offre, mes clients, mon ton). S'il manque, demande-le-moi avant de commencer.

Voici mes posts et leurs chiffres : [FICHIER OU LISTE : DATE, TEXTE, IMPRESSIONS, COMMENTAIRES, DEMANDES REÇUES].

Classe chaque post par sujet, par format et par type d'accroche. Montre-moi ton classement avant d'aller plus loin.

Crée ensuite un tableau de bord :
- impressions et commentaires par sujet, par format, par type d'accroche ;
- les 5 posts qui ont amené des demandes, à part de ceux qui ont seulement fait du bruit ;
- le rythme de publication ;
- un filtre par période.

Compare des moyennes seulement quand il y a au moins 5 posts dans le groupe. Finis par ce que je continue, ce que j'arrête, et un test pour le mois prochain.
```

## 36. Tes clients qui reviennent, et ceux qui dorment

- Quand : Une fois par trimestre.
- À fournir : L'historique des achats : client, date, montant

```
Lis d'abord mon-contexte.md (mon offre, mes clients, mon ton). S'il manque, demande-le-moi avant de commencer.

Je te joins l'historique des achats de mes clients : [FICHIER : CLIENT, DATE, MONTANT]. Les noms peuvent être remplacés par des numéros.

Crée un tableau de bord qui range mes clients en 4 groupes : nouveaux, réguliers, en train de s'éloigner, endormis. Propose des seuils adaptés à mon rythme de vente et laisse-moi les modifier.

Affiche pour chaque groupe : le nombre de clients, le chiffre d'affaires, la date du dernier achat.

Ajoute la part de mon chiffre d'affaires faite par mes 3 plus gros clients, et une alerte si elle dépasse [SEUIL] %.

Termine par la liste des 10 clients à recontacter en premier, avec la raison et une idée de message pour chacun.
```

## 37. Ce que chaque offre te rapporte vraiment

- Quand : Avant d'augmenter tes prix ou d'arrêter une offre.
- À fournir : Tes offres : prix, coûts directs, heures passées

```
Lis d'abord mon-contexte.md (mon offre, mes clients, mon ton). S'il manque, demande-le-moi avant de commencer.

Voici mes offres : [NOM, PRIX HT, COÛTS DIRECTS, HEURES PASSÉES, NOMBRE DE VENTES SUR L'ANNÉE].

Demande-moi ce qui manque, surtout les heures qu'on oublie : échanges, corrections, déplacements, administratif.

Crée un tableau de bord :
- la marge en euros et en pourcentage, par offre ;
- ce que rapporte une heure de travail, par offre ;
- la part de chaque offre dans mes ventes et dans ma marge ;
- un curseur de prix et un curseur d'heures pour voir l'effet d'un changement.

Signale l'offre qui se vend bien et rapporte peu, et celle qui rapporte et se vend peu. Montre les calculs. Ne me dis pas quoi faire : donne-moi les 3 questions que ces chiffres posent.
```
