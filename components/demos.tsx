'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { money, quote } from '@/lib/hotel';
import { simulate } from '@/lib/oversell';
import { issue, scan, type ScanResult } from '@/lib/qr';
import { deliver, type Strategy } from '@/lib/webhook';
import { useShell } from './shell';

const SECRET = 'demo-secret-no-real';
const EVENT = 'show-demo';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function Frame({ title, note, xray, children }: { title: string; note: string; xray: string; children: React.ReactNode }) {
  return (
    <section data-block className="relative border border-line bg-panel p-5">
      <span className="xray">{xray}</span>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mb-4 mt-1 text-sm text-muted">{note}</p>
      {children}
    </section>
  );
}

export function QrDemo({ seconds: initial = 60 }: { seconds?: 15 | 60 }) {
  const { lang } = useShell();
  const es = lang === 'es';
  const [seconds, setSeconds] = useState<number>(initial);
  const [now, setNow] = useState(0);
  const [token, setToken] = useState('');
  const [image, setImage] = useState('');
  const [capture, setCapture] = useState<{ token: string; at: number } | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [ticket, setTicket] = useState(1);
  const used = useRef(new Set<string>());

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);
  const slot = now ? Math.floor(now / 1000 / seconds) : 0;
  useEffect(() => {
    if (!slot) return;
    let live = true;
    issue(SECRET, `T${ticket}`, EVENT, slot * seconds * 1000, seconds).then(async (t) => {
      const { toDataURL } = await import('qrcode');
      const url = await toDataURL(t, { margin: 1, width: 260 });
      if (live) { setToken(t); setImage(url); }
    });
    return () => { live = false; };
  }, [slot, seconds, ticket]);

  const left = seconds - ((now / 1000) % seconds);
  const check = async (value: string, opts: { event?: string; at?: number } = {}) =>
    setResult(await scan({ token: value, secret: SECRET, event: opts.event ?? EVENT, nowMs: opts.at ?? Date.now(), seconds, used: used.current }));

  const labels: Record<ScanResult, string> = es
    ? { valid: '✓ VÁLIDA · puede ingresar', expired: '✕ VENCIDA · la captura ya no sirve', used: '✕ YA USADA', 'wrong-event': '✕ OTRA FUNCIÓN', invalid: '✕ FIRMA INVÁLIDA' }
    : { valid: '✓ VALID · let them in', expired: '✕ EXPIRED · that screenshot is dead', used: '✕ ALREADY USED', 'wrong-event': '✕ WRONG EVENT', invalid: '✕ BAD SIGNATURE' };

  return (
    <Frame title={es ? 'QR rotativo y escáner de puerta' : 'Rotating QR and door scanner'} note={es ? 'Sandbox en tu navegador: HMAC-SHA256 real con una clave de demostración. No toca ningún sistema en producción.' : 'Sandbox in your browser: real HMAC-SHA256 with a demo key. It touches no production system.'} xray="Web Crypto HMAC · time windows · single use">
      <div className="grid gap-5 md:grid-cols-[260px_1fr]">
        <div>
          <div className="grid aspect-square place-items-center bg-white">{image ? <img src={image} width={260} height={260} alt={es ? 'QR de entrada de demostración' : 'Demo ticket QR'} className="size-full" /> : <span className="pulse text-black">…</span>}</div>
          <div className="mt-2 h-2 bg-line" role="progressbar" aria-label={es ? 'Tiempo hasta la próxima rotación' : 'Time until next rotation'} aria-valuemin={0} aria-valuemax={seconds} aria-valuenow={Math.ceil(left)}>
            <div className="h-full bg-accent" style={{ width: `${now ? (left / seconds) * 100 : 0}%` }} />
          </div>
          <p className="mt-1 font-mono text-xs text-muted">{es ? 'Rota en' : 'Rotates in'} {now ? Math.ceil(left) : '–'} s</p>
        </div>
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap gap-2">
            {[15, 60].map((s) => <button key={s} className="btn !py-1" aria-pressed={seconds === s} onClick={() => { setSeconds(s); setCapture(null); setResult(null); }}>{es ? 'Ventana' : 'Window'} {s} s</button>)}
            <button className="btn !py-1" onClick={() => { setTicket((t) => t + 1); setCapture(null); setResult(null); }}>{es ? 'Nueva entrada' : 'New ticket'}</button>
          </div>
          <code className="block break-all border border-line bg-bg p-2 font-mono text-[11px]">{token || '…'}</code>
          <p className="label">{es ? 'Simular escaneo' : 'Simulate a scan'}</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-accent" disabled={!token} onClick={() => check(token)}>{es ? 'Escanear QR actual' : 'Scan current QR'}</button>
            <button className="btn" disabled={!token} onClick={() => setCapture({ token, at: Date.now() })}>{es ? 'Sacar captura' : 'Take screenshot'}</button>
            <button className="btn" disabled={!capture} onClick={() => check(capture!.token, { at: capture!.at + seconds * 2000 })}>{es ? `Usar captura ${seconds * 2} s después` : `Use screenshot ${seconds * 2} s later`}</button>
            <button className="btn" disabled={!token} onClick={() => check(token, { event: 'otra' })}>{es ? 'Puerta de otra función' : 'Other event’s door'}</button>
            <button className="btn" disabled={!token} onClick={() => check(token.replace(/^T\d+/, 'T999'))}>{es ? 'Adulterar código' : 'Tamper'}</button>
          </div>
          <p role="status" className={`min-h-12 border p-3 font-mono text-sm ${result === 'valid' ? 'border-ok text-ok' : result ? 'border-bad text-bad' : 'border-line text-muted'}`}>{result ? labels[result] : es ? 'Esperando escaneo. Probá escanear dos veces.' : 'Waiting for a scan. Try scanning twice.'}</p>
        </div>
      </div>
    </Frame>
  );
}

