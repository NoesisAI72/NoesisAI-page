import { Chevrons } from "../ui/Button";

/** Encadré vers le simulateur de prix d'un logiciel sur mesure, inséré dans un article
    à l'endroit du repère <!-- encart:logiciel --> (voir BlogArticle.tsx). Sert à faire
    passer les lecteurs des articles IA vers l'offre logiciel métier. Lien classique (pas <Link>)
    pour que le navigateur descende bien jusqu'à l'ancre #simulateur. */
export function EncartLogiciel() {
  return (
    <aside className="my-10 max-w-[720px] rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-[#eef2ff] px-6 py-6 sm:px-8">
      <p className="font-display text-lg font-semibold tracking-[-0.02em] text-[#0b0b0f]">Votre équipe vit dans Excel ?</p>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
        Devis, planning, suivi des clients : un logiciel sur mesure réunit tout au même endroit, IA comprise. Comptez de 2&nbsp;500 à
        10&nbsp;000&nbsp;€ selon votre équipe et vos besoins.
      </p>
      <a
        href="/blog/prix-logiciel-sur-mesure#simulateur"
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0b0b0f] underline decoration-brand-600/40 decoration-2 underline-offset-4 hover:decoration-brand-600"
      >
        Estimer le prix de votre logiciel <Chevrons />
      </a>
    </aside>
  );
}
