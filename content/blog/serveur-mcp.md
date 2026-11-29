---
titre: "Serveur MCP (MCP server) : c'est quoi, lesquels brancher"
description: "Un serveur MCP branche Claude ou ChatGPT sur vos outils (CRM, Drive, messagerie). Définition simple, liste par métier, ajout testé et risques à connaître."
date: 2026-11-29
categorie: automatisation
mot_cle: "mcp server"
offre: /automatisation
brouillon: false
faq:
  - q: "Un serveur MCP est-il gratuit ?"
    r: "Le protocole est ouvert et gratuit, et la plupart des serveurs publiés par les éditeurs ne coûtent rien de plus que l'outil lui-même. Côté Claude, les connecteurs de l'annuaire sont disponibles sur toutes les offres, gratuite comprise ; l'offre gratuite est limitée à un seul connecteur personnalisé (un serveur MCP ajouté par son adresse)."
  - q: "Quelle différence entre un connecteur Claude et un serveur MCP ?"
    r: "Aucune sur le fond : un connecteur Claude est un serveur MCP présenté avec une fiche dans l'annuaire d'Anthropic. Un connecteur « personnalisé » est un serveur MCP que vous ajoutez vous-même par son adresse, sans vérification d'Anthropic."
  - q: "MCP ne marche-t-il qu'avec Claude ?"
    r: "Non. Anthropic a créé le protocole en novembre 2024, puis l'a confié en décembre 2025 à l'Agentic AI Foundation, hébergée par la Linux Foundation. Selon Anthropic, ChatGPT, Gemini, Microsoft Copilot, Cursor et Visual Studio Code l'ont adopté : un même serveur sert donc à plusieurs assistants."
  - q: "Un serveur MCP peut-il lire toutes les données de mon entreprise ?"
    r: "Il hérite des droits du compte qui l'autorise : ce que la personne ne voit pas dans l'outil, Claude ne le voit pas non plus. Le risque vient surtout des serveurs non vérifiés et des droits d'écriture accordés trop largement, d'où la checklist de cet article."
  - q: "Faut-il un développeur pour installer un serveur MCP ?"
    r: "Non pour un connecteur de l'annuaire (CRM, Drive, messagerie) : quelques clics et votre identifiant. Oui pour un outil maison ou un logiciel sans serveur MCP publié : il faut alors en construire un, ce qui reste un petit projet de développement."
---

Un serveur MCP (MCP server, pour Model Context Protocol) est un petit programme qui donne à un assistant IA comme Claude ou ChatGPT un accès direct à un outil : votre CRM, votre Google Drive, votre messagerie, votre gestion de projet. L'assistant peut alors lire vos données et agir dans l'outil, avec vos droits. Dans une PME, on branche d'abord les serveurs des outils qui servent tous les jours, publiés par leur éditeur, avant d'en construire un sur mesure.

> **En bref**
> - MCP est une norme ouverte lancée par Anthropic le 25 novembre 2024 et confiée le 9 décembre 2025 à l'Agentic AI Foundation (Linux Foundation).
> - Plus de 10 000 serveurs MCP publics sont actifs selon Anthropic, et l'annuaire de Claude compte 1 226 connecteurs au 26 novembre 2026.
> - Sur Claude, les connecteurs sont inclus dans toutes les offres, gratuite comprise ; l'offre gratuite se limite à un seul connecteur personnalisé.
> - Dans Claude Code, une commande suffit : `claude mcp add --transport http <nom> <adresse>` (testée le 26 novembre 2026).
> - Un serveur non vérifié par Anthropic peut cacher des instructions malveillantes : ne branchez que des éditeurs de confiance, sans « Allow always ».

## C'est quoi un serveur MCP ?

Un serveur MCP, c'est une prise standard entre un assistant IA et un logiciel. Avant MCP, chaque assistant devait développer son propre branchement pour chaque outil. Depuis, l'éditeur d'un logiciel publie un seul serveur MCP, et tous les assistants compatibles peuvent s'y brancher.

