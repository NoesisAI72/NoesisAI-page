/*
  Bandeau cookies de noesisai.fr (règles CNIL) : aucun traceur soumis à accord avant un choix,
  « Tout refuser » aussi simple que « Tout accepter », choix gardé 6 mois et modifiable à tout
  moment (tout élément [data-cookies], par exemple « Gérer les cookies » en bas de page).

  - Google (Tag Manager) : mode consentement v2. Le défaut (refusé, ou le choix déjà gardé) est
    posé dans le <head>, avant la balise GTM. Ce fichier envoie la mise à jour, puis l'événement
    « cookie_consent_update » pour les déclencheurs GTM.
  - Pixel Meta et Leadsy : chargés seulement après accord « Publicité », et seulement là où la
    balise de ce script les liste dans data-pub (index.html : data-pub="meta,leadsy").
  - Plausible : sans cookie, exempté de consentement, reste chargé partout (hors de ce fichier).

  Clé localStorage « noesis_consentement » : {v: 1, t: horodatage ms, mesure: bool, pub: bool}.
  Le défaut du <head> relit cette clé avec les mêmes règles (version 1, 182 jours).
*/
(function () {
  "use strict";
  if (window.noesisCookies) return;

  var CLE = "noesis_consentement";
  var VERSION = 1;
  var DUREE = 182 * 24 * 60 * 60 * 1000; // 6 mois, recommandation CNIL
  var script = document.currentScript;
  var pubAutorisee = ((script && script.getAttribute("data-pub")) || "").split(",");

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  function lire() {
    try {
      var c = JSON.parse(localStorage.getItem(CLE));
      if (c && c.v === VERSION && Date.now() - c.t < DUREE) return c;
    } catch (e) {}
    return null;
  }

  function ecrire(choix) {
    var c = { v: VERSION, t: Date.now(), mesure: !!choix.mesure, pub: !!choix.pub };
    try {
      localStorage.setItem(CLE, JSON.stringify(c));
    } catch (e) {}
    return c;
  }

  function signalerGoogle(c) {
    var pub = c.pub ? "granted" : "denied";
    gtag("consent", "update", {
      analytics_storage: c.mesure ? "granted" : "denied",
      ad_storage: pub,
      ad_user_data: pub,
      ad_personalization: pub,
    });
    window.dataLayer.push({ event: "cookie_consent_update", consentement_mesure: c.mesure, consentement_pub: c.pub });
  }

  var pubChargee = false;
  function chargerPub() {
    if (pubChargee) return;
    pubChargee = true;
    if (pubAutorisee.indexOf("meta") !== -1) {
      // Pixel Meta, code officiel
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", "1469298988158446");
      window.fbq("track", "PageView");
    }
    if (pubAutorisee.indexOf("leadsy") !== -1) {
      var l = document.createElement("script");
      l.id = "vtag-ai-js";
      l.async = true;
      l.src = "https://r2.leadsy.ai/tag.js";
      l.setAttribute("data-pid", "1atX11afL2XP3sVsZ");
      l.setAttribute("data-version", "062024");
      document.head.appendChild(l);
    }
  }

  // Après un retrait d'accord, les cookies déjà posés resteraient jusqu'à leur expiration.
  function effacerCookies(prefixes) {
    var hote = location.hostname;
    var domaine = hote.split(".").slice(-2).join(".");
    document.cookie.split(";").forEach(function (paire) {
      var nom = paire.split("=")[0].trim();
      var vise = prefixes.some(function (p) {
        return nom === p || nom.indexOf(p + "_") === 0;
      });
      if (!vise) return;
      ["", "; domain=" + hote, "; domain=." + domaine].forEach(function (d) {
        document.cookie = nom + "=; Max-Age=0; path=/" + d;
      });
    });
  }

  function enregistrer(choix) {
    var avant = lire();
    var c = ecrire(choix);
    signalerGoogle(c);
    fermer();
    // Refus : on efface aussi les cookies laissés par une visite antérieure (avant le bandeau,
    // le pixel Meta se chargeait sans accord), pas seulement ceux de cette session.
    if (!c.mesure) effacerCookies(["_ga", "_gid", "_gat"]);
    if (!c.pub) effacerCookies(["_fbp", "_fbc", "_gcl"]);
    // Un script déjà chargé ne se décharge pas : après un retrait, on recharge la page sans lui.
    var retrait = !!(avant && ((avant.mesure && !c.mesure) || (avant.pub && !c.pub)));
    if (retrait) return location.reload();
    if (c.pub) chargerPub();
  }

  // ------------------------------------------------------------------ bandeau

  var STYLE = `
:host{all:initial}
[hidden]{display:none!important}
.carte{position:fixed;left:16px;bottom:16px;z-index:45;box-sizing:border-box;width:380px;max-width:calc(100vw - 32px);padding:18px;border-radius:18px;background:#0b0b0f;color:#f4f4f6;border:1px solid rgba(255,255,255,.12);box-shadow:0 24px 60px -16px rgba(0,0,0,.5);font:14px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;animation:entree .28s ease-out}
@keyframes entree{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.carte{animation:none}}
@media (max-width:520px){.carte{left:12px;right:12px;bottom:12px;width:auto;max-width:none}}
.titre{margin:0 0 4px;font:600 15px/1.3 Poppins,Inter,system-ui,sans-serif;letter-spacing:-.01em}
.texte{margin:0 0 14px;font-size:13.5px;color:rgba(244,244,246,.7)}
.choix{margin:0 0 14px}
.ligne{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0;border-top:1px solid rgba(255,255,255,.08);cursor:pointer}
.ligne:last-child{border-bottom:1px solid rgba(255,255,255,.08)}
.ligne.fixe{cursor:default}
.ligne b{display:block;font-weight:600;font-size:13.5px}
.ligne small{display:block;font-size:12.5px;color:rgba(244,244,246,.55)}
.ligne em{font-style:normal;font-size:12.5px;color:rgba(244,244,246,.55);white-space:nowrap}
input{appearance:none;-webkit-appearance:none;flex:none;position:relative;width:38px;height:22px;margin:0;border-radius:999px;background:rgba(255,255,255,.18);cursor:pointer;transition:background .2s}
input::before{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}
input:checked{background:#7c3aed}
input:checked::before{transform:translateX(16px)}
.boutons{display:flex;gap:8px}
.boutons button{flex:1;height:40px;padding:0 12px;border:0;border-radius:12px;background:#fff;color:#0b0b0f;font:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer;transition:background .15s}
.boutons button:hover{background:#e7e7ec}
.lien{display:inline-block;margin-top:10px;padding:0;border:0;background:none;color:rgba(244,244,246,.65);font:inherit;font-size:13px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.lien:hover{color:#f4f4f6}
button:focus-visible,input:focus-visible{outline:2px solid #a78bfa;outline-offset:2px}
`;

  var GABARIT = `
<div class="carte" role="dialog" aria-modal="false" aria-labelledby="nc-titre">
  <p class="titre" id="nc-titre">Cookies</p>
  <p class="texte">Mesure d'audience et publicité, uniquement avec votre accord. Modifiable à tout moment depuis le bas de page.</p>
  <div class="choix" hidden>
    <label class="ligne"><span><b>Mesure d'audience</b><small>Google (Tag Manager)</small></span><input type="checkbox" role="switch" name="mesure"></label>
    <label class="ligne"><span><b>Publicité et prospection</b><small>Meta, Leadsy, Google</small></span><input type="checkbox" role="switch" name="pub"></label>
    <div class="ligne fixe"><span><b>Statistiques anonymes</b><small>Plausible, sans cookie</small></span><em>Toujours actif</em></div>
  </div>
  <div class="boutons">
    <button type="button" data-action="refuser">Tout refuser</button>
    <button type="button" class="principal" data-action="accepter">Tout accepter</button>
  </div>
  <button type="button" class="lien" data-action="personnaliser">Personnaliser</button>
</div>`;

  var hote = null;
  var racine = null;

  function champ(nom) {
    return racine.querySelector('input[name="' + nom + '"]');
  }

  function construire() {
    hote = document.createElement("div");
    hote.id = "noesis-cookies";
    // Shadow DOM : ni le CSS du site ni celui des ressources ne déteignent sur le bandeau.
    racine = hote.attachShadow ? hote.attachShadow({ mode: "open" }) : hote;
    racine.innerHTML = "<style>" + STYLE + "</style>" + GABARIT;
    racine.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-action]") : null;
      if (!b) return;
      var action = b.getAttribute("data-action");
      if (action === "refuser") enregistrer({ mesure: false, pub: false });
      else if (action === "accepter") enregistrer({ mesure: true, pub: true });
      else if (action === "enregistrer") enregistrer({ mesure: champ("mesure").checked, pub: champ("pub").checked });
      else if (action === "personnaliser") vue(true);
    });
    document.body.appendChild(hote);
  }

  function vue(detail) {
    racine.querySelector(".choix").hidden = !detail;
    racine.querySelector('[data-action="personnaliser"]').hidden = detail;
    var b = racine.querySelector(".principal");
    b.setAttribute("data-action", detail ? "enregistrer" : "accepter");
    b.textContent = detail ? "Enregistrer" : "Tout accepter";
  }

  function ouvrir(detail) {
    if (!hote) construire();
    var c = lire();
    champ("mesure").checked = !!(c && c.mesure);
    champ("pub").checked = !!(c && c.pub);
    vue(!!detail);
    hote.style.display = "";
    if (detail) racine.querySelector("button").focus();
  }

  function fermer() {
    if (hote) hote.style.display = "none";
  }

  // Ressources statiques : leur pied de page n'a pas le lien, on l'ajoute. Le site React a le sien
  // dans Footer.tsx (l'ajouter ici casserait l'hydratation).
  function lienPiedDePage() {
    if (document.getElementById("root") || document.querySelector("[data-cookies]")) return;
    var pied = document.querySelector("footer");
    if (!pied) return;
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("data-cookies", "");
    b.textContent = "Gérer les cookies";
    b.style.cssText =
      "background:none;border:0;padding:0;margin:8px 0 0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer";
    pied.appendChild(document.createElement("br"));
    pied.appendChild(b);
  }

  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("[data-cookies]") : null;
    if (!el) return;
    e.preventDefault();
    ouvrir(true);
  });

  // ------------------------------------------------------------------ conversions (Google Analytics)
  // Deux événements, envoyés avec gtag et soumis au mode consentement comme le reste :
  //   clic_rdv       clic sur un lien de prise de rendez-vous iClosed (c'est un clic, pas une réservation)
  //   generate_lead  formulaire accepté par /api/lead (ressource) ; aucune donnée personnelle
  // Ici plutôt que dans chaque page : ce fichier est chargé par tout le site et toutes les ressources.
  function evenement(nom, parametres) {
    gtag("event", nom, parametres);
  }

  document.addEventListener(
    "click",
    function (e) {
      var lien = e.target && e.target.closest ? e.target.closest('a[href*="iclosed.io"]') : null;
      if (lien) evenement("clic_rdv", { libelle: (lien.textContent || "").trim().slice(0, 80) });
    },
    true
  );

  var fetchOrigine = window.fetch;
  if (fetchOrigine) {
    window.fetch = function (url, options) {
      var reponse = fetchOrigine.apply(this, arguments);
      try {
        if (typeof url === "string" && url.split("?")[0] === "/api/lead") {
          var corps = JSON.parse((options && options.body) || "{}");
          reponse.then(
            function (r) {
              // « company » est le champ piège anti-robot : rempli, le serveur n'enregistre rien.
              if (r.ok && !corps.company) evenement("generate_lead", { ressource: String(corps.ressource || "").slice(0, 100) });
            },
            function () {}
          );
        }
      } catch (e) {}
      return reponse;
    };
  }

  window.noesisCookies = { ouvrir: ouvrir, choix: lire };

  var choix = lire();
  if (!choix) ouvrir(false);
  else if (choix.pub) chargerPub();
  lienPiedDePage();
})();
