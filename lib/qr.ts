/** QR rotativo: firma HMAC-SHA256 sobre ventanas de tiempo. La técnica, reimplementada para la demo. */
const encoder = new TextEncoder();

export const windowAt = (nowMs: number, seconds: number) => Math.floor(nowMs / 1000 / seconds);

export async function sign(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(data)));
  return Array.from(bytes.slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function issue(secret: string, ticket: string, event: string, nowMs: number, seconds: number) {
  const body = `${ticket}.${event}.${windowAt(nowMs, seconds)}`;
  return `${body}.${await sign(secret, body)}`;
}

export type ScanResult = 'valid' | 'expired' | 'used' | 'wrong-event' | 'invalid';

export async function scan(opts: { token: string; secret: string; event: string; nowMs: number; seconds: number; used: Set<string> }): Promise<ScanResult> {
  const [ticket, event, rawWindow, signature, extra] = opts.token.split('.');
  if (!ticket || !event || !rawWindow || !signature || extra !== undefined) return 'invalid';
  if (signature !== (await sign(opts.secret, `${ticket}.${event}.${rawWindow}`))) return 'invalid';
  if (event !== opts.event) return 'wrong-event';
  const age = windowAt(opts.nowMs, opts.seconds) - Number(rawWindow);
  if (age < 0 || age > 1) return 'expired';
  if (opts.used.has(ticket)) return 'used';
  opts.used.add(ticket);
  return 'valid';
}
