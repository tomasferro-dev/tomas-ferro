import { useSyncExternalStore } from 'react';

export type Pref = 'theme' | 'mode' | 'xray' | 'sound';
const defaults: Record<Pref, string> = { theme: 'dark', mode: 'recruiter', xray: 'off', sound: 'off' };
const options: Record<Pref, [string, string]> = { theme: ['dark', 'light'], mode: ['recruiter', 'client'], xray: ['off', 'on'], sound: ['off', 'on'] };

const subscribe = (notify: () => void) => {
  window.addEventListener('prefs', notify);
  return () => window.removeEventListener('prefs', notify);
};

export const usePref = (key: Pref) =>
  useSyncExternalStore(subscribe, () => document.documentElement.dataset[key] ?? defaults[key], () => defaults[key]);

export function setPref(key: Pref, value: string) {
  const apply = () => {
    document.documentElement.dataset[key] = value;
    try { localStorage.setItem(`pref:${key}`, value); } catch {}
    window.dispatchEvent(new Event('prefs'));
  };
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (key === 'theme' && document.startViewTransition && !calm) document.startViewTransition(apply);
  else apply();
}

export function togglePref(key: Pref) {
  const [a, b] = options[key];
  setPref(key, (document.documentElement.dataset[key] ?? defaults[key]) === a ? b : a);
}
