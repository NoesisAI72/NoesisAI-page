import { forwardRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BoutonDemande, LienDemande } from "./DemandeInfos";
import { Section, SectionHeading, Reveal } from "./ui/Section";
import { Button, Chevrons } from "./ui/Button";
import { cn } from "./ui/cn";
import { ScreenshotFrame } from "./ui/ScreenshotFrame";
import { MiniNetwork } from "./page/AutomationNetwork";
import { FlecheRonde, PlaqueLogo, Scene, typo } from "./portfolio/Elements";
import { PHARES, PROJECT_CATEGORIES, PROJETS, TESTIMONIALS, type Project, type ProjectCategory } from "../data/content";
import { CAS_CLIENTS, type CasClient } from "../data/portfolio";

// =============================================================
//  Projets clients. Une carte dont le projet a une fiche dans le
//  portfolio ouvre cette fiche (/portfolio/<slug>/) ; les autres
//  (Villa, Bunker Game) s'ouvrent dans une fenêtre.
// =============================================================

const casParSlug = (slug: string) => CAS_CLIENTS.find((c) => c.slug === slug);

/** Projets dont le nom diffère de celui de leur fiche. */
const FICHE_DU_PROJET: Record<string, string> = { "CCI Paris Île-de-France": "cci-paris" };
const casDuProjet = (p: Project) =>
  p.sansFiche ? undefined : CAS_CLIENTS.find((c) => c.slug === FICHE_DU_PROJET[p.client] || c.nom === p.client);

/** Passé à la fiche : son lien de retour ramène à /projets plutôt qu'au portfolio. */
const DEPUIS_PROJETS = { retour: "/projets" };

type Filter = ProjectCategory;
const FILTERS: Filter[] = PROJECT_CATEGORIES;
/** Nombre maximum de projets affichés par catégorie. */
const MAX_PER_CATEGORY: Record<ProjectCategory, number> = { Applications: 4, Automatisation: 3, Formation: 3 };

const COVER_STYLE: Record<ProjectCategory, { bg: string; icon: string }> = {
  Applications: { bg: "from-[#ede9fe] via-[#f5f3ff] to-[#e0e7ff]", icon: "▦" },
  Automatisation: { bg: "from-[#f3e8ff] via-[#f5f3ff] to-[#fce7f3]", icon: "⚙" },
  Formation: { bg: "from-[#e0e7ff] via-[#f5f3ff] to-[#ede9fe]", icon: "✦" },
};

const LIEN_SOULIGNE =
  "font-display text-sm font-semibold text-[#0b0b0f] underline decoration-brand-600/40 decoration-2 underline-offset-4 transition-colors hover:decoration-brand-600";

