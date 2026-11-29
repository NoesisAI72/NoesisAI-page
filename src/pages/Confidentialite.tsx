import { LegalLayout, LegalBlock } from "./LegalLayout";
import { CONTACT_EMAIL } from "../data/content";

export function Confidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité">
      <LegalBlock heading="Données collectées">
        <p>
          Lorsque vous remplissez un formulaire (demande de guide), nous collectons les
          informations que vous nous transmettez : prénom, société, secteur, téléphone, email et
          message. Ces données servent uniquement à traiter votre demande.
        </p>
      </LegalBlock>
      <LegalBlock heading="Finalité et base légale">
        <p>
          Le traitement repose sur votre consentement et sur notre intérêt légitime à répondre à vos
          demandes commerciales. Nous ne revendons aucune donnée à des tiers.
        </p>
      </LegalBlock>
      <LegalBlock heading="Vos droits (RGPD)">
        <p>
          Vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition. Pour
          l'exercer, écrivez-nous à{" "}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </LegalBlock>
      <LegalBlock heading="Mesure d'audience et traceurs">
        <p>
          Plausible Analytics mesure l'audience sans cookie ni donnée personnelle : il est toujours
          actif.
        </p>
        <p className="mt-3">
          Uniquement avec votre accord : les outils Google de mesure d'audience et de publicité
          (via Google Tag Manager), le pixel Meta (publicité) et Leadsy (identification des
          entreprises qui visitent le site). Aucun de ces traceurs n'est déposé avant votre choix.
        </p>
        <p className="mt-3">
          Votre choix est conservé 6 mois. Vous pouvez le modifier à tout moment depuis le lien
          « Gérer les cookies » en bas de page, ou ici :{" "}
          <button type="button" data-cookies="" className="underline">
            gérer les cookies
          </button>
          .
        </p>
      </LegalBlock>
    </LegalLayout>
  );
}
