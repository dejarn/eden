import {
  Bell,
  BookOpen,
  CalendarDays,
  ClipboardList,
  FolderOpen,
  Home,
  LayoutDashboard,
  type LucideIcon,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';

export interface ItemNav {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export const navEtablissement: ItemNav[] = [
  { to: '/etablissement', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/etablissement/alertes', label: 'Alertes', icon: Bell },
  { to: '/etablissement/situations', label: 'Situations', icon: FolderOpen },
  { to: '/etablissement/agenda', label: 'Agenda', icon: CalendarDays },
  { to: '/etablissement/questionnaire', label: 'Questionnaire', icon: ClipboardList },
  { to: '/etablissement/ressources', label: 'Ressources', icon: BookOpen },
  { to: '/etablissement/annuaire', label: 'Annuaire', icon: Users },
];

export const navParent: ItemNav[] = [
  { to: '/parent', label: 'Accueil', icon: Home, end: true },
  { to: '/parent/enfants', label: 'Mes enfants', icon: Users },
  { to: '/parent/rendez-vous', label: 'Rendez-vous', icon: CalendarDays },
  { to: '/parent/confiance', label: 'Confiance', icon: Sparkles },
  { to: '/parent/ressources', label: 'Ressources', icon: BookOpen },
  { to: '/parent/contacts', label: 'Contacts', icon: Phone },
];
