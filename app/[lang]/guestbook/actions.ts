'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth, guestbookEnabled, isAdmin, providers, signIn, signOut } from '@/lib/auth';
import { check, clean } from '@/lib/guestbook-rules';
import * as store from '@/lib/guestbook-store';
import { isLang } from '@/lib/i18n';

const page = (form: FormData) => {
  const lang = form.get('lang');
  return `/${isLang(lang) ? lang : 'es'}/guestbook`;
};

export async function login(form: FormData) {
  const id = String(form.get('provider'));
  if (guestbookEnabled && providers.some((p) => p.id === id)) await signIn(id, { redirectTo: page(form) });
}

export async function logout(form: FormData) {
  if (guestbookEnabled) await signOut({ redirectTo: page(form) });
}

export async function post(form: FormData) {
  if (!guestbookEnabled) return;
  const user = (await auth())?.user;
  if (!user?.email) return;
  const author = user.email.toLowerCase();
  const message = clean(String(form.get('message') ?? ''));
  const rejection = check(message, await store.history(author), Date.now());
  if (!rejection) await store.add(author, clean(user.name || 'Anónimo').slice(0, 60), message);
  redirect(`${page(form)}?status=${rejection ?? 'sent'}`);
}

export async function review(form: FormData) {
  if (!guestbookEnabled || !isAdmin((await auth())?.user?.email)) return;
  const id = Number(form.get('id'));
  const action = form.get('action');
  if (Number.isInteger(id) && (action === 'approve' || action === 'delete')) await store.moderate(id, action);
  revalidatePath(page(form));
}
