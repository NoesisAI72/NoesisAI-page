// =============================================================
//  Pages d'offre détaillées sous « Logiciel sur mesure » :
//  /crm-sur-mesure et /erp-sur-mesure (modèle : pages/services/OffreSurMesure.tsx).
//  Règles d'écriture du site : vouvoiement, aucun tiret cadratin,
//  montants avec espaces insécables (2 500 €).
// =============================================================

import type { FaqItem } from "./content";

export type OffreDetail = {
  chemin: string;
  /** Nom court (fil d'Ariane, données structurées) */
  nom: string;
  seo: { titre: string; description: string; image: string; imageAlt: string };
  hero: { badge: string; title: string; boxed: string; titleEnd: string; subtitle: string; images: string[] };
  signaux: { titre: string; items: { titre: string; texte: string }[]; note: string; lien?: { label: string; href: string } };
  modules: { titre: string; sousTitre: string; items: { titre: string; texte: string }[] };
  comparaison: { titre: string; colonnes: [string, string]; lignes: [string, string, string][] };
  prix: { titre: string; texte: string; points: string[] };
  /** Montre le projet phare de /logiciel-metier (déjà publié) */
  projetPhare: boolean;
  guides: { href: string; title: string; text: string; cta?: string }[];
  faq: { title: string; items: FaqItem[] };
  cta: { title: string; subtitle: string };
};

const SIMULATEUR_GUIDE = {
  href: "/blog/prix-logiciel-sur-mesure#simulateur",
  title: "Simulateur de prix",
  text: "Utilisateurs, étapes, connexions, IA : une fourchette de prix en une minute, comparée aux grilles des agences.",
  cta: "Estimer mon budget",
};