export function OversellDemo() {
  const { lang } = useShell();
  const es = lang === 'es';
  const [locked, setLocked] = useState(false);
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const run = useMemo(() => simulate(15, 3, locked), [locked]);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const start = async () => {
    setRunning(true);
    for (let i = 1; i <= run.steps.length && alive.current; i++) { setShown(i); await sleep(110); }
    setRunning(false);
  };
  const sold = run.steps.slice(0, shown).filter((s) => s.ok).length;
  return (
    <Frame title={es ? '15 compradores, 3 lugares' : '15 buyers, 3 seats'} note={es ? 'Simulación determinista de compras simultáneas. Cambiá la estrategia y compará.' : 'Deterministic simulation of simultaneous purchases. Switch strategy and compare.'} xray="advisory lock + SELECT … FOR UPDATE">
      <div className="mb-3 flex flex-wrap gap-2">
        <button className="btn !py-1" aria-pressed={!locked} disabled={running} onClick={() => { setLocked(false); setShown(0); }}>{es ? 'Sin bloqueo' : 'No lock'}</button>
        <button className="btn !py-1" aria-pressed={locked} disabled={running} onClick={() => { setLocked(true); setShown(0); }}>{es ? 'Con bloqueo' : 'With lock'}</button>
        <button className="btn btn-accent !py-1" disabled={running} onClick={start}>{es ? 'Abrir ventas' : 'Open sales'}</button>
      </div>
      <ol className="grid grid-cols-5 gap-1.5">
        {run.steps.map((s, i) => (
          <li key={s.buyer} className={`border p-2 text-center font-mono text-xs ${i >= shown ? 'border-line text-muted' : s.ok ? 'border-ok text-ok' : 'border-bad text-bad'}`}>
            #{s.buyer}<br />{i >= shown ? '·' : s.ok ? (es ? 'compró' : 'bought') : (es ? 'agotado' : 'sold out')}
          </li>
        ))}
      </ol>
      <p role="status" className={`mt-3 font-mono text-sm ${sold > 3 ? 'text-bad' : 'text-ink'}`}>{es ? 'Vendidas' : 'Sold'}: {sold} / 3 {sold > 3 && (es ? '← sobreventa' : '← oversold')}</p>
    </Frame>
  );
}

type Message = { from: 'guest' | 'bot' | 'tool'; text: string };

