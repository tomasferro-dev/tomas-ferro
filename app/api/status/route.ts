import { liveTargets } from '@/lib/projects';

export const dynamic = 'force-dynamic';

type Result = { checkedAt: string; targets: { name: string; ok: boolean; ms: number }[] };
let cache: { at: number; value: Promise<Result> } | undefined;

// Solo se consulta una lista fija de sitios propios: el visitante no elige la URL.
async function measure(): Promise<Result> {
  const targets = await Promise.all(liveTargets.map(async ({ name, url }) => {
    const start = performance.now();
    try {
      const response = await fetch(url, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(6000) });
      return { name, ok: response.ok, ms: Math.round(performance.now() - start) };
    } catch {
      return { name, ok: false, ms: Math.round(performance.now() - start) };
    }
  }));
  return { checkedAt: new Date().toISOString(), targets };
}

export async function GET() {
  if (!cache || Date.now() - cache.at > 60_000) cache = { at: Date.now(), value: measure() };
  return Response.json(await cache.value, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=60' } });
}
