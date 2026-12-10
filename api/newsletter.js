// api/newsletter.js : inscription à la newsletter depuis le bloc en haut des ressources
// (public/ressources/newsletter.js). Ajoute le contact à la liste Brevo « Newsletter opt-in », puis
// garde la preuve de l'accord dans la base Notion « Prospects — Ressources NoesisAI ».
// Variables d'environnement : celles de api/lead.js et de api/_newsletter.js.

import { envAny, inscrireBrevo, colonnesNewsletter, preuveNewsletter } from "./_newsletter.js";

const ECHEC = "L'inscription n'a pas marché, réessaie dans un instant.";

export default async function handler(req, res) {
  if (req.method === "OPTIONS") { res.status(204).end(); return; }
  if (req.method !== "POST") { res.status(405).json({ error: "Method not allowed" }); return; }

  // Body (Vercel parse déjà le JSON, on gère aussi le cas string).
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  // Honeypot anti-bot : champ caché rempli => on répond OK sans rien enregistrer.
  if (String(body.company || "").trim() !== "") { res.status(200).json({ ok: true }); return; }

  const email = String(body.email || "").trim();
  const firstName = String(body.firstName || "").trim().slice(0, 100);
  const ressource = String(body.ressource || "").trim().slice(0, 200);

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: "Ton email n'a pas l'air valide." });
    return;
  }
  if (body.consent !== true) {
    res.status(400).json({ error: "Coche la case pour confirmer ton inscription." });
    return;
  }

  const token = envAny(["NOTION_TOKEN"]);
  const dbId = envAny(["NOTION_DB_ID", "NOTION_DBID"]);
  if (!token || !dbId) {
    console.error("Newsletter: configuration Notion manquante");
    res.status(500).json({ error: ECHEC });
    return;
  }

  // Brevo d'abord : si une étape échoue, le visiteur peut réessayer sans créer de doublon, car Brevo
  // met à jour le contact existant et la fiche Notion n'est créée qu'une fois Brevo passé.
  const date = new Date();
  if (!(await inscrireBrevo({ email, prenom: firstName, ressource }))) {
    res.status(502).json({ error: ECHEC });
    return;
  }

  const properties = {
    "Prospect": { title: [{ text: { content: firstName || email.slice(0, 200) } }] },
    "Email": { email },
    // Le suffixe permet de filtrer ces fiches : la personne n'a demandé que la newsletter.
    "Ressource": { rich_text: [{ text: { content: `${ressource || "(non précisée)"} (newsletter)` } }] },
    "Source": { select: { name: "LinkedIn" } },
    "Statut": { select: { name: "Nouveau" } },
  };
  if (firstName) properties["Prénom"] = { rich_text: [{ text: { content: firstName } }] };
  const children = preuveNewsletter({ date, email, page: body.page, consentText: body.consentText });

  function createPage(props) {
    return fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ parent: { database_id: dbId }, properties: props, children }),
    });
  }

  try {
    let r = await createPage({ ...properties, ...colonnesNewsletter(date) });
    // Colonnes Newsletter absentes ou d'un autre type : la preuve reste dans le corps de la fiche.
    if (r.status === 400) {
      console.warn("Notion: colonnes Newsletter refusées, fiche créée sans elles", (await r.text()).slice(0, 300));
      r = await createPage(properties);
    }
    if (!r.ok) {
      console.error("Newsletter: inscrit chez Brevo mais preuve Notion refusée", r.status, await r.text());
      res.status(502).json({ error: ECHEC });
      return;
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error("Newsletter: inscrit chez Brevo mais Notion injoignable", e && e.name);
    res.status(502).json({ error: ECHEC });
  }
}