Anthropic a présenté le protocole le 25 novembre 2024 comme [une norme ouverte pour créer des connexions sécurisées, dans les deux sens](https://www.anthropic.com/news/model-context-protocol), entre les sources de données d'une entreprise et les outils d'IA. Les premiers serveurs proposés visaient Google Drive, Slack, GitHub, Git, Postgres et Puppeteer.

Un an plus tard, le 9 décembre 2025, Anthropic a [donné MCP à l'Agentic AI Foundation](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation), un fonds de la Linux Foundation cofondé avec Block et OpenAI, soutenu par Google, Microsoft et AWS. Les chiffres annoncés ce jour-là : plus de 10 000 serveurs publics actifs, 97 millions de téléchargements par mois des kits de développement, et une adoption par ChatGPT, Gemini, Microsoft Copilot, Cursor et Visual Studio Code.

Pour un dirigeant, la conséquence est simple : un outil qui publie son serveur MCP devient utilisable depuis la plupart des assistants IA du marché, sans projet d'intégration.

## Comment fonctionne un serveur MCP ?

Trois pièces entrent en jeu :

1. **Le client** : l'assistant que vous utilisez (Claude sur le web ou le bureau, Claude Code, ChatGPT…).
2. **Le serveur MCP** : le programme qui parle au logiciel. Il tourne soit chez l'éditeur (on parle de serveur distant, joint par une adresse https), soit sur votre ordinateur (serveur local).
3. **Le logiciel** : votre CRM, votre Drive, votre base de données.

Le serveur décrit à l'assistant ce qu'il sait faire. Il peut proposer des **outils** (créer une fiche contact, envoyer un message), des **ressources** (un fichier, une page, une table à lire) et des **modèles de consigne** prêts à l'emploi. Quand votre demande le justifie, l'assistant appelle l'outil, reçoit le résultat et vous répond.

Deux points rassurent souvent les équipes. D'abord, rien n'est copié : l'assistant lit l'état réel de l'outil au moment de la question. Ensuite, le serveur hérite des droits du compte qui l'autorise. Un commercial qui branche son propre compte reste sur son périmètre.

## Connecteur, serveur MCP, skill : quelle différence ?

Les recherches Google le montrent (« claude connectors vs mcp », « claude skills vs mcp ») : les mots se mélangent. La grille que nous utilisons en formation :

| Terme | Ce que c'est | Exemple |
|---|---|---|
| Serveur MCP | Le programme qui donne l'accès à un outil | Le serveur MCP de Notion |
| Connecteur (Claude) | Un serveur MCP présenté dans l'annuaire de Claude, avec sa fiche | « Notion » dans Customize, puis Connectors |
| Connecteur personnalisé | Un serveur MCP ajouté à la main par son adresse, non vérifié par Anthropic | Le serveur d'un outil métier de niche |
| Skill | Une méthode écrite que Claude applique (comment relancer un devis) | Une skill « relance client » |
| Plugin | Un lot de skills, de connecteurs et d'automatismes à installer d'un coup | Un plugin « équipe commerciale » |

Le serveur MCP donne l'accès, la skill dit comment s'en servir. Les deux se combinent : notre article sur [les skills Claude](/blog/skills-claude) détaille le second.

## Quels serveurs MCP brancher dans une PME ?

Il n'existe pas de classement officiel. Voici notre grille par fonction, construite à partir de [l'annuaire des connecteurs de Claude](https://claude.com/connectors) (relevé le 26 novembre 2026) et des serveurs cités dans la [documentation MCP de Claude Code](https://code.claude.com/docs/en/mcp). Commencez par une ligne, celle où l'équipe perd le plus de temps.

| Fonction | Serveurs disponibles | Ce que vous demandez à l'assistant |
|---|---|---|
| Commercial | HubSpot, Zoho CRM, monday.com | « Quels devis envoyés le mois dernier n'ont pas eu de relance ? » |
| Documents | Google Drive, Microsoft 365 (SharePoint, OneDrive) | « Retrouve la dernière version du contrat cadre et résume les clauses de résiliation » |
| Messagerie et agenda | Gmail, Google Calendar, Microsoft 365 (Outlook, Teams) | « Prépare un brouillon de réponse aux trois mails clients en attente » |
| Projets et tâches | Notion, Asana, monday.com, Linear, Atlassian (Jira, Confluence) | « Crée les tâches du chantier à partir de ce compte rendu » |
| Communication interne | Slack | « Fais le point des décisions prises cette semaine dans le canal direction » |
| Marketing | Canva | « Décline ce visuel en trois formats pour LinkedIn » |
| Vente en ligne | Shopify | « Quels produits ont reculé ce trimestre ? » |
| Temps et facturation | Harvest, Zoho Books | « Quel client dépasse le temps vendu sur son forfait ? » |

Un outil absent de cette liste n'est pas forcément exclu : cherchez-le dans l'annuaire, puis dans le [registre officiel des serveurs MCP](https://registry.modelcontextprotocol.io/). Pour un CRM, notre ressource [Brancher votre CRM sur Claude](/ressources/claude-crm) donne les six premiers usages avec leurs consignes. Pour un logiciel sans aucun serveur ni API, Claude peut aussi passer par l'écran : voir [Claude dans vos logiciels sans API](/ressources/claude-logiciels-sans-api).

## Comment ajouter un serveur MCP à Claude ?

### Sur claude.ai et l'application de bureau

D'après le [centre d'aide d'Anthropic](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) :

1. Ouvrez **Customize**, puis **Connectors** (ou, dans une conversation, le bouton **+**, puis **Connectors**, puis **Manage connectors**).
2. Cliquez sur **+** et choisissez le connecteur dans l'annuaire.
3. Vous arrivez sur la page de connexion de l'outil : identifiez-vous et validez les autorisations. Votre mot de passe ne passe pas par Claude.

Pour un serveur qui n'est pas dans l'annuaire, le [guide des connecteurs personnalisés](https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp) indique : **Customize**, **Connectors**, **+ Add**, puis **Add custom connector**, le nom, l'adresse du serveur, et l'authentification. Le serveur doit être joignable depuis internet, sur le port 443 standard.

En offre Team, seuls les propriétaires du compte (Owners et Primary Owners) ajoutent un connecteur, dans **Organization settings**, puis **Connectors**. Chaque collaborateur s'y connecte ensuite avec ses propres identifiants.

### Dans Claude Code

Claude Code, l'assistant de développement d'Anthropic, s'installe en quelques minutes (voir [installer Claude Code](/blog/installer-claude-code)). Nous avons testé la procédure le 26 novembre 2026 sous Linux, avec Claude Code 2.1.332 :

```bash
# Ajouter le serveur MCP de Notion pour tout le projet
claude mcp add --scope project --transport http notion https://mcp.notion.com/mcp

# Vérifier la liste des serveurs
claude mcp list

# Retirer le serveur
claude mcp remove notion --scope project
```

Ce que nous avons observé :

- La première commande crée un fichier `.mcp.json` à la racine du projet, avec le type `http` et l'adresse du serveur.
- `claude mcp list` affiche le serveur avec la mention « Pending approval » : Claude Code demande votre accord avant d'utiliser un serveur déclaré par le projet. C'est une protection utile quand ce fichier arrive d'un collègue.
- Dans une session, la commande `/mcp` affiche l'état des serveurs et lance la connexion aux outils qui demandent un identifiant.

La portée choisie décide qui profite du serveur :

| Portée | Pour qui | Enregistré dans |
|---|---|---|
| `local` (par défaut) | Vous, dans ce projet | `~/.claude.json` |
| `project` | Toute l'équipe, via le dépôt de code | `.mcp.json` à la racine du projet |
| `user` | Vous, dans tous vos projets | `~/.claude.json` |

La documentation précise aussi que l'ancien mode de transport SSE est déprécié : préférez `--transport http` quand l'éditeur le propose.

## Un serveur MCP est-il gratuit ?

Le protocole est ouvert et gratuit. Ce que vous payez, c'est l'assistant et l'outil branché. Relevé sur la [grille des offres Claude](https://claude.com/fr/pricing) et le centre d'aide le 26 novembre 2026 :

| Offre Claude | Connecteurs de l'annuaire | Connecteurs personnalisés | Claude Code |
|---|---|---|---|
| Free | Oui | 1 seul | Non |
| Pro (20 $ par mois en mensuel) | Oui | Oui | Oui |
| Max, Ultra | Oui | Oui | Oui |
| Team, Enterprise | Oui, activés par un propriétaire | Oui, ajoutés par un propriétaire | Oui |

Attention aux serveurs « gratuits » trouvés sur GitHub. Les sept serveurs de référence du projet MCP (Fetch, Filesystem, Git, Memory…) sont [présentés comme des exemples, pas comme des solutions prêtes pour la production](https://github.com/modelcontextprotocol/servers), et les anciens serveurs de référence pour GitHub, Google Drive, Slack ou PostgreSQL ont été archivés. Pour ces outils, passez par le serveur de l'éditeur.

## Quels sont les risques d'un serveur MCP ?

Anthropic le dit en toutes lettres : un connecteur personnalisé relie Claude à des services qu'Anthropic n'a pas vérifiés. Le risque principal s'appelle l'injection de consigne : un serveur malveillant, ou une page lue par un serveur, cache des instructions qui poussent l'assistant à faire autre chose que ce que vous avez demandé.

La checklist que nous appliquons avant de brancher un serveur :

1. **Qui publie le serveur ?** L'éditeur de l'outil, oui. Un inconnu sur GitHub, non, sauf audit du code.
2. **Quels droits demande-t-il ?** Refusez ceux qui ne servent pas à l'usage prévu, en particulier l'écriture.
3. **Quel compte l'autorise ?** Un compte aux droits limités plutôt que celui du dirigeant.
4. **Les validations restent-elles manuelles ?** Évitez « Allow always » tant que l'outil n'a pas fait ses preuves.
5. **Les outils inutiles sont-ils coupés ?** Le menu « Search and tools » permet de désactiver un outil précis.
6. **Qui peut le couper ?** Notez où retirer l'autorisation, dans Claude comme dans l'outil, avant d'en avoir besoin.

## Faut-il créer son propre serveur MCP ?

Seulement quand votre outil n'en a pas : un logiciel métier maison, une base interne, un ERP ancien. Le projet MCP fournit des kits de développement officiels dans dix langages, dont Python et TypeScript, et Anthropic publie même une [skill, mcp-builder,](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) qui aide Claude à en écrire un.

Construire le serveur est la partie facile. Le vrai travail est ailleurs : choisir les actions qu'on expose (lire n'est pas écrire), gérer l'authentification, héberger le serveur sur une adresse https joignable, puis le maintenir quand le logiciel évolue. C'est le genre de chantier que nous menons dans nos [projets d'automatisation](/automatisation), souvent en complément d'un [agent IA](/blog/agent-ia) qui s'en sert.

## Notre avis

Pour une PME, MCP est la façon la plus rapide de rendre un assistant IA utile au quotidien, parce qu'il travaille enfin sur vos vraies données. Notre recommandation : branchez un seul serveur, celui de l'outil le plus consulté (souvent le CRM ou le Drive), en lecture seule, pendant deux semaines. Écrivez les cinq questions que l'équipe pose le plus souvent et testez-les. Ajoutez l'écriture et les autres outils ensuite, une fois les usages stabilisés. Et gardez une règle : pas de serveur non vérifié branché sur un compte qui voit la comptabilité ou les données RH.

## La ressource à télécharger

Pour aller plus loin, notre ressource [Les 4 sources à brancher sur Claude](/ressources/sources-branchees-claude) détaille quatre connecteurs de recherche, avec l'adresse exacte à coller, ce que chacun fait et ses pièges.
