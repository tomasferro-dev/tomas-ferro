import { neon } from '@neondatabase/serverless';

export type Entry = { id: number; name: string; message: string; approved: boolean; createdAt: Date };

let ready: Promise<unknown> | undefined;

async function db() {
  const sql = neon(process.env.DATABASE_URL!);
  ready ??= sql`CREATE TABLE IF NOT EXISTS guestbook (
    id serial PRIMARY KEY, author text NOT NULL, name text NOT NULL, message text NOT NULL,
    approved boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())`.catch((error) => { ready = undefined; throw error; });
  await ready;
  return sql;
}

export async function list(includePending: boolean): Promise<Entry[]> {
  const sql = await db();
  const rows = await sql`SELECT id, name, message, approved, created_at FROM guestbook WHERE approved OR ${includePending} ORDER BY created_at DESC LIMIT 100`;
  return rows.map((r) => ({ id: r.id, name: r.name, message: r.message, approved: r.approved, createdAt: new Date(r.created_at) }));
}

export async function history(author: string): Promise<number[]> {
  const sql = await db();
  const rows = await sql`SELECT created_at FROM guestbook WHERE author = ${author} AND created_at > now() - interval '1 day'`;
  return rows.map((r) => new Date(r.created_at).getTime());
}

/** La condición dentro del INSERT evita que dos envíos simultáneos salten el límite de 10 minutos. */
export async function add(author: string, name: string, message: string) {
  const sql = await db();
  await sql`INSERT INTO guestbook (author, name, message)
    SELECT ${author}, ${name}, ${message}
    WHERE NOT EXISTS (SELECT 1 FROM guestbook WHERE author = ${author} AND created_at > now() - interval '10 minutes')`;
}

export async function moderate(id: number, action: 'approve' | 'delete') {
  const sql = await db();
  if (action === 'approve') await sql`UPDATE guestbook SET approved = true WHERE id = ${id}`;
  else await sql`DELETE FROM guestbook WHERE id = ${id}`;
}
