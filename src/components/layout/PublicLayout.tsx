import { Link, Outlet } from 'react-router-dom';
import { DemoFooter } from './Demo';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-semibold text-primary">
            Paulo
          </Link>
          <Link to="/ressources/signaux" className="text-sm font-medium text-slate-600 hover:text-primary">
            Reconnaître les signaux
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <DemoFooter />
    </div>
  );
}
