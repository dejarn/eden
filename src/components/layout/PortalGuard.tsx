import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import type { Portail } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';

/** Redirige vers la connexion simulée si le portail ne correspond pas — §6 */
export function PortalGuard({ portail, children }: { portail: Portail; children: ReactNode }) {
  const { state } = useDemo();
  if (state.portail !== portail) return <Navigate to={`/${portail}/connexion`} replace />;
  return <>{children}</>;
}
