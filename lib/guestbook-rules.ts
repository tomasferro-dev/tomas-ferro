export const MAX_LENGTH = 280;
export type Rejection = 'empty' | 'long' | 'link' | 'wait' | 'daily';

export const clean = (raw: string) => raw.replace(/[\u0000-\u001f\u007f​-‏‪-‮]/g, ' ').replace(/\s+/g, ' ').trim();

/** `previous` = fechas (ms) de los mensajes anteriores del mismo autor. */
export function check(message: string, previous: number[], now: number): Rejection | null {
  if (!message) return 'empty';
  if (message.length > MAX_LENGTH) return 'long';
  if (/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|ar|io|ru|xyz)\b)/i.test(message)) return 'link';
  if (previous.some((at) => now - at < 10 * 60_000)) return 'wait';
  if (previous.filter((at) => now - at < 24 * 3_600_000).length >= 3) return 'daily';
  return null;
}
