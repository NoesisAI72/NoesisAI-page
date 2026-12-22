import { Link } from "react-router-dom";
import { Seo, filAriane, service, donneesFaq } from "../../components/Seo";
import { LightPage, PageHero, TestimonialsSection, GuidesSection, FaqSection, CtaSection } from "../../components/page/Blocks";
import { MethodTimeline } from "../../components/page/MethodTimeline";
import { Logiciels, FeaturedProject } from "../../components/Logiciels";
import { Section, SectionHeading, Reveal } from "../../components/ui/Section";
import { Chevrons } from "../../components/ui/Button";
import { GUIDES, PAGES } from "../../data/content";

const TITRE = "Développement de logiciel sur mesure pour PME | NoesisAI";
const DESCRIPTION =
  "Logiciel et application métier sur mesure pour PME : devis, planning, CRM, ERP, factures, IA intégrée. De 2\u00a0500 à 10\u00a0000\u00a0€ selon utilisateurs et fonctions.";

/** Les outils les plus demandés : pages d'offre détaillées + simulateur (maillage vers les pages filles). */
const POINTS_DE_DEPART = [
  { titre: "CRM sur mesure", texte: "Clients, affaires, devis et relances, construits autour de votre façon de vendre.", to: "/crm-sur-mesure" },
  { titre: "ERP sur mesure", texte: "Devis, commandes, stocks, planning et factures dans un seul outil.", to: "/erp-sur-mesure" },
  { titre: "Simulateur de prix", texte: "Une fourchette en une minute, selon vos utilisateurs, vos étapes et vos outils.", href: "/blog/prix-logiciel-sur-mesure#simulateur" },
];

function PointsDeDepart() {
  const carte =
    "group flex h-full flex-col gap-2 rounded-3xl border border-black/5 bg-white p-6 shadow-[0_20px_40px_-30px_rgba(76,29,149,0.35)] transition-colors hover:border-brand-500/40";
  const contenu = (p: (typeof POINTS_DE_DEPART)[number]) => (
    <>
      <span className="font-display text-lg font-semibold tracking-tight text-[#0b0b0f]">{p.titre}</span>
      <span className="text-sm leading-relaxed text-slate-600">{p.texte}</span>
      <span className="mt-auto pt-2 text-sm font-medium text-brand-600">
        {p.href ? "Estimer mon budget" : "Voir l'offre"} <Chevrons />
      </span>
    </>
  );
  return (
    <Section id="outils" className="bg-[#f7f6fb]">
      <SectionHeading badge="Sur mesure" title="Les outils les plus demandés" tone="light" />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {POINTS_DE_DEPART.map((p, i) => (
          <Reveal key={p.titre} delay={i * 0.08}>
            {p.to ? (
              <Link to={p.to} className={carte}>
                {contenu(p)}
              </Link>
            ) : (
              <a href={p.href} className={carte}>
                {contenu(p)}
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function LogicielMetier() {
  const p = PAGES.logiciel;
  return (
    <LightPage>
      <Seo
        title={TITRE}
        description={DESCRIPTION}
        path="/logiciel-metier"
        image="/og/logiciel-metier.jpg"
        imageAlt="Logiciel sur mesure pour PME"
        jsonLd={[{ ...service("Développement de logiciel sur mesure pour PME", DESCRIPTION, "/logiciel-metier"), offers: { "@type": "Offer", priceCurrency: "EUR", priceSpecification: { "@type": "PriceSpecification", minPrice: 2500, maxPrice: 10000, priceCurrency: "EUR", valueAddedTaxIncluded: false } } }, filAriane("Logiciel métier", "/logiciel-metier"), ...donneesFaq(p.faq.items)]}
      />
      <PageHero {...p.hero} />
      <Logiciels />
      <PointsDeDepart />
      <MethodTimeline />
      {/* Réalisations : Muller, ŌDAS Conseil, Ho Hio Hen, Villas, CCMN Etchart */}
      <Section id="realisations" className="bg-white">
        <SectionHeading badge="Réalisations" title={p.projects.title} subtitle={p.projects.subtitle} tone="light" />
        <div className="mt-10">
          <FeaturedProject />
        </div>
      </Section>
      <TestimonialsSection />
      <GuidesSection
        title="Préparer votre projet"
        subtitle="Nos guides pour chiffrer et cadrer un logiciel sur mesure."
        items={[GUIDES.prixLogiciel, GUIDES.remplacerExcel, GUIDES.applicationMetier, GUIDES.logiciel, GUIDES.implementation, GUIDES.premierChantier]}
      />
      <FaqSection {...p.faq} />
      <CtaSection {...p.cta} />
    </LightPage>
  );
}
