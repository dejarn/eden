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
import Agenda from './pages/etablissement/Agenda';
import Situations from './pages/etablissement/Situations';
import TableauDeBord from './pages/etablissement/TableauDeBord';
import Actions from './pages/etablissement/dossier/Actions';
import { RendezVousOnglet, Synthese } from './pages/etablissement/dossier/AutresOnglets';
import DossierLayout from './pages/etablissement/dossier/DossierLayout';
import Journal from './pages/etablissement/dossier/Journal';
import AccueilParent from './pages/parent/AccueilParent';
import FicheEnfant from './pages/parent/FicheEnfant';
import MesEnfants from './pages/parent/MesEnfants';
import MesRendezVous from './pages/parent/MesRendezVous';
import PrendreRdv from './pages/parent/PrendreRdv';
import Reservation from './pages/parent/Reservation';
import { ConfianceParent, ModuleConfiancePage } from './pages/parent/Confiance';
import { ContactsParent, FaireLePoint, ReagirParent, RessourcesParent, SignauxParent } from './pages/parent/Ressources';
import SignalerFait from './pages/parent/SignalerFait';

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
        </Route>
        <Route path="agenda" element={<Agenda />} />
        <Route path="questionnaire" element={<QuizEtablissement />} />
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
        <Route path="enfants" element={<MesEnfants />} />
        <Route path="enfants/:id" element={<FicheEnfant />} />
        <Route path="enfants/:id/signaler" element={<SignalerFait />} />
        <Route path="signaler" element={<SignalerFait />} />
        <Route path="rendez-vous" element={<MesRendezVous />} />
        <Route path="rendez-vous/prendre" element={<PrendreRdv />} />
        <Route path="rendez-vous/prendre/:partenaireId" element={<Reservation />} />
        <Route path="confiance" element={<ConfianceParent />} />
        <Route path="confiance/:moduleId" element={<ModuleConfiancePage />} />
        <Route path="ressources" element={<RessourcesParent />} />
        <Route path="ressources/signaux" element={<SignauxParent />} />
        <Route path="ressources/faire-le-point" element={<FaireLePoint />} />
        <Route path="ressources/reagir" element={<ReagirParent />} />
        <Route path="contacts" element={<ContactsParent />} />
      </Route>
    </Routes>
  );
}
