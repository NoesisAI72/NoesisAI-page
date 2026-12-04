import { useId, useMemo, useState, type ReactNode } from "react";
import { BoutonDemande } from "../DemandeInfos";
import { Chevrons } from "../ui/Button";
import { REPONSES_PAR_DEFAUT, SIMULATEUR, estimer, type Reponses } from "../../data/simulateur";

/** Simulateur de prix d'un logiciel sur mesure, inséré dans l'article à l'endroit du repère
    <!-- simulateur:logiciel --> (voir BlogArticle.tsx). Montants et choix : src/data/simulateur.ts. */

const puce =
  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2";
const puceInactive = "border-black/10 bg-white text-slate-700 hover:border-black/25 hover:text-[#0b0b0f]";
const puceActive = "border-[#0b0b0f] bg-[#0b0b0f] text-white";

function Groupe({ titre, aide, children }: { titre: string; aide?: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-semibold text-[#0b0b0f]">
        {titre}
        {aide && <span className="ml-2 font-normal text-slate-500">{aide}</span>}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Puce({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`${puce} ${active ? puceActive : puceInactive}`}>
      {children}
    </button>
  );
}

type Liste = "etapes" | "connexions" | "ia";

export function SimulateurLogiciel() {
  const [r, setR] = useState<Reponses>(REPONSES_PAR_DEFAUT);
  const e = useMemo(() => estimer(r), [r]);
  const idCurseur = useId();
  const s = SIMULATEUR;

  const basculer = (cle: Liste, id: string) =>
    setR((x) => ({ ...x, [cle]: x[cle].includes(id) ? x[cle].filter((v) => v !== id) : [...x[cle], id] }));

  return (
    <section
      id="simulateur"
      aria-label="Simulateur de prix d'un logiciel sur mesure"
      className="my-10 scroll-mt-28 rounded-3xl border border-black/10 bg-[#f7f6fb] p-5 sm:p-7"
    >
      <div className="flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-600" />
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-700">Simulateur</p>
      </div>

      <div className="mt-5 flex flex-col gap-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={idCurseur} className="text-sm font-semibold text-[#0b0b0f]">
              Utilisateurs
            </label>
            <span className="font-display text-base font-semibold text-[#0b0b0f]" aria-hidden>
              {r.utilisateurs >= s.utilisateurs.max ? `${s.utilisateurs.max} et plus` : r.utilisateurs}
            </span>
          </div>
          <input
            id={idCurseur}
            type="range"
            min={s.utilisateurs.min}
            max={s.utilisateurs.max}
            step={1}
            value={r.utilisateurs}
            onChange={(ev) => setR((x) => ({ ...x, utilisateurs: Number(ev.target.value) }))}
            aria-valuetext={`${r.utilisateurs} utilisateur${r.utilisateurs > 1 ? "s" : ""}`}
            className="mt-3 w-full cursor-pointer accent-brand-600"
          />
        </div>

        <Groupe titre="Rôles différents" aide="droits par métier">
          {s.roles.choix.map((c) => (
            <Puce key={c.id} active={r.roles === c.id} onClick={() => setR((x) => ({ ...x, roles: c.id }))}>
              {c.label}
            </Puce>
          ))}
        </Groupe>

        <Groupe titre="Étapes couvertes" aide={`${r.etapes.length} choisie${r.etapes.length > 1 ? "s" : ""}`}>
          {s.etapes.choix.map((c) => (
            <Puce key={c.id} active={r.etapes.includes(c.id)} onClick={() => basculer("etapes", c.id)}>
              {c.label}
            </Puce>
          ))}
        </Groupe>

        <Groupe titre="Connexions à vos outils">
          {s.connexions.choix.map((c) => (
            <Puce key={c.id} active={r.connexions.includes(c.id)} onClick={() => basculer("connexions", c.id)}>
              {c.label}
            </Puce>
          ))}
        </Groupe>

        <Groupe titre="IA intégrée">
          {s.ia.choix.map((c) => (
            <Puce key={c.id} active={r.ia.includes(c.id)} onClick={() => basculer("ia", c.id)}>
              {c.label}
            </Puce>
          ))}
        </Groupe>

        <Groupe titre="Reprise de vos données">
          {s.reprise.choix.map((c) => (
            <Puce key={c.id} active={r.reprise === c.id} onClick={() => setR((x) => ({ ...x, reprise: c.id }))}>
              {c.label}
            </Puce>
          ))}
        </Groupe>
      </div>

      <div
        aria-live="polite"
        className="mt-7 rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-[#eef2ff] p-5 sm:p-6"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-700">Chez NoesisAI</p>
        <p className="mt-1.5 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.03em] text-[#0b0b0f] sm:text-4xl">
          {e.fourchette} <span className="text-base font-medium text-slate-500">HT</span>
        </p>
        {e.depasse && (
          <p className="mt-2 text-sm text-slate-600">On découpe le projet en étapes : la première dès 2&nbsp;500&nbsp;€.</p>
        )}

        <dl className="mt-5 grid gap-4 border-t border-black/10 pt-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-slate-500">Agence classique</dt>
            <dd className="mt-1 font-semibold text-[#0b0b0f]">{e.agence}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Ensuite, chaque mois</dt>
            <dd className="mt-1 font-semibold text-[#0b0b0f]">
              Hébergement, quelques dizaines d'euros{e.avecIa ? ", plus l'usage de l'IA" : ""}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Même équipe en abonnement à {s.licenceMensuelle}&nbsp;€ par personne</dt>
            <dd className="mt-1 font-semibold text-[#0b0b0f]">{e.licenceAnnuelle} par an</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <BoutonDemande emplacement="simulateur logiciel" variant="dark" className="justify-center">
            Valider ce chiffrage <Chevrons />
          </BoutonDemande>
          <p className="text-xs leading-relaxed text-slate-500">Estimation indicative. Le devis précis suit un premier échange offert.</p>
        </div>
      </div>
    </section>
  );
}