export function AgentDemo() {
  const { lang } = useShell();
  const es = lang === 'es';
  const [guests, setGuests] = useState(2);
  const [nights, setNights] = useState(2);
  const [log, setLog] = useState<Message[]>([]);
  const [step, setStep] = useState<'idle' | 'busy' | 'pick' | 'pay' | 'done'>('idle');
  const [chosen, setChosen] = useState<ReturnType<typeof quote>[number] | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [log]);
  const say = async (m: Message, wait = 500) => { await sleep(wait); setLog((l) => [...l, m]); };

  const ask = async () => {
    setLog([]); setStep('busy');
    await say({ from: 'guest', text: es ? `Hola, ¿tienen lugar para ${guests}, ${nights} noches?` : `Hi, any room for ${guests}, ${nights} nights?` }, 0);
    await say({ from: 'tool', text: `check_availability({ guests: ${guests}, nights: ${nights} })` });
    const found = quote(guests, nights);
    await say({ from: 'bot', text: found.length
      ? (es ? 'Tengo disponible:\n' : 'Available:\n') + found.map((r) => `${r.name}: ${money(r.total)} (${es ? 'seña' : 'deposit'} ${money(r.deposit)})`).join('\n')
      : es ? 'No hay habitaciones para esa cantidad de personas.' : 'No room fits that party size.' }, 700);
    setStep(found.length ? 'pick' : 'idle');
  };
  const pick = async (room: ReturnType<typeof quote>[number]) => {
    setChosen(room); setStep('busy');
    await say({ from: 'guest', text: es ? `La ${room.name}` : `The ${room.name}` }, 0);
    await say({ from: 'tool', text: `propose_booking({ room: "${room.id}" })` });
    await say({ from: 'tool', text: `create_booking({ confirmed: true })` });
    await say({ from: 'bot', text: es ? `Reserva lista. Seña: ${money(room.deposit)}. El link de pago vence en 24 h.` : `Booking ready. Deposit: ${money(room.deposit)}. The payment link expires in 24 h.` });
    setStep('pay');
  };
  const pay = async () => {
    setStep('busy');
    await say({ from: 'tool', text: 'webhook: payment.approved → verify signature → fetch payment' }, 200);
    await say({ from: 'bot', text: es ? `Pago de ${money(chosen!.deposit)} acreditado. ¡Reserva confirmada!` : `Payment of ${money(chosen!.deposit)} received. Booking confirmed!` });
    setStep('done');
  };

  const field = (label: string, value: number, set: (n: number) => void, max: number) => (
    <label className="font-mono text-xs">{label}
      <select className="field !w-20 ml-2 !py-1" value={value} onChange={(e) => set(Number(e.target.value))}>{Array.from({ length: max }, (_, i) => <option key={i}>{i + 1}</option>)}</select>
    </label>
  );

  return (
    <Frame title={es ? 'El agente, paso a paso' : 'The agent, step by step'} note={es ? 'Simulación guionada con tarifas de ejemplo, para ver las llamadas a herramientas. El agente real está en la demo en vivo.' : 'Scripted simulation with sample rates, to expose the tool calls. The real agent is in the live demo.'} xray="tool calling · confirm before create">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        {field(es ? 'Personas' : 'Guests', guests, setGuests, 6)}
        {field(es ? 'Noches' : 'Nights', nights, setNights, 7)}
        <button className="btn btn-accent !py-1" disabled={step === 'busy'} onClick={ask}>{es ? 'Consultar' : 'Ask'}</button>
      </div>
      <div ref={box} className="h-80 space-y-2 overflow-auto border border-line bg-bg p-3" aria-live="polite">
        {!log.length && <p className="text-sm text-muted">{es ? 'Elegí personas y noches y consultá.' : 'Pick guests and nights, then ask.'}</p>}
        {log.map((m, i) => (
          <p key={i} className={`rise w-fit max-w-[85%] whitespace-pre-line px-3 py-2 text-sm ${m.from === 'guest' ? 'ml-auto bg-accent text-accent-ink' : m.from === 'bot' ? 'border border-line bg-panel' : 'border border-dashed border-line font-mono !text-[11px] text-muted'}`}>{m.text}</p>
        ))}
      </div>
      <div className="mt-3 flex min-h-10 flex-wrap gap-2">
        {step === 'pick' && quote(guests, nights).map((r) => <button key={r.id} className="btn" onClick={() => pick(r)}>{es ? 'Reservar' : 'Book'} {r.name}</button>)}
        {step === 'pay' && <button className="btn btn-accent" onClick={pay}>{es ? 'Simular pago' : 'Simulate payment'}</button>}
      </div>
    </Frame>
  );
}

const networks = { fiber: { ms: 40, label: 'Fibra / Fiber' }, g4: { ms: 400, label: '4G' }, g3: { ms: 2000, label: '3G lento / Slow 3G' } };
type Order = { id: number; name: string; state: 'saving' | 'saved' | 'error' };

