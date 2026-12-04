import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';

const env = process.env;
export const providers = [
  ...(env.AUTH_GITHUB_ID && env.AUTH_GITHUB_SECRET ? [{ id: 'github', name: 'GitHub', make: GitHub }] : []),
  ...(env.AUTH_GOOGLE_ID && env.AUTH_GOOGLE_SECRET ? [{ id: 'google', name: 'Google', make: Google }] : []),
];

/** El muro se activa solo cuando hay base, secreto y al menos un proveedor. */
export const guestbookEnabled = Boolean(env.DATABASE_URL && env.AUTH_SECRET && providers.length);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: providers.map((p) => p.make),
  secret: env.AUTH_SECRET || 'guestbook-desactivado',
  trustHost: true,
});

export const isAdmin = (email?: string | null) => Boolean(email && env.GUESTBOOK_ADMIN_EMAIL && email.toLowerCase() === env.GUESTBOOK_ADMIN_EMAIL.toLowerCase());
