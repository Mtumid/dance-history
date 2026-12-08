// The dance passport lives only on this tablet (localStorage), never online.
// A backup code lets Marcin move it to another device.
export interface Stamp { classNumber: number; title: string; country: string; date: string }
const KEY = 'dh-passport-v1';

export function getStamps(): Stamp[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}

export function addStamp(s: Omit<Stamp, 'date'>): Stamp {
  const stamps = getStamps().filter((x) => x.classNumber !== s.classNumber);
  const stamp = { ...s, date: new Date().toISOString().slice(0, 10) };
  stamps.push(stamp);
  stamps.sort((a, b) => a.classNumber - b.classNumber);
  localStorage.setItem(KEY, JSON.stringify(stamps));
  return stamp;
}

export function exportCode(): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(getStamps()))));
}

export function importCode(code: string): number {
  const stamps = JSON.parse(decodeURIComponent(escape(atob(code.trim())))) as Stamp[];
  if (!Array.isArray(stamps) || stamps.some((s) => typeof s.classNumber !== 'number')) throw new Error('Not a passport code');
  localStorage.setItem(KEY, JSON.stringify(stamps));
  return stamps.length;
}
