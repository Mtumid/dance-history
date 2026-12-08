// Every link inside the site goes through this, because GitHub Pages serves
// the site from a subfolder (/dance-history/).
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
