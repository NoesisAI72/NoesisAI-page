import { useState } from "react";
import { Link } from "react-router-dom";
import { BoutonDemande } from "../DemandeInfos";
import { motion } from "framer-motion";
import { Section, SectionHeading, Reveal } from "../ui/Section";
import { Button, Chevrons } from "../ui/Button";
import { Marquee } from "../ui/Marquee";
import { ToFill, filled } from "./ToFill";
import { CLIENT_LOGOS, TESTIMONIALS, TRUST_TITLE, type FaqItem } from "../../data/content";

/** Page claire (fond blanc) : enveloppe commune des pages. */
export function LightPage({ children }: { children: React.ReactNode }) {
  return <div className="bg-white text-[#0b0b0f]">{children}</div>;
}

/** Fond « rideau de lumière » blanc et violet du hero. */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-white" />
      <div className="absolute -top-48 left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(167,139,250,0.16),rgba(167,139,250,0)_100%)]" />
      <div className="absolute bottom-24 -left-40 h-[520px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(167,139,250,0.12),rgba(167,139,250,0)_100%)]" />
      <div className="hero-beams absolute inset-0" />
    </div>
  );
}

/** Logos clients en gris sur fond clair (les fichiers sont blancs : on les inverse). */
export function LogosStrip({ title = TRUST_TITLE }: { title?: string }) {
  return (
    <div>
      <p className="mb-5 text-center font-display text-sm text-slate-500">{title}</p>
      <Marquee>
        {CLIENT_LOGOS.map((l) => (
          <div key={l.name} className="flex h-14 w-28 items-center justify-center gap-2 px-3 opacity-50 sm:h-16 sm:w-48 sm:px-5">
            <img src={l.src} alt={l.name} decoding="async" className="max-h-8 max-w-[6rem] object-contain invert sm:max-h-10 sm:max-w-[8.5rem]" />
            {l.label && <span className="font-display text-lg font-semibold tracking-tight text-[#0b0b0f]">{l.label}</span>}
          </div>
        ))}
      </Marquee>
    </div>
  );
}

/** Hero de page : badge, titre avec mot encadré, sous-titre, CTA, logos, captures en éventail. */
export function PageHero({
  badge,
  title,
  boxed,
  titleEnd,
  subtitle,
  images = [],
  visual,
  showRating = false,
  secondary = { label: "Voir nos réalisations", to: "/projets" },
}: {
  /** Affiche le petit badge d'avis clients sous les boutons. */
  showRating?: boolean;
  /** Illustration à la place des captures en éventail. */
  visual?: React.ReactNode;
  badge: string;
  title: string;
  boxed?: string;
  titleEnd?: string;
  subtitle: string;
  images?: string[];
  secondary?: { label: string; to: string };
}) {
  const fan = images.slice(0, 3);
  return (
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      <HeroBackground />
      <div className="container-page relative z-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white/70 px-4 py-1.5 font-display text-xs font-medium text-slate-700 shadow-sm backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
            {badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-8 text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.055em] text-[#0b0b0f] sm:text-6xl md:text-7xl"
          >
            {title}{" "}
            {boxed && (
              <span className="relative inline-block whitespace-nowrap rounded-lg border-[3px] border-dashed border-brand-600 bg-white px-3 shadow-[0_10px_30px_-12px_rgba(76,29,149,0.35)] sm:px-4">
                {boxed}
              </span>
            )}
            {filled(titleEnd) && (
              <>
                {titleEnd!.startsWith(",") ? "" : " "}
                <span className="text-brand-600">{titleEnd}</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-7 max-w-2xl font-display text-base leading-relaxed text-slate-600 sm:text-xl"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <BoutonDemande emplacement="haut de page" size="lg" variant="dark">
              Parler de votre projet <Chevrons />
            </BoutonDemande>
            <Button href={secondary.to} size="lg" variant="outlineLight">
              {secondary.label}
            </Button>
          </motion.div>

          {showRating && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.26 }} className="mt-7">
              <RatingPill />
            </motion.div>
          )}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-12">
          <LogosStrip />
        </motion.div>
      </div>

      {/* Illustration dédiée, ou captures d'applications en éventail */}
      {visual ? (
        <div className="relative z-10 mx-auto mt-6 max-w-6xl px-3 pb-6 sm:px-6">{visual}</div>
      ) : fan.length > 0 ? (
        <div className="relative z-10 mx-auto mt-10 h-[200px] max-w-6xl overflow-hidden px-5 sm:h-[340px]">
          {fan.map((src, i) => {
            const pos =
              fan.length === 1
                ? "left-1/2 -translate-x-1/2 w-[86%] rotate-0 z-20"
                : i === 0
                  ? "left-1/2 -translate-x-1/2 w-[64%] z-20 top-6"
                  : i === 1
                    ? "left-0 w-[46%] -rotate-[4deg] top-16 z-10"
                    : "right-0 w-[46%] rotate-[4deg] top-16 z-10";
            return (
              <img
                key={src}
                src={src}
                alt=""
                className={`absolute rounded-2xl border border-black/10 shadow-[0_30px_60px_-24px_rgba(30,20,60,0.45)] ${pos}`}
              />
            );
          })}
        </div>
      ) : (
        <div className="h-10" />
      )}
    </section>
  );
}