/** Visuel d'un projet : photo plein cadre, capture encadrée, ou couverture graphique. */
function ProjectVisual({ p, large = false }: { p: Project; large?: boolean }) {
  if (!p.image) return <Cover p={p} />;
  if (p.photo)
    return (
      <img
        src={p.image}
        alt={`Photo du projet ${p.client}`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
    );
  return <ScreenshotFrame src={p.image} alt={`Aperçu du projet ${p.client}`} inset={large ? "lg" : "md"} className="h-full w-full" />;
}

/** Couverture graphique claire pour les projets sans capture d'écran. */
function Cover({ p }: { p: Project }) {
  const style = COVER_STYLE[p.categories[0]];
  if (p.network?.length) {
    const seed = [...p.client].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return (
      <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${style.bg}`}>
        <span className="absolute left-6 top-6 z-10 rounded-full border border-black/5 bg-white/80 px-3 py-1 font-display text-[0.7rem] font-medium text-slate-600">
          {p.categories.join(" · ")}
        </span>
        <div className="absolute inset-x-[6%] bottom-[4%] top-[18%]">
          <MiniNetwork logos={p.network} seed={seed} />
        </div>
      </div>
    );
  }
  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-6 ${style.bg}`}>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -right-4 font-display text-[11rem] leading-none text-brand-500/15 transition-transform duration-700 group-hover:rotate-12"
      >
        {style.icon}
      </span>
      <span className="w-fit rounded-full border border-black/5 bg-white/80 px-3 py-1 font-display text-[0.7rem] font-medium text-slate-600">
        {p.categories.join(" · ")}
      </span>
      <p className="relative max-w-[75%] font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-brand-800">
        {[p.sector, p.country].filter(Boolean).join(" · ")}
      </p>
    </div>
  );
}

// forwardRef : requis par AnimatePresence (mode "popLayout") pour mesurer la carte.
/** Carte de projet : ouvre la fiche du projet, ou sa fenêtre s'il n'a pas de fiche. */
const ProjectCard = forwardRef<HTMLElement, { p: Project; onOpen: () => void }>(function ProjectCard({ p, onOpen }, ref) {
  const cas = casDuProjet(p);
  const fiche = cas ? `/portfolio/${cas.slug}/` : null;
  const visuel = "relative block aspect-[16/10] w-full overflow-hidden bg-[#f3f2f7] text-left";
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_20px_40px_-30px_rgba(30,20,60,0.4)]"
    >
      {fiche ? (
        <Link to={fiche} state={DEPUIS_PROJETS} className={visuel} aria-label={`Voir le projet ${p.client}`}>
          <ProjectVisual p={p} />
        </Link>
      ) : (
        <button type="button" onClick={onOpen} className={visuel}>
          <ProjectVisual p={p} />
        </button>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-display text-xs text-slate-500">{p.tags.join(", ")}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">{p.client}</h3>
          {p.logo && <img src={p.logo} alt="" className="h-6 max-w-[5.5rem] object-contain opacity-60 invert" />}
        </div>
        {p.kpi ? (
          <p className="mt-3">
            <span className="font-display text-2xl font-semibold tracking-tight text-brand-600">{p.kpi.value}</span>{" "}
            <span className="text-sm text-slate-600">{p.kpi.label}</span>
          </p>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.summary}</p>
        )}
        {fiche ? (
          <Link to={fiche} state={DEPUIS_PROJETS} className={cn("mt-auto w-fit pt-5", LIEN_SOULIGNE)}>
            Découvrir ↗
          </Link>
        ) : (
          <button type="button" onClick={onOpen} className={cn("mt-auto w-fit pt-5", LIEN_SOULIGNE)}>
            Découvrir ↗
          </button>
        )}
      </div>
    </motion.article>
  );
});

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.client}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white text-[#0b0b0f] sm:rounded-3xl"
      >
        <div className="aspect-[16/8] overflow-hidden bg-[#f3f2f7]">
          <ProjectVisual p={p} large />
        </div>
        <div className="p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-xs text-slate-500">{[p.sector, p.country].filter(Boolean).join(" · ")}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em]">{p.client}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-slate-600 hover:bg-black/5"
            >
              ✕
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#f7f6fb] p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500">Avant</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{p.before}</p>
            </div>
            <div className="rounded-2xl bg-brand-50 p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-brand-700">Ce que nous avons construit</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{p.solution}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-black/10 px-3 py-1 text-xs text-slate-600">
                {t}
              </span>
            ))}
          </div>
          <BoutonDemande emplacement="projet ouvert" size="lg" variant="dark" className="mt-8">
            Un projet similaire ? Parlons-en <Chevrons />
          </BoutonDemande>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Grille « Nos projets » par onglet (accueil et page /projets). */
