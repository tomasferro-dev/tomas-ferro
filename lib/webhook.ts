export type Strategy = 'mark-before' | 'mark-after';
export type Delivery = { attempt: number; outcome: 'processed' | 'failed' | 'ignored' };

/** Entregas repetidas del mismo evento; `failures` = cuántos intentos de procesarlo fallan. */
export function deliver(strategy: Strategy, attempts: number, failures: number): { log: Delivery[]; confirmed: boolean; times: number } {
  let seen = false;
  const log: Delivery[] = [];
  let remaining = failures;
  let times = 0;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    if (seen) {
      log.push({ attempt, outcome: 'ignored' });
      continue;
    }
    if (strategy === 'mark-before') seen = true;
    if (remaining > 0) {
      remaining--;
      log.push({ attempt, outcome: 'failed' });
      continue;
    }
    seen = true;
    times++;
    log.push({ attempt, outcome: 'processed' });
  }
  return { log, confirmed: times > 0, times };
}
