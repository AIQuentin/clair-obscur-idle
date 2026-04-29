// Formatage chiffres et durées.

export function formatNumber(n: number): string {
  if (n < 1000) return Math.floor(n).toString();
  if (n < 10000) return (Math.floor(n * 10) / 10).toFixed(1).replace(/\.0$/, "");
  return Math.floor(n).toLocaleString("fr-FR");
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return rem === 0 ? `${m}min` : `${m}min ${rem}s`;
  const h = Math.floor(m / 60);
  const remM = m % 60;
  return remM === 0 ? `${h}h` : `${h}h ${remM}min`;
}

export function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}