export function Projets({
  limit,
  title = PROJETS.title,
  subtitle = PROJETS.subtitle,
  badge = PROJETS.badge,
  showAllLink = false,
  headingAs,
  max,
}: {
  limit?: number;
  /** Plafond par onglet propre à la page (ex. /projets montre 5 applications, l'accueil 4). */
  max?: Partial<Record<ProjectCategory, number>>;
  title?: string;
  subtitle?: string;
  badge?: string;
  showAllLink?: boolean;
  /** "h1" sur la page /projets, où cette section est le contenu principal. */
  headingAs?: "h1" | "h2";
}) {
  const [filter, setFilter] = useState<Filter>(PROJECT_CATEGORIES[0]);
  const [open, setOpen] = useState<Project | null>(null);
  // Projets dont c'est la catégorie principale ; ceux qui ont un visuel passent en premier.
  const all = PROJETS.items
    .filter((p) => p.categories[0] === filter)
    .sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
  const plafond = max?.[filter] ?? MAX_PER_CATEGORY[filter];
  const items = all.slice(0, Math.min(limit ?? plafond, plafond));

  return (
    <Section id="projets" className="bg-white text-[#0b0b0f]">
      <SectionHeading badge={badge} title={title} subtitle={subtitle} tone="light" as={headingAs} />

      {/* Filtres par type de projet */}
      <div className="mt-10 flex justify-center">
        <div role="tablist" aria-label="Type de projet" className="flex w-full max-w-md gap-1 rounded-full border border-black/5 bg-[#f7f6fb] p-1 sm:w-auto sm:max-w-full">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "flex-1 whitespace-nowrap rounded-full px-2.5 py-2 font-display text-[0.8rem] font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm",
                filter === f ? "bg-[#0b0b0f] text-white" : "text-slate-600 hover:text-[#0b0b0f]"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        layout
        className={cn(
          "mt-10 grid gap-5",
          items.length === 1 && "mx-auto max-w-md",
          items.length === 2 && "mx-auto max-w-4xl sm:grid-cols-2",
          items.length === 4 && "mx-auto max-w-5xl sm:grid-cols-2",
          (items.length === 3 || items.length > 4) && "sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        <AnimatePresence mode="popLayout">
          {items.map((p) => (
            <ProjectCard key={`${p.client}-${p.categories[0]}`} p={p} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Projets confidentiels : simple mention sous la grille */}
      <p className="mt-8 text-center text-sm text-slate-500">
        🔒 {PROJETS.confidential}{" "}
        <LienDemande
          emplacement="projets confidentiels"
          className="font-medium text-[#0b0b0f] underline decoration-brand-600/40 decoration-2 underline-offset-4 hover:decoration-brand-600"
        >
          {PROJETS.confidentialCta}
        </LienDemande>
      </p>

      {showAllLink && (
        <div className="mt-10 flex justify-center">
          <Button href="/projets" variant="outlineLight" size="lg">
            Voir tous nos projets
          </Button>
        </div>
      )}

      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  );
}

// =============================================================
//  Accueil : trois cas « avant / après » (PHARES), à la place de
//  l'ancienne section méthode.
// =============================================================

const CARTE =
  "group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white text-left shadow-[0_20px_40px_-32px_rgba(30,20,60,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_34px_64px_-30px_rgba(76,29,149,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500";

/** Visuel d'un cas du portfolio : sa première capture, sinon la plaque de son logo. */
function VisuelCas({ cas }: { cas: CasClient }) {
  const capture = cas.captures?.[0];
  if (capture) return <ScreenshotFrame src={capture.src} alt={`Aperçu du projet ${cas.nom}`} inset="md" className="h-full w-full" />;
  return (
    <Scene className="h-full w-full p-7 sm:p-8">
      <PlaqueLogo cas={cas} className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03]" />
    </Scene>
  );
}

/** Carte : avant, après, et ce qu'en dit le client. Toute la carte mène à la fiche. */
function CartePhare({ cas, avant, apres }: { cas: CasClient; avant: string; apres: string }) {
  const avis = TESTIMONIALS.items.find((t) => t.cas === cas.slug);
  return (
    <Link to={`/portfolio/${cas.slug}/`} state={DEPUIS_PROJETS} className={CARTE}>
      <div className="aspect-[16/10] overflow-hidden bg-[#f3f2f7]">
        <VisuelCas cas={cas} />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#0b0b0f]">{cas.nom}</h3>
            <p className="mt-0.5 text-[13px] text-slate-500">
              {cas.secteur} · {cas.pays}
            </p>
          </div>
          <FlecheRonde />
        </div>
        <div className="grid gap-2">
          <p className="rounded-2xl bg-[#f7f6fb] px-4 py-3 text-sm leading-relaxed text-slate-600">
            <span className="mb-1 block font-display text-[0.7rem] font-semibold uppercase tracking-wider text-slate-500">Avant</span>
            {typo(avant)}
          </p>
          <p className="rounded-2xl bg-brand-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
            <span className="mb-1 block font-display text-[0.7rem] font-semibold uppercase tracking-wider text-brand-700">Après</span>
            {typo(apres)}
          </p>
        </div>
        {avis && (
          <blockquote className="mt-auto border-l-2 border-brand-300 pl-4 text-sm italic leading-relaxed text-slate-600">
            “{typo(avis.quote)}”
            <span className="mt-1.5 block text-xs not-italic text-slate-500">
              {avis.author}, {avis.company}
            </span>
          </blockquote>
        )}
      </div>
    </Link>
  );
}

export function ProjetsPhares({ badge, title, subtitle }: { badge?: string; title: string; subtitle?: string }) {
  return (
    <Section className="bg-white text-[#0b0b0f]">
      <SectionHeading badge={badge} title={title} subtitle={subtitle} tone="light" />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PHARES.map((ph, i) => {
          const cas = casParSlug(ph.cas);
          if (!cas) return null;
          return (
            <Reveal key={ph.cas} delay={i * 0.08} className="h-full">
              <CartePhare cas={cas} avant={ph.avant} apres={ph.apres} />
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
