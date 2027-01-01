import { Seo, filAriane, service, donneesFaq } from "../../components/Seo";
import { LightPage, PageHero, TestimonialsSection, FaqSection, CtaSection } from "../../components/page/Blocks";
import { FormationIA } from "../../components/FormationIA";
import { PAGES } from "../../data/content";

const TITRE = "Formation IA Entreprise : Cockpit IA 3 Mois | NoesisAI";
const DESCRIPTION =
  "Formation IA pour dirigeants et équipes de PME : Claude, ChatGPT, Gemini, sur vos cas réels. 3 mois, présentiel ou distanciel, finançable par votre OPCO.";

export function Formation() {
  const p = PAGES.formation;
  return (
    <LightPage>
      <Seo
        title={TITRE}
        description={DESCRIPTION}
        path="/formation-ia"
        image="/og/formation-ia.jpg"
        imageAlt="Le Cockpit IA, formation IA en entreprise"
        jsonLd={[service("Formation IA en entreprise (Cockpit IA)", DESCRIPTION, "/formation-ia"), filAriane("Formation IA", "/formation-ia"), ...donneesFaq(p.faq.items)]}
      />
      <PageHero {...p.hero} />
      <FormationIA />
      <TestimonialsSection />
      <FaqSection {...p.faq} />
      <CtaSection {...p.cta} />
    </LightPage>
  );
}
