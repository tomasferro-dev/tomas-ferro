export type Step = { buyer: number; read: number; ok: boolean };

/**
 * Simulación determinista de compras simultáneas.
 * Sin bloqueo: de a `parallel` leen el mismo stock antes de que alguien escriba.
 * Con bloqueo: leer y escribir es una sola sección crítica.
 */
export function simulate(buyers: number, seats: number, locked: boolean, parallel = 6): { steps: Step[]; sold: number } {
  const steps: Step[] = [];
  let sold = 0;
  const size = locked ? 1 : Math.max(1, parallel);
  for (let start = 0; start < buyers; start += size) {
    const snapshot = sold;
    for (let i = start; i < Math.min(start + size, buyers); i++) {
      const ok = snapshot < seats;
      steps.push({ buyer: i + 1, read: Math.max(0, seats - snapshot), ok });
      if (ok) sold++;
    }
  }
  return { steps, sold };
}
