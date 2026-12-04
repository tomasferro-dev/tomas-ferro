import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AgentDemo, NetworkLab, OversellDemo, QrDemo, WebhookLab } from '@/components/demos';
import { isLang } from '@/lib/i18n';

export const metadata: Metadata = { title: 'Lab / R&D' };

export default async function Lab({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const es = lang === 'es';
  return (
    <div className="wrap space-y-6 pt-10">
      <header className="border-b border-line pb-4">
        <p className="label">R&D</p>
        <h1 className="text-4xl font-semibold md:text-6xl">Lab</h1>
        <p className="mt-3 max-w-2xl text-muted">{es ? 'Experimentos cortos sobre problemas que aparecen en producción. Todo corre en tu navegador, con datos de ejemplo.' : 'Short experiments on problems that show up in production. Everything runs in your browser with sample data.'}</p>
      </header>
      <NetworkLab />
      <WebhookLab />
      <OversellDemo />
      <AgentDemo />
      <QrDemo seconds={15} />
    </div>
  );
}
