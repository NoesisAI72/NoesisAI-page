// api/_newsletter.js : ce que partagent api/lead.js (case du formulaire) et api/newsletter.js (bloc
// en haut des ressources). Le « _ » du nom empêche Vercel d'en faire une route.
// Variables d'environnement Vercel :
//   BREVO_API_KEY  = clé API Brevo (jamais dans le code, les logs ou une réponse)
//   BREVO_LIST_ID  = identifiant de la liste « Newsletter opt-in »

const BREVO_DELAI_MS = 5000;

// Lecture tolérante à la casse : NOTION_TOKEN / notion_token, NOTION_DB_ID / Notion_DBID, etc.
export function envAny(names) {
  const keys = Object.keys(process.env);
  for (const wanted of names) {
    const hit = keys.find((k) => k.toLowerCase() === wanted.toLowerCase());
    if (hit && process.env[hit]) return process.env[hit];
  }
  return undefined;
}

// Ajoute le contact à la liste newsletter de Brevo, ou le met à jour s'il existe déjà.
// Ne lève jamais d'erreur : renvoie true ou false, le détail va dans les logs.
export async function inscrireBrevo({ email, prenom, nom, ressource }) {
  const cle = (envAny(["BREVO_API_KEY"]) || "").trim();
  const liste = Number(envAny(["BREVO_LIST_ID"]));
  if (!cle || !Number.isInteger(liste) || liste <= 0) {
    console.error("Brevo: BREVO_API_KEY ou BREVO_LIST_ID absente ou invalide, contact non inscrit");
    return false;
  }

  // Un champ vide n'est pas envoyé : il effacerait la valeur d'un contact existant.
  const attributes = { OPT_IN: true };
  if (prenom) attributes.PRENOM = prenom;
  if (nom) attributes.NOM = nom;
  if (ressource) attributes.RESSOURCE_RECU = ressource;

  try {
    const r = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": cle, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, attributes, listIds: [liste], updateEnabled: true }),
      signal: AbortSignal.timeout(BREVO_DELAI_MS),
    });
    if (r.ok) return true; // 201 : contact créé ; 204 : contact existant mis à jour
    console.error("Brevo API error", r.status, (await r.text()).slice(0, 300));
  } catch (e) {
    // Seulement le nom de l'erreur : son message peut contenir la valeur d'un en-tête, donc la clé.
    console.error("Brevo injoignable", e && e.name);
  }
  return false;
}

// Colonnes Notion de l'accord. Elles peuvent manquer : l'appelant réessaie alors sans elles.
export function colonnesNewsletter(date) {
  return {
    "Newsletter": { checkbox: true },
    "Newsletter le": { date: { start: date.toISOString() } },
  };
}

// Preuve de l'accord, écrite dans le corps de la fiche Notion : date et heure, email, page et texte
// exact de la case. Elle est gardée même si les colonnes ci-dessus n'existent pas. Pas d'adresse IP.
export function preuveNewsletter({ date, email, page, consentText }) {
  const slug = /^[a-z0-9-]{1,120}$/i.test(String(page || "")) ? String(page) : "";
  const texte = String(consentText || "").replace(/\s+/g, " ").trim().slice(0, 500);
  const quand = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "short", timeStyle: "medium", timeZone: "Europe/Paris",
  }).format(date);
  return [
    `Accord newsletter donné le ${quand} (heure de Paris)`,
    `Email : ${email}`,
    `Page : ${slug ? `https://noesisai.fr/ressources/${slug}` : "(non transmise)"}`,
    `Texte de la case cochée : ${texte ? `« ${texte} »` : "(non transmis)"}`,
  ].map(paragraphe);
}

export function paragraphe(texte) {
  return { object: "block", type: "paragraph", paragraph: { rich_text: [{ type: "text", text: { content: texte } }] } };
}
