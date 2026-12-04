export const rooms = [
  { id: 'standard', name: 'Standard', capacity: 2, price: 15000 },
  { id: 'suite', name: 'Suite', capacity: 4, price: 28000 },
] as const;

export function quote(guests: number, nights: number, deposit = 0.15) {
  if (!Number.isInteger(guests) || !Number.isInteger(nights) || guests < 1 || nights < 1) return [];
  return rooms
    .filter((r) => r.capacity >= guests)
    .map((r) => ({ ...r, total: r.price * nights, deposit: Math.round(r.price * nights * deposit) }));
}

export const money = (value: number) => `$${value.toLocaleString('es-AR')}`;
