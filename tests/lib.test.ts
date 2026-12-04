import { describe, expect, it } from 'vitest';
import { aiContext } from '@/lib/ai-context';
import { check, clean } from '@/lib/guestbook-rules';
import { quote } from '@/lib/hotel';
import { pickLang, switchLang } from '@/lib/i18n';
import { simulate } from '@/lib/oversell';
import { byTech, projects } from '@/lib/projects';
import { issue, scan } from '@/lib/qr';
import { run } from '@/lib/terminal';
import { deliver } from '@/lib/webhook';

describe('i18n', () => {
  it('conserva la ruta al cambiar de idioma', () => {
    expect(switchLang('/es/projects/ronda', 'en')).toBe('/en/projects/ronda');
    expect(switchLang('/es', 'en')).toBe('/en');
    expect(pickLang('en-US,en;q=0.9')).toBe('en');
    expect(pickLang(null)).toBe('es');
  });
});

describe('QR rotativo', () => {
  const base = { secret: 's', event: 'show', seconds: 60 };
  const t0 = 1_000_000_000;
  it('valida una vez y rechaza el segundo uso', async () => {
    const token = await issue('s', 'T1', 'show', t0, 60);
    const used = new Set<string>();
    expect(await scan({ ...base, token, nowMs: t0, used })).toBe('valid');
    expect(await scan({ ...base, token, nowMs: t0, used })).toBe('used');
  });
  it('rechaza vencido, otra función y adulterado', async () => {
    const token = await issue('s', 'T1', 'show', t0, 60);
    expect(await scan({ ...base, token, nowMs: t0 + 121_000, used: new Set() })).toBe('expired');
    expect(await scan({ ...base, event: 'otro', token, nowMs: t0, used: new Set() })).toBe('wrong-event');
    expect(await scan({ ...base, token: token.replace('T1', 'T2'), nowMs: t0, used: new Set() })).toBe('invalid');
  });
});

describe('simulaciones', () => {
  it('con bloqueo nunca sobrevende; sin bloqueo sí', () => {
    expect(simulate(15, 3, true).sold).toBe(3);
    expect(simulate(15, 3, false).sold).toBeGreaterThan(3);
  });
  it('marcar antes de procesar pierde el pago si falla', () => {
    expect(deliver('mark-before', 3, 1).confirmed).toBe(false);
    expect(deliver('mark-after', 3, 1)).toMatchObject({ confirmed: true, times: 1 });
  });
  it('cotiza según capacidad', () => {
    expect(quote(2, 2)[0]).toMatchObject({ total: 30000, deposit: 4500 });
    expect(quote(4, 1).map((r) => r.id)).toEqual(['suite']);
    expect(quote(9, 1)).toEqual([]);
  });
});

describe('muro de firmas', () => {
  const now = 10 ** 12;
  it('limpia y limita', () => {
    expect(clean('  hola\u0000   mundo ')).toBe('hola mundo');
    expect(check('', [], now)).toBe('empty');
    expect(check('a'.repeat(281), [], now)).toBe('long');
    expect(check('mirá spam.com', [], now)).toBe('link');
    expect(check('hola', [now - 1000], now)).toBe('wait');
    expect(check('hola', [1, 2, 3].map((h) => now - h * 3_600_000), now)).toBe('daily');
    expect(check('¡Muy bueno!', [], now)).toBeNull();
  });
});

describe('contenido', () => {
  it('terminal, filtros y contexto para IA', () => {
    expect(run('open ronda', 'es').action).toEqual({ type: 'open', href: '/es/projects/ronda' });
    expect(run('nada', 'en').lines[0]).toContain('Unknown');
    expect(byTech('Mercado Pago').map((p) => p.slug)).toEqual(['safeticket', 'roomly']);
    for (const p of projects) expect(aiContext('en')).toContain(p.name);
  });
  it('no publica teléfonos', () => {
    expect(aiContext('es')).not.toMatch(/\+54\s?9/);
  });
});