/** « Nos règles » : 3 cartes. */
export function RulesSection({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: { title: string; text: string }[];
}) {
  // En ligne, une section sans contenu ne doit laisser aucun trou.
  if (!import.meta.env.DEV && !filled(items)) return null;
  return (
    <Section className="bg-[#f7f6fb]">
      {filled(title) ? (
        <SectionHeading title={title} subtitle={filled(subtitle) ? subtitle : undefined} tone="light" />
      ) : (
        <ToFill label="titre de la section « nos règles / nos engagements »" />
      )}
      {filled(items) ? (
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-3xl border border-black/5 bg-white p-7 shadow-[0_20px_40px_-30px_rgba(76,29,149,0.35)]">
                <h3 className="font-display text-lg font-semibold tracking-tight">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <ToFill label="3 cartes « nos règles » (titre + texte + visuel)" className="mt-8" />
      )}
    </Section>
  );
}

/** 5 étoiles remplies au prorata de la note (ex. 4,8 → 96 %). */
function Stars({ value, outOf = 5, className }: { value: number; outOf?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, (value / outOf) * 100));
  const row = "★★★★★";
  return (
    // w-fit : dans une carte en colonne, la rangée s'étirerait et la part colorée couvrirait les 5 étoiles.
    <span className={`relative inline-block w-fit leading-none tracking-[0.12em] ${className ?? ""}`} aria-label={`${value} sur ${outOf}`}>
      <span className="text-black/10">{row}</span>
      <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-[#f5a524]" style={{ width: `${pct}%` }}>
        {row}
      </span>
    </span>
  );
}

/** Branche de laurier : feuilles en goutte réparties le long d'un arc. `flip` pour le côté droit. */
function Laurel({ flip = false }: { flip?: boolean }) {
  // position (x, y) et inclinaison de chaque feuille, du bas vers le haut
  const leaves = [
    { x: 24, y: 60, r: -62 },
    { x: 15, y: 50, r: -40 },
    { x: 10, y: 38, r: -18 },
    { x: 10, y: 25, r: 6 },
    { x: 15, y: 13, r: 30 },
  ];
  return (
    <svg viewBox="0 0 40 72" className={`h-16 w-9 shrink-0 ${flip ? "-scale-x-100" : ""}`} aria-hidden>
      {leaves.map((l, k) => (
        <path
          key={k}
          d="M0,0 C-7,-7 -7,-17 0,-24 C7,-17 7,-7 0,0 Z"
          transform={`translate(${l.x} ${l.y}) rotate(${l.r})`}
          className="fill-brand-500"
          opacity={1 - k * 0.07}
        />
      ))}
    </svg>
  );
}

/** Distinction entourée de lauriers, sans encadré. */
function LaurelBadge({ text, strong }: { text: string; strong: string }) {
  return (
    <div className="flex items-center gap-3">
      <Laurel />
      <p className="text-center font-display text-base leading-snug text-slate-700 sm:text-lg">
        {text}
        <br />
        <strong className="text-lg font-bold text-[#0b0b0f] sm:text-xl">{strong}</strong>
      </p>
      <Laurel flip />
    </div>
  );
}

// Logos les plus lisibles dans une pastille ronde.
const AVATAR_LOGOS = ["Muller", "Sygma France", "Abeille Assurances", "ISCI International", "Bungazur"]
  .map((n) => CLIENT_LOGOS.find((l) => l.name === n))
  .filter((l): l is (typeof CLIENT_LOGOS)[number] => Boolean(l));

/** Logo « G » de Google, aux couleurs d'origine. */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/** Petit badge d'avis (pastilles clients + étoiles + notes Google et Sortlist), cliquable vers la section avis.
    Sur téléphone, les pastilles disparaissent pour laisser la place aux deux notes. */
