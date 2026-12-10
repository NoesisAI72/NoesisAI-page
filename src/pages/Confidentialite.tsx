import { LegalLayout, LegalBlock } from "./LegalLayout";
import { CONTACT_EMAIL } from "../data/content";

export function Confidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité">
      <LegalBlock heading="Données collectées">
        <p>
          Lorsque vous remplissez un formulaire (demande de guide), nous collectons les
          informations que vous nous transmettez : prénom, société, secteur, téléphone, email et
          message. Ces données servent uniquement à traiter votre demande et, si vous l'acceptez, à
          vous envoyer notre newsletter.
        </p>
      </LegalBlock>
      <LegalBlock heading="Finalité et base légale">
        <p>
          Le traitement repose sur votre consentement et sur notre intérêt légitime à répondre à vos
          demandes commerciales. Nous ne revendons aucune donnée à des tiers.
        </p>
      </LegalBlock>
      <LegalBlock heading="Newsletter">
        <p>
          Si vous cochez la case prévue, nous vous envoyons la newsletter de NoesisAI, 1 à 2 emails
          par mois. L'inscription repose sur votre consentement et reste facultative : elle ne change
          rien à l'accès à nos ressources.
        </p>
        <p className="mt-3">
          Nous utilisons pour cela votre email, votre prénom et votre nom si vous les avez indiqués,
          et le titre de la ressource consultée. Pour pouvoir prouver votre accord, nous gardons
          aussi sa date et son heure, la page et le texte de la case cochée.
        </p>
        <p className="mt-3">
          La newsletter est envoyée avec Brevo, société française qui héberge ses bases de données
          dans l'Union européenne. La preuve de votre accord est conservée dans Notion, société
          américaine : les transferts hors de l'Union européenne sont encadrés par les clauses
          contractuelles types de la Commission européenne.
        </p>
        <p className="mt-3">
          Vous pouvez vous désinscrire à tout moment, avec le lien présent dans chaque email ou en
          nous écrivant à{" "}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Les envois
          s'arrêtent alors. Vos données sont conservées au maximum 3 ans après votre dernier contact
          avec nous.
        </p>
      </LegalBlock>
      <LegalBlock heading="Vos droits (RGPD)">
        <p>
          Vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition, et vous
          pouvez retirer votre consentement à tout moment. Pour exercer ces droits, écrivez-nous à{" "}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Vous pouvez
          aussi adresser une réclamation à la CNIL (
          <a className="underline" href="https://www.cnil.fr/fr/plaintes">cnil.fr</a>).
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
