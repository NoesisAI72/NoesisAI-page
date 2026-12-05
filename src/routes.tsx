import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import type { RouteRecord } from "vite-react-ssg";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { DemandeInfosProvider } from "./components/DemandeInfos";
import { Home } from "./pages/Home";
import { MentionsLegales } from "./pages/MentionsLegales";
import { Confidentialite } from "./pages/Confidentialite";
import { Cgu } from "./pages/Cgu";
import { NotFound } from "./pages/NotFound";
import { DiagnosticIA } from "./pages/DiagnosticIA";
import { GuideAutomatisation } from "./pages/GuideAutomatisation";
import { LogicielMetier } from "./pages/services/LogicielMetier";
import { Automatisation } from "./pages/services/Automatisation";
import { Formation } from "./pages/services/Formation";
import { CrmSurMesure, ErpSurMesure } from "./pages/services/OffreSurMesure";
import { ProjetsPage } from "./pages/ProjetsPage";
import { TemoignagesPage } from "./pages/TemoignagesPage";
import { AProposPage } from "./pages/AProposPage";
import { BlogIndex } from "./pages/blog/BlogIndex";
import { BlogArticle } from "./pages/blog/BlogArticle";
import { PortfolioPage } from "./pages/portfolio/PortfolioPage";
import { CasClientPage } from "./pages/portfolio/CasClientPage";

/** Remonte en haut à chaque changement de route ; avec une ancre #, descend jusqu'à la section
    (le routeur ne le fait pas seul, par exemple au retour d'une fiche portfolio).
    Corps entre accolades : scrollIntoView peut renvoyer une promesse, que React prendrait pour un nettoyage. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: "start" });
  }, [pathname, hash]);
  return null;
}

/** Racine commune à toutes les routes. */
function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

/** Chrome public du site : barre de navigation + pied de page.
    Le titre et la description servent de repli aux pages qui ne
    déclarent pas leur propre <Helmet> (projets, témoignages, légal…). */
function SiteLayout() {
  return (
    <>
      <Helmet>
        <title>NoesisAI | Logiciels sur mesure et automatisation IA pour PME</title>
        <meta name="description" content="NoesisAI développe des logiciels et outils métier sur mesure (CRM, ERP, applications) et automatise les processus des PME avec l'IA. Premier échange offert." />
      </Helmet>
      <DemandeInfosProvider>
        <Navbar />
        <div className="bg-white text-[#0b0b0f]">
          <Outlet />
        </div>
        <Footer />
      </DemandeInfosProvider>
    </>
  );
}

/** Routes au format « data router » : vite-react-ssg pré-rend en HTML
    chaque chemin statique de ce tableau au moment du build. */
export const routes: RouteRecord[] = [
  {
    element: <RootLayout />,
    children: [
      // Ressources cloisonnées : hors du layout public, donc sans
      // aucun lien de navigation vers ou depuis le reste du site.
      // Accessibles uniquement via leur URL directe.
      { path: "/diagnostic-ia", element: <DiagnosticIA /> },
      { path: "/guide-automatisation", element: <GuideAutomatisation /> },
      {
        element: <SiteLayout />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/logiciel-metier", element: <LogicielMetier /> },
          { path: "/crm-sur-mesure", element: <CrmSurMesure /> },
          { path: "/erp-sur-mesure", element: <ErpSurMesure /> },
          // Ancienne page : les agents vocaux font désormais partie de l'automatisation.
          { path: "/agents-vocaux", element: <Navigate to="/automatisation" replace /> },
          { path: "/automatisation", element: <Automatisation /> },
          { path: "/formation-ia", element: <Formation /> },
          { path: "/projets", element: <ProjetsPage /> },
          { path: "/temoignages", element: <TemoignagesPage /> },
          { path: "/a-propos", element: <AProposPage /> },
          { path: "/blog", element: <BlogIndex /> },
          { path: "/blog/:slug", element: <BlogArticle /> },
          // Portfolio : page invisible (hors menu, hors plan du site, noindex), envoyée en lien direct.
          { path: "/portfolio", element: <PortfolioPage /> },
          { path: "/portfolio/:slug", element: <CasClientPage /> },
          { path: "/mentions-legales", element: <MentionsLegales /> },
          { path: "/confidentialite", element: <Confidentialite /> },
          { path: "/cgu", element: <Cgu /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
];
