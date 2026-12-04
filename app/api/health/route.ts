export const dynamic = 'force-dynamic';
export const GET = () => Response.json({ ok: true, service: 'portfolio', time: new Date().toISOString(), commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? 'local' });
