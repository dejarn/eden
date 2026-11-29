// Layouts des portails — voir docs/frontend.md §7.3 et §7.4, style : docs/design.md §7
// Les deux portails partagent la même coquille (AppShell) ; seuls la navigation et l'utilisateur changent.
import { useNavigate } from 'react-router-dom';
import { etablissements, parentConnecteId, parents, utilisateurEtablissement } from '../../data/etablissements';
import type { Portail } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getAlertes } from '../../store/selectors';
import { CharteProvider } from '../ui';
import { AppShell } from './AppShell';
import { navEtablissement, navParent } from './navigation';

export function PortalLayout({ portail }: { portail: Portail }) {
  return portail === 'parent' ? (
    <CharteProvider charte="paulo">
      <ParentLayout />
    </CharteProvider>
  ) : (
    <CharteProvider charte="etablissement">
      <EtablissementLayout />
    </CharteProvider>
  );
}

function useSession() {
  const { state, dispatch } = useDemo();
  const navigate = useNavigate();
  return {
    state,
    reinitialiser: () => dispatch({ type: 'REINITIALISER' }),
    deconnexion: () => {
      dispatch({ type: 'DECONNEXION' });
      navigate('/');
    },
  };
}

function EtablissementLayout() {
  const { state, reinitialiser, deconnexion } = useSession();
  const u = utilisateurEtablissement;
  return (
    <AppShell
      accueil="/etablissement"
      nav={navEtablissement}
      ongletsMobile={['/etablissement', '/etablissement/alertes', '/etablissement/situations', '/etablissement/agenda']}
      compteurs={{ '/etablissement/alertes': getAlertes(state).length }}
      utilisateur={{ initiales: `${u.prenom[0]}${u.nom[0]}`, nom: `${u.civilite} ${u.nom}`, detail: etablissements[0].nom }}
      onReinitialiser={reinitialiser}
      onDeconnexion={deconnexion}
    />
  );
}

function ParentLayout() {
  const { reinitialiser, deconnexion } = useSession();
  const p = parents.find((x) => x.id === parentConnecteId)!;
  return (
    <AppShell
      accueil="/parent"
      nav={navParent}
      ongletsMobile={['/parent', '/parent/enfants', '/parent/rendez-vous']}
      fab={{ to: '/parent/signaler', label: 'Signaler un fait' }}
      utilisateur={{ initiales: `${p.prenom[0]}${p.nom[0]}`, nom: `${p.civilite} ${p.prenom} ${p.nom}`, detail: 'Espace parents' }}
      onReinitialiser={reinitialiser}
      onDeconnexion={deconnexion}
    />
  );
}
