# Les 6 principes d'un bon prompt

Tirés du guide officiel d'Anthropic, l'éditeur de Claude. Les 60 prompts du coffre les appliquent déjà : cette page sert à écrire les tiens.

## 1. Donne le contexte, et la raison

Claude découvre ton entreprise à chaque conversation. Dis-lui pour qui c'est, et pourquoi tu le demandes.

Avant :
```
Écris un mail de relance.
```
Après :
```
Écris un mail de relance pour un artisan qui a reçu mon devis il y a 8 jours. Il est sur les chantiers toute la journée et lit ses mails le soir, sur son téléphone : fais court.
```

## 2. Décris le résultat attendu

Le format, la longueur, le lecteur. Et dis ce que tu veux, plutôt que ce que tu ne veux pas.

Avant :
```
Fais-moi un résumé, mais pas trop long.
```
Après :
```
Résume en 5 phrases, pour quelqu'un qui n'était pas à la réunion et doit décider aujourd'hui.
```

## 3. Montre un exemple

Un texte que tu aimes en apprend plus à Claude que dix adjectifs. Trois exemples variés, c'est encore mieux.

Avant :
```
Écris avec un ton chaleureux et pro.
```
Après :
```
Voici 3 mails que j'ai écrits. Reprends leur ton et leur longueur.
```

## 4. Mets la matière d'abord, bien séparée

Quand tu colles un long texte, place-le en haut, entre deux balises, et ta demande en dessous. Claude ne mélange plus les deux.

Avant :
```
Analyse ça : (12 pages collées à la suite)
```
Après :
```
<avis> ... tes avis ... </avis>
Trouve les 5 expressions qui reviennent le plus.
```

## 5. Découpe quand tu veux garder la main

Une demande, un résultat que tu relis, puis la suite. C'est le principe de la chaîne de 4 prompts LinkedIn.

Avant :
```
Trouve une idée, écris le post et la ressource.
```
Après :
```
Donne-moi 5 idées et arrête-toi. J'en choisis une, puis on écrit.
```

## 6. Autorise-le à dire « je ne sais pas »

Sans ça, il comble les trous. Demande aussi la phrase ou la source sur laquelle il s'appuie.

Avant :
```
Quels sont les points forts de mon concurrent ?
```
Après :
```
D'après ces 3 pages, quels sont ses points forts ? Cite la phrase à chaque fois. Si ce n'est pas écrit, dis-le.
```

## Le prompt qui améliore tes prompts

```
Voici un prompt que j'utilise : [COLLE TON PROMPT].

Relis-le avec ces 6 questions : le contexte et la raison sont-ils donnés ? Le résultat attendu est-il décrit ? Y a-t-il un exemple ? La matière est-elle séparée de la demande ? Faut-il le découper ? As-tu le droit de dire que tu ne sais pas ?

Dis-moi ce qui manque, pose-moi les questions utiles, puis réécris-le. Reste aussi court que possible : n'ajoute une phrase que si elle change le résultat.
```

Source : https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
