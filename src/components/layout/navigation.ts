import {
  Bell,
  BookOpen,
  CalendarClock,
  ClipboardList,
  FolderOpen,
  Home,
  LayoutDashboard,
  type LucideIcon,
  Phone,
  User,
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
  { to: '/etablissement/rappels', label: 'Rappels', icon: CalendarClock },
  { to: '/etablissement/quiz', label: 'Quiz', icon: ClipboardList },
  { to: '/etablissement/ressources', label: 'Ressources', icon: BookOpen },
  { to: '/etablissement/annuaire', label: 'Annuaire', icon: Users },
];

export const navParent: ItemNav[] = [
  { to: '/parent', label: 'Accueil', icon: Home, end: true },
  { to: '/parent/enfant/lea', label: 'Mon enfant', icon: User }, // TODO : lien dynamique si plusieurs enfants
  { to: '/parent/quiz', label: 'Quiz', icon: ClipboardList },
  { to: '/parent/ressources', label: 'Ressources', icon: BookOpen },
  { to: '/parent/annuaire', label: 'Contacts', icon: Phone },
];