export function NetworkLab() {
  const { lang } = useShell();
  const es = lang === 'es';
  const [net, setNet] = useState<keyof typeof networks>('g4');
  const [optimistic, setOptimistic] = useState(true);
  const [fail, setFail] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState(0);
  const next = useRef(0);

  const send = async (order: Order, shouldFail: boolean) => {
    setPending((p) => p + 1);
    if (optimistic) setOrders((o) => [...o.filter((x) => x.id !== order.id), { ...order, state: 'saving' }]);
    await sleep(networks[net].ms);
    const state: Order['state'] = shouldFail ? 'error' : 'saved';
    setOrders((o) => [...o.filter((x) => x.id !== order.id), { ...order, state }].sort((a, b) => a.id - b.id));
    setPending((p) => p - 1);
  };
  const add = () => { const id = ++next.current; void send({ id, name: `${es ? 'Pedido' : 'Order'} #${id}`, state: 'saving' }, fail); };
  const reload = async () => { setLoading(true); await sleep(networks[net].ms); setLoading(false); };

  return (
    <Frame title={es ? 'Playground de red' : 'Network playground'} note={es ? 'Latencia y fallos simulados. Compará con y sin actualización optimista.' : 'Simulated latency and failures. Compare with and without optimistic updates.'} xray="optimistic UI · skeletons · retry">
      <div className="mb-3 flex flex-wrap gap-2">
        {(Object.keys(networks) as (keyof typeof networks)[]).map((k) => <button key={k} className="btn !py-1" aria-pressed={net === k} onClick={() => setNet(k)}>{networks[k].label} · {networks[k].ms} ms</button>)}
      </div>
      <div className="mb-3 flex flex-wrap gap-4 font-mono text-xs">
        <label><input type="checkbox" checked={optimistic} onChange={(e) => setOptimistic(e.target.checked)} /> {es ? 'Actualización optimista' : 'Optimistic update'}</label>
        <label><input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} /> {es ? 'Forzar error' : 'Force error'}</label>
      </div>
      <div className="flex gap-2">
        <button className="btn btn-accent" onClick={add}>{es ? 'Crear pedido' : 'Create order'}</button>
        <button className="btn" onClick={reload} disabled={loading}>{es ? 'Recargar lista' : 'Reload list'}</button>
        {pending > 0 && <span className="pulse self-center font-mono text-xs">{es ? 'enviando' : 'sending'} ({pending})</span>}
      </div>
      <ul className="mt-3 min-h-40 space-y-1.5" aria-live="polite">
        {loading
          ? [0, 1, 2].map((i) => <li key={i} className="pulse h-9 bg-line" />)
          : orders.map((o) => (
            <li key={o.id} className={`flex items-center justify-between border px-3 py-2 text-sm ${o.state === 'error' ? 'border-bad' : 'border-line'} ${o.state === 'saving' ? 'opacity-60' : ''}`}>
              {o.name}
              {o.state === 'error'
                ? <button className="btn !py-0.5" onClick={() => send(o, false)}>{es ? 'Falló · reintentar' : 'Failed · retry'}</button>
                : <span className="font-mono text-xs text-muted">{o.state === 'saving' ? (es ? 'guardando…' : 'saving…') : '✓'}</span>}
            </li>
          ))}
      </ul>
    </Frame>
  );
}

export function WebhookLab() {
  const { lang } = useShell();
  const es = lang === 'es';
  const [strategy, setStrategy] = useState<Strategy>('mark-before');
  const [failures, setFailures] = useState(1);
  const result = deliver(strategy, 4, failures);
  const words = es ? { processed: 'procesado', failed: 'falló al procesar', ignored: 'ignorado como duplicado' } : { processed: 'processed', failed: 'processing failed', ignored: 'ignored as duplicate' };
  return (
    <Frame title={es ? 'Idempotencia de webhooks' : 'Webhook idempotency'} note={es ? 'El proveedor reintenta el mismo evento cuatro veces. ¿Cuándo conviene marcarlo como visto?' : 'The provider delivers the same event four times. When should you mark it as seen?'} xray="dedupe key · at-least-once delivery">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button className="btn !py-1" aria-pressed={strategy === 'mark-before'} onClick={() => setStrategy('mark-before')}>{es ? 'Marcar antes de procesar' : 'Mark before processing'}</button>
        <button className="btn !py-1" aria-pressed={strategy === 'mark-after'} onClick={() => setStrategy('mark-after')}>{es ? 'Marcar después del éxito' : 'Mark after success'}</button>
        <label className="font-mono text-xs">{es ? 'Fallos' : 'Failures'}: {failures}<input type="range" min={0} max={3} value={failures} onChange={(e) => setFailures(Number(e.target.value))} className="ml-2 align-middle" /></label>
      </div>
      <ol className="space-y-1 font-mono text-xs">
        {result.log.map((d) => <li key={d.attempt} className="border border-line px-3 py-1.5">{es ? 'Entrega' : 'Delivery'} {d.attempt}: <span className={d.outcome === 'processed' ? 'text-ok' : d.outcome === 'failed' ? 'text-bad' : 'text-muted'}>{words[d.outcome]}</span></li>)}
      </ol>
      <p role="status" className={`mt-3 font-mono text-sm ${result.confirmed ? 'text-ok' : 'text-bad'}`}>{result.confirmed ? (es ? '✓ Pago confirmado exactamente una vez' : '✓ Payment confirmed exactly once') : (es ? '✕ El pago quedó sin confirmar' : '✕ The payment was never confirmed')}</p>
    </Frame>
  );
}
