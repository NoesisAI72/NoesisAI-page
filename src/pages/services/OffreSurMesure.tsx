import { Link } from "react-router-dom";
import { Seo, service, donneesFaq } from "../../components/Seo";
import { LightPage, PageHero, TestimonialsSection, GuidesSection, FaqSection, CtaSection } from "../../components/page/Blocks";
import { MethodTimeline } from "../../components/page/MethodTimeline";
import { FeaturedProject } from "../../components/Logiciels";
import { Section, SectionHeading, Reveal } from "../../components/ui/Section";
import { BoutonDemande } from "../../components/DemandeInfos";
import { Button, Chevrons } from "../../components/ui/Button";
import { LOGICIELS } from "../../data/content";
import { OFFRES_DETAIL, type OffreDetail } from "../../data/offres";

const SITE = "https://noesisai.fr";

/** Fil d'Ariane Accueil > Logiciel sur mesure > offre. */
function filAriane3(o: OffreDetail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Logiciel sur mesure", item: `${SITE}/logiciel-metier` },
      { "@type": "ListItem", position: 3, name: o.nom, item: `${SITE}${o.chemin}` },
    ],
  };
}

/** Service + fourchette de prix publiée (mêmes montants que src/data/identite.json). */
function serviceAvecPrix(o: OffreDetail) {
  return {
    ...service(`${o.nom} pour PME`, o.seo.description, o.chemin),
    serviceType: o.nom,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      priceSpecification: { "@type": "PriceSpecification", minPrice: 2500, maxPrice: 10000, priceCurrency: "EUR", valueAddedTaxIncluded: false },
    },
  };
}

function Carte({ titre, texte }: { titre: string; texte: string }) {
  return (
    <div className="h-full rounded-3xl border border-black/5 bg-white p-6 shadow-[0_20px_40px_-30px_rgba(76,29,149,0.35)]">
      <h3 className="font-display text-lg font-semibold tracking-tight text-[#0b0b0f]">{titre}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{texte}</p>
    </div>
  );
}

function OffreSurMesure({ o }: { o: OffreDetail }) {
  return (
    <LightPage>
      <Seo
        title={o.seo.titre}
        description={o.seo.description}
        path={o.chemin}
        image={o.seo.image}
        imageAlt={o.seo.imageAlt}
        jsonLd={[serviceAvecPrix(o), filAriane3(o), ...donneesFaq(o.faq.items)]}
      />
      <PageHero {...o.hero} />

      {/* Quand le sur mesure se justifie */}
      <Section id="quand" className="bg-[#f7f6fb]">
        <SectionHeading title={o.signaux.titre} tone="light" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {o.signaux.items.map((it, i) => (
            <Reveal key={it.titre} delay={(i % 2) * 0.08}>
              <Carte titre={it.titre} texte={it.texte} />
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-base leading-relaxed text-slate-600">
          {o.signaux.note}
          {o.signaux.lien && (
            <>
              {" "}
              <Link
                to={o.signaux.lien.href}
                className="font-medium text-[#0b0b0f] underline decoration-brand-600/40 decoration-2 underline-offset-4 hover:decoration-brand-600"
              >
                {o.signaux.lien.label}
              </Link>
            </>
          )}
        </p>
      </Section>

      {/* Ce que contient l'outil */}
      <Section id="contenu" className="bg-white">
        <SectionHeading badge="Sur mesure" title={o.modules.titre} subtitle={o.modules.sousTitre} tone="light" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {o.modules.items.map((it, i) => (
            <Reveal key={it.titre} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-3xl border border-black/5 bg-[#f7f6fb] p-6">
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#0b0b0f]">{it.titre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.texte}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Sur mesure ou logiciel du marché : la comparaison honnête */}
      <Section id="comparaison" className="bg-white">
        <SectionHeading title={o.comparaison.titre} tone="light" />
        <div className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-3xl border border-black/10">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-[#f7f6fb]">
                <th scope="col" className="w-[22%] border-b border-black/10 px-5 py-4 font-semibold text-[#0b0b0f]">
                  <span className="sr-only">Critère</span>
                </th>
                <th scope="col" className="border-b border-black/10 px-5 py-4 font-semibold text-slate-600">{o.comparaison.colonnes[0]}</th>
                <th scope="col" className="border-b border-black/10 px-5 py-4 font-semibold text-brand-700">{o.comparaison.colonnes[1]}</th>
              </tr>
            </thead>
            <tbody>
              {o.comparaison.lignes.map(([critere, marche, mesure]) => (
                <tr key={critere} className="align-top">
                  <th scope="row" className="border-b border-black/10 px-5 py-4 font-medium text-[#0b0b0f]">{critere}</th>
                  <td className="border-b border-black/10 px-5 py-4 text-slate-600">{marche}</td>
                  <td className="border-b border-black/10 px-5 py-4 font-medium text-[#0b0b0f]">{mesure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Prix */}
      <Section id="prix" className="bg-white">
        <Reveal>
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-[#eef2ff] px-7 py-10 sm:px-12">
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#0b0b0f] sm:text-4xl">{o.prix.titre}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">{o.prix.texte}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {o.prix.points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-slate-600">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-600">
              Le détail, outil par outil :{" "}
              <a
                href="/blog/prix-logiciel-sur-mesure"
                className="font-medium text-[#0b0b0f] underline decoration-brand-600/40 decoration-2 underline-offset-4 hover:decoration-brand-600"
              >
                combien coûte un logiciel sur mesure pour une PME
              </a>
              .
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/blog/prix-logiciel-sur-mesure#simulateur" reload variant="dark" size="lg">
                Estimer mon budget <Chevrons />
              </Button>
              <BoutonDemande emplacement={`prix ${o.chemin}`} variant="outlineLight" size="lg">
                Parler de votre projet
              </BoutonDemande>
            </div>
          </div>
        </Reveal>
      </Section>

      <MethodTimeline />

      {o.projetPhare && (
        <Section id="realisations" className="bg-white">
          <SectionHeading badge="Réalisation" title="Déjà en service chez nos clients" subtitle={LOGICIELS.featured.tag} tone="light" />
          <div className="mt-10">
            <FeaturedProject limite={1} />
          </div>
        </Section>
      )}

      <TestimonialsSection />
      <GuidesSection title="Préparer votre projet" subtitle="Pour chiffrer et cadrer votre outil avant le premier échange." items={o.guides} />
      <FaqSection {...o.faq} />
      <CtaSection {...o.cta} />
    </LightPage>
  );
}

export function CrmSurMesure() {
  return <OffreSurMesure o={OFFRES_DETAIL.crm} />;
}

export function ErpSurMesure() {
  return <OffreSurMesure o={OFFRES_DETAIL.erp} />;
}
