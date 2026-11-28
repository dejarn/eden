// docs/frontend.md §7.1
import { HeartHandshake, School } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui';

export default function Accueil() {
  return (
    <div className="space-y-10">
      <section className="text-center">
        <h1 className="text-3xl font-semibold md:text-4xl">Repérer tôt, accompagner, suivre dans la durée.</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted">
          Une plateforme commune aux établissements et aux familles pour prévenir et traiter les situations de harcèlement.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Link to="/etablissement/connexion" className="group">
          <Card className="h-full transition group-hover:border-primary group-hover:shadow-md">
            <School className="text-primary" size={32} aria-hidden />
            <h2 className="mt-3 text-xl font-semibold">Je fais partie d’un établissement</h2>
            <p className="mt-1 text-muted">Suivre les situations, documenter les faits, mettre en place les actions.</p>
          </Card>
        </Link>
        <Link to="/parent/connexion" className="group">
          <Card className="h-full transition group-hover:border-secondary group-hover:shadow-md">
            <HeartHandshake className="text-secondary" size={32} aria-hidden />
            <h2 className="mt-3 text-xl font-semibold">Je suis parent</h2>
            <p className="mt-1 text-muted">Reconnaître les signaux, signaler un fait, suivre l’accompagnement de mon enfant.</p>
          </Card>
        </Link>
      </section>

      <section>
        <Card className="flex flex-wrap items-center justify-between gap-4 bg-primary-light">
          <div>
            <h2 className="font-semibold">Reconnaître les signaux</h2>
            <p className="text-sm text-slate-600">Une checklist simple pour savoir quoi observer.</p>
          </div>
          <Link to="/ressources/signaux" className="font-medium text-primary underline">
            Voir la checklist
          </Link>
        </Card>
      </section>

      <section className="rounded-2xl bg-slate-800 p-5 text-center text-white">
        Urgence ou besoin de parler ? Appelez le{' '}
        <a href="tel:3018" className="font-bold underline">
          3018
        </a>{' '}
        (gratuit, anonyme et confidentiel).
      </section>
    </div>
  );
}