export function RatingPill() {
  return (
    <a
      href="#avis"
      className="group inline-flex items-center gap-3 rounded-full border border-black/5 bg-white/80 py-2 pl-4 pr-4 sm:py-1.5 sm:pl-1.5 shadow-[0_10px_30px_-16px_rgba(76,29,149,0.45)] backdrop-blur transition-transform hover:-translate-y-0.5"
    >
      <span className="hidden -space-x-1.5 sm:flex">
        {AVATAR_LOGOS.slice(0, 4).map((l) => (
          <span key={l.name} className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white shadow-[0_4px_10px_-4px_rgba(30,20,60,0.35)] ring-1 ring-black/5">
            <img src={l.src} alt={`Logo ${l.name}`} className="h-5 w-5 object-contain opacity-85 invert" />
          </span>
        ))}
      </span>
      {TESTIMONIALS.ratings.map((r, i) => (
        <span key={r.plateforme} className={`flex items-center gap-2 ${i > 0 ? "border-l border-black/10 pl-3" : ""}`}>
          {r.plateforme === "Google" && <GoogleG className="h-5 w-5 shrink-0" />}
          <span className="flex flex-col items-start leading-tight">
            <Stars value={r.value} outOf={r.outOf} className="text-sm" />
            <span className="mt-0.5 whitespace-nowrap font-display text-xs text-slate-600">
              <strong className="font-semibold text-[#0b0b0f]">{r.value.toLocaleString("fr-FR")}/{r.outOf}</strong> · avis {r.plateforme}
            </span>
          </span>
        </span>
      ))}
    </a>
  );
}

/** Place d'un avis dans la grille (4 colonnes, puis 6 sur grand écran ; chaque avis en occupe 2) :
    centre la dernière rangée quand elle est incomplète. Classes écrites en entier pour Tailwind. */
function placeAvis(i: number, n: number) {
  const md = n % 2 === 1 && i === n - 1 ? "md:col-start-2" : "";
  const r = n % 3;
  const xl =
    r === 1 && i === n - 1 ? "xl:col-start-3" : r === 2 && i === n - 2 ? "xl:col-start-2" : md ? "xl:col-start-auto" : "";
  return ["md:col-span-2", md, xl].filter(Boolean).join(" ");
}

