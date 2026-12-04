import { Seo, filAriane, service, donneesFaq } from "../../components/Seo";
import { LightPage, PageHero, TestimonialsSection, GuidesSection, FaqSection, CtaSection } from "../../components/page/Blocks";
import { Problem } from "../../components/Problem";
import { AutomationNetwork } from "../../components/page/AutomationNetwork";
import { AutomationProcess } from "../../components/page/AutomationProcess";
import { GUIDES, PAGES } from "../../data/content";

const TITRE = "Agence d'automatisation IA pour PME | NoesisAI";
const DESCRIPTION =
  "Agence d'automatisation IA pour PME : relances, saisie, devis, tri des mails et reporting automatisés, connectés à vos outils. Audit offert.";

export function Automatisation() {
  const p = PAGES.automatisation;
  return (
    <LightPage>
      <Seo
        title={TITRE}
        description={DESCRIPTION}
        path="/automatisation"
        image="/og/automatisation.jpg"
        imageAlt="Automatisation des processus par l'IA pour PME"
        jsonLd={[service("Automatisation des processus par l'IA", DESCRIPTION, "/automatisation"), filAriane("Automatisation IA", "/automatisation"), ...donneesFaq(p.faq.items)]}
      />
      <PageHero {...p.hero} visual={<AutomationNetwork />} />
      <Problem />
      <AutomationProcess />
      <TestimonialsSection />
      <GuidesSection
        title="Préparer votre projet"
        subtitle="Nos guides pour chiffrer un agent IA et choisir quoi automatiser."
        items={[GUIDES.prixAgent, GUIDES.premierChantier, GUIDES.couts]}
      />
      <FaqSection {...p.faq} />
      <CtaSection {...p.cta} />
    </LightPage>
  );
}
