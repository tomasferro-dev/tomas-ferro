'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NotFound() {
  const es = !usePathname().startsWith('/en');
  return (
    <div className="wrap py-28 text-center">
      <p className="font-mono text-7xl text-accent">404</p>
      <h1 className="mt-4 text-2xl font-semibold">{es ? 'Esta ruta no existe' : 'This route does not exist'}</h1>
      <Link className="btn btn-accent mt-6" href={es ? '/es' : '/en'}>{es ? 'Volver al inicio' : 'Back home'}</Link>
    </div>
  );
}
