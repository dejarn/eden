// Routes — voir docs/frontend.md §6
import { Route, Routes } from 'react-router-dom';
import { PortalGuard } from './components/layout/PortalGuard';
import { PortalLayout } from './components/layout/PortalLayout';
import { PublicLayout } from './components/layout/PublicLayout';
import Accueil from './pages/public/Accueil';
import Connexion from './pages/public/Connexion';
import PageIntrouvable from './pages/public/PageIntrouvable';
import SignauxPublic from './pages/public/SignauxPublic';
import Alertes from './pages/etablissement/Alertes';
import { AnnuaireEtablissement, QuizEtablissement, RessourcesEtablissement } from './pages/etablissement/Outils';
import Rappels from './pages/etablissement/Rappels';
import Situations from './pages/etablissement/Situations';
import TableauDeBord from './pages/etablissement/TableauDeBord';
import Actions from './pages/etablissement/dossier/Actions';
import { Export, RappelsOnglet, RendezVousOnglet, Synthese } from './pages/etablissement/dossier/AutresOnglets';
import DossierLayout from './pages/etablissement/dossier/DossierLayout';
import Journal from './pages/etablissement/dossier/Journal';
import AccueilParent from './pages/parent/AccueilParent';
import { AnnuaireParent, QuizParent, RessourcesParent } from './pages/parent/OutilsParent';
import SignalerFait from './pages/parent/SignalerFait';
import SuiviEnfant from './pages/parent/SuiviEnfant';

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/ressources/signaux" element={<SignauxPublic />} />
        <Route path="/etablissement/connexion" element={<Connexion portail="etablissement" />} />
        <Route path="/parent/connexion" element={<Connexion portail="parent" />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Route>

      {/* Portail établissement */}
      <Route
        path="/etablissement"
        element={
          <PortalGuard portail="etablissement">
            <PortalLayout portail="etablissement" />
          </PortalGuard>
        }
      >
        <Route index element={<TableauDeBord />} />
        <Route path="alertes" element={<Alertes />} />
        <Route path="situations" element={<Situations />} />
        <Route path="dossiers/:id" element={<DossierLayout />}>
          <Route index element={<Synthese />} />
          <Route path="journal" element={<Journal />} />
          <Route path="actions" element={<Actions />} />
          <Route path="rdv" element={<RendezVousOnglet />} />
          <Route path="rappels" element={<RappelsOnglet />} />
          <Route path="export" element={<Export />} />
        </Route>
        <Route path="rappels" element={<Rappels />} />
        <Route path="quiz" element={<QuizEtablissement />} />
        <Route path="ressources" element={<RessourcesEtablissement />} />
        <Route path="annuaire" element={<AnnuaireEtablissement />} />
      </Route>

      {/* Portail parents */}
      <Route
        path="/parent"
        element={
          <PortalGuard portail="parent">
            <PortalLayout portail="parent" />
          </PortalGuard>
        }
      >
        <Route index element={<AccueilParent />} />
        <Route path="enfant/:id" element={<SuiviEnfant />} />
        <Route path="enfant/:id/signaler" element={<SignalerFait />} />
        <Route path="quiz" element={<QuizParent />} />
        <Route path="ressources" element={<RessourcesParent />} />
        <Route path="annuaire" element={<AnnuaireParent />} />
      </Route>
    </Routes>
  );
}
