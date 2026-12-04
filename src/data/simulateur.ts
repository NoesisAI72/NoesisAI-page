// =============================================================
//  Simulateur de prix d'un logiciel sur mesure
//  (article /blog/prix-logiciel-sur-mesure, ancre #simulateur).
//
//  Calibré sur les prix publiés de NoesisAI : de 2 500 € à environ
//  10 000 € HT selon le nombre d'utilisateurs et les fonctions.
//  Au-delà de 10 000 €, le projet est découpé en étapes.
//  Les fourchettes « agence classique » reprennent les grilles
//  relevées en novembre 2026 et citées dans l'article.
//
//  Pour ajuster le simulateur, ne modifier que les montants ci-dessous.
// =============================================================

export type Choix = { id: string; label: string; prix: number };

export const SIMULATEUR = {
  /** Un outil centré sur un processus, pour une petite équipe. */
  base: 2500,
  /** Au-delà, on affiche « 10 000 € et plus » et on propose de découper. */
  plafond: 10000,
  /** Haut de la fourchette = total x marge, arrondi aux 500 € supérieurs. */
  marge: 1.2,

  utilisateurs: {
    min: 1,
    max: 50,
    defaut: 8,
    /** Supplément selon le nombre de personnes qui utiliseront l'outil. */
    paliers: [
      { jusqua: 3, prix: 0 },
      { jusqua: 10, prix: 500 },
      { jusqua: 25, prix: 1000 },
      { jusqua: Number.POSITIVE_INFINITY, prix: 1500 },
    ],
  },

  roles: {
    defaut: "2-3",
    choix: [
      { id: "1", label: "1 seul", prix: 0 },
      { id: "2-3", label: "2 ou 3", prix: 800 },
      { id: "4+", label: "4 et plus", prix: 1600 },
    ] as Choix[],
  },

  /** La première étape est comprise dans la base, chaque étape en plus ajoute ce montant. */
  etapes: {
    prixParEtapeEnPlus: 800,
    defaut: ["devis", "planning", "factures"],
    choix: [
      { id: "demandes", label: "Demandes clients" },
      { id: "devis", label: "Devis" },
      { id: "planning", label: "Planning" },
      { id: "interventions", label: "Chantiers ou interventions" },
      { id: "stocks", label: "Stocks" },
      { id: "factures", label: "Factures" },
      { id: "pilotage", label: "Tableau de bord" },
    ],
  },

  connexions: {
    prixParConnexion: 400,
    defaut: ["compta"],
    choix: [
      { id: "compta", label: "Comptabilité" },
      { id: "agenda", label: "Agenda" },
      { id: "messagerie", label: "Messagerie" },
      { id: "existant", label: "Logiciel actuel" },
      { id: "site", label: "Site web" },
    ],
  },

  ia: {
    prixParTache: 600,
    defaut: ["devis-ia"],
    choix: [
      { id: "devis-ia", label: "Devis préparés" },
      { id: "mails", label: "Mails triés" },
      { id: "relances", label: "Relances" },
      { id: "comptes-rendus", label: "Comptes rendus" },
    ],
  },

  reprise: {
    defaut: "excel",
    choix: [
      { id: "aucune", label: "Aucune", prix: 0 },
      { id: "excel", label: "Fichiers Excel", prix: 300 },
      { id: "nettoyer", label: "À trier et nettoyer", prix: 800 },
    ] as Choix[],
  },

  /** Comparaison avec un logiciel en abonnement (exemple de l'article : 50 € par mois et par personne). */
  licenceMensuelle: 50,

  /** Grilles publiées par des agences de développement (relevé de novembre 2026). */
  agences: [
    { jusqua: 4000, texte: "7 000 à 15 000 €" },
    { jusqua: 7000, texte: "15 000 à 30 000 €" },
    { jusqua: 10000, texte: "30 000 à 50 000 €" },
    { jusqua: Number.POSITIVE_INFINITY, texte: "50 000 € et plus" },
  ],
};

export type Reponses = {
  utilisateurs: number;
  roles: string;
  etapes: string[];
  connexions: string[];
  ia: string[];
  reprise: string;
};

export const REPONSES_PAR_DEFAUT: Reponses = {
  utilisateurs: SIMULATEUR.utilisateurs.defaut,
  roles: SIMULATEUR.roles.defaut,
  etapes: SIMULATEUR.etapes.defaut,
  connexions: SIMULATEUR.connexions.defaut,
  ia: SIMULATEUR.ia.defaut,
  reprise: SIMULATEUR.reprise.defaut,
};

const arrondiBas = (n: number) => Math.floor(n / 500) * 500;
const arrondiHaut = (n: number) => Math.ceil(n / 500) * 500;

/** 12500 -> « 12 500 € » (espaces insécables, comme dans tout le site). */
export function euros(n: number) {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} €`;
}

/** Estimation à partir des réponses. */
export function estimer(r: Reponses) {
  const s = SIMULATEUR;
  const paliers = s.utilisateurs.paliers;
  const palier = paliers.find((p) => r.utilisateurs <= p.jusqua) ?? paliers[paliers.length - 1];
  const role = s.roles.choix.find((c) => c.id === r.roles)?.prix ?? 0;
  const reprise = s.reprise.choix.find((c) => c.id === r.reprise)?.prix ?? 0;
  const etapesEnPlus = Math.max(0, r.etapes.length - 1);
  const total =
    s.base +
    palier.prix +
    role +
    etapesEnPlus * s.etapes.prixParEtapeEnPlus +
    r.connexions.length * s.connexions.prixParConnexion +
    r.ia.length * s.ia.prixParTache +
    reprise;
  const bas = Math.max(s.base, arrondiBas(total));
  const haut = Math.min(s.plafond, arrondiHaut(total * s.marge));
  const depasse = total > s.plafond;
  const agence = s.agences.find((a) => total <= a.jusqua) ?? s.agences[s.agences.length - 1];
  return {
    total,
    depasse,
    fourchette: depasse ? `Plus de ${euros(s.plafond)}` : bas >= haut ? euros(bas) : `${euros(bas)} à ${euros(haut)}`,
    agence: agence.texte,
    licenceAnnuelle: euros(r.utilisateurs * s.licenceMensuelle * 12),
    avecIa: r.ia.length > 0,
  };
}
