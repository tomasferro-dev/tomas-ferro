import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { auth, guestbookEnabled, isAdmin, providers } from '@/lib/auth';
import { MAX_LENGTH } from '@/lib/guestbook-rules';
import * as store from '@/lib/guestbook-store';
import { isLang, tr } from '@/lib/i18n';
import { profile } from '@/lib/profile';
import { login, logout, post, review } from './actions';

export const metadata: Metadata = { title: 'Guestbook' };
export const dynamic = 'force-dynamic';

const statuses: Record<string, ReturnType<typeof tr>> = {
  sent: tr('¡Gracias! Tu mensaje aparece cuando lo apruebe.', 'Thanks! Your message shows up once approved.'),
  empty: tr('Escribí un mensaje.', 'Write a message.'),
  long: tr('El mensaje es demasiado largo.', 'That message is too long.'),
  link: tr('No se permiten enlaces.', 'Links are not allowed.'),
  wait: tr('Esperá 10 minutos antes de enviar otro.', 'Wait 10 minutes before posting again.'),
  daily: tr('Llegaste al límite de 3 mensajes por día.', 'You reached the limit of 3 messages a day.'),
};

export default async function Guestbook({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ status?: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const es = lang === 'es';
  const { status } = await searchParams;
  const user = guestbookEnabled ? (await auth())?.user : undefined;
  const admin = isAdmin(user?.email);
  let entries: store.Entry[] = [];
  let broken = false;
  if (guestbookEnabled) {
    try { entries = await store.list(admin); } catch (error) { console.error('guestbook', error); broken = true; }
  }
  const hidden = <input type="hidden" name="lang" value={lang} />;

  return (
    <div className="wrap max-w-3xl space-y-8 pt-10">
      <header className="border-b border-line pb-4">
        <p className="label">{es ? 'Muro de firmas' : 'Guestbook'}</p>
        <h1 className="text-4xl font-semibold md:text-6xl">{es ? 'Dejá tu firma' : 'Leave your mark'}</h1>
        <p className="mt-3 text-muted">{es ? 'Con login, moderación y límite de envíos.' : 'With sign-in, moderation and rate limiting.'}</p>
      </header>

      {!guestbookEnabled || broken ? (
        <div className="border border-dashed border-line p-8 text-center">
          <p>{es ? 'El muro se está preparando.' : 'The guestbook is being set up.'}</p>
          <a className="btn btn-accent mt-4" href={`mailto:${profile.email}`}>{es ? 'Mientras tanto, escribime' : 'Meanwhile, email me'}</a>
        </div>
      ) : (
        <>
          {status && statuses[status] && <p role="status" className="border border-accent p-3 text-sm">{statuses[status][lang]}</p>}
          {user ? (
            <div className="space-y-3">
              <form action={post} className="space-y-3">
                {hidden}
                <label className="label block" htmlFor="message">{es ? 'Tu mensaje' : 'Your message'} · {user.name}</label>
                <textarea id="message" name="message" required maxLength={MAX_LENGTH} rows={3} className="field" />
                <button className="btn btn-accent">{es ? 'Firmar' : 'Sign'}</button>
              </form>
              <form action={logout}>{hidden}<button className="btn">{es ? 'Cerrar sesión' : 'Sign out'}</button></form>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {providers.map((p) => <form key={p.id} action={login}>{hidden}<input type="hidden" name="provider" value={p.id} /><button className="btn">{es ? 'Entrar con' : 'Sign in with'} {p.name}</button></form>)}
            </div>
          )}
          <ul className="grid-lines">
            {entries.map((e) => (
              <li key={e.id} className="cell">
                <p>{e.message}</p>
                <p className="label mt-2">{e.name} · {e.createdAt.toLocaleDateString(es ? 'es-AR' : 'en-US')}{!e.approved && ` · ${es ? 'pendiente' : 'pending'}`}</p>
                {admin && (
                  <div className="mt-2 flex gap-2">
                    {(['approve', 'delete'] as const).filter((a) => a === 'delete' || !e.approved).map((a) => (
                      <form key={a} action={review}>{hidden}<input type="hidden" name="id" value={e.id} /><input type="hidden" name="action" value={a} /><button className="btn !py-1">{a === 'approve' ? (es ? 'Aprobar' : 'Approve') : (es ? 'Borrar' : 'Delete')}</button></form>
                    ))}
                  </div>
                )}
              </li>
            ))}
            {!entries.length && <li className="cell text-muted">{es ? 'Todavía no hay firmas. Estrenalo.' : 'No signatures yet. Be the first.'}</li>}
          </ul>
        </>
      )}
    </div>
  );
}