export const OFFRES_DETAIL: Record<"crm" | "erp", OffreDetail> = {
  crm: {
    chemin: "/crm-sur-mesure",
    nom: "CRM sur mesure",
    seo: {
      titre: "CRM sur mesure pour PME : développement et prix | NoesisAI",
      description:
        "CRM sur mesure pour PME : clients, affaires, devis et relances dans un outil construit autour de votre façon de vendre, IA comprise. De 2 500 à 10 000 € HT.",
      image: "/og/crm-sur-mesure.jpg",
      imageAlt: "CRM sur mesure pour PME",
    },
    hero: {
      badge: "CRM sur mesure · PME",
      title: "Un CRM",
      boxed: "sur mesure",
      titleEnd: ", pensé pour votre façon de vendre.",
      subtitle:
        "Fiches clients, affaires en cours, devis, relances et rendez-vous dans un seul outil, relié à votre messagerie et à votre comptabilité. Vous gardez vos méthodes, l'outil s'adapte.",
      images: ["/projets/hohiohen-dashboard.webp", "/projets/odas-vue.webp", "/projets/hohiohen-stats.webp"],
    },
    signaux: {
      titre: "Quand un CRM du marché ne suffit plus",
      items: [
        {
          titre: "Vos équipes le contournent",
          texte: "Les vraies informations restent dans des fichiers Excel, des carnets ou des messages, parce que l'outil ne suit pas votre façon de vendre.",
        },
        {
          titre: "Des licences pour peu de fonctions",
          texte: "L'abonnement grimpe à chaque nouvel utilisateur, pour des écrans dont personne ne se sert.",
        },
        {
          titre: "Votre vente ne rentre pas dans les cases",
          texte: "Appels d'offres, devis en plusieurs versions, visite ou étude avant de chiffrer : les étapes prévues par l'éditeur ne sont pas les vôtres.",
        },
        {
          titre: "Tout est saisi deux fois",
          texte: "Le devis est refait dans la facturation, les rendez-vous recopiés dans l'agenda, les relances notées à part.",
        },
      ],
      note: "Si un CRM du marché couvre l'essentiel de votre façon de vendre, gardez-le : nous vous le dirons au premier échange.",
      lien: { label: "Comparer les CRM gratuits", href: "/blog/crm-gratuit" },
    },
    modules: {
      titre: "Ce que contient votre CRM",
      sousTitre: "Uniquement ce dont vos équipes se servent, avec votre vocabulaire et vos étapes.",
      items: [
        { titre: "Fiches clients", texte: "Contacts, échanges, documents, devis et factures au même endroit, visibles selon les droits de chacun." },
        { titre: "Suivi des affaires", texte: "Vos étapes de vente, du premier contact à la signature, avec le montant et la prochaine action." },
        { titre: "Devis et relances", texte: "Devis préparés à partir de vos prix, relances programmées, alerte quand une affaire n'avance plus." },
        { titre: "Agenda et rendez-vous", texte: "Rendez-vous synchronisés avec votre agenda, comptes rendus rattachés à la bonne fiche." },
        { titre: "Tableau de bord", texte: "Chiffre signé, devis en cours, taux de transformation par commercial, sans compiler de fichiers." },
        { titre: "IA intégrée", texte: "Mails rattachés au bon client, comptes rendus d'appel rédigés, relances préparées pour validation." },
      ],
    },
    comparaison: {
      titre: "CRM sur mesure ou CRM du marché",
      colonnes: ["CRM du marché", "CRM sur mesure"],
      lignes: [
        ["Prix", "Un abonnement par utilisateur, chaque mois", "Un projet de 2 500 à 10 000 € HT, puis l'hébergement"],
        ["Vos étapes de vente", "Adaptées aux cases de l'outil", "L'outil reprend les vôtres"],
        ["Connexions", "Celles prévues par l'éditeur", "Celles dont vous avez besoin, si l'outil d'en face le permet"],
        ["Évolutions", "Selon le calendrier de l'éditeur", "Selon vos besoins, chiffrées à part"],
        ["Vos données", "Chez l'éditeur", "Dans une base standard, exportable, hébergeable en Europe"],
      ],
    },
    prix: {
      titre: "Combien coûte un CRM sur mesure ?",
      texte:
        "De 2 500 € à environ 10 000 € HT, selon le nombre d'utilisateurs, les étapes couvertes et les connexions à vos outils.",
      points: [
        "Pas de licence par utilisateur : ajouter un commercial ne coûte rien de plus.",
        "Ensuite, l'hébergement : quelques dizaines d'euros par mois, plus l'usage de l'IA si l'outil en contient.",
        "On commence par l'étape qui vous coûte le plus de temps, souvent les relances ou les devis.",
      ],
    },
    projetPhare: false,
    guides: [
      SIMULATEUR_GUIDE,
      {
        href: "/blog/remplacer-excel-logiciel-metier",
        title: "Remplacer Excel par un logiciel",
        text: "Quand sortir d'Excel, par quoi le remplacer (sans code, ERP, sur mesure), combien ça coûte et comment migrer sans rien perdre.",
        cta: "Lire l'article",
      },
      {
        href: "/blog/crm-gratuit",
        title: "Quel CRM gratuit choisir",
        text: "HubSpot, Zoho, Odoo, Twenty… les CRM gratuits qui s'intègrent à l'IA, comparés, et quand passer au sur mesure.",
        cta: "Lire l'article",
      },
      {
        href: "/ressources/logiciel-sur-mesure-ia",
        title: "Un logiciel qui s'adapte à votre entreprise",
        text: "Diagnostic, droits par salarié, agents IA et stack type pour tout réunir dans un seul outil.",
      },
    ],
    faq: {
      title: "Vos questions sur le CRM sur mesure",
      items: [
        {
          q: "Combien coûte un CRM sur mesure ?",
          a: "De 2 500 € à environ 10 000 € HT pour une PME, selon le nombre d'utilisateurs, les étapes de vente couvertes et les connexions à vos outils. Il n'y a pas de licence par utilisateur. Restent l'hébergement, quelques dizaines d'euros par mois, et l'usage de l'IA si le CRM en contient.",
        },
        {
          q: "Comment obtenir un devis pour un projet de CRM ?",
          a: "Tout commence par un premier échange de 30 minutes, offert et sans engagement : vous nous montrez comment vous vendez aujourd'hui, avec vos outils et vos fichiers. Nous définissons ensuite avec vous le périmètre du CRM (écrans, données, rôles, connexions), puis le périmètre, le planning et le budget sont validés avant la première ligne de code. Pour une PME, comptez de 2\u00a0500 à environ 10\u00a0000\u00a0€ HT ; le simulateur de prix donne une première fourchette en une minute.",
        },
        {
          q: "Un CRM gratuit ne suffit-il pas ?",
          a: "Pour démarrer seul ou à deux, souvent si. Le sur mesure se justifie quand plusieurs personnes vendent, que vos étapes sortent des cases prévues, ou que les licences et les ressaisies coûtent cher. Notre comparatif des CRM gratuits vous aide à trancher.",
        },
        {
          q: "Peut-on reprendre nos contacts et nos fichiers Excel ?",
          a: "Oui. Contacts, sociétés, historique et devis sont repris depuis vos fichiers Excel ou les exports de votre CRM actuel. Nous les trions avant l'import (doublons, champs vides) pour que l'équipe démarre sur une base propre.",
        },
        {
          q: "Le CRM se connecte-t-il à notre messagerie et à notre comptabilité ?",
          a: "Oui, dès que vos outils le permettent : messagerie et agenda (Gmail, Outlook), logiciel de facturation ou de comptabilité. Les mails se rattachent au bon client, et un devis signé part en facturation sans ressaisie.",
        },
        {
          q: "Combien de temps faut-il pour le mettre en place ?",
          a: "On met d'abord en service l'étape qui vous fait perdre le plus de temps, puis le CRM s'enrichit par étapes. Le planning précis est fixé au cadrage, et vous testez l'avancement au fil du développement.",
        },
        {
          q: "À qui appartiennent les données ?",
          a: "À vous. Le CRM repose sur une base de données standard et ouverte, que l'on peut héberger en Europe : si vous changez un jour de prestataire, vos données partent avec vous.",
        },
      ],
    },
    cta: { title: "Racontez-nous comment vous vendez aujourd'hui.", subtitle: "Premier échange offert : on vous dit honnêtement si un CRM sur mesure vaut le coup." },
  },

  erp: {
    chemin: "/erp-sur-mesure",
    nom: "ERP sur mesure",
    seo: {
      titre: "ERP sur mesure pour PME : développement et prix | NoesisAI",
      description:
        "ERP sur mesure pour PME : devis, commandes, stocks, planning, factures et pilotage dans un seul outil, construit pour votre activité. De 2 500 à 10 000 € HT.",
      image: "/og/erp-sur-mesure.jpg",
      imageAlt: "ERP sur mesure pour PME",
    },
    hero: {
      badge: "ERP sur mesure · PME",
      title: "Un ERP",
      boxed: "sur mesure",
      titleEnd: ", qui suit votre activité de bout en bout.",
      subtitle:
        "Devis, commandes, achats, stocks, planning, factures et tableaux de bord dans un seul outil, relié à votre comptabilité. Sans plier votre activité aux cases d'un ERP du marché.",
      images: ["/projets/muller-dashboard.webp", "/projets/muller-devis.webp", "/projets/muller-marge.webp"],
    },
    signaux: {
      titre: "Quand passer à un ERP sur mesure",
      items: [
        {
          titre: "Votre gestion tient dans Excel",
          texte: "Stocks, commandes et planning vivent dans des tableurs que seules une ou deux personnes savent mettre à jour.",
        },
        {
          titre: "Des logiciels qui ne se parlent pas",
          texte: "Devis dans un outil, stocks dans un autre, factures dans un troisième : la même information est ressaisie à chaque étape.",
        },
        {
          titre: "Un ERP du marché trop lourd",
          texte: "Des modules payés et jamais utilisés, un long paramétrage, et des écrans que les équipes de terrain évitent.",
        },
        {
          titre: "Pas de chiffre fiable sans compiler",
          texte: "Connaître la marge d'une commande ou l'état du stock demande d'assembler plusieurs fichiers à la main.",
        },
      ],
      note: "Un logiciel du marché reste le bon choix pour ce qui est standard : votre comptabilité et votre paie restent dans vos outils actuels, et l'ERP s'y connecte.",
    },
    modules: {
      titre: "Ce que couvre votre ERP",
      sousTitre: "Module par module, en commençant par celui qui vous fait perdre le plus de temps.",
      items: [
        { titre: "Devis et commandes", texte: "Devis à partir de votre bibliothèque de prix, transformés en commande sans ressaisie." },
        { titre: "Achats et stocks", texte: "Entrées, sorties, seuils d'alerte et commandes fournisseurs, par dépôt ou par véhicule." },
        { titre: "Planning", texte: "Chantiers, interventions ou fabrication planifiés selon les équipes et les machines disponibles." },
        { titre: "Factures", texte: "Factures préparées depuis les commandes, transmises à votre logiciel de comptabilité, relances suivies." },
        { titre: "Pilotage", texte: "Marge par commande ou par chantier, chiffre d'affaires, stock et charge de travail, à jour en permanence." },
        { titre: "IA intégrée", texte: "Devis dictés à la voix, factures fournisseurs lues automatiquement, relances préparées pour validation." },
      ],
    },
    comparaison: {
      titre: "ERP sur mesure ou ERP du marché",
      colonnes: ["ERP du marché", "ERP sur mesure"],
      lignes: [
        ["Prix", "Licences par utilisateur et par module, plus le paramétrage", "Un projet de 2 500 à 10 000 € HT, puis l'hébergement"],
        ["Mise en place", "Vos méthodes s'adaptent aux modules prévus", "L'outil reprend vos méthodes et votre vocabulaire"],
        ["Démarrage", "Souvent tout en une fois", "Module par module, le plus utile d'abord"],
        ["Évolutions", "Selon le calendrier de l'éditeur", "Selon vos besoins, chiffrées à part"],
        ["Vos données", "Chez l'éditeur", "Dans une base standard, exportable, hébergeable en Europe"],
      ],
    },
    prix: {
      titre: "Combien coûte un ERP sur mesure ?",
      texte:
        "De 2 500 € pour un premier module à environ 10 000 € HT pour une gestion qui couvre plusieurs services. Au-delà, on avance module par module.",
      points: [
        "Pas de licence par utilisateur ni par module.",
        "Ensuite, l'hébergement : quelques dizaines d'euros par mois, plus l'usage de l'IA si l'outil en contient.",
        "Chaque module est mis en service avant de passer au suivant : le budget s'étale avec.",
      ],
    },
    projetPhare: true,
    guides: [
      SIMULATEUR_GUIDE,
      {
        href: "/blog/remplacer-excel-logiciel-metier",
        title: "Remplacer Excel par un logiciel",
        text: "Quand sortir d'Excel, par quoi le remplacer (sans code, ERP, sur mesure), combien ça coûte et comment migrer sans rien perdre.",
        cta: "Lire l'article",
      },
      {
        href: "/ressources/logiciel-sur-mesure-ia",
        title: "Un logiciel qui s'adapte à votre entreprise",
        text: "Diagnostic, droits par salarié, agents IA et stack type pour tout réunir dans un seul outil.",
      },
      {
        href: "/ressources/implementer-ia-entreprise",
        title: "Implémenter l'IA sans se tromper de chantier",
        text: "Écrire vos process, choisir le bon premier chantier, outil sur mesure ou formation, avec un cas réel.",
      },
    ],
    faq: {
      title: "Vos questions sur l'ERP sur mesure",
      items: [
        {
          q: "Combien coûte un ERP sur mesure pour une PME ?",
          a: "De 2 500 € pour un premier module à environ 10 000 € HT pour une gestion qui couvre plusieurs services, sans licence par utilisateur. Au-delà, le projet avance module par module. Restent l'hébergement, quelques dizaines d'euros par mois, et l'usage de l'IA si l'outil en contient.",
        },
        {
          q: "ERP sur mesure ou ERP du marché : que choisir ?",
          a: "Un ERP du marché convient si votre activité suit un modèle standard et que vous acceptez d'adapter vos méthodes à ses modules. Le sur mesure devient intéressant quand vos équipes jonglent entre Excel et plusieurs logiciels, ou quand vous payez des modules dont personne ne se sert.",
        },
        {
          q: "Peut-on garder notre logiciel de comptabilité ?",
          a: "Oui. L'ERP sur mesure gère la partie métier (devis, commandes, stocks, planning) et transmet les factures à votre logiciel de comptabilité, dès que celui-ci le permet. Votre comptable garde ses outils.",
        },
        {
          q: "Nos équipes de terrain pourront-elles s'en servir ?",
          a: "Oui. Les écrans fonctionnent sur téléphone comme sur ordinateur : pointer des heures, prendre une photo ou remplir un compte rendu se fait sur place, et l'information arrive directement au bureau.",
        },
        {
          q: "Peut-on remplacer nos fichiers Excel ?",
          a: "C'est souvent le point de départ. Nous reprenons vos fichiers (clients, prix, stocks, historique) et les importons dans l'ERP, pour que l'équipe démarre avec ses données et n'ait plus qu'un seul endroit à tenir à jour.",
        },
        {
          q: "À qui appartiennent les données ?",
          a: "À vous. L'ERP repose sur une base de données standard et ouverte, que l'on peut héberger en Europe : si vous changez un jour de prestataire, vos données partent avec vous.",
        },
      ],
    },
    cta: { title: "Racontez-nous comment votre activité tourne aujourd'hui.", subtitle: "Premier échange offert : on repère ensemble le module qui vous fera gagner le plus de temps." },
  },
};