/** Témoignages clients (version claire) : note, distinctions et avis. */
export function TestimonialsSection({ headingAs }: { headingAs?: "h1" | "h2" } = {}) {
  const t = TESTIMONIALS;
  return (
    <Section id="avis" className="bg-[#f7f6fb]">
      <SectionHeading badge={t.badge} title={t.title} subtitle={t.subtitle} tone="light" as={headingAs} />

      {/* Note globale + distinctions */}
      <Reveal className="mt-10 flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-5 lg:flex-row lg:gap-8">
          {/* Pastilles rondes des clients, façon Trustpilot */}
          <div className="flex -space-x-2.5">
            {AVATAR_LOGOS.map((l) => (
              <span
                key={l.name}
                title={l.name}
                className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white shadow-[0_6px_14px_-6px_rgba(30,20,60,0.35)]"
              >
                <img src={l.src} alt={l.name} className="h-7 w-8 object-contain opacity-85 invert" />
              </span>
            ))}
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-brand-gradient font-display text-xs font-semibold text-white shadow-[0_6px_14px_-6px_rgba(30,20,60,0.35)]">
              +{Math.max(0, CLIENT_LOGOS.length - AVATAR_LOGOS.length)}
            </span>
          </div>
          {/* Une note par plateforme, Google en premier */}
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
            {t.ratings.map((r, i) => (
              <div key={r.plateforme} className={`flex items-center gap-4 ${i > 0 ? "sm:border-l sm:border-black/10 sm:pl-8" : ""}`}>
                <span className="whitespace-nowrap font-display text-5xl font-semibold tracking-[-0.04em]">
                  {r.value.toLocaleString("fr-FR")}
                  <span className="text-2xl text-slate-400"> / {r.outOf}</span>
                </span>
                <div className="flex flex-col items-start">
                  <Stars value={r.value} outOf={r.outOf} className="text-2xl" />
                  <a href={r.source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-slate-500 underline decoration-black/20 underline-offset-4 hover:text-[#0b0b0f] hover:decoration-brand-600">
                    {r.plateforme === "Google" && <GoogleG className="h-3.5 w-3.5 shrink-0" />}
                    {r.label}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        {filled(t.badges) && (
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {t.badges.map((b) => (
              <LaurelBadge key={b.strong} {...b} />
            ))}
          </div>
        )}
      </Reveal>

      {/* 2 avis par rangée, puis 3 sur grand écran ; une dernière rangée incomplète est centrée. */}
      <div className="mt-12 grid gap-4 md:grid-cols-4 xl:grid-cols-6">
        {t.items.map((it, i) => (
          <Reveal key={`${it.company}-${it.author}`} delay={(i % 3) * 0.08} className={placeAvis(i, t.items.length)}>
            <figure className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7">
              <Stars value={it.note ?? 5} className="text-base" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">“{it.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-black/5 pt-5">
                <span>
                  <span className="block font-display text-sm font-semibold">{it.company}</span>
                  <span className="block text-xs text-slate-500">{it.author}</span>
                </span>
                {it.logo && <img src={it.logo} alt={it.company} className="h-8 max-w-[7rem] object-contain opacity-75 invert" />}
              </figcaption>
              {(it.cas || it.source) && (
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  {it.cas && (
                    <Link
                      to={`/portfolio/${it.cas}/`}
                      state={{ retour: "/projets" }}
                      className="font-display font-semibold text-[#0b0b0f] underline decoration-brand-600/40 decoration-2 underline-offset-4 transition-colors hover:decoration-brand-600"
                    >
                      Voir le projet
                    </Link>
                  )}
                  {it.source && (
                    <a href={it.source.url} target="_blank" rel="noopener noreferrer" className="text-slate-500 transition-colors hover:text-[#0b0b0f]">
                      {it.source.label} ↗
                    </a>
                  )}
                </div>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** FAQ en accordéon (version claire). */
export function FaqSection({ title, items }: { title: string; items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  if (!import.meta.env.DEV && !filled(items)) return null;
  return (
    <Section id="faq" className="bg-white">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl">{title}</h2>
          <p className="text-base leading-relaxed text-slate-600">
            Une question qui n'est pas ici ? Posez-la-nous lors du premier échange, il est offert.
          </p>
          <BoutonDemande emplacement="questions fréquentes" variant="dark" className="mt-2 w-fit">
            Parler de votre projet <Chevrons />
          </BoutonDemande>
        </div>
        {filled(items) ? (
          <div className="flex flex-col gap-3">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="overflow-hidden rounded-2xl border border-black/5 bg-[#f7f6fb]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm font-semibold sm:text-base">{item.q}</span>
                    <span className="shrink-0 text-xl leading-none text-brand-600">{isOpen ? "–" : "+"}</span>
                  </button>
                  <div className="grid transition-all duration-300 ease-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <ToFill label="questions / réponses de la FAQ de cette page" />
        )}
      </div>
    </Section>
  );
}

type Guide = { href: string; title: string; text: string; cta?: string };

/** Guides gratuits de /ressources : relie les pages du site aux ressources (maillage interne).
    Ce sont des pages HTML statiques, hors du routeur : liens <a> classiques. */
export function GuidesSection({ title, subtitle, items }: { title: string; subtitle?: string; items: Guide[] }) {
  return (
    <Section id="ressources" className="bg-white">
      <SectionHeading badge="Ressources gratuites" title={title} subtitle={subtitle} tone="light" />
      <div className={`mt-10 grid gap-4 ${items.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map((g) => (
          <a
            key={g.href}
            href={g.href}
            className="flex flex-col gap-2 rounded-2xl border border-black/5 bg-[#f7f6fb] p-6 transition-colors hover:border-black/15"
          >
            <span className="font-display text-base font-semibold text-[#0b0b0f]">{g.title}</span>
            <span className="text-sm leading-relaxed text-slate-600">{g.text}</span>
            <span className="mt-auto pt-2 text-sm font-medium text-brand-600">
              {g.cta ?? "Lire le guide"} <Chevrons />
            </span>
          </a>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button href="/ressources" reload variant="outlineLight" size="lg">
          Voir toutes les ressources
        </Button>
      </div>
    </Section>
  );
}

/** Appel à l'action final : grande carte claire teintée violet. */
export function CtaSection({ title, subtitle, cta = "Parler de votre projet" }: { title: string; subtitle: string; cta?: string }) {
  return (
    <Section className="bg-white">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-[#eef2ff] px-7 py-14 text-center sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.22),transparent)]" />
          <h2 className="relative mx-auto max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">{title}</h2>
          {filled(subtitle) && (
            <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{subtitle}</p>
          )}
          <div className="relative mt-8 flex justify-center">
            <BoutonDemande emplacement="bas de page" size="lg" variant="dark">
              {cta} <Chevrons />
            </BoutonDemande>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
