/* Bloc « Reçois les prochaines ressources par mail » en haut des ressources.
   Le HTML est posé par scripts/bloc_newsletter.py, le style est dans theme.css, l'envoi va à
   /api/newsletter. Un visiteur déjà inscrit (localStorage « noesis_newsletter_ok ») ne voit ni ce
   bloc ni la case du formulaire : classe « nl-ok » posée sur <html> par le bloc lui-même. */
(function () {
  var KEY = 'noesis_newsletter_ok';
  var form = document.getElementById('nl-form');
  var zone = document.getElementById('nl-message');
  if (!form || !zone) return;

  var bouton = form.querySelector('.nl-envoi');
  var libelle = bouton.textContent;

  function erreur(texte, champ) {
    zone.className = 'nl-message nl-erreur';
    zone.textContent = texte;
    if (champ) {
      champ.setAttribute('aria-invalid', 'true');
      champ.focus();
    }
  }

  form.addEventListener('input', function (ev) { ev.target.removeAttribute('aria-invalid'); });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    zone.className = 'nl-message';
    zone.textContent = '';

    var email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { erreur("Ton email n'a pas l'air valide.", form.email); return; }
    if (!form.consent.checked) { erreur('Coche la case pour confirmer ton inscription.', form.consent); return; }

    bouton.disabled = true;
    bouton.textContent = 'Envoi…';
    fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        firstName: form.firstName.value.trim(),
        consent: true,
        // Texte lu dans la page : la preuve gardée est exactement ce que le visiteur a vu.
        consentText: document.getElementById('nl-accord-texte').textContent.trim(),
        page: location.pathname.replace(/\/(index\.html)?$/, '').split('/').pop(),
        // Même règle que le formulaire lead : titre de la page sans « - NoesisAI ».
        ressource: document.title.replace(/\s*[\u2014\u00b7-]\s*NoesisAI.*$/i, '').trim(),
        company: form.company.value
      })
    })
      .then(function (r) { if (!r.ok) throw new Error('refus'); })
      .then(function () {
        try { localStorage.setItem(KEY, '1'); } catch (e) {}
        form.hidden = true;
        zone.className = 'nl-message nl-succes';
        zone.textContent = "C'est noté, la prochaine arrive dans ta boîte.";
        var caseGate = document.querySelector('.gate-news');
        if (caseGate) caseGate.hidden = true;
      })
      .catch(function () {
        bouton.disabled = false;
        bouton.textContent = libelle;
        erreur("L'inscription n'a pas marché, réessaie dans un instant.");
      });
  });
})();
